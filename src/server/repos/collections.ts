/**
 * Collections — saved places that live outside any single trip: the "one day" list, the shortlist for
 * a city, the restaurants a colleague recommended.
 *
 * A collection place is a **copy**, not a reference: it keeps `sourceTripId` / `sourcePlaceId` for
 * provenance but survives the deletion of the trip it came from, which is the whole point of saving
 * something for later.
 *
 * Who may read: every member for a workspace collection, the owner alone for any other
 * ({@link readableCollectionFilter}). Every read, and every write that names a collection, a place or
 * a label, goes through that rule, and a collection the caller cannot read raises the same
 * `NotFoundError` as a foreign id, workspace admins included. A new reader or writer joins the rule.
 */

import {
  and,
  asc,
  count,
  desc,
  eq,
  exists,
  gt,
  gte,
  inArray,
  isNotNull,
  isNull,
  like,
  lt,
  ne,
  not,
  notExists,
  or,
  sql,
} from 'drizzle-orm'
import { z } from 'zod'
import {
  MAX_LABELS_PER_COLLECTION,
  MAX_LABELS_PER_PLACE,
} from '#/lib/collections/labels'
import {
  MAX_BULK_PLACES,
  MAX_COPY_ROWS,
  MAX_COPY_TARGETS,
} from '#/lib/collections/bulk'
import {
  isSamePlace,
  placeDuplicateKeys,
  placesToAdd,
  positionCell,
} from '#/lib/collections/dedupe'
import {
  SHARING_CHOICES,
  WORKSPACE_AUDIENCES,
  sharingOf,
} from '#/lib/collections/sharing'
import {
  COLLECTION_PLACE_STATUSES,
  PLACE_SOURCES,
  collectionLabels,
  collectionPlaceLabels,
  collectionPlaces,
  collections,
  newId,
  places,
  trips,
} from '#/server/db/schema'
import {
  allOf,
  anyOf,
  assertQuota,
  createTenantRepository,
  createTenantTableAccess,
  tenantFilter,
} from './base'
import { boundParametersPerRow, chunkFor, runBatch } from './batch'
import { categoriesRepository } from './categories'
import { stillInWorkspace } from './members'
import {
  ForbiddenError,
  NotFoundError,
  RepositoryError,
  hasAtLeastRole,
} from './context'
import { placesRepository } from './places'
import { assertSavedPlaceQuota } from './saved-places'
import { readableTrips, requireTrip } from './trips'
import {
  colourSchema,
  countryCodeSchema,
  currencySchema,
  definedOnly,
  idSchema,
  longTextSchema,
  minorAmountSchema,
  shortTextSchema,
  slugSchema,
  slugify,
  sortOrderSchema,
  titleSchema,
  urlSchema,
  latitudeSchema,
  longitudeSchema,
} from './validation'
import type { SQL } from 'drizzle-orm'
import type { PlaceIdentity } from '#/lib/collections/dedupe'
import type { SQLiteColumn } from 'drizzle-orm/sqlite-core'
import type { CollectionSharing } from '#/lib/collections/sharing'
import type {
  Collection,
  CollectionLabel,
  CollectionPlace,
  Place,
  Trip,
} from '#/server/db/types'
import type { BatchStatement } from './batch'
import type { TenantScope } from './base'

export const collectionsRepository = createTenantRepository(
  collections,
  'collection',
)
export const collectionPlacesRepository = createTenantRepository(
  collectionPlaces,
  'collection place',
)
export const collectionLabelsRepository = createTenantRepository(
  collectionLabels,
  'label',
)
export const collectionPlaceLabelsAccess = createTenantTableAccess(
  collectionPlaceLabels,
  'place label',
)

/* -------------------------------------------------------------------------------------------------
 * Inputs
 * ---------------------------------------------------------------------------------------------- */

const statusSchema = z.enum(COLLECTION_PLACE_STATUSES)

export const createCollectionInput = z.object({
  name: titleSchema,
  slug: slugSchema.optional(),
  description: longTextSchema.nullish(),
  colour: colourSchema.optional(),
  icon: shortTextSchema.min(1).optional(),
  coverImageUrl: urlSchema.nullish(),
  // A collection starts shared; `setCollectionSharing` is the only writer of any other audience.
  visibility: z.literal('organization').optional(),
  sortOrder: sortOrderSchema.optional(),
})
export type CreateCollectionInput = z.infer<typeof createCollectionInput>

export const updateCollectionInput = z.object({
  name: titleSchema.optional(),
  slug: slugSchema.optional(),
  description: longTextSchema.nullish(),
  colour: colourSchema.optional(),
  icon: shortTextSchema.min(1).optional(),
  coverImageUrl: urlSchema.nullish(),
  sortOrder: sortOrderSchema.optional(),
})
export type UpdateCollectionInput = z.infer<typeof updateCollectionInput>

const collectionPlaceFields = {
  categoryId: idSchema.nullish(),
  name: titleSchema,
  description: longTextSchema.nullish(),
  notes: longTextSchema.nullish(),
  lat: latitudeSchema.nullish(),
  lng: longitudeSchema.nullish(),
  address: shortTextSchema.nullish(),
  city: shortTextSchema.nullish(),
  countryCode: countryCodeSchema.nullish(),
  website: urlSchema.nullish(),
  phone: shortTextSchema.nullish(),
  imageUrl: urlSchema.nullish(),
  priceMinor: minorAmountSchema.nullish(),
  currency: currencySchema.nullish(),
  status: statusSchema.optional(),
  source: z.enum(PLACE_SOURCES).optional(),
  externalId: shortTextSchema.nullish(),
  sortOrder: sortOrderSchema.optional(),
}

export const addCollectionPlaceInput = z.object({
  collectionId: idSchema,
  ...collectionPlaceFields,
})
export type AddCollectionPlaceInput = z.infer<typeof addCollectionPlaceInput>

export const updateCollectionPlaceInput = z.object({
  ...collectionPlaceFields,
  name: titleSchema.optional(),
})
export type UpdateCollectionPlaceInput = z.infer<
  typeof updateCollectionPlaceInput
>

export const createLabelInput = z.object({
  collectionId: idSchema,
  name: titleSchema,
  colour: colourSchema.optional(),
  sortOrder: sortOrderSchema.optional(),
})
export type CreateLabelInput = z.infer<typeof createLabelInput>

export const updateLabelInput = z.object({
  collectionId: idSchema,
  labelId: idSchema,
  name: titleSchema.optional(),
  colour: colourSchema.optional(),
})
export type UpdateLabelInput = z.infer<typeof updateLabelInput>

/** A collection already holds as many labels as it may. */
export class CollectionLabelLimitError extends RepositoryError {
  constructor() {
    super(
      `A collection holds at most ${MAX_LABELS_PER_COLLECTION} labels.`,
      'LIMIT',
    )
  }
}

export const setCollectionSharingInput = z.object({
  collectionId: idSchema,
  visibility: z.enum(SHARING_CHOICES),
})
export type SetCollectionSharingInput = z.infer<
  typeof setCollectionSharingInput
>

/* -------------------------------------------------------------------------------------------------
 * Who may read
 * ---------------------------------------------------------------------------------------------- */

function sharedWithWorkspace(): SQL {
  return inArray(collections.visibility, [...WORKSPACE_AUDIENCES])
}

/** The collections the caller may read. Fails closed: see {@link WORKSPACE_AUDIENCES}. */
function readableCollectionFilter(scope: TenantScope): SQL {
  return anyOf(
    sharedWithWorkspace(),
    eq(collections.ownerUserId, scope.ctx.userId),
  )
}

/** {@link readableCollectionFilter} for a row that names its collection by id: a place, a label. */
function inReadableCollection(
  scope: TenantScope,
  collectionId: SQLiteColumn,
): SQL {
  return exists(
    scope.db
      .select({ present: sql`1` })
      .from(collections)
      .where(
        tenantFilter(
          scope,
          collections,
          eq(collections.id, collectionId),
          readableCollectionFilter(scope),
        ),
      ),
  )
}

function readableCollection(scope: TenantScope, collectionId: string): SQL {
  return allOf(
    eq(collections.id, collectionId),
    readableCollectionFilter(scope),
  )
}

function readablePlace(scope: TenantScope, collectionPlaceId: string): SQL {
  return allOf(
    eq(collectionPlaces.id, collectionPlaceId),
    inReadableCollection(scope, collectionPlaces.collectionId),
  )
}

/** A label is addressed by id **and** collection, so a sibling collection's id is not found. */
function readableLabel(
  scope: TenantScope,
  collectionId: string,
  labelId: string,
): SQL {
  return allOf(
    eq(collectionLabels.id, labelId),
    eq(collectionLabels.collectionId, collectionId),
    inReadableCollection(scope, collectionLabels.collectionId),
  )
}

