import { describe, expect, it } from 'vitest'

import { createTranslator } from '#/lib/i18n'
import { daySegments, segmentsSignature } from '#/lib/map/segments'
import { dayStopStretches } from '#/lib/geo/handoff'
import { planBoard } from '../plan-board'
import { routeDaysOf, segmentPillsOf, withRoadLines } from '../plan-model'
import { board, day, notes, stop, transports } from './plan-board-fixtures'

import type { RoutingMode } from '#/lib/map/segments'

function openDay() {
  const payload = board([
    day('d1', 1, [stop('a0', 'p0', 0), stop('a1', 'p1', 1)]),
  ])
  const placed = {
    ...payload,
    places: payload.places.map((place, i) => ({
      ...place,
      lat: 50 + i / 100,
      lng: 10,
    })),
  }
  const read = planBoard(placed, notes([]), transports([]))
  return read.model(read.serverOrder, createTranslator('en', {})).days[0]
}

function answer(mode: RoutingMode) {
  const day1 = openDay()
  const segments = daySegments<{ lat: number | null; lng: number | null }>(
    dayStopStretches(day1.items),
  )
  return {
    dayId: 'd1',
    signature: segmentsSignature(segments),
    segments: segments.map((segment) => ({
      key: segment.key,
      mode,
      distanceMetres: 1900,
      durationSeconds: 300,
      geometry: [segment.from, [10.01, 50.005] as const, segment.to],
    })),
  }
}

describe('segmentPillsOf', () => {
  it('gives every segment its straight-line distance without any routing', () => {
    const [pill] = segmentPillsOf(openDay(), null)
    expect(pill.routed).toBeNull()
    expect(pill.directMetres).toBeGreaterThan(1000)
  })

  it('applies an answer for this day in this order, along its road', () => {
    const pills = segmentPillsOf(openDay(), answer('car'))
    expect(pills[0].routed?.distanceMetres).toBe(1900)
    expect(pills[0].at).toEqual([10.01, 50.005])
    const drawn = withRoadLines(routeDaysOf([openDay()]), 1, pills)
    expect(drawn[0].roads?.size).toBe(1)
  })

  it('times a walk without claiming a road line for it', () => {
    const pills = segmentPillsOf(openDay(), answer('pedestrian'))
    expect(pills[0].routed).not.toBeNull()
    expect(
      withRoadLines(routeDaysOf([openDay()]), 1, pills)[0].roads,
    ).toBeUndefined()
  })

  it('drops an answer once the order or the day it was asked about differs', () => {
    for (const stale of [
      { ...answer('car'), signature: 'another order' },
      { ...answer('car'), dayId: 'd2' },
    ]) {
      expect(segmentPillsOf(openDay(), stale)[0].routed).toBeNull()
    }
  })
})
