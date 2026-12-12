/**
 * A day's segments: the pairs of consecutive stops a road time can be asked about.
 *
 * Pure and read by both halves, so the server routes exactly the pairs the map draws and the map can
 * tell whether an answer still describes the day on screen. A routed answer is shown only while
 * {@link segmentsSignature} of the displayed day equals the signature it was requested under: once
 * the order changes, the numbers give way to great-circle distance (ADR 0019).
 */

import type { LngLat } from './bounds'

/** The HERE Routing v8 modes this product asks for. */
export type RoutingMode = 'pedestrian' | 'bicycle' | 'car' | 'taxi' | 'bus'

const ROUTING_MODE_FOR: Readonly<Record<string, RoutingMode>> = {
  walk: 'pedestrian',
  bike: 'bicycle',
  car: 'car',
  taxi: 'taxi',
  bus: 'bus',
}

/**
 * The routed mode for a stop's transport mode, `null` for one that is not routed (a train, a ferry,
 * a flight). A stop with no mode is walked to.
 */
export function routingModeFor(
  transportMode: string | null | undefined,
): RoutingMode | null {
  if (transportMode === null || transportMode === undefined) return 'pedestrian'
  return Object.hasOwn(ROUTING_MODE_FOR, transportMode)
    ? ROUTING_MODE_FOR[transportMode]
    : null
}

/** A walk gets a time but keeps its arc: only the road modes claim a road-following line. */
export function drawsRoadLine(mode: RoutingMode): boolean {
  return mode !== 'pedestrian'
}

export interface SegmentStop {
  readonly lat: number | null
  readonly lng: number | null
  /** How the traveller arrives here. */
  readonly transportMode?: string | null
}

export interface DaySegment<Stop extends SegmentStop> {
  /** The two coordinates, to about a metre. */
  readonly key: string
  readonly from: LngLat
  readonly to: LngLat
  /** The stop the segment arrives at; its transport mode is the segment's. */
  readonly arrival: Stop
}

function pointOf(stop: SegmentStop): LngLat | null {
  return stop.lat === null || stop.lng === null ? null : [stop.lng, stop.lat]
}

export function segmentKey(from: LngLat, to: LngLat): string {
  const at = ([lng, lat]: LngLat) => `${lat.toFixed(5)},${lng.toFixed(5)}`
  return `${at(from)}>${at(to)}`
}

/**
 * Consecutive stops of each journey-bounded stretch. A pair with an unmapped end is no segment
 * (nothing can be asked about it, and joining its neighbours would claim a trip that skips a stop),
 * and neither is a pair at one coordinate.
 */
export function daySegments<Stop extends SegmentStop>(
  stretches: ReadonlyArray<ReadonlyArray<Stop>>,
): Array<DaySegment<Stop>> {
  return stretches.flatMap((stops) =>
    stops.flatMap((arrival, index) => {
      const previous = index === 0 ? undefined : stops[index - 1]
      if (previous === undefined) return []
      const from = pointOf(previous)
      const to = pointOf(arrival)
      if (from === null || to === null) return []
      if (from[0] === to[0] && from[1] === to[1]) return []
      return [{ key: segmentKey(from, to), from, to, arrival }]
    }),
  )
}

export function segmentsSignature(
  segments: ReadonlyArray<{
    readonly key: string
    readonly arrival: SegmentStop
  }>,
): string {
  return segments
    .map(
      ({ key, arrival }) =>
        `${key}@${routingModeFor(arrival.transportMode) ?? 'none'}`,
    )
    .join('|')
}

/** What HERE answered for one segment, as returned. */
export interface RoutedSegment {
  readonly key: string
  readonly mode: RoutingMode
  readonly distanceMetres: number
  readonly durationSeconds: number
  readonly geometry: ReadonlyArray<LngLat>
}

/** One day's answer, for the member who asked and for the order they asked about. */
export interface DayRouting {
  readonly dayId: string
  readonly signature: string
  readonly segments: ReadonlyArray<RoutedSegment>
}