/** A collection the caller may read, or the `NotFoundError` a foreign tenant's id raises. */
export async function requireReadableCollection(
  scope: TenantScope,
  collectionId: string,
): Promise<Collection> {
  const collection = await getCollection(scope, collectionId)
  if (collection === null) {
    throw new NotFoundError('collection', collectionId)
  }
  return collection
}

/* -------------------------------------------------------------------------------------------------
 * Slugs
 * ---------------------------------------------------------------------------------------------- */

async function reserveSlug(
  scope: TenantScope,
  desired: string,
  excludeId?: string,
): Promise<string> {
  const base = slugify(desired, 'collection')
  for (let attempt = 1; attempt <= 25; attempt += 1) {
    const candidate = attempt === 1 ? base : `${base.slice(0, 74)}-${attempt}`
    const clashes = await collectionsRepository.count(
      scope,
      and(
        eq(collections.slug, candidate),
        excludeId ? ne(collections.id, excludeId) : undefined,
      ),
    )
    if (clashes === 0) {
      return candidate
    }
  }
  return `${base.slice(0, 68)}-${Date.now().toString(36)}`
}

/* -------------------------------------------------------------------------------------------------
 * Reads
 * ---------------------------------------------------------------------------------------------- */

export async function listCollections(
  scope: TenantScope,
): Promise<Array<Collection>> {
  return collectionsRepository.findMany(scope, {
    where: readableCollectionFilter(scope),
    orderBy: [asc(collections.sortOrder), desc(collections.updatedAt)],
  })
}

export async function getCollection(
  scope: TenantScope,
  collectionId: string,
): Promise<Collection | null> {
  return collectionsRepository.findOne(
    scope,
    readableCollection(scope, collectionId),
  )
}

export async function getCollectionBySlug(
  scope: TenantScope,
  slug: string,
): Promise<Collection | null> {
  return collectionsRepository.findOne(
    scope,
    allOf(eq(collections.slug, slug), readableCollectionFilter(scope)),
  )
}

export interface CollectionSummary extends Collection {
  readonly placeCount: number
  readonly visitedCount: number
}

/** Every collection with its counts — the collections index. */
export async function listCollectionsWithCounts(
  scope: TenantScope,
): Promise<Array<CollectionSummary>> {
  const [rows, totals, visited] = await Promise.all([
    listCollections(scope),
    scope.db
      .select({ collectionId: collectionPlaces.collectionId, value: count() })
      .from(collectionPlaces)
      .where(
        tenantFilter(
          scope,
          collectionPlaces,
          inReadableCollection(scope, collectionPlaces.collectionId),
        ),
      )
      .groupBy(collectionPlaces.collectionId),
    scope.db
      .select({ collectionId: collectionPlaces.collectionId, value: count() })
      .from(collectionPlaces)
      .where(
        tenantFilter(
          scope,
          collectionPlaces,
          eq(collectionPlaces.status, 'visited'),
          inReadableCollection(scope, collectionPlaces.collectionId),
        ),
      )
      .groupBy(collectionPlaces.collectionId),
  ])

  const totalBy = new Map(totals.map((row) => [row.collectionId, row.value]))
  const visitedBy = new Map(visited.map((row) => [row.collectionId, row.value]))
  return rows.map((row) => ({
    ...row,
    placeCount: totalBy.get(row.id) ?? 0,
    visitedCount: visitedBy.get(row.id) ?? 0,
  }))
}

export const listCollectionPlacesInput = z.object({
  collectionId: idSchema,
  status: statusSchema.optional(),
  labelIds: z.array(idSchema).min(1).optional(),
  countryCode: countryCodeSchema.optional(),
  search: shortTextSchema.min(1).optional(),
})
export type ListCollectionPlacesInput = z.infer<
  typeof listCollectionPlacesInput
>

export async function listCollectionPlaces(
  scope: TenantScope,
  input: ListCollectionPlacesInput,
): Promise<Array<CollectionPlace>> {
  const options = listCollectionPlacesInput.parse(input)
  // A subquery, not the matching ids lifted into an `IN`: a label on 100 places must not bind 100.
  const labelFilter =
    options.labelIds && options.labelIds.length > 0
      ? exists(
          scope.db
            .select({ present: sql`1` })
            .from(collectionPlaceLabels)
            .where(
              tenantFilter(
                scope,
                collectionPlaceLabels,
                eq(
                  collectionPlaceLabels.collectionPlaceId,
                  collectionPlaces.id,
                ),
                inArray(collectionPlaceLabels.labelId, [...options.labelIds]),
              ),
            ),
        )
      : undefined

  const needle = options.search
    ? `%${options.search.toLowerCase()}%`
    : undefined
  return collectionPlacesRepository.findMany(scope, {
    where: and(
      eq(collectionPlaces.collectionId, options.collectionId),
      inReadableCollection(scope, collectionPlaces.collectionId),
      options.status ? eq(collectionPlaces.status, options.status) : undefined,
      options.countryCode
        ? eq(collectionPlaces.countryCode, options.countryCode)
        : undefined,
      needle
        ? or(
            like(collectionPlaces.name, needle),
            like(collectionPlaces.city, needle),
            like(collectionPlaces.address, needle),
          )
        : undefined,
      labelFilter,
    ),
    orderBy: [asc(collectionPlaces.sortOrder), desc(collectionPlaces.id)],
  })
}

/* -------------------------------------------------------------------------------------------------
 * Paging, pins and one predicate
 * ---------------------------------------------------------------------------------------------- */

/** Places in one page of a collection. */
export const COLLECTION_PAGE_SIZE = 48
/** Most pins one map draws; the note says so when it cuts. */
export const COLLECTION_MAX_PINS = 1000

export const collectionPlaceFilterInput = z.object({
  collectionId: idSchema,
  status: statusSchema.optional(),
  // Any-of, bounded: the predicate is a correlated subquery, so this is its only parameter growth.
  labelIds: z.array(idSchema).max(MAX_LABELS_PER_COLLECTION).optional(),
})
export type CollectionPlaceFilterInput = z.infer<
  typeof collectionPlaceFilterInput
>

/**
 * The one predicate the list, the pins and the counts read. It holds the tenant's collection, the
 * readable check and the narrowing, so the list and the map cannot disagree. Labels are any-of as a
 * correlated `EXISTS`, never a lifted id list.
 */
export function collectionPlaceFilter(
  scope: TenantScope,
  input: CollectionPlaceFilterInput,
): SQL {
  const labelIds = input.labelIds ?? []
  return allOf(
    eq(collectionPlaces.collectionId, input.collectionId),
    inReadableCollection(scope, collectionPlaces.collectionId),
    input.status ? eq(collectionPlaces.status, input.status) : undefined,
    labelIds.length > 0
      ? exists(
          scope.db
            .select({ present: sql`1` })
            .from(collectionPlaceLabels)
            .where(
              tenantFilter(
                scope,
                collectionPlaceLabels,
                eq(
                  collectionPlaceLabels.collectionPlaceId,
                  collectionPlaces.id,
                ),
                inArray(collectionPlaceLabels.labelId, [...labelIds]),
              ),
            ),
        )
      : undefined,
  )
}

export const collectionPlacePageInput = collectionPlaceFilterInput.extend({
  cursor: z.string().min(3).max(100).optional(),
})
export type CollectionPlacePageInput = z.infer<typeof collectionPlacePageInput>

const CURSOR_SEPARATOR = ':'

function encodeCursor(row: Pick<CollectionPlace, 'sortOrder' | 'id'>): string {
  return `${row.sortOrder}${CURSOR_SEPARATOR}${row.id}`
}

function decodeCursor(cursor: string): { sortOrder: number; id: string } {
  const at = cursor.indexOf(CURSOR_SEPARATOR)
  const sortOrder = Number(cursor.slice(0, at))
  const id = cursor.slice(at + 1)
  if (at < 1 || !Number.isInteger(sortOrder) || id === '') {
    throw new z.ZodError([
      {
        code: 'custom',
        path: ['cursor'],
        message: 'Bad cursor.',
        input: cursor,
      },
    ])
  }
  return { sortOrder, id }
}

export interface CollectionPlacePage {
  readonly places: Array<CollectionPlaceWithLabels>
  /** Pass back as `cursor`; `null` once the list is exhausted. */
  readonly next: string | null
}

