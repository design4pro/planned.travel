import { z } from 'zod'
import {
  MAX_LABELS_PER_COLLECTION,
  MAX_LABELS_PER_PLACE,
  MAX_LABEL_NAME_LENGTH,
} from '#/lib/collections/labels'
import {
  MAX_BULK_PLACES,
  MAX_COPY_ROWS,
  MAX_COPY_TARGETS,
} from '#/lib/collections/bulk'
import { SHARING_CHOICES } from '#/lib/collections/sharing'
import { COLLECTION_PLACE_STATUSES } from '#/server/db/schema'
import {
  colourSchema,
  countryCodeSchema,
  currencySchema,
  idSchema,
  latitudeSchema,
  longTextSchema,
  longitudeSchema,
  minorAmountSchema,
  shortTextSchema,
  titleSchema,
  urlSchema,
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

/**
 * What a hand-added or hand-edited place may carry. `source`, `externalId`, `sortOrder`, `status`,
 * `savedBy` and the image are not here, so provenance and ordering cannot be forged from the client:
 * the schemas are strict. A blank string clears an optional text field.
 */
const blankOr = <T extends z.ZodType>(schema: T) =>
  z.union([z.literal(''), schema])

const placeFields = {
  city: shortTextSchema,
  countryCode: blankOr(countryCodeSchema),
  address: shortTextSchema,
  website: blankOr(urlSchema),
  phone: shortTextSchema,
  notes: longTextSchema,
  priceMinor: minorAmountSchema.nullable(),
  currency: blankOr(currencySchema),
  lat: latitudeSchema.nullable(),
  lng: longitudeSchema.nullable(),
}

interface PlaceDraft {
  readonly priceMinor?: number | null
  readonly currency?: string
  readonly lat?: number | null
  readonly lng?: number | null
}

/** The position is both or neither, and a price needs the currency it is in. */
function placeConsistency(value: PlaceDraft, ctx: z.RefinementCtx) {
  if ((value.lat == null) !== (value.lng == null)) {
    ctx.addIssue({
      code: 'custom',
      message: 'Give both latitude and longitude, or neither.',
      path: [value.lat == null ? 'lat' : 'lng'],
    })
  }
  if (
    value.priceMinor != null &&
    (value.currency === undefined || value.currency === '')
  ) {
    ctx.addIssue({
      code: 'custom',
      message: 'Choose the currency of the price.',
      path: ['currency'],
    })
  }
}

export const addPlaceSchema = z
  .strictObject({
    collectionId: idSchema,
    name: titleSchema,
    ...z.object(placeFields).partial().shape,
  })
  .superRefine(placeConsistency)
export const updatePlaceSchema = z
  .strictObject({
    collectionPlaceId: idSchema,
    name: titleSchema.optional(),
    ...z.object(placeFields).partial().shape,
  })
  .superRefine(placeConsistency)
export const deletePlaceSchema = z.strictObject({ collectionPlaceId: idSchema })

/** One more page of a collection: the same narrowing as the loader's, plus where to resume. */
export const loadCollectionPlacesSchema = z.strictObject({
  collectionId: idSchema,
  status: z.enum(COLLECTION_PLACE_STATUSES).optional(),
  labels: z.array(idSchema).max(MAX_LABELS_PER_COLLECTION).optional(),
  cursor: z.string().min(3).max(100).optional(),
})
export const placeIdSchema = z.strictObject({ collectionPlaceId: idSchema })

/** The trips the caller may read take no input. */
export const loadTripOptionsSchema = z.strictObject({})
export const loadTripPlacesSchema = z.strictObject({
  tripId: idSchema,
  collectionId: idSchema,
})
export const addFromTripSchema = z.strictObject({
  collectionId: idSchema,
  tripId: idSchema,
  placeIds: z.array(idSchema).min(1).max(MAX_BULK_PLACES),
})
export const loadPlaceListsSchema = z.strictObject({
  collectionPlaceId: idSchema,
})
/** One place into at most `MAX_COPY_TARGETS` collections: `1 x 10` is well under the row cap. */
export const savePlaceToCollectionsSchema = z.strictObject({
  collectionPlaceId: idSchema,
  collectionIds: z.array(idSchema).min(1).max(MAX_COPY_TARGETS),
})

const bulkIds = z.array(idSchema).min(1).max(MAX_BULK_PLACES)

/** Bulk writes name at most `MAX_BULK_PLACES` places; nothing else is accepted, so provenance cannot be forged. */
export const setPlacesStatusSchema = z.strictObject({
  collectionPlaceIds: bulkIds,
  status: z.enum(COLLECTION_PLACE_STATUSES),
})
export const addLabelToPlacesSchema = z.strictObject({
  collectionPlaceIds: bulkIds,
  labelId: idSchema,
})
export const copyPlacesSchema = z
  .strictObject({
    collectionPlaceIds: bulkIds,
    collectionIds: z.array(idSchema).min(1).max(MAX_COPY_TARGETS),
  })
  .superRefine((value, ctx) => {
    const rows =
      new Set(value.collectionPlaceIds).size * new Set(value.collectionIds).size
    if (rows > MAX_COPY_ROWS) {
      ctx.addIssue({
        code: 'custom',
        message: `A copy writes at most ${MAX_COPY_ROWS} rows at once.`,
        path: ['collectionIds'],
      })
    }
  })
export const deletePlacesSchema = z.strictObject({
  collectionPlaceIds: bulkIds,
})
