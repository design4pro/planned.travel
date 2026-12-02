/**
 * Transports — the movements between places: flights, trains, ferries, the hire car.
 *
 * A transport is stored with its own departure/arrival endpoints rather than as a pair of place
 * ids, because most journeys start or end somewhere that is not a place on the itinerary (an
 * airport, a station). A transport may hang off a day, but it does not have to.
 *
 * A long-distance journey is a **chain of stations** rather than a pair of them, and the part
 * between two consecutive stations is a **leg** (`CONTEXT.md`). Legs are rows in `transport_legs`
 * and are written only by {@link saveTransport}, through one planner for the rows; a transport
 * with no rows there is read as the one-leg chain its own flat endpoints already describe, which is
 * why nothing was backfilled and why every journey recorded before chains existed keeps reading
 * exactly as it did.
 */

import {
  and,
  asc,
  count,
  desc,
  eq,
  gte,
  inArray,
  isNotNull,
  sum,
} from 'drizzle-orm'
import { z } from 'zod'
import type { TRANSPORT_SOURCES } from '#/server/db/schema'
import {
  TRANSPORT_MODES,
  TRANSPORT_STATUSES,
  newId,
  transportLegs,
  transports,
} from '#/server/db/schema'
import { createTenantRepository, tenantFilter } from './base'
import { boundParametersPerRow, chunkFor, runBatch } from './batch'
import {
  isUniqueConstraintViolation,
  NotFoundError,
  RepositoryError,
} from './context'
import { listTripDays, requireTripDay } from './days'
import {
  TRIP_WRITE_ROLES,
  assertTripRole,
  assertExpectedTripCurrency,
  requireTrip,
  requireWritableTrip,
} from './trips'

import { ID_PATTERN, ID_TIME_LENGTH } from '#/lib/ids'
import { resolveTimeZone } from '#/lib/time'
import {
  CHAIN_MAX_LEGS,
  CHAIN_MAX_STATIONS,
  CHAIN_MIN_LEGS,
  CHAIN_MIN_STATIONS,
  chainShapeIssue,
} from '#/lib/transport-chain'
import { TRANSPORT_REFUSAL_KEYS } from '#/lib/transport-refusals'
import { TRANSPORT_SAVE_INTENTS } from '#/lib/transport-save-intent'
import { arrivesBeforeDeparts } from '#/lib/transport-timing'
import {
  currencySchema,
  dateSchema,
  definedOnly,
  idSchema,
  latitudeSchema,
  longTextSchema,
  longitudeSchema,
  minorAmountSchema,
  nonNegativeIntSchema,
  shortTextSchema,
  sortOrderSchema,
  timeSchema,
  titleSchema,
} from './validation'
import type { TransportRefusalKey } from '#/lib/transport-refusals'
import type { TransportSaveIntent } from '#/lib/transport-save-intent'
import type { Transport, TransportLeg } from '#/server/db/types'
import type { LegClocks, LegZones } from '#/lib/transport-timing'
import type { BatchStatement } from './batch'
import type { TenantScope } from './base'

export const transportsRepository = createTenantRepository(
  transports,
  'transport',
)

/**
 * The chain's rows live beside the record they hang off rather than in a module
 * of their own: `index.ts` maps one repository to the `transports` table and a
 * leg is the same aggregate, so a second module would split one write across two
 * homes for no gain.
 */
export const transportLegsRepository = createTenantRepository(
  transportLegs,
  'transport leg',
)

/* -------------------------------------------------------------------------------------------------
 * Inputs
 * ---------------------------------------------------------------------------------------------- */

const codeSchema = z.string().trim().min(1).max(8).toUpperCase()

const transportFields = {
  /** The day the journey *departs*. The column keeps its name for the rows already written. */
  dayId: idSchema.nullish(),
  /**
   * The day it lands on, which may be a different one and is never derived from
   * the first: only the traveller knows that the night flight arrives tomorrow.
   */
  arrivalDayId: idSchema.nullish(),
  mode: z.enum(TRANSPORT_MODES).optional(),
  status: z.enum(TRANSPORT_STATUSES).optional(),
  title: titleSchema,
  carrier: shortTextSchema.nullish(),
  serviceNumber: shortTextSchema.nullish(),
  bookingCode: shortTextSchema.nullish(),
  seat: shortTextSchema.nullish(),
  departureName: shortTextSchema.nullish(),
  departureCode: codeSchema.nullish(),
  departureLat: latitudeSchema.nullish(),
  departureLng: longitudeSchema.nullish(),
  departureDate: dateSchema.nullish(),
  departureTime: timeSchema.nullish(),
  departureTimezone: shortTextSchema.nullish(),
  arrivalName: shortTextSchema.nullish(),
  arrivalCode: codeSchema.nullish(),
  arrivalLat: latitudeSchema.nullish(),
  arrivalLng: longitudeSchema.nullish(),
  arrivalDate: dateSchema.nullish(),
  arrivalTime: timeSchema.nullish(),
  arrivalTimezone: shortTextSchema.nullish(),
  distanceMetres: nonNegativeIntSchema.nullish(),
  priceMinor: minorAmountSchema.nullish(),
  currency: currencySchema.nullish(),
  notes: longTextSchema.nullish(),
  sortOrder: sortOrderSchema.optional(),
}

export const createTransportInput = z.object({
  tripId: idSchema,
  expectedTripCurrency: z
    .string()
    .trim()
    .regex(/^[A-Za-z]{3}$/)
    .toUpperCase()
    .optional(),
  ...transportFields,
})
export type CreateTransportInput = z.infer<typeof createTransportInput>

/* -------------------------------------------------------------------------------------------------
 * Reads
 * ---------------------------------------------------------------------------------------------- */