/** Label ids of at most one page of places, in one statement. */
async function attachLabelIds(
  scope: TenantScope,
  rows: ReadonlyArray<CollectionPlace>,
): Promise<Array<CollectionPlaceWithLabels>> {
  if (rows.length === 0) return []
  const links = await collectionPlaceLabelsAccess.findMany(scope, {
    where: inArray(
      collectionPlaceLabels.collectionPlaceId,
      rows.map((row) => row.id),
    ),
  })
  const byPlace = new Map<string, Array<string>>()
  for (const link of links) {
    const bucket = byPlace.get(link.collectionPlaceId)
    if (bucket) bucket.push(link.labelId)
    else byPlace.set(link.collectionPlaceId, [link.labelId])
  }
  return rows.map((row) => ({ ...row, labelIds: byPlace.get(row.id) ?? [] }))
}

/**
 * One page of a collection's places, by keyset on sort order ascending then id descending. Unlike
 * {@link listCollectionPlaces}, an unknown or unreadable collection is not-found, not empty: the
 * caller pages until told to stop, and must be able to tell "no such list" from "this list is empty".
 */
export async function listCollectionPlacePage(
  scope: TenantScope,
  input: CollectionPlacePageInput,
): Promise<CollectionPlacePage> {
  const options = collectionPlacePageInput.parse(input)
  await requireReadableCollection(scope, options.collectionId)
  const after = options.cursor ? decodeCursor(options.cursor) : null
  const rows = await collectionPlacesRepository.findMany(scope, {
    where: allOf(
      collectionPlaceFilter(scope, options),
      after
        ? and(
            gte(collectionPlaces.sortOrder, after.sortOrder),
            or(
              gt(collectionPlaces.sortOrder, after.sortOrder),
              lt(collectionPlaces.id, after.id),
            ),
          )
        : undefined,
    ),
    orderBy: [asc(collectionPlaces.sortOrder), desc(collectionPlaces.id)],
    limit: COLLECTION_PAGE_SIZE + 1,
  })
  const page = rows.slice(0, COLLECTION_PAGE_SIZE)
  const last = page.at(-1)
  return {
    places: await attachLabelIds(scope, page),
    next:
      rows.length > COLLECTION_PAGE_SIZE && last !== undefined
        ? encodeCursor(last)
        : null,
  }
}

export interface CollectionPin {
  readonly id: string
  readonly name: string
  readonly lat: number
  readonly lng: number
  readonly status: string
}

export interface CollectionPins {
  readonly pins: Array<CollectionPin>
  /** Every match, mapped or not. */
  readonly total: number
  /** Matches with no position. */
  readonly unmapped: number
}

/** The pins of the same matches the page reads: those with a position, in list order, capped. */
export async function listCollectionPins(
  scope: TenantScope,
  input: CollectionPlaceFilterInput,
): Promise<CollectionPins> {
  const options = collectionPlaceFilterInput.parse(input)
  await requireReadableCollection(scope, options.collectionId)
  const where = collectionPlaceFilter(scope, options)
  const unmappedWhere = or(
    isNull(collectionPlaces.lat),
    isNull(collectionPlaces.lng),
  )
  const [pins, total, unmapped] = await Promise.all([
    scope.db
      .select({
        id: collectionPlaces.id,
        name: collectionPlaces.name,
        lat: collectionPlaces.lat,
        lng: collectionPlaces.lng,
        status: collectionPlaces.status,
      })
      .from(collectionPlaces)
      .where(
        tenantFilter(
          scope,
          collectionPlaces,
          where,
          isNotNull(collectionPlaces.lat),
          isNotNull(collectionPlaces.lng),
        ),
      )
      .orderBy(asc(collectionPlaces.sortOrder), desc(collectionPlaces.id))
      .limit(COLLECTION_MAX_PINS),
    collectionPlacesRepository.count(scope, where),
    collectionPlacesRepository.count(scope, allOf(where, unmappedWhere)),
  ])
  return {
    pins: pins.flatMap((pin) =>
      pin.lat === null || pin.lng === null
        ? []
        : [{ ...pin, lat: pin.lat, lng: pin.lng }],
    ),
    total,
    unmapped,
  }
}

export interface CollectionPlaceCounts {
  readonly total: number
  readonly byStatus: Array<{ status: string; value: number }>
}

/** The collection's true size by status, whatever page or filter the screen shows. */
export async function listCollectionPlaceCounts(
  scope: TenantScope,
  collectionId: string,
): Promise<CollectionPlaceCounts> {
  const rows = await scope.db
    .select({ status: collectionPlaces.status, value: count() })
    .from(collectionPlaces)
    .where(
      tenantFilter(
        scope,
        collectionPlaces,
        eq(collectionPlaces.collectionId, collectionId),
        inReadableCollection(scope, collectionPlaces.collectionId),
      ),
    )
    .groupBy(collectionPlaces.status)
  const by = new Map(rows.map((row) => [row.status, row.value]))
  return {
    total: rows.reduce((sum, row) => sum + row.value, 0),
    byStatus: COLLECTION_PLACE_STATUSES.map((status) => ({
      status,
      value: by.get(status) ?? 0,
    })),
  }
}

/** How many places carry each label of the collection, whatever page or filter the screen shows. */
export async function listLabelPlaceCounts(
  scope: TenantScope,
  collectionId: string,
): Promise<Map<string, number>> {
  const rows = await scope.db
    .select({ labelId: collectionPlaceLabels.labelId, value: count() })
    .from(collectionPlaceLabels)
    .where(
      tenantFilter(
        scope,
        collectionPlaceLabels,
        inArray(
          collectionPlaceLabels.labelId,
          scope.db
            .select({ id: collectionLabels.id })
            .from(collectionLabels)
            .where(
              tenantFilter(
                scope,
                collectionLabels,
                eq(collectionLabels.collectionId, collectionId),
                inReadableCollection(scope, collectionLabels.collectionId),
              ),
            ),
        ),
      ),
    )
    .groupBy(collectionPlaceLabels.labelId)
  return new Map(rows.map((row) => [row.labelId, row.value]))
}

export async function listLabels(
  scope: TenantScope,
  collectionId: string,
): Promise<Array<CollectionLabel>> {
  return collectionLabelsRepository.findMany(scope, {
    where: allOf(
      eq(collectionLabels.collectionId, collectionId),
      inReadableCollection(scope, collectionLabels.collectionId),
    ),
    orderBy: [asc(collectionLabels.sortOrder), asc(collectionLabels.name)],
  })
}

export interface CollectionPlaceWithLabels extends CollectionPlace {
  readonly labelIds: ReadonlyArray<string>
}

/** Places of a collection with their label ids attached — the collection detail grid. */
export async function listCollectionPlacesWithLabels(
  scope: TenantScope,
  collectionId: string,
): Promise<Array<CollectionPlaceWithLabels>> {
  const rows = await listCollectionPlaces(scope, { collectionId })
  if (rows.length === 0) {
    return []
  }
  const links: Array<{ collectionPlaceId: string; labelId: string }> = []
  for (const ids of chunked(rows.map((row) => row.id))) {
    links.push(
      ...(await collectionPlaceLabelsAccess.findMany(scope, {
        where: inArray(collectionPlaceLabels.collectionPlaceId, ids),
      })),
    )
  }
  const byPlace = new Map<string, Array<string>>()
  for (const link of links) {
    const bucket = byPlace.get(link.collectionPlaceId)
    if (bucket) {
      bucket.push(link.labelId)
    } else {
      byPlace.set(link.collectionPlaceId, [link.labelId])
    }
  }
  return rows.map((row) => ({ ...row, labelIds: byPlace.get(row.id) ?? [] }))
}

/** One saved place the caller may read, with its label ids; `null` for anything else. */
export async function getCollectionPlace(
  scope: TenantScope,
  collectionPlaceId: string,
): Promise<CollectionPlaceWithLabels | null> {
  const place = await collectionPlacesRepository.findOne(
    scope,
    readablePlace(scope, collectionPlaceId),
  )
  if (!place) {
    return null
  }
  const links = await collectionPlaceLabelsAccess.findMany(scope, {
    where: eq(collectionPlaceLabels.collectionPlaceId, place.id),
  })
  return { ...place, labelIds: links.map((link) => link.labelId) }
}

/** The most ids one `IN` list carries: the tenant and readable predicates bind their own parameters too. */
const READ_CHUNK = 80

function chunked<T>(
  items: ReadonlyArray<T>,
  size = READ_CHUNK,
): Array<Array<T>> {
  const chunks: Array<Array<T>> = []
  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size))
  }
  return chunks
}

/** Where a saved place came from, as far as the caller may be told. */
export interface CollectionPlaceProvenance {
  /** `null` when the trip is gone or the caller cannot read it: a private trip's name stays private. */
  readonly tripName: string | null
  readonly tripStartDate: string | null
}

