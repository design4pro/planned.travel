/**
 * Journey — the travel journal: a published story made of dated entries, photos and moods.
 *
 * A journey may be linked to a trip but does not depend on one, so a traveller can write up a trip
 * that was never planned in the app. Publishing mints a `publicToken`; revoking clears it, which is
 * what makes a shared link stop working immediately.
 */

import {
  and,
  asc,
  count,
  desc,
  eq,
  exists,
  inArray,
  isNotNull,
  isNull,
  max,
  ne,
  not,
  notInArray,
  sql,
} from 'drizzle-orm'
import { z } from 'zod'
import {
  ANCHOR_ENTRY_TYPE,
  anchorDate,
  inAnchorOrder,
  isAnchor,
  isPlaceholder,
} from '#/lib/journal/anchors'
import {
  canDeleteEntry,
  canEditEntry,
  canImportTrip,
  canManageJourney,
  canWriteJournal,
  journalAudience,
} from '#/lib/journal/policy'
import {
  COLLECTION_VISIBILITIES,
  JOURNEY_ENTRY_TYPES,
  JOURNEY_STATUSES,
  journeyEntries,
  journeyMoods,
  journeyPhotos,
  journeys,
  newId,
  places,
  trips,
} from '#/server/db/schema'
import {
  allOf,
  anyOf,
  assertQuota,
  createTenantRepository,
  prepareTenantInsert,
  tenantFilter,
} from './base'
import { runAtomicBatch, runBatch } from './batch'
import { NotFoundError, RepositoryError, assertCanAdminister } from './context'
import { checkInsRepository } from './collab'
import { listTripDays } from './days'
import { listTripAssignments } from './itinerary'
import { stillInWorkspace } from './members'
import { placesRepository, requirePlaceOfTrip } from './places'
import {
  readableTripFilter,
  readableTrips,
  requireTrip,
  tripRoleFor,
} from './trips'
import { isTripWriteRole } from './trip-roles'
import {
  colourSchema,
  dateSchema,
  definedOnly,
  idSchema,
  instantSchema,
  latitudeSchema,
  longTextSchema,
  longitudeSchema,
  nonNegativeIntSchema,
  shortTextSchema,
  slugSchema,
  slugify,
  sortOrderSchema,
  timeSchema,
  titleSchema,
  urlSchema,
} from './validation'
import {
  prepareStorageSettlement,
  storageWritePredicate,
} from './storage-admission'
import type { SQL } from 'drizzle-orm'
import type { SQLiteColumn } from 'drizzle-orm/sqlite-core'
import type { JournalAudience, JournalWriter } from '#/lib/journal/policy'
import type {
  Journey,
  JourneyEntry,
  JourneyMood,
  JourneyPhoto,
} from '#/server/db/types'
import type { TenantScope } from './base'

/** The tenant's own "today", for a ranking that depends on it. */
function todayIso(): string {
  return new Date().toISOString().slice(0, 10)
}

export const journeysRepository = createTenantRepository(journeys, 'journey')
export const journeyEntriesRepository = createTenantRepository(
  journeyEntries,
  'journey entry',
)
export const journeyPhotosRepository = createTenantRepository(
  journeyPhotos,
  'journey photo',
)
export const journeyMoodsRepository = createTenantRepository(
  journeyMoods,
  'mood',
)

/* -------------------------------------------------------------------------------------------------
 * Inputs
 * ---------------------------------------------------------------------------------------------- */

export const createJourneyInput = z.object({
  tripId: idSchema.nullish(),
  title: titleSchema,
  slug: slugSchema.optional(),
  subtitle: shortTextSchema.nullish(),
  description: longTextSchema.nullish(),
  coverImageUrl: urlSchema.nullish(),
  coverGradient: shortTextSchema.nullish(),
  visibility: z.enum(COLLECTION_VISIBILITIES).optional(),
  startedOn: dateSchema.nullish(),
  endedOn: dateSchema.nullish(),
})
export type CreateJourneyInput = z.infer<typeof createJourneyInput>

export const updateJourneyInput = z.object({
  title: titleSchema.optional(),
  slug: slugSchema.optional(),
  subtitle: shortTextSchema.nullish(),
  description: longTextSchema.nullish(),
  coverImageUrl: urlSchema.nullish(),
  coverGradient: shortTextSchema.nullish(),
  visibility: z.enum(COLLECTION_VISIBILITIES).optional(),
  status: z.enum(JOURNEY_STATUSES).optional(),
  startedOn: dateSchema.nullish(),
  endedOn: dateSchema.nullish(),
})
export type UpdateJourneyInput = z.infer<typeof updateJourneyInput>

const entryFields = {
  moodId: idSchema.nullish(),
  checkInId: idSchema.nullish(),
  sourceTripId: idSchema.nullish(),
  sourcePlaceId: idSchema.nullish(),
  type: z.enum(JOURNEY_ENTRY_TYPES).optional(),
  title: titleSchema.nullish(),
  body: longTextSchema.nullish(),
  entryDate: dateSchema,
  entryTime: timeSchema.nullish(),
  locationName: shortTextSchema.nullish(),
  lat: latitudeSchema.nullish(),
  lng: longitudeSchema.nullish(),
  weather: shortTextSchema.nullish(),
  temperatureCelsius: z.number().finite().min(-100).max(100).nullish(),
  tags: z.array(shortTextSchema.min(1)).max(30).nullish(),
  sortOrder: sortOrderSchema.optional(),
}

export const createEntryInput = z.object({
  journeyId: idSchema,
  ...entryFields,
})
export type CreateEntryInput = z.infer<typeof createEntryInput>

export const updateEntryInput = z.object({
  ...entryFields,
  entryDate: dateSchema.optional(),
})
export type UpdateEntryInput = z.infer<typeof updateEntryInput>

export const addPhotoInput = z.object({
  journeyId: idSchema,
  entryId: idSchema,
  storageKey: z.string().trim().min(1).max(512),
  thumbnailKey: z.string().trim().min(1).max(512).nullish(),
  caption: shortTextSchema.nullish(),
  contentType: shortTextSchema.min(1),
  sizeBytes: nonNegativeIntSchema.optional(),
  width: nonNegativeIntSchema.max(100_000).nullish(),
  height: nonNegativeIntSchema.max(100_000).nullish(),
  takenAt: instantSchema.nullish(),
  lat: latitudeSchema.nullish(),
  lng: longitudeSchema.nullish(),
  sortOrder: sortOrderSchema.optional(),
})
export type AddPhotoInput = z.infer<typeof addPhotoInput>

/** One entry's photographs in the order to show them, each with its caption; blank is none. */
export const arrangePhotosInput = z.array(
  z.object({
    id: idSchema,
    caption: shortTextSchema.nullable().transform((value) => value || null),
  }),
)
export type ArrangePhotosInput = z.input<typeof arrangePhotosInput>

export const createMoodInput = z.object({
  key: slugSchema,
  label: titleSchema,
  emoji: z.string().trim().min(1).max(16),
  colour: colourSchema.optional(),
  sortOrder: sortOrderSchema.optional(),
})
export type CreateMoodInput = z.infer<typeof createMoodInput>

/* -------------------------------------------------------------------------------------------------
 * Slugs
 * ---------------------------------------------------------------------------------------------- */

