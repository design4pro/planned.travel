import { z } from 'zod'
import { foldLabelName } from '#/lib/collections/labels'
import { AUDIT_ACTIONS, trail } from '#/server/audit/trail'
import { isUniqueConstraintViolation } from '#/server/repos/context'
import {
  BulkLabelFullError,
  CollectionLabelLimitError,
  addLabelToCollectionPlaces,
  deleteCollectionPlaces,
  setCollectionPlacesStatus,
  addCollectionPlace,
  deleteCollectionPlace,
  getCollectionPlace,
  listCollectionPlaceProvenance,
  updateCollectionPlace,
  collectionSharingSummary,
  setCollectionSharing,
  createLabel,
  deleteLabel,
  listLabels,
  setCollectionPlaceLabels,
  updateLabel,
  collectionDeleteSummary,
  deleteCollectionConfirmed,
  setCollectionPlaceStatus,
  updateCollection,
  copyPlacesToCollections,
  listPlaceLists,
  listTripOptions,
  listTripPlacesForSaving,
  saveTripPlacesToCollection,
} from '#/server/repos/collections'
import { appScope } from './context'
import {
  updateCollectionSchema,
  collectionIdSchema,
  deleteCollectionSchema,
  setPlaceStatusSchema,
  setSharingSchema,
  createLabelSchema,
  updateLabelSchema,
  deleteLabelSchema,
  setPlaceLabelsSchema,
  addPlaceSchema,
  updatePlaceSchema,
  deletePlaceSchema,
  loadCollectionPlacesSchema,
  placeIdSchema,
  loadTripOptionsSchema,
  loadTripPlacesSchema,
  addFromTripSchema,
  loadPlaceListsSchema,
  savePlaceToCollectionsSchema,
  setPlacesStatusSchema,
  addLabelToPlacesSchema,
  copyPlacesSchema,
  deletePlacesSchema,
} from './collections-wire'
import { readCollectionPage, readCollectionPlace } from './collection-page'
import { savedPlaceRow } from './collection-rows'
import type { SavedPlaceRow } from './collection-rows'
import type { CollectionLabel } from '#/server/db/types'
import type { LabelResult } from '#/components/collections/label-types'

export async function updateCollectionResult(
  input: z.infer<typeof updateCollectionSchema>,
) {
  const { collectionId, ...values } = updateCollectionSchema.parse(input)
  const collection = await updateCollection(await appScope(), collectionId, {
    ...values,
    description: values.description || null,
  })
  return {
    id: collection.id,
    name: collection.name,
    description: collection.description,
    colour: collection.colour,
  }
}
export async function collectionDeleteSummaryResult(
  input: z.infer<typeof collectionIdSchema>,
) {
  const { collectionId } = collectionIdSchema.parse(input)
  return collectionDeleteSummary(await appScope(), collectionId)
}
export async function deleteCollectionResult(
  input: z.infer<typeof deleteCollectionSchema>,
) {
  const { collectionId, confirmName } = deleteCollectionSchema.parse(input)
  const scope = await appScope()
  const summary = await collectionDeleteSummary(scope, collectionId)
  if (summary.requiresName) {
    z.literal(summary.name, {
      error: 'Type the collection name to confirm deletion.',
    }).parse(confirmName)
  }
  await deleteCollectionConfirmed(scope, collectionId, confirmName)
  await trail(scope, {
    action: AUDIT_ACTIONS.COLLECTION_DELETED,
    entityType: 'collection',
    entityId: collectionId,
    metadata: { places: summary.places },
  })
  return { ok: true }
}
export async function loadSharingResult(
  input: z.infer<typeof collectionIdSchema>,
) {
  const { collectionId } = collectionIdSchema.parse(input)
  return collectionSharingSummary(await appScope(), collectionId)
}
export async function setSharingResult(
  input: z.infer<typeof setSharingSchema>,
) {
  const values = setSharingSchema.parse(input)
  const scope = await appScope()
  const { from, to } = await setCollectionSharing(scope, values)
  if (from !== to) {
    await trail(scope, {
      action: AUDIT_ACTIONS.COLLECTION_SHARING_CHANGED,
      entityType: 'collection',
      entityId: values.collectionId,
      metadata: { from, to },
    })
  }
  return { visibility: to }
}
export async function setPlaceStatusResult(
  input: z.infer<typeof setPlaceStatusSchema>,
) {
  const { collectionPlaceId, status } = setPlaceStatusSchema.parse(input)
  const place = await setCollectionPlaceStatus(
    await appScope(),
    collectionPlaceId,
    status,
  )
  return { id: place.id, status: place.status }
}