/**
 * The provenance of saved places, by id. A place that was not saved from a trip has `null`; one that
 * was has the trip's name and start date only when the caller may read that trip
 * ({@link readableTrips}), and `{ tripName: null, tripStartDate: null }` otherwise (a deleted trip
 * clears `source_trip_id`, and `source` still says the place came from a trip).
 */
export async function listCollectionPlaceProvenance(
  scope: TenantScope,
  rows: ReadonlyArray<Pick<CollectionPlace, 'id' | 'source' | 'sourceTripId'>>,
): Promise<Map<string, CollectionPlaceProvenance | null>> {
  const tripIds = [
    ...new Set(
      rows.flatMap((row) =>
        row.sourceTripId === null ? [] : [row.sourceTripId],
      ),
    ),
  ]
  const known = new Map<string, CollectionPlaceProvenance>()
  for (const ids of chunked(tripIds, 40)) {
    const found = await readableTrips(scope).findMany({
      where: inArray(trips.id, ids),
    })
    for (const trip of found) {
      known.set(trip.id, {
        tripName: trip.title,
        tripStartDate: trip.startDate ?? null,
      })
    }
  }
  const unknown: CollectionPlaceProvenance = {
    tripName: null,
    tripStartDate: null,
  }
  return new Map(
    rows.map((row) => {
      if (row.sourceTripId === null) {
        return [row.id, row.source === 'collection' ? unknown : null]
      }
      return [row.id, known.get(row.sourceTripId) ?? unknown]
    }),
  )
}

/* -------------------------------------------------------------------------------------------------
 * Writes
 * ---------------------------------------------------------------------------------------------- */

/**
 * A collection nobody can read or delete: not shared with the workspace, and its owner holds no
 * `member` row. The first half is the exact negation of the read rule's workspace half, so the quota
 * exemption cannot drift from it.
 */
function strandedCollectionFilter(scope: TenantScope): SQL {
  return allOf(
    not(sharedWithWorkspace()),
    not(stillInWorkspace(scope, collections.ownerUserId)),
  )
}

/**
 * The number the collections quota is enforced against, and the one the admin meter reports. It
 * counts what the workspace holds, not what the caller can read, less the stranded collections.
 */
export function countCollectionsAgainstPlan(
  scope: TenantScope,
): Promise<number> {
  return collectionsRepository.count(
    scope,
    not(strandedCollectionFilter(scope)),
  )
}

export async function createCollection(
  scope: TenantScope,
  input: CreateCollectionInput,
): Promise<Collection> {
  const values = createCollectionInput.parse(input)
  await assertQuota(
    scope,
    'collections',
    await countCollectionsAgainstPlan(scope),
  )
  const slug = await reserveSlug(scope, values.slug ?? values.name)
  return collectionsRepository.insert(scope, {
    ...values,
    slug,
    ownerUserId: scope.ctx.userId,
  })
}

export function canManageCollection(
  scope: TenantScope,
  collection: Collection,
): boolean {
  return (
    collection.ownerUserId === scope.ctx.userId ||
    hasAtLeastRole(scope.ctx, 'admin')
  )
}

export async function requireOwnedCollection(
  scope: TenantScope,
  collectionId: string,
): Promise<Collection> {
  const collection = await requireReadableCollection(scope, collectionId)
  if (!canManageCollection(scope, collection)) {
    throw new ForbiddenError('manage this collection', ['owner', 'admin'])
  }
  return collection
}

export async function collectionDeleteSummary(
  scope: TenantScope,
  collectionId: string,
) {
  const collection = await requireOwnedCollection(scope, collectionId)
  const [placeTotal, labels] = await Promise.all([
    collectionPlacesRepository.count(
      scope,
      eq(collectionPlaces.collectionId, collectionId),
    ),
    collectionLabelsRepository.count(
      scope,
      eq(collectionLabels.collectionId, collectionId),
    ),
  ])
  return {
    name: collection.name,
    places: placeTotal,
    labels,
    requiresName: placeTotal > 0,
  }
}

export async function updateCollection(
  scope: TenantScope,
  collectionId: string,
  input: UpdateCollectionInput,
): Promise<Collection> {
  const values = definedOnly(updateCollectionInput.parse(input))
  const existing = await requireOwnedCollection(scope, collectionId)
  const slug =
    values.slug === undefined || values.slug === existing.slug
      ? undefined
      : await reserveSlug(scope, values.slug, collectionId)
  const [updated] = await collectionsRepository.updateWhere(
    scope,
    readableCollection(scope, collectionId),
    { ...values, ...(slug === undefined ? {} : { slug }) },
  )
  if (!updated) {
    throw new NotFoundError('collection', collectionId)
  }
  return updated
}

export interface CollectionSharingSummary {
  readonly visibility: CollectionSharing
  readonly isOwner: boolean
  /** Places in the collection saved by somebody other than its owner. */
  readonly othersPlaces: number
}

export async function collectionSharingSummary(
  scope: TenantScope,
  collectionId: string,
): Promise<CollectionSharingSummary> {
  const collection = await requireReadableCollection(scope, collectionId)
  const othersPlaces = await collectionPlacesRepository.count(
    scope,
    allOf(
      eq(collectionPlaces.collectionId, collectionId),
      ne(collectionPlaces.savedBy, collection.ownerUserId),
      inReadableCollection(scope, collectionPlaces.collectionId),
    ),
  )
  return {
    visibility: sharingOf(collection.visibility),
    isOwner: collection.ownerUserId === scope.ctx.userId,
    othersPlaces,
  }
}

/**
 * The only writer of a collection's audience, and the owner's alone: an admin who could make a
 * departed owner's collection private would make it unreadable by everyone. Nothing is deleted.
 * `from` is the stored value before the write, for the audit trail.
 */
export async function setCollectionSharing(
  scope: TenantScope,
  input: SetCollectionSharingInput,
): Promise<{ readonly from: string; readonly to: CollectionSharing }> {
  const { collectionId, visibility } = setCollectionSharingInput.parse(input)
  const collection = await requireReadableCollection(scope, collectionId)
  if (collection.ownerUserId !== scope.ctx.userId) {
    throw new ForbiddenError('change who can see this collection', ['owner'])
  }
  await collectionsRepository.updateWhere(
    scope,
    allOf(
      eq(collections.id, collectionId),
      eq(collections.ownerUserId, scope.ctx.userId),
    ),
    { visibility },
  )
  return { from: collection.visibility, to: visibility }
}

export async function deleteCollection(
  scope: TenantScope,
  collectionId: string,
): Promise<void> {
  await requireOwnedCollection(scope, collectionId)
  const removed = await collectionsRepository.removeWhere(
    scope,
    readableCollection(scope, collectionId),
  )
  if (!removed) {
    throw new NotFoundError('collection', collectionId)
  }
}

export async function deleteCollectionConfirmed(
  scope: TenantScope,
  collectionId: string,
  confirmName?: string,
): Promise<void> {
  await requireOwnedCollection(scope, collectionId)
  const savedPlace = scope.db
    .select({ id: collectionPlaces.id })
    .from(collectionPlaces)
    .where(
      tenantFilter(
        scope,
        collectionPlaces,
        eq(collectionPlaces.collectionId, collectionId),
      ),
    )
    .limit(1)
  const removed = await collectionsRepository.removeWhere(
    scope,
    allOf(
      readableCollection(scope, collectionId),
      or(
        confirmName === undefined
          ? undefined
          : eq(collections.name, confirmName),
        notExists(savedPlace),
      ),
    ),
  )
  z.literal(true).parse(removed > 0)
}

export async function addCollectionPlace(
  scope: TenantScope,
  input: AddCollectionPlaceInput,
): Promise<CollectionPlace> {
  const values = addCollectionPlaceInput.parse(input)
  await requireReadableCollection(scope, values.collectionId)
  if (values.categoryId) {
    await categoriesRepository.requireById(scope, values.categoryId)
  }
  // Once, before the write: the number a saved place counts against is one for trips and collections.
  await assertSavedPlaceQuota(scope, 1)
  return collectionPlacesRepository.insert(scope, {
    ...values,
    savedBy: scope.ctx.userId,
    sortOrder:
      values.sortOrder ??
      (await nextCollectionPlaceSortOrder(scope, values.collectionId)),
  })
}