/** A trip's transports in travel order: dated ones first by date and time, undated ideas last. */
export async function listTripTransports(
  scope: TenantScope,
  tripId: string,
  options: {
    readonly mode?: (typeof TRANSPORT_MODES)[number]
    readonly status?: (typeof TRANSPORT_STATUSES)[number]
  } = {},
): Promise<Array<Transport>> {
  return transportsRepository.findMany(scope, {
    where: and(
      eq(transports.tripId, tripId),
      options.mode ? eq(transports.mode, options.mode) : undefined,
      options.status ? eq(transports.status, options.status) : undefined,
    ),
    orderBy: [
      asc(transports.departureDate),
      asc(transports.departureTime),
      asc(transports.sortOrder),
      asc(transports.id),
    ],
  })
}

export async function getTransport(
  scope: TenantScope,
  transportId: string,
): Promise<Transport | null> {
  return transportsRepository.findById(scope, transportId)
}

export async function listDayTransports(
  scope: TenantScope,
  dayId: string,
): Promise<Array<Transport>> {
  return transportsRepository.findMany(scope, {
    where: eq(transports.dayId, dayId),
    orderBy: [asc(transports.departureTime), asc(transports.sortOrder)],
  })
}

/**
 * Every journey of the trip, with its legs, for the board to place into days.
 *
 * The trip is resolved first and the guard lives here rather than in the loader: a private trip's
 * journeys are endpoints, times, service numbers and fares, and a workspace member who cannot open
 * the trip passes the tenant filter (ADR 0007) — so they get a `NotFoundError` rather than a list.
 * No later caller can reach the rows without it.
 *
 * The **records** half answers every transport of the trip rather than only those naming a day. A
 * chained journey's day references live on its legs while its mode, its status and its title live
 * on the record, so a query that filtered the parent by `day_id` would draw every leg of an
 * ordinary chain with the generic glyph and no status. The filter belongs to the payload.
 */
export async function listTripDayTransports(
  scope: TenantScope,
  tripId: string,
): Promise<{
  readonly records: Array<Transport>
  readonly legs: Array<TransportLeg>
}> {
  await requireTrip(scope, tripId)
  const [records, legs] = await Promise.all([
    transportsRepository.findMany(scope, {
      where: eq(transports.tripId, tripId),
      orderBy: [asc(transports.sortOrder), asc(transports.id)],
    }),
    listTripLegs(scope, tripId),
  ])
  return { records, legs }
}

/** The next transport the traveller has to catch, across every trip in the tenant. */
export async function nextDeparture(
  scope: TenantScope,
  options: { readonly from?: string } = {},
): Promise<Transport | null> {
  const from = dateSchema.parse(
    options.from ?? new Date().toISOString().slice(0, 10),
  )
  const rows = await transportsRepository.findMany(scope, {
    where: and(
      gte(transports.departureDate, from),
      eq(transports.status, 'confirmed'),
    ),
    orderBy: [asc(transports.departureDate), asc(transports.departureTime)],
    limit: 1,
  })
  return rows[0] ?? null
}

export interface TransportModeTotals {
  readonly mode: (typeof TRANSPORT_MODES)[number]
  readonly count: number
  readonly distanceMetres: number
}

/** Transports and distance grouped by mode — the "how you travelled" breakdown on the transports screen. */
export async function summariseTripTransports(
  scope: TenantScope,
  tripId: string,
): Promise<Array<TransportModeTotals>> {
  const rows = await scope.db
    .select({
      mode: transports.mode,
      count: count(),
      distanceMetres: sum(transports.distanceMetres),
    })
    .from(transports)
    .where(tenantFilter(scope, transports, eq(transports.tripId, tripId)))
    .groupBy(transports.mode)
    .orderBy(desc(count()))

  return rows.flatMap((row) =>
    (TRANSPORT_MODES as ReadonlyArray<string>).includes(row.mode)
      ? [
          {
            mode: row.mode as (typeof TRANSPORT_MODES)[number],
            count: row.count,
            distanceMetres: Number(row.distanceMetres ?? 0),
          },
        ]
      : [],
  )
}

/** Total distance of a trip's transports, in metres. */
export async function totalTripDistanceMetres(
  scope: TenantScope,
  tripId: string,
): Promise<number> {
  return transportsRepository.sumOf(
    scope,
    transports.distanceMetres,
    and(eq(transports.tripId, tripId), isNotNull(transports.distanceMetres)),
  )
}

/* -------------------------------------------------------------------------------------------------
 * Writes
 * ---------------------------------------------------------------------------------------------- */

/**
 * Resolves both ends of a journey against the trip's own day run and refuses a
 * pair that runs backwards.
 *
 * `requireTripDay` is what makes a day id from the browser a day of *this* trip
 * rather than of any trip the caller can reach — the same guard `dayId` has
 * always had, now applied to both references. The ordering rule is here and not
 * only in the form because the form is a convenience and the repository is the
 * rule; a null on either end is no order to break.
 */
async function requireDayPair(
  scope: TenantScope,
  tripId: string,
  departureDayId: string | null,
  arrivalDayId: string | null,
): Promise<void> {
  const departure =
    departureDayId === null
      ? null
      : await requireTripDay(scope, tripId, departureDayId)
  const arrival =
    arrivalDayId === null
      ? null
      : await requireTripDay(scope, tripId, arrivalDayId)
  if (
    departure !== null &&
    arrival !== null &&
    arrival.dayNumber < departure.dayNumber
  ) {
    throw new RepositoryError(
      `A transport cannot arrive on day ${arrival.dayNumber} and depart on day ${departure.dayNumber}.`,
      'DAY_ORDER',
    )
  }
}

/**
 * Refuses a Transport or a Leg that lands before it takes off.
 *
 * The rule is the dialog's own, from `#/lib/transport-timing`: real instants when both ends name
 * a zone, wall clocks otherwise. It is here and not in the server functions because every writer
 * passes through this file and not all of them through a server function that checked — a chain
 * and a found connection used to reach the table with no ordering check at all.
 */
function requireTimeOrder(
  subject: 'transport' | 'leg',
  clocks: LegClocks,
  zones: LegZones,
): void {
  if (arrivesBeforeDeparts(clocks, zones)) {
    throw new RepositoryError(
      `This ${subject} arrives before it departs. Check the times.`,
      'TIME_ORDER',
    )
  }
}