async function reserveSlug(
  scope: TenantScope,
  desired: string,
  excludeId?: string,
): Promise<string> {
  const base = slugify(desired, 'journey')
  for (let attempt = 1; attempt <= 25; attempt += 1) {
    const candidate = attempt === 1 ? base : `${base.slice(0, 74)}-${attempt}`
    const clashes = await journeysRepository.count(
      scope,
      and(
        eq(journeys.slug, candidate),
        excludeId ? ne(journeys.id, excludeId) : undefined,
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

/**
 * Who may read a journey (ADR 0020, narrowed by ADR 0034): whoever may read the trip it names, and
 * every member of the workspace when it names none — except a journey whose trip was deleted, which
 * is its owner's alone. `trip_id` is nulled by that deletion and cannot tell the two apart, so
 * `trip_deleted_at` does.
 *
 * A journey is reachable without its trip ever being read — by id, from the journal index, from the
 * recent-entries strip — so ADR 0007 does not reach it on its own, and until #456 a member who could
 * not open a private trip could still read its whole write-up. An `EXISTS` over `trips` carrying
 * {@link readableTripFilter}, so the trip's own answer is the journey's answer and the two can never
 * disagree; both halves are `tenantFilter()`-bound.
 *
 * `journeys.visibility` is deliberately not read: nothing in the product sets it, so every row holds
 * its `private` default, and honouring it would hide every journey from all but its author.
 */
function readableJourneyFilter(scope: TenantScope): SQL {
  const tripIsReadable = exists(
    scope.db
      .select({ present: sql`1` })
      .from(trips)
      .where(
        tenantFilter(
          scope,
          trips,
          eq(trips.id, journeys.tripId),
          readableTripFilter(scope),
        ),
      ),
  )
  const tripless = allOf(
    isNull(journeys.tripId),
    anyOf(
      isNull(journeys.tripDeletedAt),
      eq(journeys.ownerUserId, scope.ctx.userId),
    ),
  )
  return anyOf(tripless, tripIsReadable)
}

/**
 * {@link readableJourneyFilter} for a row that names its journey by id — an entry or a photo reached
 * without `journeys` in the query. Until #521 those were read and written under the tenant filter
 * alone, so the id of a journey on a trip the caller cannot read was enough to act on it.
 */
function inReadableJourney(scope: TenantScope, journeyId: SQLiteColumn): SQL {
  return exists(
    scope.db
      .select({ present: sql`1` })
      .from(journeys)
      .where(
        tenantFilter(
          scope,
          journeys,
          eq(journeys.id, journeyId),
          readableJourneyFilter(scope),
        ),
      ),
  )
}

/**
 * The journeys the quota counts: every row, less an orphan (ADR 0034) whose owner no longer holds a
 * `member` row in this workspace. Nobody can read, open or delete such a journey, so the slot it
 * holds could never be given back. Worked out when the quota is checked rather than when a person
 * leaves, because people leave through Better Auth's organization endpoints and through the console
 * deleting the user, neither of which passes through this module — and so that the orphan counts
 * again if its owner returns. Nothing is deleted or moved. A journey that never had a trip carries no
 * `trip_deleted_at` and keeps counting, whoever owns it.
 */
function countedJourneyFilter(scope: TenantScope): SQL {
  const ownerHasLeft = not(stillInWorkspace(scope, journeys.ownerUserId))
  return not(
    allOf(
      isNull(journeys.tripId),
      isNotNull(journeys.tripDeletedAt),
      ownerHasLeft,
    ),
  )
}

/**
 * The number the journeys quota is enforced against, and the one the admin overview's journeys meter
 * reports as `used`: `createJourney` and the meter both read it here, so they cannot drift apart.
 *
 * It counts every journey row of the workspace, less the orphans {@link countedJourneyFilter} lets
 * go of, on purpose and not what the caller can read: a journey on a trip the caller is not on, or
 * an orphan owned by another member, holds a slot all the same. A `used` higher than the journeys the
 * caller can list is therefore the meter working. What the quota should count is narrowed in
 * {@link countedJourneyFilter}, and this function follows it.
 */
export function countQuotaJourneys(scope: TenantScope): Promise<number> {
  return journeysRepository.count(scope, countedJourneyFilter(scope))
}

/** A journey the caller may read, or the `NotFoundError` a foreign tenant's id raises. */
async function requireJourney(
  scope: TenantScope,
  journeyId: string,
): Promise<Journey> {
  const journey = await getJourney(scope, journeyId)
  if (journey === null) {
    throw new NotFoundError('journey', journeyId)
  }
  return journey
}

/**
 * Thrown when a reader who is not the owner tries to change a journal. Deliberately not authored
 * copy: the menu is not rendered for them, so this answers a forged request and the screen shows the
 * action's generic failure.
 */
export class JourneyOwnerError extends RepositoryError {
  constructor() {
    super('Only the journal’s owner may change it.', 'FORBIDDEN')
  }
}

/**
 * Thrown when a reader may not write in a journal, or may not change an entry somebody else wrote.
 * Not authored copy, for {@link JourneyOwnerError}'s reason: no control is rendered for them.
 */
export class JourneyWriterError extends RepositoryError {
  constructor() {
    super('You may not write or change this journal entry.', 'FORBIDDEN')
  }
}

/**
 * Thrown when a trip's places would reach readers who cannot read the trip. Not authored copy, for
 * {@link JourneyOwnerError}'s reason: such a trip is not offered.
 */
export class JourneyTripAudienceError extends RepositoryError {
  constructor() {
    super(
      'This journal is read by people who cannot read that trip.',
      'FORBIDDEN',
    )
  }
}

/**
 * A journey the caller may change. Readability is asked first, so an id the caller cannot read is
 * the same `NotFoundError` a missing one is and only a reader learns that there is an owner.
 */
async function requireOwnedJourney(
  scope: TenantScope,
  journeyId: string,
): Promise<Journey> {
  const journey = await requireJourney(scope, journeyId)
  if (!canManageJourney(journey, scope.ctx.userId)) {
    throw new JourneyOwnerError()
  }
  return journey
}

/**
 * Who may put objects into a journal's storage: its writers. Readability alone would let a trip
 * viewer spend the workspace's storage.
 */
export async function requireJourneyForFileWrite(
  scope: TenantScope,
  journeyId: string,
): Promise<void> {
  const writer = await writerOf(scope, await requireJourney(scope, journeyId))
  if (!canWriteJournal(writer)) {
    throw new JourneyWriterError()
  }
}

async function requireEntry(
  scope: TenantScope,
  entryId: string,
): Promise<JourneyEntry> {
  const entry = await journeyEntriesRepository.findOne(
    scope,
    allOf(
      eq(journeyEntries.id, entryId),
      inReadableJourney(scope, journeyEntries.journeyId),
    ),
  )
  if (entry === null) {
    throw new NotFoundError('journey entry', entryId)
  }
  return entry
}

async function requirePhoto(
  scope: TenantScope,
  photoId: string,
): Promise<JourneyPhoto> {
  const photo = await journeyPhotosRepository.findOne(
    scope,
    allOf(
      eq(journeyPhotos.id, photoId),
      inReadableJourney(scope, journeyPhotos.journeyId),
    ),
  )
  if (photo === null) {
    throw new NotFoundError('journey photo', photoId)
  }
  return photo
}

export async function listJourneys(
  scope: TenantScope,
  options: {
    readonly status?: (typeof JOURNEY_STATUSES)[number]
    readonly ownerUserId?: string
  } = {},
): Promise<Array<Journey>> {
  return journeysRepository.findMany(scope, {
    where: allOf(
      readableJourneyFilter(scope),
      options.status ? eq(journeys.status, options.status) : undefined,
      options.ownerUserId
        ? eq(journeys.ownerUserId, options.ownerUserId)
        : undefined,
    ),
    orderBy: [desc(journeys.updatedAt)],
  })
}

export async function getJourney(
  scope: TenantScope,
  journeyId: string,
): Promise<Journey | null> {
  return journeysRepository.findOne(
    scope,
    allOf(readableJourneyFilter(scope), eq(journeys.id, journeyId)),
  )
}

export async function getJourneyBySlug(
  scope: TenantScope,
  slug: string,
): Promise<Journey | null> {
  return journeysRepository.findOne(
    scope,
    allOf(readableJourneyFilter(scope), eq(journeys.slug, slug)),
  )
}

/** An anchor: an entry standing for a place. */
const isAnchorEntry = eq(journeyEntries.type, ANCHOR_ENTRY_TYPE)

/**
 * `isPlaceholder` (`lib/journal/anchors.ts`) as SQL: what every count calls a place rather than an
 * entry.
 */
function placeholderEntry(scope: TenantScope): SQL<number> {
  return sql<number>`${allOf(
    isAnchorEntry,
    sql`coalesce(${journeyEntries.body}, '') = ''`,
    isNull(journeyEntries.moodId),
    isNull(journeyEntries.entryTime),
    sql`coalesce(${journeyEntries.title}, '') in ('', ${journeyEntries.locationName})`,
    not(
      exists(
        scope.db
          .select({ present: sql`1` })
          .from(journeyPhotos)
          .where(
            tenantFilter(
              scope,
              journeyPhotos,
              eq(journeyPhotos.entryId, journeyEntries.id),
            ),
          ),
      ),
    ),
  )}`
}

/** Entries per journal, with how many of them are anchors. */
function tallyEntries(scope: TenantScope, where?: SQL) {
  return scope.db
    .select({
      journeyId: journeyEntries.journeyId,
      value: count(),
      places: sql<number>`coalesce(sum(${placeholderEntry(scope)}), 0)`,
    })
    .from(journeyEntries)
    .where(tenantFilter(scope, journeyEntries, where))
    .groupBy(journeyEntries.journeyId)
}

export interface JournalDeleteSummary {
  readonly title: string
  /** Everything written that is not an anchor. */
  readonly entries: number
  readonly places: number
  readonly photos: number
  /** Whether deleting it asks for the title: it holds any entry or photograph. */
  readonly requiresTitle: boolean
}

/** What deleting a journal would take with it — its owner's question only. */
export async function readJournalDeleteSummary(
  scope: TenantScope,
  journeyId: string,
): Promise<JournalDeleteSummary> {
  const journey = await requireOwnedJourney(scope, journeyId)
  const [[tally], photos] = await Promise.all([
    tallyEntries(scope, eq(journeyEntries.journeyId, journeyId)),
    journeyPhotosRepository.count(
      scope,
      eq(journeyPhotos.journeyId, journeyId),
    ),
  ])
  const all = tally?.value ?? 0
  const anchors = tally?.places ?? 0
  return {
    title: journey.title,
    entries: all - anchors,
    places: anchors,
    photos,
    requiresTitle: all > 0 || photos > 0,
  }
}

export interface JourneySummary extends Journey {
  /** What was written; anchors are counted as places. */
  readonly entryCount: number
  readonly placeCount: number
  readonly photoCount: number
}

/** Journeys with their entry, place and photo counts — the journal index. */
export async function listJourneysWithCounts(
  scope: TenantScope,
): Promise<Array<JourneySummary>> {
  const [rows, entryCounts, photoCounts] = await Promise.all([
    listJourneys(scope),
    tallyEntries(scope),
    scope.db
      .select({ journeyId: journeyPhotos.journeyId, value: count() })
      .from(journeyPhotos)
      .where(tenantFilter(scope, journeyPhotos))
      .groupBy(journeyPhotos.journeyId),
  ])

  const entriesBy = new Map(entryCounts.map((row) => [row.journeyId, row]))
  const photosBy = new Map(photoCounts.map((row) => [row.journeyId, row.value]))
  return rows.map((row) => ({
    ...row,
    entryCount:
      (entriesBy.get(row.id)?.value ?? 0) -
      (entriesBy.get(row.id)?.places ?? 0),
    placeCount: entriesBy.get(row.id)?.places ?? 0,
    photoCount: photosBy.get(row.id) ?? 0,
  }))
}

export async function listJourneyEntries(
  scope: TenantScope,
  journeyId: string,
): Promise<Array<JourneyEntry>> {
  return journeyEntriesRepository.findMany(scope, {
    where: allOf(
      eq(journeyEntries.journeyId, journeyId),
      inReadableJourney(scope, journeyEntries.journeyId),
    ),
    orderBy: [
      asc(journeyEntries.entryDate),
      asc(journeyEntries.sortOrder),
      asc(journeyEntries.id),
    ],
  })
}

export interface JourneyEntryWithPhotos {
  readonly entry: JourneyEntry
  readonly photos: ReadonlyArray<JourneyPhoto>
  readonly mood: JourneyMood | null
}

/** A journey's entries in date order, each with its photos and mood — the journal reader. */
export async function getJourneyStory(
  scope: TenantScope,
  journeyId: string,
): Promise<{
  readonly journey: Journey
  readonly entries: ReadonlyArray<JourneyEntryWithPhotos>
}> {
  const journey = await requireJourney(scope, journeyId)
  const entries = await listJourneyEntries(scope, journeyId)

  const [photos, moods] = await Promise.all([
    journeyPhotosRepository.findMany(scope, {
      where: eq(journeyPhotos.journeyId, journeyId),
      orderBy: [asc(journeyPhotos.sortOrder), asc(journeyPhotos.id)],
    }),
    listMoods(scope),
  ])

  const photosByEntry = new Map<string, Array<JourneyPhoto>>()
  for (const photo of photos) {
    if (photo.entryId === null) {
      continue
    }
    const bucket = photosByEntry.get(photo.entryId)
    if (bucket) {
      bucket.push(photo)
    } else {
      photosByEntry.set(photo.entryId, [photo])
    }
  }
  const moodsById = new Map(moods.map((mood) => [mood.id, mood]))

  return {
    journey,
    entries: entries.map((entry) => ({
      entry,
      photos: photosByEntry.get(entry.id) ?? [],
      mood:
        entry.moodId === null ? null : (moodsById.get(entry.moodId) ?? null),
    })),
  }
}

export interface JournalEntryDigest {
  readonly entry: JourneyEntry
  readonly journeyId: string
  readonly journeyTitle: string
  readonly journeyStatus: string
  readonly mood: JourneyMood | null
  readonly photoCount: number
}

/**
 * The newest entries across every journey, newest first.
 *
 * The journal index is otherwise a wall of covers that says nothing about what is
 * *in* the journals. This is the read behind "what did you last write" — the entry,
 * the journey it belongs to, how the day felt and how many photographs came with it.
 */
export async function listRecentEntries(
  scope: TenantScope,
  options: { readonly limit?: number } = {},
): Promise<Array<JournalEntryDigest>> {
  const rows = await scope.db
    .select({
      entry: journeyEntries,
      journeyTitle: journeys.title,
      journeyStatus: journeys.status,
    })
    .from(journeyEntries)
    .innerJoin(
      journeys,
      tenantFilter(scope, journeys, eq(journeys.id, journeyEntries.journeyId)),
    )
    .where(
      tenantFilter(
        scope,
        journeyEntries,
        readableJourneyFilter(scope),
        // An archived journal has left the default lists, and this strip is one.
        ne(journeys.status, 'archived'),
        // The strip is about writing, and a placeholder is a copy.
        not(placeholderEntry(scope)),
      ),
    )
    .orderBy(desc(journeyEntries.entryDate), desc(journeyEntries.createdAt))
    .limit(options.limit ?? 6)

  if (rows.length === 0) {
    return []
  }

  const entryIds = rows.map((row) => row.entry.id)
  const [photoCounts, moods] = await Promise.all([
    scope.db
      .select({ entryId: journeyPhotos.entryId, value: count() })
      .from(journeyPhotos)
      .where(
        tenantFilter(
          scope,
          journeyPhotos,
          inArray(journeyPhotos.entryId, entryIds),
        ),
      )
      .groupBy(journeyPhotos.entryId),
    listMoods(scope),
  ])

  const photosBy = new Map(photoCounts.map((row) => [row.entryId, row.value]))
  const moodsById = new Map(moods.map((mood) => [mood.id, mood]))

  return rows.map((row) => ({
    entry: row.entry,
    journeyId: row.entry.journeyId,
    journeyTitle: row.journeyTitle,
    journeyStatus: row.journeyStatus,
    mood:
      row.entry.moodId === null
        ? null
        : (moodsById.get(row.entry.moodId) ?? null),
    photoCount: photosBy.get(row.entry.id) ?? 0,
  }))
}

/**
 * How the journal felt: entry counts per mood, most used first — over the journeys the reader may
 * read, since an aggregate over a story they cannot open leaks it as surely as listing it.
 */
export async function tallyMoods(
  scope: TenantScope,
): Promise<Array<{ readonly mood: JourneyMood; readonly value: number }>> {
  const [rows, moods] = await Promise.all([
    scope.db
      .select({ moodId: journeyEntries.moodId, value: count() })
      .from(journeyEntries)
      .innerJoin(
        journeys,
        tenantFilter(
          scope,
          journeys,
          eq(journeys.id, journeyEntries.journeyId),
        ),
      )
      .where(tenantFilter(scope, journeyEntries, readableJourneyFilter(scope)))
      .groupBy(journeyEntries.moodId)
      .orderBy(desc(count())),
    listMoods(scope),
  ])

  const moodsById = new Map(moods.map((mood) => [mood.id, mood]))
  return (
    rows
      .flatMap((row) => {
        if (row.moodId === null) return []
        const mood = moodsById.get(row.moodId)
        return mood === undefined ? [] : [{ mood, value: row.value }]
      })
      // Most used first, and a tie broken by the tenant's own mood order rather than
      // by whatever the group-by happened to return — a strip that reshuffles itself
      // between two reads of the same data reads as a bug.
      .sort(
        (left, right) =>
          right.value - left.value ||
          left.mood.sortOrder - right.mood.sortOrder ||
          left.mood.label.localeCompare(right.mood.label),
      )
  )
}

export interface UnwrittenTrip {
  readonly id: string
  readonly title: string
  readonly startDate: string | null
  readonly endDate: string | null
  readonly status: string
}

/**
 * Trips nobody has written up yet, in the order a journal keeper reaches for them.
 *
 * A journal's real backlog is not "invent something": it is the trip you took and
 * never wrote about. So the trip that has just *ended* comes first, then the one
 * happening right now, then the next one on the calendar, and last a trip with no
 * dates at all. That ranking cannot be expressed as one `ORDER BY` against a date
 * column — descending puts next year's trip above last month's — so a small window
 * is read in date order and ranked here.
 */
export async function listTripsWithoutJourney(
  scope: TenantScope,
  options: { readonly today?: string; readonly limit?: number } = {},
): Promise<Array<UnwrittenTrip>> {
  const today = dateSchema.parse(options.today ?? todayIso())
  const limit = options.limit ?? 4

  const written = await scope.db
    .select({ tripId: journeys.tripId })
    .from(journeys)
    .where(tenantFilter(scope, journeys))

  const taken = written.flatMap((row) =>
    row.tripId === null ? [] : [row.tripId],
  )

  const candidates = await readableTrips(scope).findMany({
    where: taken.length === 0 ? undefined : notInArray(trips.id, taken),
    orderBy: [desc(trips.endDate), desc(trips.startDate)],
    limit: Math.max(limit * 8, 32),
  })

  /** 0 finished · 1 under way · 2 still ahead · 3 undated. */
  const groupOf = (trip: {
    readonly startDate: string | null
    readonly endDate: string | null
  }): number => {
    if (trip.endDate !== null && trip.endDate < today) return 0
    if (trip.startDate !== null && trip.startDate <= today) return 1
    if (trip.startDate === null && trip.endDate === null) return 3
    return 2
  }

  return candidates
    .map((trip) => ({ trip, group: groupOf(trip) }))
    .sort((left, right) => {
      if (left.group !== right.group) return left.group - right.group
      // Finished and running trips read newest first; the ones still ahead read
      // soonest first, because that is the one about to need writing.
      return left.group === 2
        ? (left.trip.startDate ?? '').localeCompare(right.trip.startDate ?? '')
        : (right.trip.endDate ?? '').localeCompare(left.trip.endDate ?? '')
    })
    .slice(0, limit)
    .map(({ trip }) => ({
      id: trip.id,
      title: trip.title,
      startDate: trip.startDate,
      endDate: trip.endDate,
      status: trip.status,
    }))
}

/**
 * How much of the travel history has been written up.
 *
 * Two numbers, because "three journeys" means nothing without "out of eleven trips".
 * Journeys not tied to a trip — a walk, a weekend, something never planned in the
 * app — are deliberately not counted as coverage; they cannot be, there is nothing
 * for them to cover.
 *
 * Both numbers count *trips*, so both are the reader's own (ADR 0007): a figure counting
 * trips they cannot open states something they have no way to check. The numerator is the
 * half that is easy to get wrong, because it is reached through `journeys` — "how many
 * trips have been written up" is a question about trips whichever table you start from, so
 * counting distinct `journeys.trip_id` under the bare tenant filter counted private trips
 * just as surely as the denominator did. Asking both of `readableTrips` instead makes
 * `written <= trips` structural rather than something a caller has to clamp.
 *
 * Whether the *journey* on an unreadable trip is listed is a separate question, answered by
 * {@link readableJourneyFilter} (ADR 0020); this counts trips, so it asks `readableTrips`.
 */
export async function journalCoverage(
  scope: TenantScope,
): Promise<{ readonly trips: number; readonly written: number }> {
  /** Written up: one correlated row in `journeys` is enough, however many there are. */
  const writtenUp = exists(
    scope.db
      .select({ present: sql`1` })
      .from(journeys)
      .where(tenantFilter(scope, journeys, eq(journeys.tripId, trips.id))),
  )

  const [readable, written] = await Promise.all([
    readableTrips(scope).count(),
    readableTrips(scope).count(writtenUp),
  ])

  return { trips: readable, written }
}

export async function listMoods(
  scope: TenantScope,
): Promise<Array<JourneyMood>> {
  return journeyMoodsRepository.findMany(scope, {
    orderBy: [asc(journeyMoods.sortOrder), asc(journeyMoods.label)],
  })
}

/* -------------------------------------------------------------------------------------------------
 * Writes
 * ---------------------------------------------------------------------------------------------- */

export async function createJourney(
  scope: TenantScope,
  input: CreateJourneyInput,
): Promise<Journey> {
  const values = createJourneyInput.parse(input)
  if (values.tripId) {
    await requireTrip(scope, values.tripId)
  }
  await assertQuota(scope, 'journeys', await countQuotaJourneys(scope))
  const slug = await reserveSlug(scope, values.slug ?? values.title)
  return journeysRepository.insert(scope, {
    ...values,
    slug,
    ownerUserId: scope.ctx.userId,
  })
}

export async function updateJourney(
  scope: TenantScope,
  journeyId: string,
  input: UpdateJourneyInput,
): Promise<Journey> {
  const values = definedOnly(updateJourneyInput.parse(input))
  const existing = await requireOwnedJourney(scope, journeyId)
  const slug =
    values.slug === undefined || values.slug === existing.slug
      ? undefined
      : await reserveSlug(scope, values.slug, journeyId)
  return journeysRepository.requireUpdate(scope, journeyId, {
    ...values,
    ...(slug === undefined ? {} : { slug }),
    // An archived journal is never reachable by a link.
    ...((values.status ?? existing.status) === 'archived'
      ? { publicToken: null }
      : {}),
  })
}

/** Publishes a journey with a caller-supplied token (minted with `crypto.getRandomValues`). */
export async function publishJourney(
  scope: TenantScope,
  journeyId: string,
  publicToken: string,
): Promise<Journey> {
  await requireOwnedJourney(scope, journeyId)
  return journeysRepository.requireUpdate(scope, journeyId, {
    status: 'published',
    publicToken: z.string().trim().min(16).max(64).parse(publicToken),
  })
}

/** Unpublishes a journey and clears its token, so any shared link stops resolving. */
export async function unpublishJourney(
  scope: TenantScope,
  journeyId: string,
): Promise<Journey> {
  await requireOwnedJourney(scope, journeyId)
  return journeysRepository.requireUpdate(scope, journeyId, {
    status: 'draft',
    publicToken: null,
  })
}

/** Shelves a journal and clears its public token in one update. It still counts toward the quota. */
export async function archiveJourney(
  scope: TenantScope,
  journeyId: string,
): Promise<Journey> {
  const journey = await requireOwnedJourney(scope, journeyId)
  if (journey.status === 'archived') return journey
  return journeysRepository.requireUpdate(scope, journeyId, {
    status: 'archived',
    publicToken: null,
  })
}

/** Returns an archived journal to draft, never to published; anything else is left as it is. */
export async function restoreJourney(
  scope: TenantScope,
  journeyId: string,
): Promise<Journey> {
  const journey = await requireOwnedJourney(scope, journeyId)
  if (journey.status !== 'archived') return journey
  return journeysRepository.requireUpdate(scope, journeyId, {
    status: 'draft',
  })
}

/**
 * Removes a journal; its entries and photographs cascade, and its stored objects become
 * unreferenced, so the ledger's clean-up takes them (ADR 0050).
 *
 * `onlyIfEmpty` is the unconfirmed delete: the emptiness is part of the statement, so something
 * written after the caller counted is never taken without the title being asked for.
 */
export async function deleteJourney(
  scope: TenantScope,
  journeyId: string,
  options: { readonly onlyIfEmpty?: boolean } = {},
): Promise<Array<string>> {
  await requireOwnedJourney(scope, journeyId)
  if (!options.onlyIfEmpty) {
    const keys = await photoKeys(scope, eq(journeyPhotos.journeyId, journeyId))
    await journeysRepository.requireRemove(scope, journeyId)
    return keys
  }
  const removed = await journeysRepository.removeWhere(
    scope,
    allOf(
      eq(journeys.id, journeyId),
      not(
        exists(
          scope.db
            .select({ present: sql`1` })
            .from(journeyEntries)
            .where(
              tenantFilter(
                scope,
                journeyEntries,
                eq(journeyEntries.journeyId, journeys.id),
              ),
            ),
        ),
      ),
      not(
        exists(
          scope.db
            .select({ present: sql`1` })
            .from(journeyPhotos)
            .where(
              tenantFilter(
                scope,
                journeyPhotos,
                eq(journeyPhotos.journeyId, journeys.id),
              ),
            ),
        ),
      ),
    ),
  )
  if (removed === 0) {
    throw new RepositoryError(
      'The journal is no longer empty; its title is needed to delete it.',
      'JOURNAL_NOT_EMPTY',
    )
  }
  return []
}

/** Validate source links together without binding them to the journal's parent trip. */
async function requireEntrySources(
  scope: TenantScope,
  sources: Pick<
    CreateEntryInput,
    'sourceTripId' | 'sourcePlaceId' | 'checkInId'
  >,
): Promise<void> {
  const { sourceTripId, sourcePlaceId, checkInId } = sources
  if (sourceTripId) {
    await requireTrip(scope, sourceTripId)
  }
  let placeTripId: string | null = null
  if (sourcePlaceId) {
    const place = sourceTripId
      ? await requirePlaceOfTrip(scope, sourceTripId, sourcePlaceId)
      : await placesRepository.requireById(scope, sourcePlaceId)
    placeTripId = place.tripId
    if (placeTripId) {
      await requireTrip(scope, placeTripId)
    }
  }
  if (checkInId) {
    const checkIn = await checkInsRepository.requireById(scope, checkInId)
    if (checkIn.tripId) {
      await requireTrip(scope, checkIn.tripId)
    }
    if (
      (sourceTripId && checkIn.tripId !== sourceTripId) ||
      (placeTripId && checkIn.tripId && placeTripId !== checkIn.tripId)
    ) {
      throw new NotFoundError('check-in', checkInId)
    }
  }
}

/** The facts {@link canWriteJournal} and its neighbours decide on, for a journal already read. */
async function writerOf(
  scope: TenantScope,
  journey: Journey,
): Promise<JournalWriter> {
  return {
    userId: scope.ctx.userId,
    journalOwnerUserId: journey.ownerUserId,
    isTripWriter:
      journey.tripId !== null &&
      isTripWriteRole(
        await tripRoleFor(scope, journey.tripId, scope.ctx.userId),
      ),
  }
}

/**
 * Who the acting user is to a journal they can read. A screen puts it to the same functions the
 * writes below do (`lib/journal/policy.ts`), so what it offers and what is accepted cannot differ.
 */
export async function getJournalWriter(
  scope: TenantScope,
  journeyId: string,
): Promise<JournalWriter> {
  return writerOf(scope, await requireJourney(scope, journeyId))
}

/** The place after everything already written on that day. */
async function nextSortOrderOfDay(
  scope: TenantScope,
  journeyId: string,
  entryDate: string,
): Promise<number> {
  const [row] = await scope.db
    .select({ last: max(journeyEntries.sortOrder) })
    .from(journeyEntries)
    .where(
      tenantFilter(
        scope,
        journeyEntries,
        eq(journeyEntries.journeyId, journeyId),
        eq(journeyEntries.entryDate, entryDate),
      ),
    )
  return (row?.last ?? 0) + 1
}

/** Where a moved entry now stands among its day's, counted from 1. */
export interface EntryPosition {
  readonly position: number
  readonly count: number
}

/**
 * Moves an entry one place among those of its day; at an end it stays. Any writer may, whoever
 * wrote it: the order belongs to the journal. The whole day is renumbered, so entries that shared
 * a position separate.
 */
export async function moveEntry(
  scope: TenantScope,
  entryId: string,
  direction: 'up' | 'down',
): Promise<EntryPosition> {
  const { journeyId, entryDate } = await requireChangeableEntry(
    scope,
    entryId,
    canWriteJournal,
  )
  const day = await journeyEntriesRepository.findMany(scope, {
    where: allOf(
      eq(journeyEntries.journeyId, journeyId),
      eq(journeyEntries.entryDate, entryDate),
    ),
    orderBy: [asc(journeyEntries.sortOrder), asc(journeyEntries.id)],
  })
  const ids = day.map((entry) => entry.id)
  const from = ids.indexOf(entryId)
  const to = from + (direction === 'up' ? -1 : 1)
  if (to < 0 || to >= ids.length) {
    return { position: from + 1, count: ids.length }
  }
  ids[from] = ids[to]
  ids[to] = entryId
  await runBatch(
    scope,
    ids.map((id, index) =>
      scope.db
        .update(journeyEntries)
        .set({ sortOrder: index + 1 })
        .where(tenantFilter(scope, journeyEntries, eq(journeyEntries.id, id))),
    ),
  )
  return { position: to + 1, count: ids.length }
}

/** An entry the caller may read and, per `allowed`, may change. */
async function requireChangeableEntry(
  scope: TenantScope,
  entryId: string,
  allowed: (writer: JournalWriter, authorUserId: string) => boolean,
): Promise<JourneyEntry> {
  const entry = await requireEntry(scope, entryId)
  const writer = await writerOf(
    scope,
    await requireJourney(scope, entry.journeyId),
  )
  if (!allowed(writer, entry.authorUserId)) {
    throw new JourneyWriterError()
  }
  return entry
}

/** An anchor with what deciding whether it is still a placeholder needs. */
async function readEntryState(
  scope: TenantScope,
  entryId: string,
): Promise<{
  readonly entry: JourneyEntry
  readonly writer: JournalWriter
  readonly journalOwnerUserId: string
  readonly placeholder: boolean
}> {
  const entry = await requireEntry(scope, entryId)
  const journey = await requireJourney(scope, entry.journeyId)
  const [writer, photos] = await Promise.all([
    writerOf(scope, journey),
    isAnchor(entry)
      ? journeyPhotosRepository.count(scope, eq(journeyPhotos.entryId, entryId))
      : 0,
  ])
  return {
    entry,
    writer,
    journalOwnerUserId: journey.ownerUserId,
    placeholder: isPlaceholder(entry, photos),
  }
}

export async function createEntry(
  scope: TenantScope,
  input: CreateEntryInput,
): Promise<JourneyEntry> {
  const values = createEntryInput.parse(input)
  const writer = await writerOf(
    scope,
    await requireJourney(scope, values.journeyId),
  )
  if (!canWriteJournal(writer)) {
    throw new JourneyWriterError()
  }
  if (values.moodId) {
    await journeyMoodsRepository.requireById(scope, values.moodId)
  }
  await requireEntrySources(scope, values)
  return journeyEntriesRepository.insert(scope, {
    ...values,
    sortOrder:
      values.sortOrder ??
      (await nextSortOrderOfDay(scope, values.journeyId, values.entryDate)),
    authorUserId: scope.ctx.userId,
  })
}

export async function updateEntry(
  scope: TenantScope,
  entryId: string,
  input: UpdateEntryInput,
): Promise<JourneyEntry> {
  const patch = definedOnly(updateEntryInput.parse(input))
  const { entry, writer, placeholder } = await readEntryState(scope, entryId)
  if (!canEditEntry(writer, entry.authorUserId, placeholder)) {
    throw new JourneyWriterError()
  }
  // Whoever saves a placeholder becomes its author, which is what lets them add photographs to it.
  // Guarded in the statement, so two writers filling one place cannot both win.
  const claiming = placeholder && entry.authorUserId !== scope.ctx.userId
  const claim = claiming ? { authorUserId: scope.ctx.userId } : {}
  const stillOpen = claiming ? placeholderEntry(scope) : undefined
  // Moving to another day puts it last there; saving the same day keeps its place.
  const movedTo =
    patch.entryDate === entry.entryDate ? undefined : patch.entryDate
  const values =
    movedTo === undefined || patch.sortOrder !== undefined
      ? patch
      : {
          ...patch,
          sortOrder: await nextSortOrderOfDay(scope, entry.journeyId, movedTo),
        }
  if (values.moodId) {
    await journeyMoodsRepository.requireById(scope, values.moodId)
  }
  if (
    values.sourceTripId !== undefined ||
    values.sourcePlaceId !== undefined ||
    values.checkInId !== undefined
  ) {
    await requireEntrySources(scope, { ...entry, ...values })
    // Bind validation to its snapshot so overlapping partial writes cannot mix source tuples.
    const [updated] = await journeyEntriesRepository.updateWhere(
      scope,
      allOf(
        eq(journeyEntries.id, entryId),
        sql`${journeyEntries.sourceTripId} is ${entry.sourceTripId}`,
        sql`${journeyEntries.sourcePlaceId} is ${entry.sourcePlaceId}`,
        sql`${journeyEntries.checkInId} is ${entry.checkInId}`,
        stillOpen,
      ),
      { ...values, ...claim },
    )
    if (!updated) {
      throw new RepositoryError(
        'Journey entry sources changed during update; retry.',
        'JOURNEY_ENTRY_SOURCES_CHANGED',
      )
    }
    return updated
  }
  if (claiming) {
    const [claimed] = await journeyEntriesRepository.updateWhere(
      scope,
      allOf(eq(journeyEntries.id, entryId), stillOpen),
      { ...values, ...claim },
    )
    if (!claimed) throw new JourneyWriterError()
    return claimed
  }
  return journeyEntriesRepository.requireUpdate(scope, entryId, values)
}

/** The keys of the photographs a `where` selects, thumbnails included. */
async function photoKeys(
  scope: TenantScope,
  where: SQL,
): Promise<Array<string>> {
  const rows = await journeyPhotosRepository.findMany(scope, { where })
  return rows.flatMap((row) =>
    row.thumbnailKey === null
      ? [row.storageKey]
      : [row.storageKey, row.thumbnailKey],
  )
}

/**
 * Deletes an entry. A written anchor is emptied instead and goes back to being a placeholder of the
 * journal owner's (#2148); deleting the placeholder removes it.
 *
 * Returns the storage keys its photographs named, so the caller can remove the objects.
 */
export async function deleteEntry(
  scope: TenantScope,
  entryId: string,
): Promise<Array<string>> {
  const { entry, writer, journalOwnerUserId, placeholder } =
    await readEntryState(scope, entryId)
  if (!canDeleteEntry(writer, entry.authorUserId, placeholder)) {
    throw new JourneyWriterError()
  }
  const keys = await photoKeys(scope, eq(journeyPhotos.entryId, entryId))
  if (!isAnchor(entry) || placeholder) {
    await journeyEntriesRepository.requireRemove(scope, entryId)
    return keys
  }
  await runBatch(scope, [
    scope.db
      .delete(journeyPhotos)
      .where(
        tenantFilter(scope, journeyPhotos, eq(journeyPhotos.entryId, entryId)),
      ),
    scope.db
      .update(journeyEntries)
      .set({
        authorUserId: journalOwnerUserId,
        entryTime: null,
        title: null,
        body: null,
        moodId: null,
      })
      .where(
        tenantFilter(scope, journeyEntries, eq(journeyEntries.id, entryId)),
      ),
  ])
  return keys
}

/** An entry whose photographs the caller may change: only its author, while still a writer. */
export async function requireEntryForPhotoWrite(
  scope: TenantScope,
  entryId: string,
): Promise<JourneyEntry> {
  return requireChangeableEntry(scope, entryId, canEditEntry)
}

/** A photograph the caller may fetch: one of a journal they can read. */
export async function getPhoto(
  scope: TenantScope,
  photoId: string,
): Promise<JourneyPhoto | null> {
  return journeyPhotosRepository.findOne(
    scope,
    allOf(
      eq(journeyPhotos.id, photoId),
      inReadableJourney(scope, journeyPhotos.journeyId),
    ),
  )
}

/** The place after the entry's last photograph. */
async function nextPhotoSortOrder(
  scope: TenantScope,
  entryId: string,
): Promise<number> {
  const [row] = await scope.db
    .select({ last: max(journeyPhotos.sortOrder) })
    .from(journeyPhotos)
    .where(
      tenantFilter(scope, journeyPhotos, eq(journeyPhotos.entryId, entryId)),
    )
  return (row?.last ?? 0) + 1
}

/**
 * Records a photograph on an entry. With a reservation, the row is published and the ledger settled
 * in one batch, so the object is never charged without a row nor named without a charge.
 */
export async function addPhoto(
  scope: TenantScope,
  input: AddPhotoInput,
  reservationId?: string,
): Promise<JourneyPhoto> {
  const values = addPhotoInput.parse(input)
  const entry = await requireEntryForPhotoWrite(scope, values.entryId)
  if (entry.journeyId !== values.journeyId) {
    throw new NotFoundError('journey entry', values.entryId)
  }
  const ownedKey = z
    .string()
    .startsWith(`journeys/${scope.ctx.organizationId}/`)
  ownedKey.parse(values.storageKey)
  if (values.thumbnailKey != null) ownedKey.parse(values.thumbnailKey)
  const row = {
    ...values,
    sortOrder:
      values.sortOrder ?? (await nextPhotoSortOrder(scope, values.entryId)),
    uploadedBy: scope.ctx.userId,
  }
  if (reservationId === undefined) {
    return journeyPhotosRepository.insert(scope, row)
  }
  const [rows] = await runAtomicBatch(scope, [
    prepareTenantInsert(
      scope,
      journeyPhotos,
      row,
      storageWritePredicate(
        scope,
        reservationId,
        values.storageKey,
        values.sizeBytes ?? 0,
      ),
    ).returning(),
    prepareStorageSettlement(scope, reservationId),
  ])
  if (!rows[0]) {
    throw new NotFoundError('storage reservation', reservationId)
  }
  return rows[0]
}

/** Removes a photo row and returns its storage keys so the caller can sweep R2. */
/**
 * Captions an entry's photographs and sets their order; the first is the cover. The last save wins:
 * an id that is no longer on the entry is passed over, and a photograph the list does not name
 * keeps its caption and follows those it does.
 */
export async function arrangeEntryPhotos(
  scope: TenantScope,
  entryId: string,
  input: ArrangePhotosInput,
): Promise<void> {
  const wanted = arrangePhotosInput.parse(input)
  await requireChangeableEntry(scope, entryId, canEditEntry)
  const held = await journeyPhotosRepository.findMany(scope, {
    where: eq(journeyPhotos.entryId, entryId),
    orderBy: [asc(journeyPhotos.sortOrder), asc(journeyPhotos.id)],
  })
  const unplaced = new Map(held.map((photo) => [photo.id, photo.caption]))
  const arranged = wanted.filter((photo) => unplaced.delete(photo.id))
  const statements = [
    ...arranged,
    ...[...unplaced].map(([id, caption]) => ({ id, caption })),
  ].map(({ id, caption }, index) =>
    scope.db
      .update(journeyPhotos)
      .set({ caption, sortOrder: index + 1 })
      .where(
        tenantFilter(
          scope,
          journeyPhotos,
          allOf(eq(journeyPhotos.id, id), eq(journeyPhotos.entryId, entryId)),
        ),
      ),
  )
  await runBatch(scope, statements)
}

export async function deletePhoto(
  scope: TenantScope,
  photoId: string,
): Promise<{
  readonly storageKey: string
  readonly thumbnailKey: string | null
}> {
  const photo = await requirePhoto(scope, photoId)
  // Every photo written since #2145 names an entry; one without is nobody's to change.
  if (photo.entryId === null) {
    throw new JourneyWriterError()
  }
  await requireEntryForPhotoWrite(scope, photo.entryId)
  await journeyPhotosRepository.requireRemove(scope, photoId)
  return { storageKey: photo.storageKey, thumbnailKey: photo.thumbnailKey }
}

/**
 * Every R2 key the workspace's journey photos name, thumbnails included. Collected before the
 * workspace is deleted. New keys belong to `journeys/<org>/`; historical rows may name foreign or
 * unscoped objects, so `sweepWorkspaceObjects` must verify ownership. Keys only; administrators only.
 */
export async function listWorkspaceJourneyPhotoKeys(
  scope: TenantScope,
): Promise<Array<string>> {
  assertCanAdminister(scope.ctx, 'list the journey photo keys of the workspace')
  const rows = await scope.db
    .select({
      storageKey: journeyPhotos.storageKey,
      thumbnailKey: journeyPhotos.thumbnailKey,
    })
    .from(journeyPhotos)
    .where(tenantFilter(scope, journeyPhotos))
  return rows.flatMap((row) =>
    row.thumbnailKey === null
      ? [row.storageKey]
      : [row.storageKey, row.thumbnailKey],
  )
}

export async function createMood(
  scope: TenantScope,
  input: CreateMoodInput,
): Promise<JourneyMood> {
  return journeyMoodsRepository.insert(scope, createMoodInput.parse(input))
}

export async function deleteMood(
  scope: TenantScope,
  moodId: string,
): Promise<void> {
  await journeyMoodsRepository.requireRemove(scope, moodId)
}

/**
 * The mood palette a workspace starts with, added the first time a journal is opened. Idempotent,
 * keyed by `key`, and safe when two readers open one at once.
 */
const DEFAULT_MOODS: ReadonlyArray<CreateMoodInput> = [
  {
    key: 'radiant',
    label: 'Radiant',
    emoji: '☀️',
    colour: '#B26B08',
    sortOrder: 1,
  },
  { key: 'calm', label: 'Calm', emoji: '🌿', colour: '#2F6F5E', sortOrder: 2 },
  { key: 'awed', label: 'Awed', emoji: '🏔️', colour: '#2563EB', sortOrder: 3 },
  {
    key: 'weary',
    label: 'Weary',
    emoji: '🌙',
    colour: '#6E6D65',
    sortOrder: 4,
  },
  {
    key: 'hungry',
    label: 'Hungry',
    emoji: '🍜',
    colour: '#C0392B',
    sortOrder: 5,
  },
]

export async function ensureDefaultMoods(
  scope: TenantScope,
): Promise<Array<JourneyMood>> {
  const existing = await listMoods(scope)
  const known = new Set(existing.map((row) => row.key))
  const [first, ...rest] = DEFAULT_MOODS.filter(
    (row) => !known.has(row.key),
  ).map((mood) =>
    prepareTenantInsert(scope, journeyMoods, mood).onConflictDoNothing(),
  )
  if (first === undefined) {
    return existing
  }
  await runAtomicBatch(scope, [first, ...rest])
  return listMoods(scope)
}

/** Entry counts per mood for one journey — the mood strip in the journal header. */
export async function countEntriesByMood(
  scope: TenantScope,
  journeyId: string,
): Promise<Array<{ readonly moodId: string; readonly value: number }>> {
  const rows = await scope.db
    .select({ moodId: journeyEntries.moodId, value: count() })
    .from(journeyEntries)
    .where(
      tenantFilter(
        scope,
        journeyEntries,
        eq(journeyEntries.journeyId, journeyId),
        inReadableJourney(scope, journeyEntries.journeyId),
      ),
    )
    .groupBy(journeyEntries.moodId)
    .orderBy(desc(count()))
  return rows.flatMap((row) =>
    row.moodId === null ? [] : [{ moodId: row.moodId, value: row.value }],
  )
}

/** Re-reads a set of entries the caller may read, newest first; an unreadable one is dropped. */
export async function listEntriesByIds(
  scope: TenantScope,
  entryIds: ReadonlyArray<string>,
): Promise<Array<JourneyEntry>> {
  if (entryIds.length === 0) {
    return []
  }
  return journeyEntriesRepository.findMany(scope, {
    where: allOf(
      inArray(journeyEntries.id, [...entryIds]),
      inReadableJourney(scope, journeyEntries.journeyId),
    ),
    orderBy: [desc(journeyEntries.entryDate)],
  })
}

/* -------------------------------------------------------------------------------------------------
 * Drawing on trips
 * ---------------------------------------------------------------------------------------------- */

/**
 * Anchors one call adds. D1 counts each statement of a batch as a query, and a Worker request on the
 * free plan may issue 50; the rest of the call takes about a dozen.
 */
export const MAX_ANCHORS_PER_CALL = 30

/** The dialog offers this many trips, newest first. */
const MAX_LINKABLE_TRIPS = 50

export interface AnchorImportResult {
  readonly added: number
  /** Places already anchored, or gone between the read and the write. */
  readonly skipped: number
  /** Places this call did not reach. */
  readonly remaining: number
}

/** A place of this journal that already has an entry, anchor or not. */
function writtenAbout(
  scope: TenantScope,
  journeyId: string,
  placeId: SQLiteColumn | string,
): SQL {
  return exists(
    scope.db
      .select({ present: sql`1` })
      .from(journeyEntries)
      .where(
        tenantFilter(
          scope,
          journeyEntries,
          eq(journeyEntries.journeyId, journeyId),
          eq(journeyEntries.sourcePlaceId, placeId),
        ),
      ),
  )
}

/**
 * Copies a trip's places into the journal as anchors, the owner's alone. Idempotent under overlap:
 * each place is its own insert, guarded in the statement by the place still being on that trip and
 * the journal having no entry about it, and D1 runs a batch serially and atomically. No unique index
 * backs this on purpose — two written entries about one place are legitimate.
 *
 * The audience is checked once, here. The copies then belong to the journal (ADR 0057).
 */
export async function importTripPlaceAnchors(
  scope: TenantScope,
  journeyId: string,
  tripId: string,
  options: { readonly today?: string } = {},
): Promise<AnchorImportResult> {
  const journey = await requireOwnedJourney(scope, journeyId)
  const trip = await requireTrip(scope, tripId)
  if (!canImportTrip(journey, trip)) {
    throw new JourneyTripAudienceError()
  }

  const [tripPlaces, anchored] = await Promise.all([
    placesRepository.findMany(scope, { where: eq(places.tripId, tripId) }),
    scope.db
      .select({ placeId: journeyEntries.sourcePlaceId })
      .from(journeyEntries)
      .where(
        tenantFilter(
          scope,
          journeyEntries,
          eq(journeyEntries.journeyId, journeyId),
          isNotNull(journeyEntries.sourcePlaceId),
        ),
      ),
  ])
  const written = new Set(anchored.map((row) => row.placeId))
  const missing = tripPlaces.filter((place) => !written.has(place.id))
  const alreadyWritten = tripPlaces.length - missing.length
  if (missing.length === 0) {
    return { added: 0, skipped: alreadyWritten, remaining: 0 }
  }

  const [days, assignments, [last]] = await Promise.all([
    listTripDays(scope, tripId),
    listTripAssignments(scope, tripId),
    scope.db
      .select({ sortOrder: max(journeyEntries.sortOrder) })
      .from(journeyEntries)
      .where(
        tenantFilter(
          scope,
          journeyEntries,
          eq(journeyEntries.journeyId, journeyId),
        ),
      ),
  ])
  const dateOfDay = new Map(days.map((day) => [day.id, day.date]))
  const datesOfPlace = new Map<string, Array<string | null>>()
  for (const assignment of assignments) {
    const dates = datesOfPlace.get(assignment.placeId) ?? []
    dates.push(dateOfDay.get(assignment.dayId) ?? null)
    datesOfPlace.set(assignment.placeId, dates)
  }
  const today = options.today ?? todayIso()
  const chunk = inAnchorOrder(
    missing.map((place) => ({
      id: place.id,
      sortOrder: place.sortOrder,
      place,
      date: anchorDate({
        assignedDates: datesOfPlace.get(place.id) ?? [],
        tripStartDate: trip.startDate,
        journalStartedOn: journey.startedOn,
        today,
      }),
    })),
  ).slice(0, MAX_ANCHORS_PER_CALL)

  const firstSortOrder = (last?.sortOrder ?? 0) + 1
  const ids = chunk.map(() => newId())
  await runBatch(
    scope,
    chunk.map(({ place, date }, index) => {
      const located = place.lat !== null && place.lng !== null
      return prepareTenantInsert(
        scope,
        journeyEntries,
        {
          id: ids[index],
          journeyId,
          authorUserId: scope.ctx.userId,
          type: ANCHOR_ENTRY_TYPE,
          title: place.name,
          locationName: place.name,
          lat: located ? place.lat : null,
          lng: located ? place.lng : null,
          sourceTripId: tripId,
          sourcePlaceId: place.id,
          entryDate: date,
          sortOrder: firstSortOrder + index,
        },
        allOf(
          exists(
            scope.db
              .select({ present: sql`1` })
              .from(places)
              .where(
                tenantFilter(
                  scope,
                  places,
                  eq(places.id, place.id),
                  eq(places.tripId, tripId),
                ),
              ),
          ),
          not(writtenAbout(scope, journeyId, place.id)),
        ),
      )
    }),
  )

  const added = await journeyEntriesRepository.count(
    scope,
    inArray(journeyEntries.id, ids),
  )
  return {
    added,
    skipped: alreadyWritten + chunk.length - added,
    remaining: missing.length - chunk.length,
  }
}

export interface JourneyTripLink {
  readonly tripId: string
  readonly title: string
  readonly anchorCount: number
}

/**
 * The trips a journal draws on: the sources of its entries and the trip it was created against,
 * those the viewer can read. A trip they cannot read gets no row and no count (ADR 0007).
 */
export async function listJourneyTrips(
  scope: TenantScope,
  journeyId: string,
): Promise<Array<JourneyTripLink>> {
  const journey = await requireJourney(scope, journeyId)
  const sources = await scope.db
    .select({
      tripId: journeyEntries.sourceTripId,
      anchors: sql<number>`coalesce(sum(${isAnchorEntry}), 0)`,
    })
    .from(journeyEntries)
    .where(
      tenantFilter(
        scope,
        journeyEntries,
        eq(journeyEntries.journeyId, journeyId),
        isNotNull(journeyEntries.sourceTripId),
      ),
    )
    .groupBy(journeyEntries.sourceTripId)

  const anchorsOf = new Map<string, number>()
  if (journey.tripId !== null) anchorsOf.set(journey.tripId, 0)
  for (const row of sources) {
    if (row.tripId !== null) anchorsOf.set(row.tripId, row.anchors)
  }

  const ids = [...anchorsOf.keys()]
  const readable: Array<{ id: string; title: string }> = []
  for (let index = 0; index < ids.length; index += 90) {
    readable.push(
      ...(await readableTrips(scope).findMany({
        where: inArray(trips.id, ids.slice(index, index + 90)),
      })),
    )
  }
  return readable
    .sort(
      (a, b) =>
        Number(b.id === journey.tripId) - Number(a.id === journey.tripId) ||
        a.title.localeCompare(b.title),
    )
    .map((trip) => ({
      tripId: trip.id,
      title: trip.title,
      anchorCount: anchorsOf.get(trip.id) ?? 0,
    }))
}

export interface LinkableTrip {
  readonly tripId: string
  readonly title: string
  readonly startDate: string | null
  readonly endDate: string | null
  /** Its places the journal has no entry about. */
  readonly toAdd: number
}

export interface LinkableTrips {
  readonly audience: JournalAudience
  /** The journal's own trip, whose readers are the audience; `null` for any other audience. */
  readonly audienceTripTitle: string | null
  readonly linkable: ReadonlyArray<LinkableTrip>
}

/** What the import dialog offers: the trips {@link importTripPlaceAnchors} would accept. */
export async function listLinkableTrips(
  scope: TenantScope,
  journeyId: string,
): Promise<LinkableTrips> {
  const journey = await requireOwnedJourney(scope, journeyId)
  const audience = journalAudience(journey)
  // `canImportTrip` as a filter, so the limit applies to what it admits.
  const admitted =
    audience === 'owner'
      ? undefined
      : journey.tripId === null
        ? eq(trips.visibility, 'organization')
        : anyOf(
            eq(trips.id, journey.tripId),
            eq(trips.visibility, 'organization'),
          )
  const [offered, own] = await Promise.all([
    readableTrips(scope).findMany({
      where: allOf(isNull(trips.archivedAt), admitted),
      orderBy: [
        sql`${trips.startDate} is null`,
        desc(trips.startDate),
        asc(trips.title),
      ],
      limit: MAX_LINKABLE_TRIPS,
    }),
    journey.tripId === null
      ? Promise.resolve(null)
      : readableTrips(scope).findOne(eq(trips.id, journey.tripId)),
  ])

  const counts =
    offered.length === 0
      ? []
      : await scope.db
          .select({ tripId: places.tripId, value: count() })
          .from(places)
          .where(
            tenantFilter(
              scope,
              places,
              inArray(
                places.tripId,
                offered.map((trip) => trip.id),
              ),
              not(writtenAbout(scope, journeyId, places.id)),
            ),
          )
          .groupBy(places.tripId)
  const toAdd = new Map(counts.map((row) => [row.tripId, row.value]))

  return {
    audience,
    audienceTripTitle: own?.title ?? null,
    linkable: offered.map((trip) => ({
      tripId: trip.id,
      title: trip.title,
      startDate: trip.startDate,
      endDate: trip.endDate,
      toAdd: toAdd.get(trip.id) ?? 0,
    })),
  }
}
