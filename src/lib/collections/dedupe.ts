/**
 * The one rule that decides whether two saved places are the same place.
 *
 * Pure and free of I/O: the repository narrows its candidates with a SQL prefilter and decides with
 * this fold, and the dialogs call it for the count they promise, so the two cannot drift apart.
 *
 * Two places are the same when
 *  1. both carry a place-source id and the ids are equal; or
 *  2. their folded names are equal **and** their positions agree: both have one and the coordinates
 *     match to four decimals (about eleven metres), or neither has one and the folded city and the
 *     country code match too (a missing value equals a missing value). A place without a position
 *     never matches one with a position.
 *
 * Four decimals can miss a pair that straddles a rounding boundary; that adds a harmless duplicate,
 * the reversible failure. A place typed by hand is never de-duplicated: the caller never asks.
 */

/** The fields of a saved place the rule reads. */
export interface PlaceIdentity {
  readonly name: string
  readonly lat: number | null
  readonly lng: number | null
  readonly city: string | null
  readonly countryCode: string | null
  readonly sourcePlaceId: string | null
}

/** Coordinates are compared in units of 1e-4 degrees. */
const POSITION_SCALE = 10_000

/** NFC, lower case, trimmed, inner whitespace collapsed. SQLite's `lower()` cannot do this. */
export function foldPlaceName(value: string): string {
  return value.normalize('NFC').toLowerCase().trim().replace(/\s+/g, ' ')
}

/** A coordinate in whole units of 1e-4 degrees (the SQL prefilter rounds the same way). */
export function positionCell(value: number): number {
  const cell = Math.round(value * POSITION_SCALE)
  return cell === 0 ? 0 : cell
}

function hasPosition(
  place: Pick<PlaceIdentity, 'lat' | 'lng'>,
): place is { lat: number; lng: number } {
  return place.lat !== null && place.lng !== null
}

/**
 * Every key a place answers to. Two places are the same place exactly when they share a key, which
 * is what lets a seen-set and a set of the target's keys stand in for pairwise comparison.
 */
export function placeDuplicateKeys(place: PlaceIdentity): Array<string> {
  const keys: Array<string> = []
  if (place.sourcePlaceId !== null && place.sourcePlaceId !== '') {
    keys.push(`source:${place.sourcePlaceId}`)
  }
  const name = foldPlaceName(place.name)
  if (hasPosition(place)) {
    keys.push(
      `name:${name}|at:${positionCell(place.lat)},${positionCell(place.lng)}`,
    )
  } else {
    const city = place.city === null ? '' : foldPlaceName(place.city)
    const country = place.countryCode === null ? '' : place.countryCode
    keys.push(`name:${name}|in:${city}|${country.toLowerCase()}`)
  }
  return keys
}

/** Whether two places are the same place. */
export function isSamePlace(a: PlaceIdentity, b: PlaceIdentity): boolean {
  const known = new Set(placeDuplicateKeys(a))
  return placeDuplicateKeys(b).some((key) => known.has(key))
}

/**
 * Which of `candidates` would be added to a target that already holds `existing`: the rule applied
 * to the whole call, so overlapping candidates add each place once. The dialogs promise this count
 * and the server writes this set.
 */
export function placesToAdd<T extends PlaceIdentity>(
  candidates: ReadonlyArray<T>,
  existing: ReadonlyArray<PlaceIdentity>,
): { readonly add: Array<T>; readonly skipped: number } {
  const seen = new Set(existing.flatMap((place) => placeDuplicateKeys(place)))
  const add: Array<T> = []
  for (const candidate of candidates) {
    const keys = placeDuplicateKeys(candidate)
    if (keys.some((key) => seen.has(key))) {
      continue
    }
    for (const key of keys) {
      seen.add(key)
    }
    add.push(candidate)
  }
  return { add, skipped: candidates.length - add.length }
}