/** Every leg of a chain, each judged in the zones of the two stations it runs between. */
function requireLegOrder(
  stations: ReadonlyArray<ChainStationInput>,
  legs: ReadonlyArray<ChainLegInput>,
): void {
  legs.forEach((leg, index) => {
    requireTimeOrder('leg', leg, {
      from: stations.at(index)?.timezone,
      to: stations.at(index + 1)?.timezone,
    })
  })
}

export async function createTransport(
  scope: TenantScope,
  input: CreateTransportInput,
): Promise<Transport> {
  const { expectedTripCurrency, ...values } = createTransportInput.parse(input)
  const trip = await requireWritableTrip(scope, values.tripId)
  await assertTripRole(scope, values.tripId, TRIP_WRITE_ROLES)
  assertExpectedTripCurrency(trip, expectedTripCurrency)
  await requireDayPair(
    scope,
    values.tripId,
    values.dayId ?? null,
    values.arrivalDayId ?? null,
  )
  requireTimeOrder('transport', values, {
    from: values.departureTimezone,
    to: values.arrivalTimezone,
  })
  return transportsRepository.insert(scope, values)
}

/**
 * The transport a writer is about to change, once its trip is shown to be one the caller may see and
 * write to: `NotFoundError` when the row is not theirs or sits on a private trip they are not on,
 * `TripArchivedError` when its readable trip is archived, then `TripRoleError` for a reader who cannot edit.
 *
 * The order is the boundary's (ADR 0007): the row, then `requireWritableTrip` on *its* trip, then the role.
 * Asked the other way round, a caller who may not see a private trip and holds one of its transport
 * ids is told `FORBIDDEN` for a row that, from where they stand, does not exist.
 */
async function requireWritableTransport(
  scope: TenantScope,
  transportId: string,
): Promise<Transport> {
  const existing = await transportsRepository.requireById(scope, transportId)
  await requireWritableTrip(scope, existing.tripId)
  await assertTripRole(scope, existing.tripId, TRIP_WRITE_ROLES)
  return existing
}

/**
 * The transport, when it is a transport of `tripId`: `NotFoundError` otherwise, the same answer a
 * missing id gets, so naming another trip's transport reveals nothing about it. For every caller
 * that names a trip and a transport together and then acts on the trip's id - the room it tells,
 * the trail it writes - the counterpart of `requireReservationOfTrip`.
 */
export async function requireTransportOfTrip(
  scope: TenantScope,
  tripId: string,
  transportId: string,
): Promise<Transport> {
  const transport = await transportsRepository.requireById(scope, transportId)
  if (transport.tripId !== tripId) {
    throw new NotFoundError('transport', transportId)
  }
  return transport
}

export async function setTransportStatus(
  scope: TenantScope,
  transportId: string,
  status: (typeof TRANSPORT_STATUSES)[number],
): Promise<Transport> {
  await requireWritableTransport(scope, transportId)
  return transportsRepository.requireUpdate(scope, transportId, {
    status: z.enum(TRANSPORT_STATUSES).parse(status),
  })
}

export async function deleteTransport(
  scope: TenantScope,
  transportId: string,
): Promise<void> {
  await requireWritableTransport(scope, transportId)
  await transportsRepository.requireRemove(scope, transportId)
}

/**
 * Unlinks every transport of this tenant that arrives on one of `dayIds`, and answers how many.
 *
 * Called by the day deleters in `days.ts` immediately before the days go, and that ordering is the
 * whole point. `schema.ts` declares `arrival_day_id` as `on delete: 'set null'`, but it arrived by
 * `ADD COLUMN`, and drizzle-kit writes no `ON DELETE` clause there, so what D1 actually enforces is
 * `NO ACTION` — registered in `migrations-match-schema.test.ts`, ADR 0044. Closing that gap in the
 * database would mean either hand-editing a generated migration or rebuilding the table, so the
 * rule the schema promises is kept here instead: without this, deleting the day a journey lands on
 * raises `FOREIGN KEY constraint failed` (#186).
 *
 * `day_id` needs no such help: it was created with its table, so its `set null` is the deployed one.
 *
 * Scoped like every other statement in this file, so a day id belonging to another organization
 * matches no row rather than clearing one.
 */
export async function unlinkTransportsFromDays(
  scope: TenantScope,
  dayIds: ReadonlyArray<string>,
): Promise<number> {
  const rows = await transportsRepository.updateWhere(
    scope,
    inArray(transports.arrivalDayId, [...dayIds]),
    { arrivalDayId: null },
  )
  return rows.length
}

/* -------------------------------------------------------------------------------------------------
 * The station chain
 * ---------------------------------------------------------------------------------------------- */

/** An IANA name the platform accepts, refused rather than silently rewritten to `UTC`. */
const timeZoneSchema = z
  .string()
  .trim()
  .min(1)
  .max(64)
  .refine((value) => resolveTimeZone(value) === value, {
    message: 'must be an IANA time zone name',
  })

/**
 * One station on the chain — where it is, not when anything happens there.
 *
 * Times are per *leg end* and never per station: a change at Nagoya arrives at 14:05 and leaves at
 * 14:32, so one station carries two clocks and neither belongs to it.
 */
const stationSchema = z.object({
  name: titleSchema,
  code: codeSchema.nullish(),
  lat: latitudeSchema.nullish(),
  lng: longitudeSchema.nullish(),
  /** What makes this endpoint's times readable somewhere else. */
  timezone: timeZoneSchema.nullish(),
})
export type ChainStationInput = z.infer<typeof stationSchema>

/** The part of a leg that is not its two endpoints: the ticket, and the two clocks. */
const chainLegSchema = z.object({
  serviceNumber: shortTextSchema.nullish(),
  platform: shortTextSchema.nullish(),
  seat: shortTextSchema.nullish(),
  departureDayId: idSchema.nullish(),
  arrivalDayId: idSchema.nullish(),
  departureDate: dateSchema.nullish(),
  departureTime: timeSchema.nullish(),
  arrivalDate: dateSchema.nullish(),
  arrivalTime: timeSchema.nullish(),
  sortOrder: sortOrderSchema.optional(),
})
export type ChainLegInput = z.infer<typeof chainLegSchema>

