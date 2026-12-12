/**
 * The journal's write boundary. The repository owns the rule about who may write; this only names
 * what a browser may ask for.
 */
import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

import {
  archiveJourney,
  arrangeEntryPhotos,
  createEntry,
  deleteEntry,
  deleteJourney,
  importTripPlaceAnchors,
  listLinkableTrips,
  moveEntry,
  readJournalDeleteSummary,
  restoreJourney,
  updateEntry,
  updateJourney,
} from '#/server/repos/journey'
import { QuotaExceededError } from '#/server/repos/context'
import { filesBucket } from '#/server/fns/context'
import {
  removeJournalObjects,
  removeJournalPhoto,
  storeJournalPhoto,
} from '#/server/storage/journal-photos'
import {
  dateSchema,
  idSchema,
  shortTextSchema,
  titleSchema,
} from '#/server/repos/validation'
import { appScope } from './context'
import type {
  AnchorImportResult,
  EntryPosition,
  JournalDeleteSummary,
  LinkableTrips,
} from '#/server/repos/journey'
import {
  arrangeJournalPhotosSchema,
  createJournalEntrySchema,
  journalEntryIdSchema,
  journalPhotoIdSchema,
  journalPhotoUploadSchema,
  moveJournalEntrySchema,
  updateJournalEntrySchema,
} from './journal-wire'

const setJourneyStatusInput = z.strictObject({
  journeyId: idSchema,
  status: z.enum(['archived', 'draft']),
})

export const setJourneyStatusFn = createServerFn({ method: 'POST' })
  .validator(setJourneyStatusInput)
  .handler(async ({ data }): Promise<{ readonly status: string }> => {
    const scope = await appScope()
    const change = data.status === 'archived' ? archiveJourney : restoreJourney
    const journey = await change(scope, data.journeyId)
    return { status: journey.status }
  })

const optionalDate = z.union([z.literal(''), dateSchema])

/** Details only: status, visibility, slug, cover and token have no field here. Blank clears. */
const updateJourneyDetailsInput = z
  .strictObject({
    journeyId: idSchema,
    title: titleSchema,
    subtitle: shortTextSchema,
    startedOn: optionalDate,
    endedOn: optionalDate,
  })
  .refine(
    ({ startedOn, endedOn }) =>
      startedOn === '' || endedOn === '' || startedOn <= endedOn,
    { path: ['endedOn'], error: 'shell.newJourney.datesError' },
  )

export const updateJourneyFn = createServerFn({ method: 'POST' })
  .validator(updateJourneyDetailsInput)
  .handler(async ({ data }): Promise<{ readonly journeyId: string }> => {
    const scope = await appScope()
    await updateJourney(scope, data.journeyId, {
      title: data.title,
      subtitle: data.subtitle || null,
      startedOn: data.startedOn || null,
      endedOn: data.endedOn || null,
    })
    return { journeyId: data.journeyId }
  })

export const journalDeleteSummaryFn = createServerFn({ method: 'GET' })
  .validator(z.strictObject({ journeyId: idSchema }))
  .handler(async ({ data }): Promise<JournalDeleteSummary> => {
    const scope = await appScope()
    return readJournalDeleteSummary(scope, data.journeyId)
  })

/** The rule is re-derived from the server's own counts; nothing the client counted is read. */
export const deleteJourneyFn = createServerFn({ method: 'POST' })
  .validator(
    z.strictObject({
      journeyId: idSchema,
      confirmTitle: z.string().max(200).optional(),
    }),
  )
  .handler(async ({ data }): Promise<{ readonly ok: true }> => {
    const scope = await appScope()
    const summary = await readJournalDeleteSummary(scope, data.journeyId)
    if (summary.requiresTitle) {
      // A Zod failure, as the trip's confirmation is, so the reason reaches the caller.
      z.literal(summary.title).parse(data.confirmTitle)
    }
    const keys = await deleteJourney(scope, data.journeyId, {
      onlyIfEmpty: !summary.requiresTitle,
    })
    await removeJournalObjects(scope, filesBucket(), keys)
    return { ok: true }
  })

