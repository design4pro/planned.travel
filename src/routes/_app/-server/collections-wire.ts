import { z } from 'zod'
import {
  MAX_LABELS_PER_PLACE,
  MAX_LABEL_NAME_LENGTH,
} from '#/lib/collections/labels'
import { SHARING_CHOICES } from '#/lib/collections/sharing'
import { COLLECTION_PLACE_STATUSES } from '#/server/db/schema'
import {
  colourSchema,
  idSchema,
  longTextSchema,
  titleSchema,
} from '#/server/repos/validation'

export const updateCollectionSchema = z.strictObject({
  collectionId: idSchema,
  name: titleSchema,
  description: longTextSchema,
  colour: colourSchema,
})
export const collectionIdSchema = z.strictObject({ collectionId: idSchema })
export const deleteCollectionSchema = z.strictObject({
  collectionId: idSchema,
  confirmName: z.string().optional(),
})
export const setSharingSchema = z.strictObject({
  collectionId: idSchema,
  visibility: z.enum(SHARING_CHOICES, { error: 'Choose who can see it.' }),
})
export const setPlaceStatusSchema = z.strictObject({
  collectionPlaceId: idSchema,
  status: z.enum(COLLECTION_PLACE_STATUSES),
})

const labelNameSchema = titleSchema.max(MAX_LABEL_NAME_LENGTH)

export const createLabelSchema = z.strictObject({
  collectionId: idSchema,
  name: labelNameSchema,
  colour: colourSchema,
})
export const updateLabelSchema = z
  .strictObject({
    collectionId: idSchema,
    labelId: idSchema,
    name: labelNameSchema.optional(),
    colour: colourSchema.optional(),
  })
  .refine((value) => value.name !== undefined || value.colour !== undefined, {
    error: 'Give a name or a colour.',
  })
export const deleteLabelSchema = z.strictObject({
  collectionId: idSchema,
  labelId: idSchema,
})
export const setPlaceLabelsSchema = z.strictObject({
  collectionPlaceId: idSchema,
  labelIds: z.array(idSchema).max(MAX_LABELS_PER_PLACE),
})