/** The arithmetic between a chain's two arrays, raised as an issue on the object that holds them. */
function refineChainShape(
  { stations, legs }: { stations: Array<unknown>; legs: Array<unknown> },
  ctx: z.RefinementCtx,
): void {
  const issue = chainShapeIssue(stations.length, legs.length)
  if (issue !== null) {
    ctx.addIssue({ code: 'custom', path: [issue.path], message: issue.message })
  }
}

/**
 * A whole chain, as the writer accepts it.
 *
 * Stations and legs arrive apart rather than as legs carrying two endpoints each, and that is the
 * whole of the join guarantee: the station two legs meet at is written once and read into both
 * rows, so leg *i*'s arrival endpoint and leg *i+1*'s departure endpoint cannot disagree about
 * which station they name. `legs.length === stations.length - 1` is then the only arithmetic left,
 * and it is checked here, by the rule `#/lib/transport-chain` shares with the dialog and the server
 * functions, rather than trusted.
 *
 * Both empty is the legal way to say "this journey is not a chain": the rows go and the record's
 * own endpoints are left exactly as they were.
 */
export const transportChainInput = z
  .object({
    stations: z.array(stationSchema).max(CHAIN_MAX_STATIONS),
    legs: z.array(chainLegSchema).max(CHAIN_MAX_LEGS),
  })
  .superRefine(refineChainShape)
export type TransportChainInput = z.input<typeof transportChainInput>

/** One transport's legs, in chain order. */
export async function listTransportLegs(
  scope: TenantScope,
  transportId: string,
): Promise<Array<TransportLeg>> {
  return transportLegsRepository.findMany(scope, {
    where: eq(transportLegs.transportId, transportId),
    orderBy: [asc(transportLegs.position), asc(transportLegs.id)],
  })
}

/** Every leg of a trip, for the desk and for the day timeline. */
export async function listTripLegs(
  scope: TenantScope,
  tripId: string,
): Promise<Array<TransportLeg>> {
  return transportLegsRepository.findMany(scope, {
    where: eq(transportLegs.tripId, tripId),
    orderBy: [
      asc(transportLegs.transportId),
      asc(transportLegs.position),
      asc(transportLegs.id),
    ],
  })
}

/** `''` and `undefined` both mean "no reference"; the column takes `null`. */
function refOf(value: string | null | undefined): string | null {
  return value === null || value === undefined || value === '' ? null : value
}

/**
 * Resolves every day a chain references, then orders each leg's pair.
 *
 * Not `requireDayPair` in a loop: a twelve-leg chain names at most thirteen
 * distinct days but up to twenty-four references, and awaiting each in turn is
 * twenty-four sequential D1 round trips inside one request. The distinct ids are
 * resolved once and concurrently — every one of them still through
 * `requireTripDay`, so a day of another trip is still a `NotFoundError` and not
 * a reference written quietly across a boundary — and the ordering rule is then
 * arithmetic over numbers already in hand.
 */
async function requireChainDays(
  scope: TenantScope,
  tripId: string,
  legs: ReadonlyArray<ChainLegInput>,
): Promise<void> {
  const pairs = legs.map((leg) => [
    refOf(leg.departureDayId),
    refOf(leg.arrivalDayId),
  ])
  const ids = new Set(pairs.flat().filter((id): id is string => id !== null))

  const numbers = new Map<string, number>()
  await Promise.all(
    [...ids].map(async (id) => {
      const day = await requireTripDay(scope, tripId, id)
      numbers.set(id, day.dayNumber)
    }),
  )

  for (const [departureDayId, arrivalDayId] of pairs) {
    if (departureDayId === null || arrivalDayId === null) {
      continue
    }
    const departure = numbers.get(departureDayId)
    const arrival = numbers.get(arrivalDayId)
    if (
      departure !== undefined &&
      arrival !== undefined &&
      arrival < departure
    ) {
      throw new RepositoryError(
        `A leg cannot arrive on day ${arrival} and depart on day ${departure}.`,
        'DAY_ORDER',
      )
    }
  }
}

/** The record columns a chain owns: the flat form of its outer stations and their clocks. */
type ChainEndpoints = Pick<
  typeof transports.$inferInsert,
  | 'departureName'
  | 'departureCode'
  | 'departureLat'
  | 'departureLng'
  | 'departureTimezone'
  | 'departureDate'
  | 'departureTime'
  | 'arrivalName'
  | 'arrivalCode'
  | 'arrivalLat'
  | 'arrivalLng'
  | 'arrivalTimezone'
  | 'arrivalDate'
  | 'arrivalTime'
>

/**
 * The statements that put a chain in place of whatever the transport had, and the endpoints the
 * record takes from it.
 *
 * The one place that plans the rows of `transport_legs`, so that "the outer stations are the
 * record's endpoints" is stated once. `endpoints` is `null` for an empty chain: the record's own endpoints
 * are then the journey and are left as they were.
 *
 * The chain is rewritten by delete-and-reinsert, so a leg's day position would be lost on every
 * edit — and since the planner reads `sort_order`, renaming a service number would throw the whole
 * journey to the head of its day. The previous row at the same `position` hands its value on when
 * it departed from the same day; identity by position is a heuristic, and what a station inserted
 * mid-chain mis-carries, the next reorder of that day re-places.
 */