/** A duplicate or a full collection is an answer, not a failure: the manager shows it in place. */
async function labelResult(
  write: () => Promise<CollectionLabel>,
): Promise<LabelResult> {
  try {
    const { id, name, colour } = await write()
    return { ok: true, label: { id, name, colour } }
  } catch (cause) {
    if (cause instanceof CollectionLabelLimitError)
      return { ok: false, reason: 'limit' }
    // A concurrent write of the same spelling that the pre-check could not see. The index is
    // case-sensitive, so two concurrent names differing only in case both land.
    if (isUniqueConstraintViolation(cause))
      return { ok: false, reason: 'duplicate' }
    throw cause
  }
}

function isNameTaken(
  labels: ReadonlyArray<CollectionLabel>,
  name: string,
  ownId?: string,
): boolean {
  const folded = foldLabelName(name)
  return labels.some(
    (label) => label.id !== ownId && foldLabelName(label.name) === folded,
  )
}

export async function createLabelResult(
  input: z.infer<typeof createLabelSchema>,
): Promise<LabelResult> {
  const values = createLabelSchema.parse(input)
  const scope = await appScope()
  if (isNameTaken(await listLabels(scope, values.collectionId), values.name))
    return { ok: false, reason: 'duplicate' }
  return labelResult(() => createLabel(scope, values))
}
export async function updateLabelResult(
  input: z.infer<typeof updateLabelSchema>,
): Promise<LabelResult> {
  const values = updateLabelSchema.parse(input)
  const scope = await appScope()
  if (values.name !== undefined) {
    const labels = await listLabels(scope, values.collectionId)
    // An id that is not this collection's label must stay not-found, whatever name it asks for.
    if (
      labels.some((label) => label.id === values.labelId) &&
      isNameTaken(labels, values.name, values.labelId)
    )
      return { ok: false, reason: 'duplicate' }
  }
  return labelResult(() => updateLabel(scope, values))
}
export async function deleteLabelResult(
  input: z.infer<typeof deleteLabelSchema>,
) {
  const { collectionId, labelId } = deleteLabelSchema.parse(input)
  await deleteLabel(await appScope(), collectionId, labelId)
  return { ok: true }
}
export async function setPlaceLabelsResult(
  input: z.infer<typeof setPlaceLabelsSchema>,
) {
  const { collectionPlaceId, labelIds } = setPlaceLabelsSchema.parse(input)
  return {
    labelIds: await setCollectionPlaceLabels(
      await appScope(),
      collectionPlaceId,
      labelIds,
    ),
  }
}

type PlaceFields = Omit<z.infer<typeof addPlaceSchema>, 'collectionId' | 'name'>

/** A blank text becomes `null` (clears the column); a field left out stays out. */
function placeColumns(values: PlaceFields) {
  const text = (value: string | undefined) =>
    value === undefined ? undefined : value === '' ? null : value
  return {
    city: text(values.city),
    countryCode: text(values.countryCode),
    address: text(values.address),
    website: text(values.website),
    phone: text(values.phone),
    notes: text(values.notes),
    priceMinor: values.priceMinor,
    currency: text(values.currency),
    lat: values.lat,
    lng: values.lng,
  }
}

async function readPlaceRow(
  scope: Awaited<ReturnType<typeof appScope>>,
  collectionPlaceId: string,
): Promise<SavedPlaceRow> {
  const stored = await getCollectionPlace(scope, collectionPlaceId)
  if (stored === null) throw new Error('The saved place disappeared.')
  const provenance = await listCollectionPlaceProvenance(scope, [stored])
  return savedPlaceRow(stored, provenance.get(stored.id) ?? null)
}

export async function addPlaceResult(
  input: z.infer<typeof addPlaceSchema>,
): Promise<SavedPlaceRow> {
  const { collectionId, name, ...fields } = addPlaceSchema.parse(input)
  const scope = await appScope()
  const created = await addCollectionPlace(scope, {
    collectionId,
    name,
    ...definedColumns(placeColumns(fields)),
  })
  return readPlaceRow(scope, created.id)
}
export async function updatePlaceResult(
  input: z.infer<typeof updatePlaceSchema>,
): Promise<SavedPlaceRow> {
  const { collectionPlaceId, name, ...fields } = updatePlaceSchema.parse(input)
  const scope = await appScope()
  await updateCollectionPlace(scope, collectionPlaceId, {
    ...(name === undefined ? {} : { name }),
    ...definedColumns(placeColumns(fields)),
  })
  return readPlaceRow(scope, collectionPlaceId)
}
export async function deletePlaceResult(
  input: z.infer<typeof deletePlaceSchema>,
) {
  const { collectionPlaceId } = deletePlaceSchema.parse(input)
  const scope = await appScope()
  const stored = await getCollectionPlace(scope, collectionPlaceId)
  await deleteCollectionPlace(scope, collectionPlaceId)
  if (stored !== null) {
    // Ids and a count only: an admin reads the trail and cannot read a private collection.
    await trail(scope, {
      action: AUDIT_ACTIONS.COLLECTION_PLACES_REMOVED,
      entityType: 'collection',
      entityId: stored.collectionId,
      metadata: { count: 1 },
    })
  }
  return { ok: true, collectionId: stored?.collectionId ?? null }
}

