/**
 * Write and read paths for trip attachments.
 *
 * Both quota ceilings are reserved before bytes move. Publishing transfers the charge atomically;
 * a failed or cancelled upload stays charged until a storage fence prevents late writes.
 *
 * Upload is a `FormData` handler that answers with a plain `Response` rather than
 * a serialised value, so the browser can drive it with `XMLHttpRequest` and get
 * real byte-by-byte progress instead of a spinner that lies.
 */
import { hasVisibleCharacter } from '#/lib/workspace-name'
import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

import { AUDIT_ACTIONS, trail } from '#/server/audit/trail'
import { newId } from '#/server/db/schema'
import {
  clearTripCoverIfKey,
  deleteFile,
  getFile,
  getStorageUsage,
  recordFile,
  reserveStorage,
  removedFileStorage,
  NotFoundError,
  QuotaExceededError,
  requireFileForWrite,
  requireTrip,
  requireTripForFileWrite,
  resolveQuotas,
  TripArchivedError,
  TripRoleError,
  updateFile,
} from '#/server/repos'
import {
  abandonStorage,
  cleanupStorage,
  purgeStorageKey,
  writeStorageObject,
} from '#/server/storage/admission'
import { appScope, filesBucket, mirrorToRoom, orNull, patch } from './context'
import {
  FILE_KIND_VALUES,
  attachmentHeaders,
  checkUpload,
  contentDispositionFor,
  defaultKindFor,
  isFileKind,
  resolveContentType,
  sanitiseFilename,
  storageKeyFor,
} from './file-policy'

import type { Trip } from '#/server/db/types'
import type { FileKind } from './file-policy'

/* ------------------------------------------------------------------ shapes */

export interface UploadedFile {
  readonly id: string
  readonly filename: string
  readonly contentType: string
  readonly sizeBytes: number
  readonly kind: string
}

export interface UploadResult {
  readonly ok: true
  readonly file: UploadedFile
}

export interface UploadFailure {
  readonly ok: false
  readonly code: string
  /** English; the words a traveller reads come from the catalogue by `code`. */
  readonly message: string
  /** Values a catalogue sentence for this `code` interpolates. */
  readonly params?: Readonly<Record<string, string | number>>
}

/* --------------------------------------------------------------- validation */

interface UploadRequest {
  readonly tripId: string
  readonly kind: FileKind | null
  readonly description: string | null
  readonly file: File
}

/**
 * `FormData` is the one input shape TanStack Start hands through untouched, and
 * the one shape a streaming upload can use — so it is validated by hand here
 * rather than by a schema that only understands JSON. Everything that *can* be a
 * scalar still goes through Zod.
 */
const scalars = z.object({
  tripId: z.string().trim().min(1).max(64),
  kind: z
    .string()
    .trim()
    .max(20)
    .transform((value) => (isFileKind(value) ? value : null)),
  description: z.string().trim().max(2000),
})

function readUpload(data: FormData): UploadRequest {
  const file = data.get('file')
  if (!(file instanceof File)) {
    throw new Error('No file was attached to the request.')
  }
  const parsed = scalars.parse({
    tripId: data.get('tripId') ?? '',
    kind: data.get('kind') ?? '',
    description: data.get('description') ?? '',
  })
  return {
    tripId: parsed.tripId,
    kind: parsed.kind,
    description: orNull(parsed.description),
    file,
  }
}

/** A failure the browser can render verbatim, as a 200 with `ok: false`. */
function refuse(
  code: string,
  message: string,
  params?: UploadFailure['params'],
): Response {
  return Response.json(
    { ok: false, code, message, params } satisfies UploadFailure,
    { headers: { 'cache-control': 'no-store' } },
  )
}

/* ------------------------------------------------------------------ upload */