function planChain(
  scope: TenantScope,
  parent: { readonly id: string; readonly tripId: string },
  { stations, legs }: z.output<typeof transportChainInput>,
  previousLegs: ReadonlyArray<TransportLeg>,
): { statements: Array<BatchStatement>; endpoints: ChainEndpoints | null } {
  const previous = new Map(previousLegs.map((row) => [row.position, row]))

  const rows = legs.map((leg, index) => {
    // `stations[index + 1]` exists for every leg: the refinement above fixed the arithmetic.
    const from = stations[index]
    const to = stations[index + 1]
    const departureDayId = refOf(leg.departureDayId)
    const carried = previous.get(index)
    const keptSortOrder =
      carried !== undefined && carried.departureDayId === departureDayId
        ? carried.sortOrder
        : index
    return {
      organizationId: scope.ctx.organizationId,
      tripId: parent.tripId,
      transportId: parent.id,
      position: index,
      fromName: from.name,
      fromCode: from.code ?? null,
      fromLat: from.lat ?? null,
      fromLng: from.lng ?? null,
      fromTimezone: from.timezone ?? null,
      toName: to.name,
      toCode: to.code ?? null,
      toLat: to.lat ?? null,
      toLng: to.lng ?? null,
      toTimezone: to.timezone ?? null,
      serviceNumber: leg.serviceNumber ?? null,
      platform: leg.platform ?? null,
      seat: leg.seat ?? null,
      departureDayId,
      arrivalDayId: refOf(leg.arrivalDayId),
      departureDate: leg.departureDate ?? null,
      departureTime: leg.departureTime ?? null,
      arrivalDate: leg.arrivalDate ?? null,
      arrivalTime: leg.arrivalTime ?? null,
      sortOrder: leg.sortOrder ?? keptSortOrder,
    }
  })

  const statements: Array<BatchStatement> = [
    scope.db
      .delete(transportLegs)
      .where(
        tenantFilter(
          scope,
          transportLegs,
          eq(transportLegs.transportId, parent.id),
        ),
      ),
  ]
  const first = rows.at(0)
  const last = rows.at(-1)
  if (first === undefined || last === undefined) {
    return { statements, endpoints: null }
  }

  // One statement per chunk, still inside the one batch: a whole chain in one insert binds
  // more parameters than D1 accepts from its fourth leg on.
  const size = chunkFor(boundParametersPerRow(transportLegs))
  for (let index = 0; index < rows.length; index += size) {
    statements.push(
      scope.db.insert(transportLegs).values(rows.slice(index, index + size)),
    )
  }
  return {
    statements,
    endpoints: {
      departureName: first.fromName,
      departureCode: first.fromCode,
      departureLat: first.fromLat,
      departureLng: first.fromLng,
      departureTimezone: first.fromTimezone,
      departureDate: first.departureDate,
      departureTime: first.departureTime,
      arrivalName: last.toName,
      arrivalCode: last.toCode,
      arrivalLat: last.toLat,
      arrivalLng: last.toLng,
      arrivalTimezone: last.toTimezone,
      arrivalDate: last.arrivalDate,
      arrivalTime: last.arrivalTime,
    },
  }
}

/* -------------------------------------------------------------------------------------------------
 * A transport and its legs, saved as one
 * ---------------------------------------------------------------------------------------------- */

/**
 * Thrown when a save names a Transport this workspace no longer has: an `edit` of a row that was
 * deleted in another tab, or a re-search of one.
 *
 * The `message` is a catalogue key from `TRANSPORT_REFUSAL_KEYS`, never a sentence, and the class is
 * deliberately **not** in `AUTHORED_ERROR_NAMES` (`src/server/errors/public.ts`): that list is
 * closed by `docs/SPEC.md` §9 rule 10 because each of its entries reaches the reader in English.
 * A key is resolved by the dialog in the reader's own locale instead, and `classifyFailure` lets it
 * through by exact match on the key, not on this class - so a row of another workspace, which the
 * scope cannot tell from a deleted one, and a row of another trip, which the lookup would
 * otherwise tell from one, get the same answer and confirm nothing.
 *
 * It is thrown only where "the row is gone" is the whole story, and only for an `edit`. A trip that
 * is not there, a `create` of the id of a row on another trip and a clash with the id of another
 * workspace's row stay {@link NotFoundError} diagnostics.
 */
export class TransportRefusalError extends RepositoryError {
  constructor(key: TransportRefusalKey = TRANSPORT_REFUSAL_KEYS[0]) {
    super(key, 'TRANSPORT_REFUSED')
  }
}

/**
 * What a save answers for a row that is no longer there after it was read: the gone refusal for an
 * `edit`, which is the traveller's own transport vanishing under them, and the plain diagnostic for
 * a `create`, whose id the caller invented and whose row nobody else could have known to delete.
 */
function goneError(
  intent: TransportSaveIntent,
  transportId: string,
): RepositoryError {
  return intent === 'edit'
    ? new TransportRefusalError()
    : new NotFoundError('transport', transportId)
}

/**
 * Whether the row is no longer there, asked after a failed save.
 *
 * A read that fails too answers "not known", so the caller rethrows the failure that mattered
 * rather than the later one.
 */
async function isGone(
  scope: TenantScope,
  transportId: string,
): Promise<boolean> {
  try {
    return (await transportsRepository.findById(scope, transportId)) === null
  } catch {
    return false
  }
}

/**
 * One Transport with its chain, as the dialog saves it.
 *
 * `transportId` is the row's identity and the caller mints it for a new transport: saving the same
 * draft twice is then an edit of the row the first press wrote, not a second row.
 *
 * **A new row's id is untrusted input.** The caller mints it, so a row that does not exist yet is
 * inserted only under an id of the generator's exact shape whose time prefix lies within
 * {@link CLIENT_ID_WINDOW_MS} of the server's clock. Anything else is refused as a foreign id is,
 * and so is an id that clashes with a row of another workspace: the three answers are one error
 * class, one code and one message once the id is taken out of it, and no insert ever resolves a
 * clash by overwriting. A row the caller's scope already holds is edited whatever its id or age.
 *
 * **The record is a patch.** Every field is optional, `title` included: a row that already exists
 * keeps whatever the record leaves out, so a caller that has nothing to say about the title (a
 * re-search) sends none and cannot write back a title it read earlier. A row that does not exist yet
 * needs one, and a save without it is refused with `TITLE_REQUIRED` before the batch.
 *
 * `intent` says what the caller means, and it only chooses between two outcomes that are both
 * inside the caller's own scope, so it widens no access: `edit` refuses a row that is not there
 * (deleted in another tab, or never the caller's) with a {@link TransportRefusalError} instead of
 * writing it back, and `create` of an id
 * the caller already wrote stays an edit, which is what makes a double press safe. Whether the row
 * exists is still decided here, inside the caller's scope, and never from the caller's say-so.
 */
