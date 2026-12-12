/**
 * Journal photographs and their objects (#2145). An upload reserves quota, writes the object, then
 * publishes the row and settles the reservation in one batch; a removal deletes the object at once.
 * Who may do either is the repository's rule, asked here before any byte moves.
 *
 * The bucket is a parameter, as in `./objects.ts`.
 */
import { createLogger } from '#/server/observability/logger'
import { newId } from '#/server/db/schema'
import {
  addPhoto,
  deletePhoto,
  requireEntryForPhotoWrite,
  reserveStorage,
  RepositoryError,
} from '#/server/repos'
import { eraseUserJourneys } from '#/server/repos/journey-erasure'
import {
  abandonStorage,
  cleanupStorage,
  purgeStorageKey,
  writeStorageObject,
} from './admission'
import type { TenantScope } from '#/server/repos'
import type { JourneyPhoto } from '#/server/db/types'
import type { ObjectStore } from './objects'

const logger = createLogger({ context: { component: 'journal-photos' } })

/** What the browser re-encodes every accepted format to before it uploads. */
export const JOURNAL_PHOTO_TYPE = 'image/jpeg'

export interface JournalPhotoUpload {
  readonly entryId: string
  readonly file: File
  readonly width: number
  readonly height: number
}

/** The file says it is a JPEG and starts like one. */
async function isJpeg(file: File): Promise<boolean> {
  const head = new Uint8Array(await file.slice(0, 3).arrayBuffer())
  return (
    file.type === JOURNAL_PHOTO_TYPE &&
    head[0] === 0xff &&
    head[1] === 0xd8 &&
    head[2] === 0xff
  )
}

export async function storeJournalPhoto(
  scope: TenantScope,
  store: ObjectStore,
  upload: JournalPhotoUpload,
): Promise<JourneyPhoto> {
  const { journeyId } = await requireEntryForPhotoWrite(scope, upload.entryId)
  if (!(await isJpeg(upload.file))) {
    throw new RepositoryError(
      'A journal photograph is uploaded as a JPEG.',
      'PHOTO_TYPE',
    )
  }
  await cleanupStorage(scope, store)
  const storageKey = `journeys/${scope.ctx.organizationId}/${journeyId}/${newId()}.jpg`
  const reservation = await reserveStorage(scope, {
    journeyId,
    storageKey,
    sizeBytes: upload.file.size,
    kind: 'image',
  })
  try {
    await writeStorageObject(scope, store, reservation, upload.file.stream(), {
      httpMetadata: { contentType: JOURNAL_PHOTO_TYPE },
    })
    return await addPhoto(
      scope,
      {
        journeyId,
        entryId: upload.entryId,
        storageKey,
        contentType: JOURNAL_PHOTO_TYPE,
        sizeBytes: upload.file.size,
        width: upload.width,
        height: upload.height,
      },
      reservation.id,
    )
  } catch (cause) {
    await abandonStorage(scope, store, reservation.id).catch(() => undefined)
    throw cause
  }
}

/**
 * Removes the objects of rows already deleted and releases their ledger rows. A failure leaves the
 * object charged and unreferenced, which the next clean-up pass retries (ADR 0050), so it never
 * turns a finished deletion into a failed one.
 */
export async function removeJournalObjects(
  scope: TenantScope,
  store: ObjectStore,
  keys: ReadonlyArray<string>,
): Promise<void> {
  const own = `journeys/${scope.ctx.organizationId}/`
  for (const key of keys) {
    // Historical rows may name objects outside the namespace; those are not ours to delete here.
    if (!key.startsWith(own)) continue
    try {
      await purgeStorageKey(scope, store, key)
    } catch {
      logger.warn('journal object removal failed; usage retained for retry', {
        orgId: scope.ctx.organizationId,
      })
    }
  }
}

export async function removeJournalPhoto(
  scope: TenantScope,
  store: ObjectStore,
  photoId: string,
): Promise<void> {
  const { storageKey, thumbnailKey } = await deletePhoto(scope, photoId)
  await removeJournalObjects(
    scope,
    store,
    thumbnailKey === null ? [storageKey] : [storageKey, thumbnailKey],
  )
}

/** A person's erasure: their journal rows, then the objects those rows named. */
export async function eraseJournals(
  scope: TenantScope,
  store: ObjectStore,
  userId: string,
  formerMemberId: string,
  preparePhotoRemoval: (keys: ReadonlyArray<string>) => Promise<void>,
): Promise<Array<string>> {
  const keys = await eraseUserJourneys(
    scope,
    userId,
    formerMemberId,
    preparePhotoRemoval,
  )
  await removeJournalObjects(scope, store, keys)
  return keys
}
