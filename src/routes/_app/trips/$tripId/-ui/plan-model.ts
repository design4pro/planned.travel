/**
 * From the trip's rows to the planner's view models.
 *
 * The materialiser behind `plan-board.ts`, which owns what order a Day reads in: this
 * file turns an arrangement into the view models the three surfaces draw — the itinerary
 * rail, the ideas rail and the map. Keeping it pure buys two things: every date and duration is formatted exactly once, and
 * the optimistic board is derived from an arrangement (`PlanOrder`) rather than
 * patched in place, so an in-flight drag and the loader's truth cannot diverge into
 * two half-correct lists.
 *
 * The row index deliberately holds *two* entries per place — one under its assignment
 * id and one under its idea id. A drag between the rails changes which of the two the
 * board asks for before the server has confirmed anything, and having both means the
 * optimistic render never has to invent a row.
 */

import { ideaItemId, isLegItemId, isNoteItemId } from '#/components/planner'
import {
  formatNumber,
  formatTime,
  formatTimeRange,
  formatWeekday,
} from '../../../-lib/format'
import { dayStopStretches } from '#/lib/geo/handoff'
import { DEFAULT_LOCALE } from '#/lib/i18n/locales'

import type { Locale } from '#/lib/i18n/locales'
import type { Translate } from '#/lib/i18n'

import type { MapCategory, MapPlace } from '#/components/map'
import type {
  PlanOrder,
  PlannerCategory,
  PlannerDay,
  PlannerItem,
  PlannerNote,
  PlannerRow,
  PlannerStay,
  PlannerTransport,
} from '#/components/planner'
import type {
  PlanBoardDay,
  PlanBoardPayload,
  PlanBoardPlace,
  PlanBoardStay,
} from '../-server/plan'
import {
  daySegments,
  drawsRoadLine,
  segmentsSignature,
} from '#/lib/map/segments'
import { distanceMetres } from '#/lib/map/routes'
import type { LngLat } from '#/lib/map/bounds'
import type { RouteDay } from '#/lib/map/routes'
import type { DayRouting, RoutedSegment } from '#/lib/map/segments'