function definedColumns<T extends Record<string, unknown>>(columns: T) {
  return Object.fromEntries(
    Object.entries(columns).filter(([, value]) => value !== undefined),
  ) as { [K in keyof T]?: Exclude<T[K], undefined> }
}

export async function loadCollectionPlacesResult(
  input: z.infer<typeof loadCollectionPlacesSchema>,
) {
  const { labels, ...values } = loadCollectionPlacesSchema.parse(input)
  const scope = await appScope()
  // The labels of this collection only: an id that is not one narrows nothing, as the loader's does.
  const known = new Set(
    (await listLabels(scope, values.collectionId)).map((row) => row.id),
  )
  return readCollectionPage(scope, {
    ...values,
    labelIds: (labels ?? []).filter((id) => known.has(id)),
  })
}
export async function loadPlaceResult(input: z.infer<typeof placeIdSchema>) {
  const { collectionPlaceId } = placeIdSchema.parse(input)
  return readCollectionPlace(await appScope(), collectionPlaceId)
}

export async function loadTripOptionsResult(
  input: z.infer<typeof loadTripOptionsSchema>,
) {
  loadTripOptionsSchema.parse(input)
  return { trips: await listTripOptions(await appScope()) }
}
export async function loadTripPlacesResult(
  input: z.infer<typeof loadTripPlacesSchema>,
) {
  return listTripPlacesForSaving(
    await appScope(),
    loadTripPlacesSchema.parse(input),
  )
}
export async function addFromTripResult(
  input: z.infer<typeof addFromTripSchema>,
) {
  const values = addFromTripSchema.parse(input)
  return saveTripPlacesToCollection(await appScope(), values)
}
export async function loadPlaceListsResult(
  input: z.infer<typeof loadPlaceListsSchema>,
) {
  const { collectionPlaceId } = loadPlaceListsSchema.parse(input)
  return listPlaceLists(await appScope(), collectionPlaceId)
}
export async function savePlaceToCollectionsResult(
  input: z.infer<typeof savePlaceToCollectionsSchema>,
) {
  const { collectionPlaceId, collectionIds } =
    savePlaceToCollectionsSchema.parse(input)
  return copyPlacesToCollections(await appScope(), {
    fromIds: [collectionPlaceId],
    toCollectionIds: collectionIds,
  })
}

export async function setPlacesStatusResult(
  input: z.infer<typeof setPlacesStatusSchema>,
) {
  const { collectionPlaceIds, status } = setPlacesStatusSchema.parse(input)
  const { updated } = await setCollectionPlacesStatus(await appScope(), {
    ids: collectionPlaceIds,
    status,
  })
  return { updated, status }
}
/** A label the places have no room for is an answer, not a failure: nothing was written. */
export async function addLabelToPlacesResult(
  input: z.infer<typeof addLabelToPlacesSchema>,
): Promise<
  | { ok: true; added: number }
  | { ok: false; reason: 'labelFull'; places: number }
> {
  const { collectionPlaceIds, labelId } = addLabelToPlacesSchema.parse(input)
  try {
    const { added } = await addLabelToCollectionPlaces(await appScope(), {
      ids: collectionPlaceIds,
      labelId,
    })
    return { ok: true, added }
  } catch (cause) {
    if (cause instanceof BulkLabelFullError)
      return { ok: false, reason: 'labelFull', places: cause.places }
    throw cause
  }
}
export async function copyPlacesResult(
  input: z.infer<typeof copyPlacesSchema>,
) {
  const { collectionPlaceIds, collectionIds } = copyPlacesSchema.parse(input)
  return copyPlacesToCollections(await appScope(), {
    fromIds: collectionPlaceIds,
    toCollectionIds: collectionIds,
  })
}
export async function deletePlacesResult(
  input: z.infer<typeof deletePlacesSchema>,
) {
  const { collectionPlaceIds } = deletePlacesSchema.parse(input)
  const scope = await appScope()
  const removed = await deleteCollectionPlaces(scope, {
    ids: collectionPlaceIds,
  })
  // One entry per collection touched, from the counts the writer returned. A count and no name: an
  // admin reads the trail and cannot read a private collection.
  for (const { collectionId, count } of removed) {
    await trail(scope, {
      action: AUDIT_ACTIONS.COLLECTION_PLACES_REMOVED,
      entityType: 'collection',
      entityId: collectionId,
      metadata: { count },
    })
  }
  return { removed: removed.reduce((total, row) => total + row.count, 0) }
}