/** One past the highest `sort_order` in the collection, so saves append rather than pile up. */
async function nextCollectionPlaceSortOrder(
  scope: TenantScope,
  collectionId: string,
): Promise<number> {
  const rows = await collectionPlacesRepository.findMany(scope, {
    where: allOf(
      eq(collectionPlaces.collectionId, collectionId),
      inReadableCollection(scope, collectionPlaces.collectionId),
    ),
    orderBy: [desc(collectionPlaces.sortOrder)],
    limit: 1,
  })
  return (rows.at(0)?.sortOrder ?? -1) + 1
}

/* -------------------------------------------------------------------------------------------------
 * Copying places into a collection
 *
 * One rule decides whether two saved places are the same place (`#/lib/collections/dedupe`) and one
 * writer serves every entry point: from a trip, and from another collection. Every copy resolves
 * what it reads and what it writes inside the caller's scope before it counts, asserts the `places`
 * quota **once** with the number of rows really going in, and writes them in one batch, so a copy is
 * all or nothing.
 * ---------------------------------------------------------------------------------------------- */

/** What a bulk copy reports; a skipped place was already there, which is not an error. */
export interface CopyResult {
  readonly added: number
  readonly skipped: number
}

type NewCollectionPlace = typeof collectionPlaces.$inferInsert

/** The descriptive part of a row to insert; the writer stamps the rest. */
type PlaceDraft = Omit<
  NewCollectionPlace,
  'id' | 'organizationId' | 'collectionId' | 'savedBy' | 'sortOrder'
>

/** A row of the target that a candidate might duplicate. */
interface ExistingPlace extends PlaceIdentity {
  readonly id: string
}

/** Candidates per prefilter statement: each binds up to two `IN` values plus about nine fixed ones. */
const PREFILTER_CHUNK = 25

/** Rows the name and position prefilter reads; the cut is the same in every chunk. */
const PREFILTER_LIMIT = 500

const latCell = sql<number>`cast(round(${collectionPlaces.lat} * 10000) as integer)`
const lngCell = sql<number>`cast(round(${collectionPlaces.lng} * 10000) as integer)`

const existingColumns = {
  id: collectionPlaces.id,
  collectionId: collectionPlaces.collectionId,
  name: collectionPlaces.name,
  lat: collectionPlaces.lat,
  lng: collectionPlaces.lng,
  city: collectionPlaces.city,
  countryCode: collectionPlaces.countryCode,
  sourcePlaceId: collectionPlaces.sourcePlaceId,
}

/** The ids of `candidates` that carry a place-source id, without repeats. */
function sourceIdsOf(candidates: ReadonlyArray<PlaceIdentity>): Array<string> {
  return [
    ...new Set(
      candidates.flatMap((candidate) =>
        candidate.sourcePlaceId === null ? [] : [candidate.sourcePlaceId],
      ),
    ),
  ]
}

/** The `WHERE` a prefilter over a set of collections shares: tenant, collection(s), readable. */
function prefilterBase(
  scope: TenantScope,
  collectionIds: ReadonlyArray<string>,
  ...extra: ReadonlyArray<SQL | undefined>
): SQL {
  return tenantFilter(
    scope,
    collectionPlaces,
    inArray(collectionPlaces.collectionId, [...collectionIds]),
    inReadableCollection(scope, collectionPlaces.collectionId),
    ...extra,
  )
}

/** The statements that narrow a chunk of candidates to the rows of `collectionIds` that may match. */
function prefilterQueries(
  scope: TenantScope,
  collectionIds: ReadonlyArray<string>,
  chunk: ReadonlyArray<PlaceIdentity>,
) {
  const queries: Array<PromiseLike<Array<ExistingPlace>>> = []
  const positioned = chunk.filter(
    (candidate) => candidate.lat !== null && candidate.lng !== null,
  )
  const matches: Array<SQL> = []
  if (positioned.length > 0) {
    matches.push(
      allOf(
        inArray(latCell, [
          ...new Set(positioned.map((place) => positionCell(place.lat!))),
        ]),
        inArray(lngCell, [
          ...new Set(positioned.map((place) => positionCell(place.lng!))),
        ]),
      ),
    )
  }
  if (positioned.length < chunk.length) {
    matches.push(isNull(collectionPlaces.lat))
  }
  const [firstMatch, ...otherMatches] = matches
  if (firstMatch !== undefined) {
    queries.push(
      scope.db
        .select(existingColumns)
        .from(collectionPlaces)
        .where(
          prefilterBase(
            scope,
            collectionIds,
            anyOf(firstMatch, ...otherMatches),
          ),
        )
        .orderBy(asc(collectionPlaces.id))
        .limit(PREFILTER_LIMIT),
    )
  }
  const sourceIds = sourceIdsOf(chunk)
  if (sourceIds.length > 0) {
    // Its own statement with no `LIMIT`: a copy of the same place is always recognised.
    queries.push(
      scope.db
        .select(existingColumns)
        .from(collectionPlaces)
        .where(
          prefilterBase(
            scope,
            collectionIds,
            inArray(collectionPlaces.sourcePlaceId, sourceIds),
          ),
        ),
    )
  }
  return queries
}

/**
 * The rows of `collectionId` that a candidate might duplicate: a SQL prefilter on the rounded
 * position, the place-source id or a missing position, never a read of the whole collection. The
 * decision is the caller's, in {@link placesToAdd}.
 */
async function findPossibleDuplicates(
  scope: TenantScope,
  collectionIds: ReadonlyArray<string>,
  candidates: ReadonlyArray<PlaceIdentity>,
): Promise<Array<ExistingPlace & { readonly collectionId: string }>> {
  const found = new Map<
    string,
    ExistingPlace & { readonly collectionId: string }
  >()
  for (const chunk of chunked(candidates, PREFILTER_CHUNK)) {
    for (const query of prefilterQueries(scope, collectionIds, chunk)) {
      for (const row of await query) {
        found.set(row.id, row as ExistingPlace & { collectionId: string })
      }
    }
  }
  return [...found.values()]
}

/** The same lookup for the rows of one collection, with the collection id left off. */
async function existingPlacesOf(
  scope: TenantScope,
  collectionId: string,
  candidates: ReadonlyArray<PlaceIdentity>,
): Promise<Array<ExistingPlace>> {
  const found = new Map<string, ExistingPlace>()
  for (const chunk of chunked(candidates, PREFILTER_CHUNK)) {
    for (const query of prefilterQueries(scope, [collectionId], chunk)) {
      for (const row of await query) {
        found.set(row.id, row)
      }
    }
  }
  return [...found.values()]
}

interface PlannedInsert {
  readonly collectionId: string
  readonly drafts: ReadonlyArray<PlaceDraft>
  readonly skipped: number
}

/** What a copy of `drafts` into `collectionId` would add, by the one duplicate rule. */
async function planInsert(
  scope: TenantScope,
  collectionId: string,
  drafts: ReadonlyArray<PlaceDraft & PlaceIdentity>,
): Promise<PlannedInsert> {
  const existing = await existingPlacesOf(scope, collectionId, drafts)
  const { add, skipped } = placesToAdd(drafts, existing)
  return { collectionId, drafts: add, skipped }
}

/** Statements that insert `plans` as new rows of the caller, appended after each collection's last. */
async function insertStatements(
  scope: TenantScope,
  plans: ReadonlyArray<PlannedInsert>,
): Promise<{ statements: Array<BatchStatement>; ids: Array<string> }> {
  const size = chunkFor(boundParametersPerRow(collectionPlaces))
  const statements: Array<BatchStatement> = []
  const ids: Array<string> = []
  for (const plan of plans) {
    const first = await nextCollectionPlaceSortOrder(scope, plan.collectionId)
    const rows: Array<NewCollectionPlace> = plan.drafts.map((draft, index) => {
      const id = newId()
      ids.push(id)
      return {
        ...draft,
        id,
        organizationId: scope.ctx.organizationId,
        collectionId: plan.collectionId,
        savedBy: scope.ctx.userId,
        sortOrder: first + index,
      }
    })
    for (const rowsOfStatement of chunked(rows, size)) {
      statements.push(scope.db.insert(collectionPlaces).values(rowsOfStatement))
    }
  }
  return { statements, ids }
}

/**
 * Writes the plans in one batch after one quota assertion over the rows really going in. Nothing is
 * asserted or written when nothing would be inserted, so a workspace over its ceiling can still copy
 * only duplicates and get `{ added: 0 }`.
 */
async function writePlans(
  scope: TenantScope,
  plans: ReadonlyArray<PlannedInsert>,
): Promise<{ result: CopyResult; ids: Array<string> }> {
  const added = plans.reduce((total, plan) => total + plan.drafts.length, 0)
  const skipped = plans.reduce((total, plan) => total + plan.skipped, 0)
  if (added === 0) {
    return { result: { added: 0, skipped }, ids: [] }
  }
  await assertSavedPlaceQuota(scope, added)
  const { statements, ids } = await insertStatements(
    scope,
    plans.filter((plan) => plan.drafts.length > 0),
  )
  await runBatch(scope, statements)
  return { result: { added, skipped }, ids }
}