export const uploadTripFileFn = createServerFn({ method: 'POST' })
  .validator((data: FormData) => data)
  .handler(async ({ data }): Promise<Response> => {
    const request = readUpload(data)
    const scope = await appScope()
    // Before the quota reads and the bucket write: a refused caller must not spend workspace
    // storage. The two authored refusals go back as the body the uploader renders; anything else,
    // `NotFoundError` first, propagates so the existence of a trip the caller cannot see stays hidden.
    let trip: Trip
    try {
      trip = await requireTripForFileWrite(scope, request.tripId)
    } catch (cause) {
      if (
        cause instanceof TripArchivedError ||
        cause instanceof TripRoleError
      ) {
        return refuse(cause.code, cause.message)
      }
      throw cause
    }

    const filename = sanitiseFilename(request.file.name)
    const contentType = resolveContentType(filename, request.file.type)

    const bucket = filesBucket()
    await cleanupStorage(scope, bucket)
    const [usage, quotas] = await Promise.all([
      getStorageUsage(scope),
      resolveQuotas(scope),
    ])

    const rejection = checkUpload(
      {
        filename,
        contentType: request.file.type,
        sizeBytes: request.file.size,
      },
      { usedBytes: usage.bytes, limitBytes: quotas.limits.storage_bytes },
    )
    if (rejection !== null) {
      return refuse(rejection.code, rejection.message, rejection.params)
    }
    if (contentType === null) {
      // `checkUpload` already covers this; kept so the type narrows without a
      // non-null assertion on a value the policy owns.
      return refuse(
        'unsupported-type',
        `“${filename}” is not a file type this workspace accepts.`,
      )
    }

    const fileId = newId()
    const storageKey = storageKeyFor({
      organizationId: scope.ctx.organizationId,
      tripId: trip.id,
      fileId,
      filename,
    })
    let reservationId: string | undefined
    try {
      const reservation = await reserveStorage(scope, {
        tripId: trip.id,
        storageKey,
        sizeBytes: request.file.size,
        kind: request.kind ?? defaultKindFor(filename, contentType),
      })
      reservationId = reservation.id
      await writeStorageObject(
        scope,
        bucket,
        reservation,
        request.file.stream(),
        {
          httpMetadata: {
            contentType,
            contentDisposition: contentDispositionFor(filename),
          },
          customMetadata: {
            organizationId: scope.ctx.organizationId,
            tripId: trip.id,
            uploadedBy: scope.ctx.userId,
          },
        },
      )

      const row = await recordFile(
        scope,
        {
          tripId: trip.id,
          storageKey,
          filename,
          contentType,
          sizeBytes: request.file.size,
          kind: request.kind ?? defaultKindFor(filename, contentType),
          description: request.description,
        },
        reservationId,
      )

      await mirrorToRoom(scope, trip.id, [
        patch('trip', trip.id, { filesChangedAt: Date.now() }),
      ])

      // After the row, never before it: an entry describing an upload the quota then refused would
      // be a lie the trail has no way to retract. `trail` resolves whatever happens, so nothing
      // below this line can turn a stored file into a failed request.
      await trail(scope, {
        action: AUDIT_ACTIONS.FILE_UPLOADED,
        entityType: 'file',
        entityId: row.id,
        metadata: {
          tripId: trip.id,
          filename: row.filename,
          contentType: row.contentType,
          sizeBytes: row.sizeBytes,
          kind: row.kind,
        },
      })

      return Response.json(
        {
          ok: true,
          file: {
            id: row.id,
            filename: row.filename,
            contentType: row.contentType,
            sizeBytes: row.sizeBytes,
            kind: row.kind,
          },
        } satisfies UploadResult,
        { headers: { 'cache-control': 'no-store' } },
      )
    } catch (cause) {
      // Settlement protects a published object even if a later notification fails.
      if (reservationId !== undefined) {
        await abandonStorage(scope, bucket, reservationId).catch(
          () => undefined,
        )
      }
      return refuse(
        'rejected',
        cause instanceof TripArchivedError ||
          cause instanceof TripRoleError ||
          cause instanceof QuotaExceededError
          ? cause.message
          : 'The upload could not be recorded. Try again in a moment.',
      )
    }
  })

/* ------------------------------------------------------------------ rename */

