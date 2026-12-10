/**
 * The line a day is actually walked along.
 *
 * Joining the stops of one day in visiting order turns the map
 * into the shape of the day: where it doubles back, which stop is the outlier,
 * how much of it is one walk.
 *
 * One line per journey-bounded stretch, never across days: joining the last stop
 * of Tuesday to the first stop of Wednesday would draw an overnight as a stroll.
 *
 * Pure geometry — the GeoJSON goes straight to a MapLibre `geojson` source, and
 * this module never touches the map.
 */

import { isValidLngLat } from './bounds'
import { segmentKey } from './segments'

import type { LngLat } from './bounds'

/** One journey-bounded stretch of a Day, with stops in visiting order. */
export interface RouteDay {
  /** 1-based itinerary day. Becomes the feature's `day` property. */
  readonly dayNumber: number
  /** Stop coordinates, already in visiting order. */
  readonly points: ReadonlyArray<LngLat>
  /**
   * Road geometry, by segment key, for the legs that have one. Such a leg is drawn as returned,
   * in a feature of its own, instead of the straight line between its stops.
   */
  readonly roads?: ReadonlyMap<string, ReadonlyArray<LngLat>>
}

export interface RouteFeature {
  readonly type: 'Feature'
  readonly id: number
  readonly geometry: {
    readonly type: 'LineString'
    readonly coordinates: Array<[number, number]>
  }
  readonly properties: {
    readonly day: number
    /** Legs in this day's line — one fewer than its stops. */
    readonly legs: number
    /** Present on a leg that follows the road. */
    readonly road?: true
  }
}

export interface RouteCollection {
  readonly type: 'FeatureCollection'
  readonly features: Array<RouteFeature>
}

/** An empty collection, so a source can always be created before data arrives. */
export const EMPTY_ROUTES: RouteCollection = {
  type: 'FeatureCollection',
  features: [],
}

/**
 * Drops repeated coordinates.
 *
 * Two stops in the same building share a coordinate, and a zero-length segment
 * renders as a dot of line cap sitting on top of the pin — visible, meaningless,
 * and impossible to explain.
 */
function withoutRepeats(
  points: ReadonlyArray<LngLat>,
): Array<[number, number]> {
  const out: Array<[number, number]> = []
  for (const point of points) {
    if (!isValidLngLat(point)) continue
    const last = out.at(-1)
    if (last !== undefined && last[0] === point[0] && last[1] === point[1]) {
      continue
    }
    out.push([point[0], point[1]])
  }
  return out
}

/**
 * Turns the itinerary into one line per stretch, retaining its Day.
 *
 * Stretches with fewer than two distinct coordinates produce no feature at all: a
 * single-stop day has no route, and an empty `LineString` is not valid GeoJSON.
 * Features are ordered by day number so the paint order is chronological.
 */
export function routeCollection(
  days: ReadonlyArray<RouteDay>,
): RouteCollection {
  const features: Array<RouteFeature> = []

  for (const day of [...days].sort((a, b) => a.dayNumber - b.dayNumber)) {
    const coordinates = withoutRepeats(day.points)
    if (coordinates.length < 2) continue

    const push = (line: Array<[number, number]>, road: boolean): void => {
      if (line.length < 2) return
      features.push({
        type: 'Feature',
        // Several stretches can share a Day, but MapLibre feature ids must be unique.
        id: features.length,
        geometry: { type: 'LineString', coordinates: line },
        properties: road
          ? { day: day.dayNumber, legs: 1, road: true }
          : { day: day.dayNumber, legs: line.length - 1 },
      })
    }

    // The straight run so far, cut wherever a leg has a road of its own.
    let straight: Array<[number, number]> = [coordinates[0]]
    for (let index = 1; index < coordinates.length; index += 1) {
      const to = coordinates[index]
      const road = day.roads?.get(segmentKey(coordinates[index - 1], to))
      if (road === undefined) {
        straight.push(to)
        continue
      }
      push(straight, false)
      push(
        road.map(([lng, lat]) => [lng, lat]),
        true,
      )
      straight = [to]
    }
    push(straight, false)
  }

  return { type: 'FeatureCollection', features }
}

const EARTH_RADIUS_METRES = 6_371_008.8

/** Great-circle distance between two coordinates, in metres. */
export function distanceMetres(from: LngLat, to: LngLat): number {
  const toRadians = (value: number): number => (value * Math.PI) / 180
  const lat1 = toRadians(from[1])
  const lat2 = toRadians(to[1])
  const dLat = lat2 - lat1
  const dLng = toRadians(to[0] - from[0])
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2
  return 2 * EARTH_RADIUS_METRES * Math.asin(Math.min(1, Math.sqrt(h)))
}

/**
 * Metres between consecutive stops within one route stretch.
 *
 * Straight-line distance between consecutive stops, which is the honest claim:
 * we have no routing engine, so this is a lower bound on the real walk and the
 * planner labels it as "between stops" rather than as a route length.
 */
export function routeLengthMetres(points: ReadonlyArray<LngLat>): number {
  const coordinates = withoutRepeats(points)
  let total = 0
  for (let index = 1; index < coordinates.length; index += 1) {
    total += distanceMetres(coordinates[index - 1], coordinates[index])
  }
  return total
}

/** Metres across every day of the trip. */
export function tripLengthMetres(days: ReadonlyArray<RouteDay>): number {
  let total = 0
  for (const day of days) total += routeLengthMetres(day.points)
  return total
}