export const saveTransportInput = z.object({
  tripId: idSchema,
  expectedTripCurrency: z
    .string()
    .trim()
    .regex(/^[A-Za-z]{3}$/)
    .toUpperCase()
    .optional(),
  transportId: idSchema,
  intent: z.enum(TRANSPORT_SAVE_INTENTS),
  record: z.object(transportFields).partial(),
  chain: transportChainInput,
})
export type SaveTransportInput = z.input<typeof saveTransportInput>

/** Where a saved journey's connection came from, stamped by the server on a provider save only. */
export type TransportProvenance = {
  sourceProvider: (typeof TRANSPORT_SOURCES)[number]
  retrievedAt: Date
}

/**
 * How far from the server's clock the time prefix of a client-minted Transport id may lie, in
 * either direction. Lists order by sort order and then by `id`, so a prefix the client forged would
 * let it pin its own row ahead of or behind the rows of its workspace that tie on sort order. A
 * day is wide enough for a client clock that is off by hours and for a draft left open overnight,
 * and a tighter window would refuse honest travellers for no gain.
 */
export const CLIENT_ID_WINDOW_MS = 24 * 60 * 60 * 1000

/**
 * Whether `id` is an id this server would accept for a row it has not seen: exactly the shape the
 * shared generator produces, with a time prefix within {@link CLIENT_ID_WINDOW_MS} of the server's
 * clock. The prefix is read only after the shape matched, so it is always nine base-36 digits.
 */
function isAcceptableNewId(id: string): boolean {
  if (!ID_PATTERN.test(id)) {
    return false
  }
  const mintedAt = parseInt(id.slice(0, ID_TIME_LENGTH), 36)
  return Math.abs(mintedAt - Date.now()) <= CLIENT_ID_WINDOW_MS
}

/** What a save answers: the record as written, and the chain it now has. */
export interface SavedTransport {
  readonly transport: Transport
  readonly legs: Array<TransportLeg>
}

/** The title a new row is inserted with, or the refusal that stops the save before the batch. */
function requireNewTitle(title: string | undefined): string {
  if (title === undefined) {
    throw new RepositoryError('A transport needs a title.', 'TITLE_REQUIRED')
  }
  return title
}

/**
 * Saves a Transport and its Legs in **one batch**: the record is created or updated, the chain
 * replaced, and the record's endpoints taken from the chain's outer stations — all or nothing, so
 * a half-saved transport is not a state this path can leave behind.
 *
 * **The record's day pair is the caller's.** Nothing here derives a day from the legs: a night
 * train leaves on one day and lands on another and only the traveller knows which. Each leg's days
 * are resolved against the trip like the chain's own, and the record's pair is ordered over the
 * row that results.
 *
 * **Every refusal comes before the batch.** The trip, the role, the existence of the record an
 * `edit` names and its agreement with that trip, both orderings and every day reference are
 * checked first, so a refused save has written nothing; the batch then covers what only the
 * database can refuse. The existence check comes ahead of every ordering rule, so an `edit` of a
 * row of another workspace gets the answer an absent id gets, a {@link TransportRefusalError}, and
 * never a timing refusal that would confirm it exists.
 *
 * **An `edit` never inserts.** A row that is not there is a {@link TransportRefusalError}, and a row
 * deleted between the read and the batch is one too: the update then matches nothing, and a chain
 * that could not be attached to the vanished parent is answered the same way. So is the id of a row
 * that belongs to another trip, since the lookup is by workspace and any other answer would tell a
 * member who cannot read that trip that the row exists. A `create` of such an id stays a
 * `NotFoundError`.
 */
