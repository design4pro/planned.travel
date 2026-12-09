import { describe, expect, it } from 'vitest'
import * as filters from '../filters'

describe('the label selection of the URL', () => {
  const known = ['food', 'rain', 'view']
  it('keeps the known ids in the collection order and drops repeats and strangers', () => {
    expect(
      filters.selectedLabelIds(['view', 'gone', 'food', 'food'], known),
    ).toEqual(['food', 'view'])
    expect(filters.selectedLabelIds(undefined, known)).toEqual([])
  })
  it('holds no predicate: narrowing exists once, on the server', () => {
    expect(Object.keys(filters)).toEqual(['selectedLabelIds'])
  })
})
