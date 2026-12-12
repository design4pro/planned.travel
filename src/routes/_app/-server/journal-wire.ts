import { z } from 'zod'
import { MAX_FILE_BYTES } from '#/server/fns/file-policy'
import {
  dateSchema,
  idSchema,
  longTextSchema,
  shortTextSchema,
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

export const moveJournalEntrySchema = z.strictObject({
  entryId: idSchema,
  direction: z.enum(['up', 'down']),
})

export const journalPhotoIdSchema = z.strictObject({ photoId: idSchema })

/** An entry's photographs in their new order. A blank caption means none. */
export const arrangeJournalPhotosSchema = z.strictObject({
  entryId: idSchema,
  photos: z.array(z.strictObject({ id: idSchema, caption: shortTextSchema })),
})

/** The longest edge a stored photograph may have; the browser resizes to it. */
export const JOURNAL_PHOTO_MAX_EDGE = 2560

const edge = z.coerce.number().int().min(1).max(JOURNAL_PHOTO_MAX_EDGE)

const uploadFields = z.strictObject({
  entryId: idSchema,
  width: edge,
  height: edge,
  file: z
    .instanceof(File)
    .refine((file) => file.size > 0 && file.size <= MAX_FILE_BYTES),
})

/** `FormData` is the one shape a file travels in. */
export const journalPhotoUploadSchema = z.preprocess(
  (data) => (data instanceof FormData ? Object.fromEntries(data) : data),
  uploadFields,
)