/** A trip place as the row of a collection; free text stays out when it would leave a private trip. */
function draftFromTripPlace(
  place: Place,
  withFreeText: boolean,
): PlaceDraft & PlaceIdentity {
  return {
    categoryId: place.categoryId,
    name: place.name,
    description: withFreeText ? place.description : null,
    notes: withFreeText ? place.notes : null,
    lat: place.lat,
    lng: place.lng,
    address: place.address,
    city: place.city,
    countryCode: place.countryCode,
    website: place.website,
    phone: place.phone,
    imageUrl: place.imageUrl,
    priceMinor: place.priceMinor,
    currency: place.currency,
    status: place.isVisited ? 'visited' : 'idea',
    source: 'collection',
    externalId: place.externalId,
    sourceTripId: place.tripId,
    sourcePlaceId: place.id,
  }
}

/** A saved place as the row of another collection: every descriptive column, provenance unchanged. */
function draftFromSavedPlace(
  place: CollectionPlace,
): PlaceDraft & PlaceIdentity {
  return {
    categoryId: place.categoryId,
    name: place.name,
    description: place.description,
    notes: place.notes,
    lat: place.lat,
    lng: place.lng,
    address: place.address,
    city: place.city,
    countryCode: place.countryCode,
    website: place.website,
    phone: place.phone,
    imageUrl: place.imageUrl,
    priceMinor: place.priceMinor,
    currency: place.currency,
    status: place.status,
    source: place.source,
    externalId: place.externalId,
    sourceTripId: place.sourceTripId,
    sourcePlaceId: place.sourcePlaceId,
  }
}

/** Whether a collection is shown to the whole workspace, which is where a private trip's text must not go. */
function collectionIsShared(collection: Collection): boolean {
  return (WORKSPACE_AUDIENCES as ReadonlyArray<string>).includes(
    collection.visibility,
  )
}

/** A trip is visible to the whole workspace only when it is `organization`: a stored `public` is not. */
export function tripIsVisibleToWorkspace(trip: Pick<Trip, 'visibility'>) {
  return trip.visibility === 'organization'
}

export const saveTripPlacesInput = z.strictObject({
  collectionId: idSchema,
  /** When given, every place must belong to this trip. */
  tripId: idSchema.optional(),
  placeIds: z.array(idSchema).min(1).max(MAX_BULK_PLACES),
})
export type SaveTripPlacesInput = z.infer<typeof saveTripPlacesInput>

/** The trip places `ids` names, or `NotFoundError` for any that is missing or foreign to the tenant. */
async function requireTripPlaces(
  scope: TenantScope,
  ids: ReadonlyArray<string>,
): Promise<Array<Place>> {
  const found = new Map<string, Place>()
  for (const chunk of chunked(ids)) {
    for (const place of await placesRepository.findMany(scope, {
      where: inArray(places.id, chunk),
    })) {
      found.set(place.id, place)
    }
  }
  return ids.map((id) => {
    const place = found.get(id)
    if (place === undefined) {
      throw new NotFoundError('place', id)
    }
    return place
  })
}

async function saveTripPlaces(
  scope: TenantScope,
  input: SaveTripPlacesInput,
): Promise<{ result: CopyResult; ids: Array<string> }> {
  const values = saveTripPlacesInput.parse(input)
  const placeIds = [...new Set(values.placeIds)]
  const collection = await requireReadableCollection(scope, values.collectionId)
  const tripPlaces = await requireTripPlaces(scope, placeIds)

  // Each place's own trip is resolved, whatever the caller says: a place of a trip the caller
  // cannot read is not found, and nothing is counted or written.
  const tripIds = [...new Set(tripPlaces.map((place) => place.tripId))]
  const visibleTrips = new Map<string, boolean>()
  for (const tripId of tripIds) {
    if (values.tripId !== undefined && tripId !== values.tripId) {
      throw new NotFoundError(
        'place',
        tripPlaces.find((p) => p.tripId === tripId)!.id,
      )
    }
    visibleTrips.set(
      tripId,
      tripIsVisibleToWorkspace(await requireTrip(scope, tripId)),
    )
  }

  const shared = collectionIsShared(collection)
  const drafts = tripPlaces.map((place) =>
    draftFromTripPlace(
      place,
      !shared || visibleTrips.get(place.tripId) === true,
    ),
  )
  const plan = await planInsert(scope, collection.id, drafts)
  return writePlans(scope, [plan])
}

/**
 * Copies places of trips into a collection, keeping their provenance. Each place's trip is resolved
 * and required here, so a place of a private trip the caller is not on cannot be read, by id or
 * otherwise, and a place already in the collection (by the duplicate rule) is reported as skipped.
 */
export async function saveTripPlacesToCollection(
  scope: TenantScope,
  input: SaveTripPlacesInput,
): Promise<CopyResult> {
  return (await saveTripPlaces(scope, input)).result
}

/**
 * One trip place into a collection: {@link saveTripPlacesToCollection} with one id. A place the
 * collection already holds is not added again; the row that holds it is returned.
 */
export async function saveTripPlaceToCollection(
  scope: TenantScope,
  input: { readonly collectionId: string; readonly placeId: string },
): Promise<CollectionPlace> {
  const collectionId = idSchema.parse(input.collectionId)
  const placeId = idSchema.parse(input.placeId)
  const { result, ids } = await saveTripPlaces(scope, {
    collectionId,
    placeIds: [placeId],
  })
  const [id] = ids
  if (result.added === 1 && id !== undefined) {
    const saved = await collectionPlacesRepository.findOne(
      scope,
      readablePlace(scope, id),
    )
    if (saved !== null) {
      return saved
    }
    throw new NotFoundError('collection place', id)
  }
  const [place] = await requireTripPlaces(scope, [placeId])
  const [candidate] = [draftFromTripPlace(place!, true)]
  const existing = (
    await existingPlacesOf(scope, collectionId, [candidate!])
  ).find((row) => isSamePlace(candidate!, row))
  const held =
    existing === undefined
      ? null
      : await collectionPlacesRepository.findOne(
          scope,
          readablePlace(scope, existing.id),
        )
  if (held === null) {
    throw new NotFoundError('collection place', placeId)
  }
  return held
}

export const copyPlacesInput = z
  .strictObject({
    fromIds: z.array(idSchema).min(1).max(MAX_BULK_PLACES),
    toCollectionIds: z.array(idSchema).min(1).max(MAX_COPY_TARGETS),
  })
  .superRefine((value, ctx) => {
    const rows =
      new Set(value.fromIds).size * new Set(value.toCollectionIds).size
    if (rows > MAX_COPY_ROWS) {
      ctx.addIssue({
        code: 'custom',
        message: `A copy writes at most ${MAX_COPY_ROWS} rows at once.`,
        path: ['toCollectionIds'],
      })
    }
  })
export type CopyPlacesInput = z.infer<typeof copyPlacesInput>

/** The saved places `ids` names, readable by the caller, or `NotFoundError` for any that is not. */
async function requireSavedPlaces(
  scope: TenantScope,
  ids: ReadonlyArray<string>,
): Promise<Array<CollectionPlace>> {
  const found = new Map<string, CollectionPlace>()
  for (const chunk of chunked(ids)) {
    for (const place of await collectionPlacesRepository.findMany(scope, {
      where: allOf(
        inArray(collectionPlaces.id, chunk),
        inReadableCollection(scope, collectionPlaces.collectionId),
      ),
    })) {
      found.set(place.id, place)
    }
  }
  return ids.map((id) => {
    const place = found.get(id)
    if (place === undefined) {
      throw new NotFoundError('collection place', id)
    }
    return place
  })
}

/**
 * Copies saved places into other collections the caller can read. Every source and every target is
 * resolved in the caller's scope before anything is counted or written; `ids x targets` is capped
 * here as well as at the boundary, so no caller can exceed it. The result is summed over the targets.
 */
export async function copyPlacesToCollections(
  scope: TenantScope,
  input: CopyPlacesInput,
): Promise<CopyResult> {
  const values = copyPlacesInput.parse(input)
  const fromIds = [...new Set(values.fromIds)]
  const toIds = [...new Set(values.toCollectionIds)]
  const sources = await requireSavedPlaces(scope, fromIds)
  const targets: Array<Collection> = []
  for (const id of toIds) {
    targets.push(await requireReadableCollection(scope, id))
  }

  const drafts = sources.map((place) => draftFromSavedPlace(place))
  const plans: Array<PlannedInsert> = []
  for (const target of targets) {
    plans.push(await planInsert(scope, target.id, drafts))
  }
  return (await writePlans(scope, plans)).result
}