/** What the import dialog offers; the owner's alone. */
export const journalTripLinksFn = createServerFn({ method: 'GET' })
  .validator(z.strictObject({ journeyId: idSchema }))
  .handler(async ({ data }): Promise<LinkableTrips> => {
    const scope = await appScope()
    return listLinkableTrips(scope, data.journeyId)
  })

/** One call of the import; the dialog repeats it while places remain. */
export const importTripPlacesFn = createServerFn({ method: 'POST' })
  .validator(z.strictObject({ journeyId: idSchema, tripId: idSchema }))
  .handler(async ({ data }): Promise<AnchorImportResult> => {
    const scope = await appScope()
    return importTripPlaceAnchors(scope, data.journeyId, data.tripId)
  })

interface EntryFields {
  readonly entryDate: string
  readonly entryTime: string
  readonly title: string
  readonly body: string
  readonly moodId: string
}

function storedFields(data: EntryFields) {
  return {
    entryDate: data.entryDate,
    entryTime: data.entryTime || null,
    title: data.title || null,
    body: data.body || null,
    moodId: data.moodId || null,
  }
}

export const createJournalEntryFn = createServerFn({ method: 'POST' })
  .validator(createJournalEntrySchema)
  .handler(async ({ data }): Promise<{ readonly entryId: string }> => {
    const scope = await appScope()
    const entry = await createEntry(scope, {
      journeyId: data.journeyId,
      ...storedFields(data),
    })
    return { entryId: entry.id }
  })

export const updateJournalEntryFn = createServerFn({ method: 'POST' })
  .validator(updateJournalEntrySchema)
  .handler(async ({ data }): Promise<void> => {
    const scope = await appScope()
    await updateEntry(scope, data.entryId, storedFields(data))
  })

export const deleteJournalEntryFn = createServerFn({ method: 'POST' })
  .validator(journalEntryIdSchema)
  .handler(async ({ data }): Promise<void> => {
    const scope = await appScope()
    const keys = await deleteEntry(scope, data.entryId)
    await removeJournalObjects(scope, filesBucket(), keys)
  })

export const moveJournalEntryFn = createServerFn({ method: 'POST' })
  .validator(moveJournalEntrySchema)
  .handler(async ({ data }): Promise<EntryPosition> => {
    const scope = await appScope()
    return moveEntry(scope, data.entryId, data.direction)
  })

export type JournalPhotoUploadResult =
  | { readonly ok: true; readonly photoId: string }
  | { readonly ok: false; readonly code: 'quota' }

/**
 * One photograph at a time, so a refusal names one file and the others still arrive. The browser
 * has already resized and re-encoded it (`journey/-lib/photo.ts`).
 */
export const uploadJournalPhotoFn = createServerFn({ method: 'POST' })
  .validator(journalPhotoUploadSchema)
  .handler(async ({ data }): Promise<JournalPhotoUploadResult> => {
    const scope = await appScope()
    try {
      const photo = await storeJournalPhoto(scope, filesBucket(), data)
      return { ok: true, photoId: photo.id }
    } catch (cause) {
      if (cause instanceof QuotaExceededError) {
        return { ok: false, code: 'quota' }
      }
      throw cause
    }
  })

export const arrangeJournalPhotosFn = createServerFn({ method: 'POST' })
  .validator(arrangeJournalPhotosSchema)
  .handler(async ({ data }): Promise<void> => {
    const scope = await appScope()
    await arrangeEntryPhotos(scope, data.entryId, data.photos)
  })

export const deleteJournalPhotoFn = createServerFn({ method: 'POST' })
  .validator(journalPhotoIdSchema)
  .handler(async ({ data }): Promise<void> => {
    const scope = await appScope()
    await removeJournalPhoto(scope, filesBucket(), data.photoId)
  })
