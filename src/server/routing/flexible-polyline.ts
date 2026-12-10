/**
 * HERE's flexible polyline, decoded (https://github.com/heremaps/flexible-polyline, MIT format).
 *
 * Our own few lines rather than a dependency (docs/SPEC.md §3). The string is a run of
 * variable-length integers in a URL-safe alphabet: a format version, a header carrying the
 * precision and an optional third dimension, then zig-zag encoded deltas. Coordinates come out
 * exactly as HERE rounded them (§6.4 c: drawn as returned). A third dimension is read and dropped.
 */

import type { LngLat } from '#/lib/map/bounds'

const ALPHABET =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'
const FORMAT_VERSION = 1

function unsignedValues(encoded: string): Array<bigint> {
  const values: Array<bigint> = []
  let value = 0n
  let shift = 0n
  for (const char of encoded) {
    const bits = ALPHABET.indexOf(char)
    if (bits < 0) throw new Error('polyline: unknown character')
    value |= BigInt(bits & 0x1f) << shift
    if ((bits & 0x20) === 0) {
      values.push(value)
      value = 0n
      shift = 0n
    } else {
      shift += 5n
    }
  }
  if (shift !== 0n) throw new Error('polyline: truncated')
  return values
}

function signed(value: bigint): number {
  return Number((value & 1n) === 1n ? ~(value >> 1n) : value >> 1n)
}

/** @throws {Error} for anything that is not a complete flexible polyline of valid coordinates. */
export function decodeFlexiblePolyline(encoded: string): Array<LngLat> {
  const [version, header, ...deltas] = unsignedValues(encoded)
  if (version !== BigInt(FORMAT_VERSION) || header === undefined) {
    throw new Error('polyline: unsupported version')
  }
  const factor = 10 ** Number(header & 15n)
  const dimensions = ((header >> 4n) & 7n) === 0n ? 2 : 3
  if (deltas.length % dimensions !== 0) throw new Error('polyline: truncated')

  const points: Array<LngLat> = []
  let lat = 0
  let lng = 0
  for (let index = 0; index < deltas.length; index += dimensions) {
    lat += signed(deltas[index])
    lng += signed(deltas[index + 1])
    const point: [number, number] = [lng / factor, lat / factor]
    if (Math.abs(point[0]) > 180 || Math.abs(point[1]) > 90) {
      throw new Error('polyline: coordinate out of range')
    }
    points.push(point)
  }
  return points
}
