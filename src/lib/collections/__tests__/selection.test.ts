import { describe, expect, it } from 'vitest'
import { MAX_BULK_PLACES } from '../bulk'
import {
  EMPTY_SELECTION,
  actionable,
  atCap,
  prune,
  toggle,
  without,
} from '../selection'

const ids = (count: number) =>
  Array.from({ length: count }, (_, index) => `p${index}`)

describe('the selection of saved places', () => {
  it('toggles an id on and off', () => {
    const on = toggle(EMPTY_SELECTION, 'a')
    expect(on).toEqual(['a'])
    expect(toggle(on, 'a')).toEqual([])
    expect(toggle(toggle(on, 'b'), 'a')).toEqual(['b'])
  })

  it('stops at the cap, and still lets a chosen id go', () => {
    const full = ids(MAX_BULK_PLACES)
    expect(atCap(full)).toBe(true)
    expect(toggle(full, 'extra')).toBe(full)
    expect(toggle(full, 'p0')).toHaveLength(MAX_BULK_PLACES - 1)
    expect(atCap(toggle(full, 'p0'))).toBe(false)
  })

  it('prunes to what is still visible, and keeps the same array when nothing goes', () => {
    const selection = ['a', 'b', 'c']
    expect(prune(selection, ['b', 'c', 'd'])).toEqual(['b', 'c'])
    expect(prune(selection, ['a', 'b', 'c'])).toBe(selection)
    expect(prune(selection, [])).toEqual([])
    expect(prune(EMPTY_SELECTION, ['a'])).toBe(EMPTY_SELECTION)
  })

  it('drops removed ids', () => {
    const selection = ['a', 'b', 'c']
    expect(without(selection, ['b', 'z'])).toEqual(['a', 'c'])
    expect(without(selection, [])).toBe(selection)
    expect(without(selection, ['z'])).toBe(selection)
  })

  it('acts only on rows that are both selected and visible', () => {
    expect(actionable(['a', 'b', 'c'], ['b', 'c', 'd'])).toEqual(['b', 'c'])
    expect(actionable(['a'], [])).toEqual([])
  })
})
