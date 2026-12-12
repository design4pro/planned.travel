import { describe, expect, it } from 'vitest'
import {
  foldPlaceName,
  isSamePlace,
  placeDuplicateKeys,
  placesToAdd,
  positionCell,
} from '../dedupe'
import type { PlaceIdentity } from '../dedupe'

function place(overrides: Partial<PlaceIdentity> = {}): PlaceIdentity {
  return {
    name: 'Cafe',
    lat: 48.8566,
    lng: 2.3522,
    city: null,
    countryCode: null,
    sourcePlaceId: null,
    ...overrides,
  }
}

describe('foldPlaceName', () => {
  it('folds case, whitespace and unicode normalisation', () => {
    expect(foldPlaceName('  Café   DU  Monde ')).toBe('café du monde')
    expect(foldPlaceName('Café')).toBe(foldPlaceName('Café'))
  })
})

describe('positionCell', () => {
  it('rounds to four decimals and never yields negative zero', () => {
    expect(positionCell(48.85661)).toBe(488566)
    expect(Object.is(positionCell(-0.00001), 0)).toBe(true)
  })
})

describe('isSamePlace', () => {
  it('matches the same place-source id whatever the names say', () => {
    expect(
      isSamePlace(
        place({ name: 'A', sourcePlaceId: 'p1', lat: 1, lng: 1 }),
        place({ name: 'B', sourcePlaceId: 'p1', lat: 9, lng: 9 }),
      ),
    ).toBe(true)
  })

  it('matches a folded name at the same position to about eleven metres', () => {
    expect(
      isSamePlace(
        place({ name: 'CAFE ' }),
        place({ name: 'cafe', lat: 48.85662, lng: 2.35218 }),
      ),
    ).toBe(true)
    expect(isSamePlace(place(), place({ lat: 48.8576, lng: 2.3522 }))).toBe(
      false,
    )
  })

  it('never matches a positioned place with one that has none', () => {
    expect(isSamePlace(place(), place({ lat: null, lng: null }))).toBe(false)
  })

  it('matches two unpositioned places by name, city and country', () => {
    const a = place({ lat: null, lng: null, city: 'Paris', countryCode: 'FR' })
    expect(isSamePlace(a, { ...a, city: ' paris ', countryCode: 'fr' })).toBe(
      true,
    )
    expect(isSamePlace(a, { ...a, city: 'Tokyo', countryCode: 'JP' })).toBe(
      false,
    )
    expect(isSamePlace(a, { ...a, city: null, countryCode: null })).toBe(false)
  })

  it('treats a missing city and country as equal to each other', () => {
    const a = place({ lat: null, lng: null })
    expect(isSamePlace(a, { ...a })).toBe(true)
  })

  it('does not match different names at the same position', () => {
    expect(isSamePlace(place(), place({ name: 'Bar' }))).toBe(false)
  })

  it('does not match on a null source id', () => {
    expect(
      placeDuplicateKeys(place({ sourcePlaceId: null })).some((key) =>
        key.startsWith('source:'),
      ),
    ).toBe(false)
  })
})

describe('placesToAdd', () => {
  it('adds nothing the target already holds', () => {
    const existing = [place({ sourcePlaceId: 'p1' })]
    const result = placesToAdd(
      [place({ name: 'X', sourcePlaceId: 'p1' }), place({ name: 'Bar' })],
      existing,
    )
    expect(result.add.map((row) => row.name)).toEqual(['Bar'])
    expect(result.skipped).toBe(1)
  })

  it('adds each place once when the candidates overlap', () => {
    const result = placesToAdd([place(), place(), place({ name: 'Bar' })], [])
    expect(result.add).toHaveLength(2)
    expect(result.skipped).toBe(1)
  })

  it('adds nothing the second time the same set is copied', () => {
    const set = [place({ sourcePlaceId: 'p1' }), place({ name: 'Bar' })]
    const first = placesToAdd(set, [])
    expect(placesToAdd(set, first.add).add).toEqual([])
  })
})
