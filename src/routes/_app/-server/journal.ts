/**
 * The journal's write boundary. The repository owns the rule about who may write; this only names
 * what a browser may ask for.
 */
import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

import {
  archiveJourney,
  createEntry,
  deleteEntry,
  restoreJourney,
  updateEntry,
} from '#/server/repos/journey'
import { idSchema } from '#/server/repos/validation'
import { appScope } from './context'
import {
  createJournalEntrySchema,
  journalEntryIdSchema,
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
    await deleteEntry(scope, data.entryId)
  })