export async function saveTransport(
  scope: TenantScope,
  input: SaveTransportInput,
  provenance: TransportProvenance | null = null,
): Promise<SavedTransport> {
  const { tripId, transportId, intent, record, chain, expectedTripCurrency } =
    saveTransportInput.parse(input)
  await requireTrip(scope, tripId)

  const existing = await transportsRepository.findById(scope, transportId)
  const elsewhere = existing !== null && existing.tripId !== tripId
  // An edit of a row that is not on this trip is answered as one that is not there at all: the
  // lookup is by workspace, so a different answer would tell a member who cannot read the trip a
  // row sits on that the row exists.
  if (intent === 'edit' && (existing === null || elsewhere)) {
    throw new TransportRefusalError()
  }
  if (elsewhere) {
    throw new NotFoundError('transport', transportId)
  }
  // Only a row the scope has not seen is inserted, so only then is the id the caller's invention.
  // It is refused as a foreign id is, so a malformed id and the real id of another workspace's
  // row get one answer; an existing row of the caller's own scope is edited whatever its age.
  if (existing === null && !isAcceptableNewId(transportId)) {
    throw new NotFoundError('transport', transportId)
  }
  const trip = await requireWritableTrip(scope, tripId)
  await assertTripRole(scope, tripId, TRIP_WRITE_ROLES)
  assertExpectedTripCurrency(trip, expectedTripCurrency)
  // An insert needs a title and an update does not. The check sits after the scoped lookup, the
  // trip agreement and the role, so it tells a caller nothing about a row they cannot see: a
  // foreign id and an id that never existed are both "not here yet" and are refused alike.
  const newTitle = existing === null ? requireNewTitle(record.title) : null

  requireLegOrder(chain.stations, chain.legs)
  await requireChainDays(scope, tripId, chain.legs)

  const previousLegs =
    existing === null ? [] : await listTransportLegs(scope, transportId)
  const { statements, endpoints } = planChain(
    scope,
    { id: transportId, tripId },
    chain,
    previousLegs,
  )
  // An omitted field is left out of the update's `SET`, so it keeps the stored value.
  // Provenance comes from the server, never the client record, so a traveller cannot mark a row as a HERE connection.
  const values = {
    ...definedOnly(record),
    ...endpoints,
    ...(provenance ?? {}),
  }

  await requireDayPair(
    scope,
    tripId,
    'dayId' in values ? (values.dayId ?? null) : (existing?.dayId ?? null),
    'arrivalDayId' in values
      ? (values.arrivalDayId ?? null)
      : (existing?.arrivalDayId ?? null),
  )
  const resulting = { ...existing, ...values }
  requireTimeOrder('transport', resulting, {
    from: resulting.departureTimezone,
    to: resulting.arrivalTimezone,
  })

  // The record goes first: the legs reference it. An update with nothing to set (an empty record
  // and an empty chain) has nothing to write, and drizzle refuses an empty `SET`.
  const recordStatements: Array<BatchStatement> = []
  if (newTitle !== null) {
    recordStatements.push(
      scope.db.insert(transports).values({
        ...values,
        title: newTitle,
        id: transportId,
        tripId,
        organizationId: scope.ctx.organizationId,
      }),
    )
  } else if (Object.keys(values).length > 0) {
    recordStatements.push(
      scope.db
        .update(transports)
        .set(values)
        .where(tenantFilter(scope, transports, eq(transports.id, transportId))),
    )
  }
  try {
    await runBatch(scope, [...recordStatements, ...statements])
  } catch (cause) {
    // The scope sees no row under this id, so a primary-key refusal on the insert means the id
    // belongs to a row outside the scope: answer it like every other foreign id, not as a raw
    // database failure. The batch has rolled back, so nothing of either row has changed.
    if (existing === null && isUniqueConstraintViolation(cause)) {
      throw new NotFoundError('transport', transportId)
    }
    // An update of a row deleted since the read matches nothing, and the legs that were to hang off
    // it then fail on their foreign key. That is the same "not there" the read would have said.
    if (existing !== null && (await isGone(scope, transportId))) {
      throw goneError(intent, transportId)
    }
    throw cause
  }

  // An update of a row deleted since the read can match nothing without any statement failing, so
  // the row read back is where that shows.
  const saved = await transportsRepository.findById(scope, transportId)
  if (saved === null) {
    throw goneError(intent, transportId)
  }
  return { transport: saved, legs: await listTransportLegs(scope, transportId) }
}

/* -------------------------------------------------------------------------------------------------
 * A connection the traveller did not have to look up
 * ---------------------------------------------------------------------------------------------- */

/**
 * A connection found by the transit proxy, as this repository accepts it.
 *
 * Everything about it is ordinary. A found connection is a `transports` row with a mode already in
 * {@link TRANSPORT_MODES} and a chain of stations in `transport_legs` — the shapes `03-S2b`
 * already built — so a saved connection is editable afterwards exactly like a journey somebody
 * typed by hand, and nothing about it needs a second table, a second writer or a second screen.
 *
 * `transportId` is what separates the two acts this input describes: absent, the connection is
 * saved as a new journey; present, it **replaces the route of a journey that already exists**
 * while keeping its identity, its status and its booking fields.
 */
export const searchedConnectionInput = z
  .object({
    tripId: idSchema,
    expectedTripCurrency: z
      .string()
      .trim()
      .regex(/^[A-Za-z]{3}$/)
      .toUpperCase()
      .optional(),
    /** Absent for a new journey; the record being re-searched otherwise. */
    transportId: idSchema.nullish(),
    mode: z.enum(TRANSPORT_MODES),
    title: titleSchema,
    /** Minor units beside a three-letter code, or neither. A fare is never guessed. */
    priceMinor: minorAmountSchema.nullish(),
    currency: currencySchema.nullish(),
    stations: z
      .array(stationSchema)
      .min(CHAIN_MIN_STATIONS)
      .max(CHAIN_MAX_STATIONS),
    legs: z.array(chainLegSchema).min(CHAIN_MIN_LEGS).max(CHAIN_MAX_LEGS),
  })
  .superRefine(refineChainShape)
export type SearchedConnectionInput = z.input<typeof searchedConnectionInput>

/** What the save answers: the record, and the chain it now has. */
export type SavedConnection = SavedTransport

/**
 * The legs of a re-search, given the days the journey was anchored to before it.
 *
 * A search result knows dates and clocks and no day of the trip, so the dialog sends legs that name
 * none, and a chain written as sent would take the journey off every day of the plan: the planner
 * draws a record that has legs through its legs alone, each on its departure day. A leg that names
 * no day therefore takes the anchor the journey had, and a day the caller does name always wins.
 *
 * What a new leg is offered, in this order, for the same and for a different number of legs:
 *
 * 1. **The same number of legs** first offers each position's own pair.
 * 2. **The first leg's departure** then falls back to the first old leg that names a departure day,
 *    and after that to the record's own `day_id`.
 * 3. **The last leg's arrival** falls back to the last old leg that names an arrival day, and after
 *    that to the record's own `arrival_day_id`.
 *
 * The record's pair is the last resort rather than a rule for a journey that has no legs: a journey
 * the pre-#788 re-search damaged kept the record's days and lost the legs', and this brings it back.
 * The legs between the ends of a changed-count chain stay unanchored, because which of them belongs
 * to which day is not something the old chain can say.
 *
 * A carried day never makes the re-search fail. One that the trip no longer has is not carried (the
 * next candidate is), and a pair that would arrive before it departs loses the side that was
 * carried (the arrival first), except that a day borrowed from another leg or the record never
 * costs a leg the day its own position had. A pair the caller named in full is left to {@link requireChainDays},
 * which refuses it.
 */