/** Minutes into the compact `2h 30m` the rails use. */
export function formatDuration(minutes: number | null): string | null {
  if (minutes === null || minutes <= 0) return null
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return `${rest}m`
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}m`
}

/** Metres into `450 m` / `2.4 km` / `18 km`, matching the route sheet's scale bar. */
export function formatMetres(metres: number): string {
  if (metres < 1000) return `${Math.round(metres / 10) * 10} m`
  const km = metres / 1000
  return km < 10 ? `${km.toFixed(1)} km` : `${Math.round(km)} km`
}

/**
 * A day's name, or the ordinal the map pin already says when it has none.
 *
 * `atlas.map.pin.day` rather than a key of its own: the rail header, the day
 * section's `aria-label` and the pin over that day's stops all name the same day,
 * and one sentence in the catalogue is what keeps them from drifting apart per
 * locale. The numeral is formatted the way `DayPin` formats it for the same key —
 * identical output today, since `src/lib/format-tables.ts` pins every locale to
 * `-u-nu-latn`, and identical still if a row there ever stops being pinned.
 */
function titleOf(day: PlanBoardDay, t: Translate, locale: Locale): string {
  return (
    day.title ??
    t('atlas.map.pin.day', { day: formatNumber(day.dayNumber, locale) })
  )
}

/**
 * Every row the board could need, keyed by draggable id.
 *
 * A scheduled stop carries its assignment's times, length, note and booking state; an
 * idea carries only the place, because an unscheduled place has no times to carry.
 * `dayNumber` is filled in later from the arrangement rather than stored here — it is
 * a property of where the row currently *is*, and during a drag that is not yet what
 * the server thinks.
 */
function rowIndexOf(payload: PlanBoardPayload): Map<string, PlannerRow> {
  const placeById = new Map(payload.places.map((place) => [place.id, place]))
  const rows = new Map<string, PlannerRow>()

  const base = (
    place: PlanBoardPlace,
  ): Omit<
    PlannerRow,
    | 'itemId'
    | 'assignmentId'
    | 'time'
    | 'duration'
    | 'note'
    | 'reservationStatus'
    | 'dayNumber'
  > => ({
    placeId: place.id,
    name: place.name,
    location: place.address ?? place.city,
    categoryId: place.categoryId,
    imageUrl: place.imageUrl,
    photo: place.photo,
    rating: place.rating,
    lng: place.lng,
    lat: place.lat,
    visited: place.isVisited,
  })

  for (const place of payload.places) {
    rows.set(ideaItemId(place.id), {
      ...base(place),
      itemId: ideaItemId(place.id),
      assignmentId: null,
      time: null,
      duration: formatDuration(place.durationMinutes),
      note: null,
      reservationStatus: 'none',
      dayNumber: null,
    })
  }

  for (const day of payload.days) {
    for (const stop of day.stops) {
      const place = placeById.get(stop.placeId)
      if (place === undefined) continue
      rows.set(stop.assignmentId, {
        ...base(place),
        itemId: stop.assignmentId,
        assignmentId: stop.assignmentId,
        time: formatTimeRange(stop.startTime, stop.endTime),
        duration: formatDuration(stop.durationMinutes ?? place.durationMinutes),
        note: stop.notes,
        reservationStatus: stop.reservationStatus,
        transportMode: stop.transportMode,
        dayNumber: day.dayNumber,
      })
    }
  }

  return rows
}

/** A stay as a day header draws it: its times formatted once, here, like every other time. */
function plannerStayOf(stay: PlanBoardStay, locale: Locale): PlannerStay {
  return {
    id: stay.id,
    name: stay.name,
    startDayId: stay.startDayId,
    endDayId: stay.endDayId,
    checkIn: formatTimeRange(stay.checkInTime, stay.checkInEndTime, locale),
    checkOut: formatTime(stay.checkOutTime),
    reservationId: stay.reservationId,
  }
}

export interface PlanModel {
  readonly days: ReadonlyArray<PlannerDay>
  readonly ideas: ReadonlyArray<PlannerRow>
  readonly categories: ReadonlyArray<PlannerCategory>
  /** Every row the board can show, by draggable id. */
  readonly rowsByItem: ReadonlyMap<string, PlannerRow>
  /** The row currently representing a place, by place id — the map's index. */
  readonly rowsByPlace: ReadonlyMap<string, PlannerRow>
  /** Which day each place sits on right now, for the pin numeral. */
  readonly dayNumberByPlace: ReadonlyMap<string, number>
  readonly scheduledCount: number
  readonly stopCountByCategory: Readonly<Record<string, number>>
}

/**
 * Materialises the board for one arrangement.
 *
 * Pure and cheap: two passes over a few dozen rows. Called on every render of the
 * screen with a memo, and on every frame of a drag with the optimistic arrangement,
 * which is what makes a drop feel instant while the write is still in the air.
 */
export function planModel(
  payload: PlanBoardPayload,
  order: PlanOrder,
  t: Translate,
  locale: Locale = DEFAULT_LOCALE,
  notes: ReadonlyMap<string, PlannerNote> = new Map(),
  journeys: ReadonlyMap<string, PlannerTransport> = new Map(),
): PlanModel {
  const rowsByItem = rowIndexOf(payload)
  const dayMeta = new Map(payload.days.map((day) => [day.dayId, day]))

  const days: Array<PlannerDay> = []
  const dayNumberByPlace = new Map<string, number>()
  const rowsByPlace = new Map<string, PlannerRow>()
  const stopCountByCategory: Record<string, number> = {}

  for (const entry of order.days) {
    const meta = dayMeta.get(entry.dayId)
    if (meta === undefined) continue

    const items: Array<PlannerItem> = []
    const rows: Array<PlannerRow> = []
    for (const itemId of entry.itemIds) {
      // An id the payload cannot resolve is skipped rather than invented: a delete one
      // tab behind leaves exactly that, and the next invalidate reconciles it.
      if (isNoteItemId(itemId)) {
        const note = notes.get(itemId)
        if (note !== undefined) items.push({ kind: 'note', note })
        continue
      }
      // A journey is not a place: it is a row of the day and never of `rows`, which
      // is the stop-only projection used by the map pins.
      if (isLegItemId(itemId)) {
        const transport = journeys.get(itemId)
        if (transport !== undefined)
          items.push({ kind: 'transport', transport })
        continue
      }

      const row = rowsByItem.get(itemId)
      if (row === undefined) continue
      // The row's day is where the arrangement puts it, not where the payload
      // recorded it — the two differ for exactly as long as a write is in flight.
      const placed: PlannerRow = { ...row, dayNumber: meta.dayNumber }
      items.push({ kind: 'stop', row: placed })
      rows.push(placed)
      rowsByPlace.set(row.placeId, placed)
      dayNumberByPlace.set(row.placeId, meta.dayNumber)
      if (row.categoryId !== null) {
        stopCountByCategory[row.categoryId] =
          (stopCountByCategory[row.categoryId] ?? 0) + 1
      }
    }

    days.push({
      dayId: meta.dayId,
      dayNumber: meta.dayNumber,
      title: titleOf(meta, t, locale),
      dateLabel: formatWeekday(meta.date, locale),
      items,
      rows,
      stays: meta.stays.map((stay) => plannerStayOf(stay, locale)),
    })
  }

  const ideas: Array<PlannerRow> = []
  for (const itemId of order.ideaIds) {
    const row = rowsByItem.get(itemId)
    if (row === undefined) continue
    const unplaced: PlannerRow =
      row.dayNumber === null ? row : { ...row, dayNumber: null }
    ideas.push(unplaced)
    // An idea only claims the map pin when nothing scheduled already has it.
    if (!rowsByPlace.has(row.placeId)) rowsByPlace.set(row.placeId, unplaced)
    if (row.categoryId !== null) {
      stopCountByCategory[row.categoryId] =
        (stopCountByCategory[row.categoryId] ?? 0) + 1
    }
  }

  return {
    days,
    ideas,
    categories: payload.categories.map((category) => ({
      id: category.id,
      name: category.name,
      colour: category.colour,
      icon: category.icon,
    })),
    rowsByItem,
    rowsByPlace,
    dayNumberByPlace,
    scheduledCount: days.reduce((total, day) => total + day.rows.length, 0),
    stopCountByCategory,
  }
}

/** The taxonomy as the map's own filter bar and legend want it. */
export function mapCategories(
  categories: ReadonlyArray<PlannerCategory>,
): Array<MapCategory> {
  return categories.map((category) => ({
    id: category.id,
    name: category.name,
    slug: category.id,
    colour: category.colour,
    icon: category.icon,
  }))
}

/**
 * The pins.
 *
 * Only rows with a real coordinate: an unmapped place is shown in the rail with an
 * explicit "no map position" marker rather than dropped at 0°,0° in the Atlantic.
 */
export function mapPlacesOf(
  rows: Iterable<PlannerRow>,
  dayNumberByPlace: ReadonlyMap<string, number>,
): Array<MapPlace> {
  const places: Array<MapPlace> = []
  for (const row of rows) {
    if (row.lng === null || row.lat === null) continue
    places.push({
      id: row.placeId,
      name: row.name,
      lng: row.lng,
      lat: row.lat,
      categoryId: row.categoryId,
      address: row.location,
      rating: row.rating,
      imageUrl: row.imageUrl,
      photo: row.photo,
      dayNumber: dayNumberByPlace.get(row.placeId) ?? null,
      isVisited: row.visited,
    })
  }
  return places
}

/** Case- and accent-insensitive enough for a search box over a few hundred rows. */
function normalise(value: string): string {
  return value
    .normalize('NFKD')
    .replaceAll(/[\u0300-\u036f]/gu, '')
    .toLowerCase()
}

/**
 * Narrows rows by the search box and the category chips.
 *
 * The same predicate filters the ideas rail and the map's pins, so typing into the
 * search box thins out both halves of the screen at once and the two can never
 * disagree about what is being looked for.
 */
export function filterRows(
  rows: ReadonlyArray<PlannerRow>,
  filters: {
    readonly query: string
    readonly categoryIds: ReadonlyArray<string>
  },
): Array<PlannerRow> {
  const needle = normalise(filters.query.trim())
  const categories = new Set(filters.categoryIds)

  return rows.filter((row) => {
    if (categories.size > 0) {
      if (row.categoryId === null || !categories.has(row.categoryId)) {
        return false
      }
    }
    if (needle === '') return true
    return (
      normalise(row.name).includes(needle) ||
      (row.location !== null && normalise(row.location).includes(needle))
    )
  })
}

/** One entry per journey-bounded stretch, retaining its Day for map emphasis. */
export function routeDaysOf(days: ReadonlyArray<PlannerDay>): Array<{
  readonly dayNumber: number
  readonly points: Array<[number, number]>
}> {
  return days.flatMap((day) =>
    dayStopStretches(day.items).map((stops) => ({
      dayNumber: day.dayNumber,
      points: stops.flatMap((stop) =>
        stop.lng !== null && stop.lat !== null
          ? [[stop.lng, stop.lat] as [number, number]]
          : [],
      ),
    })),
  )
}

/** One segment of the open day as its pill draws it. */
export interface SegmentPill {
  readonly key: string
  /** Where the pill sits: halfway along the road, or halfway between the stops. */
  readonly at: LngLat
  /** The great-circle distance: always claimed, routed or not. */
  readonly directMetres: number
  /** What HERE answered, when it did and the day is still in the order it was asked about. */
  readonly routed: RoutedSegment | null
}

/**
 * The open day's segments, each with its routed answer when one still applies. An answer for another
 * day, or for an order the day no longer has, applies to none of them.
 */
export function segmentPillsOf(
  day: PlannerDay,
  routing: DayRouting | null,
): Array<SegmentPill> {
  const segments = daySegments(
    dayStopStretches(day.items) as ReadonlyArray<ReadonlyArray<PlannerRow>>,
  )
  const current =
    routing !== null &&
    routing.dayId === day.dayId &&
    routing.signature === segmentsSignature(segments)
  const routed = new Map(
    current ? routing.segments.map((entry) => [entry.key, entry]) : [],
  )
  return segments.map((segment) => {
    const answer = routed.get(segment.key) ?? null
    const along =
      answer !== null && drawsRoadLine(answer.mode) ? answer.geometry : null
    return {
      key: segment.key,
      at: along?.[Math.floor(along.length / 2)] ?? [
        (segment.from[0] + segment.to[0]) / 2,
        (segment.from[1] + segment.to[1]) / 2,
      ],
      directMetres: distanceMetres(segment.from, segment.to),
      routed: answer,
    }
  })
}

/** The map's stretches, with the open day's road legs attached to its own. */
export function withRoadLines(
  stretches: ReturnType<typeof routeDaysOf>,
  dayNumber: number | null,
  pills: ReadonlyArray<SegmentPill>,
): ReadonlyArray<RouteDay> {
  const roads = new Map(
    pills.flatMap(({ key, routed }) =>
      routed !== null && drawsRoadLine(routed.mode)
        ? [[key, routed.geometry] as const]
        : [],
    ),
  )
  if (roads.size === 0) return stretches
  return stretches.map((stretch) =>
    stretch.dayNumber === dayNumber ? { ...stretch, roads } : stretch,
  )
}
