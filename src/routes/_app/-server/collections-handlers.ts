import { z } from 'zod'
import { foldLabelName } from '#/lib/collections/labels'
import { AUDIT_ACTIONS, trail } from '#/server/audit/trail'
import { isUniqueConstraintViolation } from '#/server/repos/context'
import {
  CollectionLabelLimitError,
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
} from './collections-wire'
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
