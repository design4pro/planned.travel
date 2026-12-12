/** The journal's entry writes (#2142). Who may make each one is decided in the repository. */
import { createServerFn } from '@tanstack/react-start'
import { createEntry, deleteEntry, updateEntry } from '#/server/repos'

import { appScope } from './context'
import {
  createJournalEntrySchema,
  journalEntryIdSchema,
  updateJournalEntrySchema,
} from './journal-wire'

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
