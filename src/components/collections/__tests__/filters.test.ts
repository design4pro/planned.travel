import { describe, expect, it } from 'vitest'
import { matchesFilter, selectedLabelIds } from '../filters'

const place = { status: 'visited', labelIds: ['food'] } as const
const known = ['food', 'rain', 'view']

describe('the collection filter', () => {
  it('matches any selected label, not all of them', () => {
    expect(matchesFilter(place, { labelIds: ['rain', 'food'] }, known)).toBe(
      true,
    )
    expect(matchesFilter(place, { labelIds: ['rain', 'view'] }, known)).toBe(
      false,
    )
  })
  it('does not narrow by label when nothing is selected', () => {
    expect(matchesFilter(place, {}, known)).toBe(true)
    expect(matchesFilter(place, { labelIds: [] }, known)).toBe(true)
  })
  it('narrows by status and labels together', () => {
    expect(
      matchesFilter(place, { status: 'idea', labelIds: ['food'] }, known),
    ).toBe(false)
    expect(
      matchesFilter(place, { status: 'visited', labelIds: ['food'] }, known),
    ).toBe(true)
  })
  it('prunes unknown and repeated ids, and an empty result narrows nothing', () => {
    expect(selectedLabelIds(['gone', 'rain', 'rain'], known)).toEqual(['rain'])
    expect(matchesFilter(place, { labelIds: ['gone'] }, known)).toBe(true)
  })
})