export const updateTripFileFn = createServerFn({ method: 'POST' })
  .validator(
    z.object({
      tripId: z.string().trim().min(1).max(64),
      fileId: z.string().trim().min(1).max(64),
      filename: z.string().trim().min(1).max(160).refine(hasVisibleCharacter, {
        message: 'shell.validation.visibleName',
      }),
      kind: z.enum(FILE_KIND_VALUES),
      description: z.string().trim().max(2000),
    }),
  )
  .handler(async ({ data }): Promise<{ readonly filename: string }> => {
    const scope = await appScope()
    await requireTrip(scope, data.tripId)

    const filename = sanitiseFilename(data.filename)
    const row = await updateFile(scope, data.tripId, data.fileId, {
      filename,
      kind: data.kind,
      description: orNull(data.description),
    })

    await mirrorToRoom(scope, data.tripId, [
      patch('trip', data.tripId, { filesChangedAt: Date.now() }),
    ])
    return { filename: row.filename }
  })

/* ------------------------------------------------------------------ delete */

export const deleteTripFileFn = createServerFn({ method: 'POST' })
  .validator(
    z.object({
      tripId: z.string().trim().min(1).max(64),
      fileId: z.string().trim().min(1).max(64),
    }),
  )
  .handler(async ({ data }): Promise<{ readonly deleted: true }> => {
    const scope = await appScope()
    await requireTrip(scope, data.tripId)

    // The guards come first, on the trip the stored row names: the cover clear below is a write, and
    // a viewer, an archived trip or a file of another trip must not reach it.
    if ((await getFile(scope, data.fileId)) === null) {
      await requireTripForFileWrite(scope, data.tripId)
      const removed = await removedFileStorage(scope, data.tripId, data.fileId)
      if (!removed) throw new NotFoundError('file', data.fileId)
      await purgeStorageKey(scope, filesBucket(), removed.storageKey)
      return { deleted: true }
    }
    const row = await requireFileForWrite(scope, data.tripId, data.fileId)
    // A trip's cover is one of its files, and a deleted file must not leave the tile pointing at
    // bytes that are gone. Cleared on the trip the *file row* names, where the cover is that very
    // object - and before the bucket delete, by a write that is open to every role, so an editor's
    // delete cannot fail halfway with the object already removed.
    await clearTripCoverIfKey(scope, row.tripId, row.storageKey)
    const bucket = filesBucket()
    await deleteFile(scope, data.tripId, data.fileId)
    await mirrorToRoom(scope, data.tripId, [
      patch('trip', data.tripId, { filesChangedAt: Date.now() }),
    ])

    // The row is read before `deleteFile` removes it, purely so the entry can name the attachment
    // rather than an id nobody can resolve once the row is gone. `deleteFile` is still what proves
    // the file belonged to this tenant — a foreign id never reaches the bucket.
    await trail(scope, {
      action: AUDIT_ACTIONS.FILE_DELETED,
      entityType: 'file',
      entityId: data.fileId,
      metadata: {
        tripId: data.tripId,
        filename: row.filename,
        sizeBytes: row.sizeBytes,
      },
    })
    // Metadata effects must survive a failed object cleanup and its metadata-less retry.
    await purgeStorageKey(scope, bucket, row.storageKey)
    return { deleted: true }
  })

/* ---------------------------------------------------------------- download */

/**
 * Streams one attachment back to its owner.
 *
 * Returns a `Response` rather than a value: the bytes never enter the
 * serialisation layer, the media type and filename travel in the headers the
 * browser already knows how to act on, and the row is resolved inside the
 * caller's tenant first, so a file id from another workspace is a 404.
 */
export const downloadTripFileFn = createServerFn({ method: 'GET' })
  .validator(
    z.object({
      tripId: z.string().trim().min(1).max(64),
      fileId: z.string().trim().min(1).max(64),
    }),
  )
  .handler(async ({ data }): Promise<Response> => {
    const scope = await appScope()
    await requireTrip(scope, data.tripId)

    const row = await getFile(scope, data.fileId)
    if (row === null || row.tripId !== data.tripId) {
      return Response.json(
        { error: 'That file is not on this trip.' },
        { status: 404, headers: { 'cache-control': 'no-store' } },
      )
    }

    const object = await filesBucket().get(row.storageKey)
    if (object === null) {
      return Response.json(
        { error: 'The stored copy of this file is missing.' },
        { status: 410, headers: { 'cache-control': 'no-store' } },
      )
    }

    return new Response(object.body, { headers: attachmentHeaders(row) })
  })