async function carryAnchors(
  scope: TenantScope,
  existing: Transport,
  legs: ReadonlyArray<ChainLegInput>,
): Promise<Array<ChainLegInput>> {
  const [previous, tripDays] = await Promise.all([
    listTransportLegs(scope, existing.id),
    listTripDays(scope, existing.tripId),
  ])
  const dayNumbers = new Map(tripDays.map((day) => [day.id, day.dayNumber]))
  const usable = (id: string | null | undefined): string | null =>
    id !== undefined && id !== null && dayNumbers.has(id) ? id : null
  const firstUsable = (ids: ReadonlyArray<string | null>): string | null =>
    ids.map(usable).find((id) => id !== null) ?? null

  // The two ends of the old journey, by the legs first and the record's own pair last.
  const start = firstUsable([
    ...previous.map((leg) => leg.departureDayId),
    existing.dayId,
  ])
  const end = firstUsable([
    ...previous.map((leg) => leg.arrivalDayId).reverse(),
    existing.arrivalDayId,
  ])

  // What each new leg is offered: its own position's pair when the shape is unchanged, then the two
  // ends of the old journey on the first and the last leg. `borrowed` marks a day that came from
  // another leg or the record rather than from the leg's own position.
  const offered = legs.map((_leg, index) => {
    const position =
      previous.length === legs.length ? previous.at(index) : undefined
    const own = {
      departure: usable(position?.departureDayId),
      arrival: usable(position?.arrivalDayId),
    }
    return {
      departureDayId: own.departure ?? (index === 0 ? start : null),
      arrivalDayId: own.arrival ?? (index === legs.length - 1 ? end : null),
      borrowed: {
        departure: own.departure === null,
        arrival: own.arrival === null,
      },
    }
  })

  return legs.map((leg, index) => {
    const named = {
      departure: refOf(leg.departureDayId),
      arrival: refOf(leg.arrivalDayId),
    }
    const carried = {
      departure:
        named.departure === null ? offered[index].departureDayId : null,
      arrival: named.arrival === null ? offered[index].arrivalDayId : null,
    }
    const departure = named.departure ?? carried.departure
    const arrival = named.arrival ?? carried.arrival

    const from = departure === null ? undefined : dayNumbers.get(departure)
    const to = arrival === null ? undefined : dayNumbers.get(arrival)
    const inverted = from !== undefined && to !== undefined && to < from
    // Of an inverted pair the carried departure goes only when it is the only carried side, or when
    // it was borrowed and the arrival is the leg's own; otherwise the carried arrival goes.
    const dropDeparture =
      carried.departure !== null &&
      (carried.arrival === null ||
        (offered[index].borrowed.departure && !offered[index].borrowed.arrival))
    const dropArrival = carried.arrival !== null && !dropDeparture
    return {
      ...leg,
      departureDayId: inverted && dropDeparture ? named.departure : departure,
      arrivalDayId: inverted && dropArrival ? null : arrival,
    }
  })
}

/**
 * Save a found connection as a first-class journey, or replace the route of one already saved.
 *
 * **It writes through {@link saveTransport}**, the writer behind the hand-typed dialog, so a found
 * connection is one batch as well: the record, the delete and the inserts of the chain, and the
 * record's endpoints taken from the outer stations all land together or not at all. A first save
 * used to be a `createTransport` followed by a chain write, and a second half that never landed
 * left a journey with no chain behind it.
 *
 * **A new journey gets its id here.** The writer needs one and the browser sends none for a
 * connection nobody has saved; the status is left to the column's own default, because a
 * connection somebody chose is not a connection anybody booked. Saving the same found connection
 * twice is two journeys: only a draft the dialog minted an id for is an edit of the row its first
 * press wrote.
 *
 * **A re-search keeps the record.** The plan's story is a timetable change that must not cost the
 * traveller their booking code and their seat, so the writer is handed an empty record: no title,
 * mode, status, price or booking field is sent, those stay where they were, and only the stations,
 * the legs and the flat endpoints derived from them move. The title is left out on purpose, so a
 * rename that lands between the read above and the batch is never written back. A journey
 * re-searched is the same journey.
 *
 * **The transport is resolved before the writer is asked.** Two ids arrive from the browser and a
 * well-formed one is not an authorised one, and the writer would take an id it cannot find as the
 * identity of a new row. Resolving it here inside the caller's scope is what makes a transport of
 * another workspace a {@link TransportRefusalError}, the answer an absent id gets, rather than a
 * journey created under a client-chosen id; the agreement of the transport with the trip is checked
 * here too, and again by the writer, because within one workspace a transport of *another* trip
 * would otherwise be re-routed by a caller who named a trip they can see and a transport they can
 * also see.
 *
 * **No day reference is invented, and none is lost.** A timetable knows dates and clocks; it does
 * not know which day of the trip they are. The legs carry the wall clocks the provider stated and
 * the day selects in the dialog stay the traveller's to answer, which is the same posture `03-S1`
 * took for the two ends of a journey typed by hand. A first save therefore anchors nothing; a
 * re-search keeps the anchor the journey already had, through {@link carryAnchors}, because the
 * planner draws a chained journey on its legs' days alone and a chain written with none would take
 * it off the plan.
 */
export async function saveSearchedConnection(
  scope: TenantScope,
  input: SearchedConnectionInput,
): Promise<SavedConnection> {
  const values = searchedConnectionInput.parse(input)

  // The trip first, as the writer does: a trip the caller cannot see is a diagnostic, and only a
  // journey missing from a trip they can see is the gone refusal.
  await requireTrip(scope, values.tripId)
  const requested = values.transportId ?? null
  const existing =
    requested === null
      ? null
      : await transportsRepository.findById(scope, requested)
  if (
    requested !== null &&
    (existing === null || existing.tripId !== values.tripId)
  ) {
    throw new TransportRefusalError()
  }

  return saveTransport(
    scope,
    {
      tripId: values.tripId,
      expectedTripCurrency: values.expectedTripCurrency,
      transportId: existing?.id ?? newId(),
      intent: existing === null ? 'create' : 'edit',
      record:
        existing === null
          ? {
              mode: values.mode,
              title: values.title,
              priceMinor: values.priceMinor,
              currency: values.currency,
            }
          : {},
      chain: {
        stations: values.stations,
        legs:
          existing === null
            ? values.legs
            : await carryAnchors(scope, existing, values.legs),
      },
    },
    // Every connection this path saves came from a provider search, so a re-search refreshes its clock.
    { sourceProvider: 'here', retrievedAt: new Date() },
  )
}
