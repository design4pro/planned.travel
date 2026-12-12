import { z } from 'zod'
import {
  dateSchema,
  idSchema,
  longTextSchema,
  timeSchema,
  titleSchema,
} from '#/server/repos/validation'

/** What the composer holds. A blank optional field means absent, never unchanged. */
const entryShape = {
  entryDate: dateSchema,
  entryTime: z.union([z.literal(''), timeSchema]),
  title: z.union([z.string().trim().length(0), titleSchema]),
  body: longTextSchema,
  moodId: z.union([z.literal(''), idSchema]),
}

export const createJournalEntrySchema = z.strictObject({
  journeyId: idSchema,
  ...entryShape,
})

export const updateJournalEntrySchema = z.strictObject({
  entryId: idSchema,
  ...entryShape,
})

export const journalEntryIdSchema = z.strictObject({ entryId: idSchema })