/** The trips the caller may read, for the "add from a trip" dialog. */
export interface TripOption {
  readonly id: string
  readonly title: string
  readonly startDate: string | null
  readonly placeCount: number
  /** Whether the trip is visible to the whole workspace (a copy then keeps its free text). */
  readonly visibleToWorkspace: boolean
}

/** At most this many trips are offered. */
export const MAX_TRIP_OPTIONS = 100

/** Trips the caller may read, newest first, each with its place count (a grouped aggregate, not an `IN`). */
export async function listTripOptions(
  scope: TenantScope,
): Promise<Array<TripOption>> {
  const [rows, counts] = await Promise.all([
    readableTrips(scope).findMany({
      orderBy: [desc(trips.createdAt), desc(trips.id)],
      limit: MAX_TRIP_OPTIONS,
    }),
    scope.db
      .select({ tripId: places.tripId, value: count() })
      .from(places)
      .where(tenantFilter(scope, places))
      .groupBy(places.tripId),
  ])
  const countBy = new Map(counts.map((row) => [row.tripId, row.value]))
  return rows.map((trip) => ({
    id: trip.id,
    title: trip.title,
    startDate: trip.startDate ?? null,
    placeCount: countBy.get(trip.id) ?? 0,
    visibleToWorkspace: tripIsVisibleToWorkspace(trip),
  }))
}

/** One place of a trip, as the dialog lists it. */
export interface TripPlaceForSaving {
  readonly id: string
  readonly name: string
  readonly city: string | null
  readonly countryCode: string | null
  readonly address: string | null
  /** The collection already holds it, by the duplicate rule. */
  readonly alreadySaved: boolean
}

/** At most this many places of one trip are offered. */
export const MAX_TRIP_PLACES_LISTED = 500

export interface TripPlacesForSaving {
  readonly tripTitle: string
  readonly visibleToWorkspace: boolean
  readonly places: ReadonlyArray<TripPlaceForSaving>
}

/**
 * The places of a trip with the ones `collectionId` already holds marked. It resolves the readable
 * collection and then the trip itself, before any lookup, so a mark never reveals what a collection
 * the caller cannot read holds.
 */
export async function listTripPlacesForSaving(
  scope: TenantScope,
  input: { readonly collectionId: string; readonly tripId: string },
): Promise<TripPlacesForSaving> {
  const collection = await requireReadableCollection(
    scope,
    idSchema.parse(input.collectionId),
  )
  const trip = await requireTrip(scope, idSchema.parse(input.tripId))
  const rows = await placesRepository.findMany(scope, {
    where: eq(places.tripId, trip.id),
    orderBy: [asc(places.sortOrder), asc(places.id)],
    limit: MAX_TRIP_PLACES_LISTED,
  })
  const candidates = rows.map((row) => draftFromTripPlace(row, true))
  const existing = await existingPlacesOf(scope, collection.id, candidates)
  const held = new Set(existing.flatMap((row) => placeDuplicateKeys(row)))
  return {
    tripTitle: trip.title,
    visibleToWorkspace: tripIsVisibleToWorkspace(trip),
    places: rows.map((row, index) => ({
      id: row.id,
      name: row.name,
      city: row.city,
      countryCode: row.countryCode,
      address: row.address,
      alreadySaved: placeDuplicateKeys(candidates[index]!).some((key) =>
        held.has(key),
      ),
    })),
  }
}

/** One collection a saved place could be saved to. */
export interface PlaceListOption {
  readonly id: string
  readonly name: string
  readonly colour: string | null
  /** The collection already holds the place, by the duplicate rule. */
  readonly alreadyIn: boolean
}

/** At most this many collections are offered. */
export const MAX_PLACE_LISTS = 50

export interface PlaceLists {
  /** The collection the place is in; it is not among `collections`. */
  readonly currentCollectionId: string
  readonly collections: ReadonlyArray<PlaceListOption>
}

/**
 * The collections the caller can read, with the ones that already hold `collectionPlaceId` marked.
 * The source place is resolved through the readable predicate here, so a place of a collection the
 * caller cannot read is not found; no collection's places are read in full.
 */
export async function listPlaceLists(
  scope: TenantScope,
  collectionPlaceId: string,
): Promise<PlaceLists> {
  const source = await collectionPlacesRepository.findOne(
    scope,
    readablePlace(scope, idSchema.parse(collectionPlaceId)),
  )
  if (source === null) {
    throw new NotFoundError('collection place', collectionPlaceId)
  }
  const readable = (await listCollections(scope))
    .filter((collection) => collection.id !== source.collectionId)
    .slice(0, MAX_PLACE_LISTS)
  const candidate = draftFromSavedPlace(source)
  const found = await findPossibleDuplicates(
    scope,
    readable.map((collection) => collection.id),
    [candidate],
  )
  const holding = new Set(
    found
      .filter((row) => isSamePlace(candidate, row))
      .map((row) => row.collectionId),
  )
  return {
    currentCollectionId: source.collectionId,
    collections: readable.map((collection) => ({
      id: collection.id,
      name: collection.name,
      colour: collection.colour,
      alreadyIn: holding.has(collection.id),
    })),
  }
}

export async function updateCollectionPlace(
  scope: TenantScope,
  collectionPlaceId: string,
  input: UpdateCollectionPlaceInput,
): Promise<CollectionPlace> {
  const values = definedOnly(updateCollectionPlaceInput.parse(input))
  if (values.categoryId) {
    await categoriesRepository.requireById(scope, values.categoryId)
  }
  return updateReadablePlace(scope, collectionPlaceId, values)
}

async function updateReadablePlace(
  scope: TenantScope,
  collectionPlaceId: string,
  patch: Parameters<typeof collectionPlacesRepository.updateWhere>[2],
): Promise<CollectionPlace> {
  const [updated] = await collectionPlacesRepository.updateWhere(
    scope,
    readablePlace(scope, collectionPlaceId),
    patch,
  )
  if (!updated) {
    throw new NotFoundError('collection place', collectionPlaceId)
  }
  return updated
}

export async function setCollectionPlaceStatus(
  scope: TenantScope,
  collectionPlaceId: string,
  status: (typeof COLLECTION_PLACE_STATUSES)[number],
): Promise<CollectionPlace> {
  return updateReadablePlace(scope, collectionPlaceId, {
    status: statusSchema.parse(status),
  })
}

export async function deleteCollectionPlace(
  scope: TenantScope,
  collectionPlaceId: string,
): Promise<void> {
  const place = await collectionPlacesRepository.findOne(
    scope,
    readablePlace(scope, collectionPlaceId),
  )
  if (!place) {
    throw new NotFoundError('collection place', collectionPlaceId)
  }
  // The guard lives here, so no caller can skip it: the owner or an admin removes, nobody else.
  await requireOwnedCollection(scope, place.collectionId)
  const removed = await collectionPlacesRepository.removeWhere(
    scope,
    readablePlace(scope, collectionPlaceId),
  )
  if (!removed) {
    throw new NotFoundError('collection place', collectionPlaceId)
  }
}

/* -------------------------------------------------------------------------------------------------
 * Bulk writers (08-S9e)
 *
 * Each one resolves every id inside the caller's scope first (an unknown, foreign or unreadable id
 * makes the whole call a `NotFoundError`), then submits chunked statements as ONE batch, so it
 * changes every selected place or none. The tenant helpers execute at once and cannot go in a
 * batch, so these use un-awaited builders, and every UPDATE and DELETE carries the tenant and the
 * readable predicates in its own WHERE: a collection that went private between the lookup and the
 * write must not take the write.
 * ---------------------------------------------------------------------------------------------- */

/** Ids per batched UPDATE or DELETE: the chunk, the organisation and the readable predicate stay under 100. */
export const BULK_WRITE_CHUNK = 80

const bulkIdsSchema = z
  .array(idSchema)
  .min(1)
  .max(MAX_BULK_PLACES)
  .transform((ids) => [...new Set(ids)])

export const setPlacesStatusInput = z.strictObject({
  ids: bulkIdsSchema,
  status: statusSchema,
})
export type SetPlacesStatusInput = z.input<typeof setPlacesStatusInput>

