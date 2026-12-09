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
import { runBatch } from './batch'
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
import { readableTrips } from './trips'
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
import type { SQLiteColumn } from 'drizzle-orm/sqlite-core'
import type { CollectionSharing } from '#/lib/collections/sharing'
import type {
  Collection,
  CollectionLabel,
  CollectionPlace,
} from '#/server/db/types'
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
  const [places, labels] = await Promise.all([
    collectionPlacesRepository.count(
      scope,
      eq(collectionPlaces.collectionId, collectionId),
    ),
    collectionLabelsRepository.count(
      scope,
      eq(collectionLabels.collectionId, collectionId),
    ),
  ])
  return { name: collection.name, places, labels, requiresName: places > 0 }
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

/**
 * Copies a trip place into a collection, keeping its provenance. Both ids are resolved inside the
 * tenant first, so a place from another organization cannot be harvested into a local collection.
 */
export async function saveTripPlaceToCollection(
  scope: TenantScope,
  input: { readonly collectionId: string; readonly placeId: string },
): Promise<CollectionPlace> {
  const collection = await requireReadableCollection(
    scope,
    idSchema.parse(input.collectionId),
  )
  const place = await placesRepository.requireById(
    scope,
    idSchema.parse(input.placeId),
  )
  await assertSavedPlaceQuota(scope, 1)

  return collectionPlacesRepository.insert(scope, {
    collectionId: collection.id,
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
    status: place.isVisited ? 'visited' : 'idea',
    source: 'collection',
    externalId: place.externalId,
    sourceTripId: place.tripId,
    sourcePlaceId: place.id,
    savedBy: scope.ctx.userId,
  })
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
