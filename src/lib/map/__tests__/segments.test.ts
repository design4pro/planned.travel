import { describe, expect, it } from 'vitest'

import { isInJapan } from '#/lib/geo/japan'
import {
  daySegments,
  drawsRoadLine,
  routingModeFor,
  segmentsSignature,
} from '../segments'

const stop = (lat: number | null, lng = 10) => ({ lat, lng })

describe('daySegments', () => {
  it('pairs consecutive stops within a stretch and never across stretches', () => {
    const segments = daySegments([
      [stop(1), stop(2), stop(3)],
      [stop(4), stop(5)],
    ])
    expect(segments.map((segment) => [segment.from[1], segment.to[1]])).toEqual(
      [
        [1, 2],
        [2, 3],
        [4, 5],
      ],
    )
  })

  it('asks nothing across an unmapped stop or between two stops at one point', () => {
    expect(daySegments([[stop(1), stop(null), stop(3), stop(3)]])).toEqual([])
  })

  it('changes its signature when the order changes', () => {
    const a = segmentsSignature(daySegments([[stop(1), stop(2), stop(3)]]))
    const b = segmentsSignature(daySegments([[stop(1), stop(3), stop(2)]]))
    expect(a).not.toBe(b)
  })
})

describe('routingModeFor', () => {
  it.each([
    [null, 'pedestrian'],
    ['walk', 'pedestrian'],
    ['bike', 'bicycle'],
    ['car', 'car'],
    ['taxi', 'taxi'],
    ['bus', 'bus'],
  ])('routes %s as %s', (mode, routed) => {
    expect(routingModeFor(mode)).toBe(routed)
  })

  it.each([
    'transit',
    'train',
    'tram',
    'metro',
    'ferry',
    'flight',
    'other',
    'toString',
  ])('does not route %s', (mode) => {
    expect(routingModeFor(mode)).toBeNull()
  })

  it('draws a road line for every routed mode but walking', () => {
    expect(
      (['pedestrian', 'bicycle', 'car', 'taxi', 'bus'] as const).map(
        drawsRoadLine,
      ),
    ).toEqual([false, true, true, true, true])
  })
})

describe('isInJapan', () => {
  it.each([
    ['Tokyo', 35.6812, 139.7671],
    ['Sapporo', 43.0618, 141.3545],
    ['Fukuoka', 33.5904, 130.4017],
    ['Nagasaki', 32.7503, 129.8777],
    ['Naha', 26.2124, 127.6809],
    ['Tsushima', 34.2, 129.29],
    ['Yonaguni', 24.4678, 123.0045],
  ])('includes %s', (_, lat, lng) => {
    expect(isInJapan({ lat, lng })).toBe(true)
  })

  it.each([
    ['Busan', 35.1796, 129.0756],
    ['Seoul', 37.5665, 126.978],
    ['Vladivostok', 43.1155, 131.8855],
    ['Taipei', 25.033, 121.5654],
    ['Lisbon', 38.7223, -9.1393],
  ])('excludes %s', (_, lat, lng) => {
    expect(isInJapan({ lat, lng })).toBe(false)
  })
})
