import { createServerFn } from '@tanstack/react-start'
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
import {
  updateCollectionResult,
  collectionDeleteSummaryResult,
  deleteCollectionResult,
  setPlaceStatusResult,
  loadSharingResult,
  setSharingResult,
  createLabelResult,
  updateLabelResult,
  deleteLabelResult,
  setPlaceLabelsResult,
  addPlaceResult,
  updatePlaceResult,
  deletePlaceResult,
  loadCollectionPlacesResult,
  loadPlaceResult,
  loadTripOptionsResult,
  loadTripPlacesResult,
  addFromTripResult,
  loadPlaceListsResult,
  savePlaceToCollectionsResult,
  setPlacesStatusResult,
  addLabelToPlacesResult,
  copyPlacesResult,
  deletePlacesResult,
} from './collections-handlers'

export const updateCollectionFn = createServerFn({ method: 'POST' })
  .validator(updateCollectionSchema)
  .handler(({ data }) => updateCollectionResult(data))
export const collectionDeleteSummaryFn = createServerFn({ method: 'GET' })
  .validator(collectionIdSchema)
  .handler(({ data }) => collectionDeleteSummaryResult(data))
export const deleteCollectionFn = createServerFn({ method: 'POST' })
  .validator(deleteCollectionSchema)
  .handler(({ data }) => deleteCollectionResult(data))
export const loadSharingFn = createServerFn({ method: 'GET' })
  .validator(collectionIdSchema)
  .handler(({ data }) => loadSharingResult(data))
export const setCollectionSharingFn = createServerFn({ method: 'POST' })
  .validator(setSharingSchema)
  .handler(({ data }) => setSharingResult(data))
export const setPlaceStatusFn = createServerFn({ method: 'POST' })
  .validator(setPlaceStatusSchema)
  .handler(({ data }) => setPlaceStatusResult(data))
export const createLabelFn = createServerFn({ method: 'POST' })
  .validator(createLabelSchema)
  .handler(({ data }) => createLabelResult(data))
export const updateLabelFn = createServerFn({ method: 'POST' })
  .validator(updateLabelSchema)
  .handler(({ data }) => updateLabelResult(data))
export const deleteLabelFn = createServerFn({ method: 'POST' })
  .validator(deleteLabelSchema)
  .handler(({ data }) => deleteLabelResult(data))
export const setPlaceLabelsFn = createServerFn({ method: 'POST' })
  .validator(setPlaceLabelsSchema)
  .handler(({ data }) => setPlaceLabelsResult(data))
export const addPlaceFn = createServerFn({ method: 'POST' })
  .validator(addPlaceSchema)
  .handler(({ data }) => addPlaceResult(data))
export const updatePlaceFn = createServerFn({ method: 'POST' })
  .validator(updatePlaceSchema)
  .handler(({ data }) => updatePlaceResult(data))
export const deletePlaceFn = createServerFn({ method: 'POST' })
  .validator(deletePlaceSchema)
  .handler(({ data }) => deletePlaceResult(data))
export const loadCollectionPlacesFn = createServerFn({ method: 'GET' })
  .validator(loadCollectionPlacesSchema)
  .handler(({ data }) => loadCollectionPlacesResult(data))
export const loadPlaceFn = createServerFn({ method: 'GET' })
  .validator(placeIdSchema)
  .handler(({ data }) => loadPlaceResult(data))
export const loadTripOptionsFn = createServerFn({ method: 'GET' })
  .validator(loadTripOptionsSchema)
  .handler(({ data }) => loadTripOptionsResult(data))
export const loadTripPlacesFn = createServerFn({ method: 'GET' })
  .validator(loadTripPlacesSchema)
  .handler(({ data }) => loadTripPlacesResult(data))
export const addFromTripFn = createServerFn({ method: 'POST' })
  .validator(addFromTripSchema)
  .handler(({ data }) => addFromTripResult(data))
export const loadPlaceListsFn = createServerFn({ method: 'GET' })
  .validator(loadPlaceListsSchema)
  .handler(({ data }) => loadPlaceListsResult(data))
export const savePlaceToCollectionsFn = createServerFn({ method: 'POST' })
  .validator(savePlaceToCollectionsSchema)
  .handler(({ data }) => savePlaceToCollectionsResult(data))
export const setPlacesStatusFn = createServerFn({ method: 'POST' })
  .validator(setPlacesStatusSchema)
  .handler(({ data }) => setPlacesStatusResult(data))
export const addLabelToPlacesFn = createServerFn({ method: 'POST' })
  .validator(addLabelToPlacesSchema)
  .handler(({ data }) => addLabelToPlacesResult(data))
export const copyPlacesFn = createServerFn({ method: 'POST' })
  .validator(copyPlacesSchema)
  .handler(({ data }) => copyPlacesResult(data))
export const deletePlacesFn = createServerFn({ method: 'POST' })
  .validator(deletePlacesSchema)
  .handler(({ data }) => deletePlacesResult(data))