/** Sets the status of every named place, or of none. Returns how many changed. */
export async function setCollectionPlacesStatus(
  scope: TenantScope,
  input: SetPlacesStatusInput,
): Promise<{ updated: number }> {
  const { ids, status } = setPlacesStatusInput.parse(input)
  await requireSavedPlaces(scope, ids)
  await runBatch(
    scope,
    chunked(ids, BULK_WRITE_CHUNK).map((chunk) =>
      scope.db
        .update(collectionPlaces)
        .set({ status })
        .where(
          tenantFilter(
            scope,
            collectionPlaces,
            inArray(collectionPlaces.id, chunk),
            inReadableCollection(scope, collectionPlaces.collectionId),
          ),
        ),
    ),
  )
  return { updated: ids.length }
}

/** Some selected places already hold the most labels a place may. */
export class BulkLabelFullError extends RepositoryError {
  readonly places: number
  constructor(full: number) {
    super(
      `${full} places already hold ${MAX_LABELS_PER_PLACE} labels.`,
      'LIMIT',
    )
    this.places = full
  }
}

export const addLabelToPlacesInput = z.strictObject({
  ids: bulkIdsSchema,
  labelId: idSchema,
})
export type AddLabelToPlacesInput = z.input<typeof addLabelToPlacesInput>

/**
 * Adds one label to every named place. The label must belong to the collection of **every** place;
 * the whole call is refused when any place would pass {@link MAX_LABELS_PER_PLACE}. Adding a label a
 * place already holds is a no-op, so a repeat is idempotent. Returns how many places gained it.
 */
export async function addLabelToCollectionPlaces(
  scope: TenantScope,
  input: AddLabelToPlacesInput,
): Promise<{ added: number }> {
  const { ids, labelId } = addLabelToPlacesInput.parse(input)
  const selected = await requireSavedPlaces(scope, ids)
  const label = await collectionLabelsRepository.findOne(
    scope,
    allOf(
      eq(collectionLabels.id, labelId),
      inReadableCollection(scope, collectionLabels.collectionId),
    ),
  )
  if (
    label === null ||
    selected.some((place) => place.collectionId !== label.collectionId)
  ) {
    throw new NotFoundError('collection label', labelId)
  }

  const held = new Map<string, Set<string>>()
  for (const chunk of chunked(ids, BULK_WRITE_CHUNK)) {
    for (const link of await collectionPlaceLabelsAccess.findMany(scope, {
      where: inArray(collectionPlaceLabels.collectionPlaceId, chunk),
    })) {
      const labels = held.get(link.collectionPlaceId) ?? new Set<string>()
      labels.add(link.labelId)
      held.set(link.collectionPlaceId, labels)
    }
  }
  const missing = ids.filter((id) => !held.get(id)?.has(labelId))
  const full = missing.filter(
    (id) => (held.get(id)?.size ?? 0) >= MAX_LABELS_PER_PLACE,
  )
  if (full.length > 0) {
    throw new BulkLabelFullError(full.length)
  }

  const size = chunkFor(boundParametersPerRow(collectionPlaceLabels))
  await runBatch(
    scope,
    chunked(missing, size).map((chunk) =>
      scope.db
        .insert(collectionPlaceLabels)
        .values(
          chunk.map((collectionPlaceId) => ({
            organizationId: scope.ctx.organizationId,
            collectionPlaceId,
            labelId,
          })),
        )
        .onConflictDoNothing(),
    ),
  )
  return { added: missing.length }
}

export const deletePlacesInput = z.strictObject({ ids: bulkIdsSchema })
export type DeletePlacesInput = z.input<typeof deletePlacesInput>

/** What a bulk removal took out of one collection. */
export interface RemovedFromCollection {
  readonly collectionId: string
  readonly count: number
}

/**
 * Removes every named place, or none. The guard lives here, so no caller can skip it: every distinct
 * collection of the ids must be one the caller owns (or administers) before any row is removed.
 * Returns what was removed per collection, for the caller's audit entries.
 */
export async function deleteCollectionPlaces(
  scope: TenantScope,
  input: DeletePlacesInput,
): Promise<Array<RemovedFromCollection>> {
  const { ids } = deletePlacesInput.parse(input)
  const selected = await requireSavedPlaces(scope, ids)
  const perCollection = new Map<string, number>()
  for (const place of selected) {
    perCollection.set(
      place.collectionId,
      (perCollection.get(place.collectionId) ?? 0) + 1,
    )
  }
  for (const collectionId of perCollection.keys()) {
    await requireOwnedCollection(scope, collectionId)
  }
  await runBatch(
    scope,
    chunked(ids, BULK_WRITE_CHUNK).map((chunk) =>
      scope.db
        .delete(collectionPlaces)
        .where(
          tenantFilter(
            scope,
            collectionPlaces,
            inArray(collectionPlaces.id, chunk),
            inReadableCollection(scope, collectionPlaces.collectionId),
          ),
        ),
    ),
  )
  return [...perCollection].map(([collectionId, removed]) => ({
    collectionId,
    count: removed,
  }))
}

export async function createLabel(
  scope: TenantScope,
  input: CreateLabelInput,
): Promise<CollectionLabel> {
  const values = createLabelInput.parse(input)
  await requireReadableCollection(scope, values.collectionId)
  // Count then insert: a guard, not an invariant. Concurrent creates can overshoot.
  const held = await collectionLabelsRepository.count(
    scope,
    eq(collectionLabels.collectionId, values.collectionId),
  )
  if (held >= MAX_LABELS_PER_COLLECTION) {
    throw new CollectionLabelLimitError()
  }
  return collectionLabelsRepository.insert(scope, values)
}

export async function updateLabel(
  scope: TenantScope,
  input: UpdateLabelInput,
): Promise<CollectionLabel> {
  const { collectionId, labelId, ...patch } = updateLabelInput.parse(input)
  const [updated] = await collectionLabelsRepository.updateWhere(
    scope,
    readableLabel(scope, collectionId, labelId),
    definedOnly(patch),
  )
  if (!updated) {
    throw new NotFoundError('label', labelId)
  }
  return updated
}

/** Removes the label and, by cascade, every assignment of it. */
export async function deleteLabel(
  scope: TenantScope,
  collectionId: string,
  labelId: string,
): Promise<void> {
  const removed = await collectionLabelsRepository.removeWhere(
    scope,
    readableLabel(scope, collectionId, labelId),
  )
  if (!removed) {
    throw new NotFoundError('label', labelId)
  }
}

/**
 * Replaces a saved place's labels, dropping any label id that is not in the same collection. The
 * delete and the insert are one batch, so a failure leaves the previous assignment in place.
 */
export async function setCollectionPlaceLabels(
  scope: TenantScope,
  collectionPlaceId: string,
  labelIds: ReadonlyArray<string>,
): Promise<Array<string>> {
  const place = await collectionPlacesRepository.findOne(
    scope,
    readablePlace(scope, collectionPlaceId),
  )
  if (place === null) {
    throw new NotFoundError('collection place', collectionPlaceId)
  }
  const parsed = z
    .array(idSchema)
    .max(MAX_LABELS_PER_PLACE)
    .parse([...labelIds])

  // Rows come from what the query returned, never from the input: a repeated id is stored once.
  const kept =
    parsed.length === 0
      ? []
      : (
          await collectionLabelsRepository.findMany(scope, {
            where: and(
              inArray(collectionLabels.id, parsed),
              eq(collectionLabels.collectionId, place.collectionId),
            ),
          })
        ).map((row) => row.id)

  const remove = scope.db
    .delete(collectionPlaceLabels)
    .where(
      tenantFilter(
        scope,
        collectionPlaceLabels,
        eq(collectionPlaceLabels.collectionPlaceId, place.id),
      ),
    )
  const insert =
    kept.length === 0
      ? []
      : [
          scope.db.insert(collectionPlaceLabels).values(
            kept.map((labelId) => ({
              organizationId: scope.ctx.organizationId,
              collectionPlaceId: place.id,
              labelId,
            })),
          ),
        ]
  await runBatch(scope, [remove, ...insert])
  return kept
}

/** Saved-place counts per country across the readable collections — the collections map. */
export async function countCollectionPlacesByCountry(
  scope: TenantScope,
): Promise<Array<{ readonly countryCode: string; readonly value: number }>> {
  const rows = await scope.db
    .select({ countryCode: collectionPlaces.countryCode, value: count() })
    .from(collectionPlaces)
    .where(
      tenantFilter(
        scope,
        collectionPlaces,
        inReadableCollection(scope, collectionPlaces.collectionId),
      ),
    )
    .groupBy(collectionPlaces.countryCode)
    .orderBy(desc(count()))
  return rows.flatMap((row) =>
    row.countryCode === null
      ? []
      : [{ countryCode: row.countryCode, value: row.value }],
  )
}
