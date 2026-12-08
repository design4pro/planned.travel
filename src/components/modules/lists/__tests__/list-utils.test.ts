import { describe, expect, it } from 'vitest'

import {
  groupItems,
  isItemPriority,
  isListKind,
  isUngrouped,
  legacyHeadings,
  listKindLabel,
  matchesFilter,
  matchesOwner,
  progressOf,
  selectAllState,
  tickSlices,
  weightSummary,
} from '../list-utils'
import { formatWeight } from '#/lib/format'
import { canAddGroup, canAdoptHeadings } from '#/lib/lists/limits'

import type { ListItemLike } from '../list-utils'

function item(overrides: Partial<ListItemLike> & { id: string }): ListItemLike {
  return {
    name: `Item ${overrides.id}`,
    category: null,
    categoryId: null,
    quantity: 1,
    weightGrams: null,
    isDone: false,
    assignedTo: null,
    priority: 'normal',
    ...overrides,
  }
}

describe('kind and priority guards', () => {
  it('accepts the kinds the schema stores', () => {
    expect(isListKind('packing')).toBe(true)
    expect(isListKind('groceries')).toBe(false)
  })

  it('labels an unknown kind rather than rendering the raw token', () => {
    expect(listKindLabel('todo')).toBe('modules.lists.kind.todo')
    expect(listKindLabel('nonsense')).toBe('modules.lists.kind.fallback')
  })

  it('accepts the priorities the schema stores', () => {
    expect(isItemPriority('high')).toBe(true)
    expect(isItemPriority('urgent')).toBe(false)
  })
})

describe('matchesFilter', () => {
  it('keeps everything under "all"', () => {
    expect(matchesFilter(true, 'all')).toBe(true)
    expect(matchesFilter(false, 'all')).toBe(true)
  })

  it('keeps only unticked rows under "open"', () => {
    expect(matchesFilter(false, 'open')).toBe(true)
    expect(matchesFilter(true, 'open')).toBe(false)
  })

  it('keeps only ticked rows under "done"', () => {
    expect(matchesFilter(true, 'done')).toBe(true)
    expect(matchesFilter(false, 'done')).toBe(false)
  })
})

describe('matchesOwner', () => {
  it('keeps every list under "everyone"', () => {
    expect(matchesOwner(null, 'me', 'everyone')).toBe(true)
    expect(matchesOwner('someone', 'me', 'everyone')).toBe(true)
  })

  it('keeps only unowned lists under "shared"', () => {
    expect(matchesOwner(null, 'me', 'shared')).toBe(true)
    expect(matchesOwner('me', 'me', 'shared')).toBe(false)
  })

  it('keeps only the viewer’s own lists under "mine"', () => {
    expect(matchesOwner('me', 'me', 'mine')).toBe(true)
    expect(matchesOwner('someone', 'me', 'mine')).toBe(false)
    expect(matchesOwner(null, 'me', 'mine')).toBe(false)
  })
})

const GROUPS = [
  { id: 'tech', name: 'Tech' },
  { id: 'clothes', name: 'Clothes' },
]

describe('groupItems', () => {
  it('keeps the groups in their own order, an empty one included', () => {
    const groups = groupItems(GROUPS, [
      item({ id: '1', categoryId: 'clothes', category: 'Clothes' }),
    ])

    expect(groups.map((group) => [group.kind, group.name])).toEqual([
      ['record', 'Tech'],
      ['record', 'Clothes'],
    ])
    expect(groups[0]?.items).toEqual([])
  })

  it('keeps the traveller’s own order inside a group', () => {
    const groups = groupItems(GROUPS, [
      item({ id: 'c', categoryId: 'tech' }),
      item({ id: 'a', categoryId: 'tech' }),
      item({ id: 'b', categoryId: 'tech' }),
    ])

    expect(groups[0]?.items.map((entry) => entry.id)).toEqual(['c', 'a', 'b'])
  })

  it('draws old headings after the groups, in first-use order, then the loose rows', () => {
    const groups = groupItems(GROUPS, [
      item({ id: '1' }),
      item({ id: '2', category: ' Snacks' }),
      item({ id: '3', category: 'Beach' }),
      item({ id: '4', category: 'Snacks ' }),
    ])

    expect(groups.map((group) => [group.kind, group.name])).toEqual([
      ['record', 'Tech'],
      ['record', 'Clothes'],
      ['legacy', 'Snacks'],
      ['legacy', 'Beach'],
      ['loose', null],
    ])
    expect(groups[2]?.items.map((entry) => entry.id)).toEqual(['2', '4'])
  })

  it('treats a blank heading as loose', () => {
    const groups = groupItems(
      [],
      [item({ id: '1', category: '   ' }), item({ id: '2', category: '' })],
    )

    expect(groups.map((group) => group.kind)).toEqual(['loose'])
  })

  it('returns nothing for an empty list with no groups', () => {
    expect(groupItems([], [])).toEqual([])
  })
})

describe('legacyHeadings', () => {
  it('lists each old heading once and skips rows that are on a group', () => {
    expect(
      legacyHeadings([
        item({ id: '1', category: 'Tech', categoryId: 'tech' }),
        item({ id: '2', category: 'Beach' }),
        item({ id: '3', category: ' Beach ' }),
        item({ id: '4', category: '  ' }),
      ]),
    ).toEqual(['Beach'])
  })
})

describe('isUngrouped', () => {
  it('is true when there is no heading to draw', () => {
    expect(isUngrouped(groupItems([], [item({ id: '1' })]))).toBe(true)
    expect(isUngrouped(groupItems([], []))).toBe(true)
  })

  it('is false for an empty group or an old heading', () => {
    expect(isUngrouped(groupItems(GROUPS, []))).toBe(false)
    expect(
      isUngrouped(groupItems([], [item({ id: '1', category: 'Tech' })])),
    ).toBe(false)
  })
})

describe('group ceilings', () => {
  it.each([
    [39, true, true],
    [40, false, true],
    [41, false, false],
  ])('with %i headings', (count, mayAdd, mayAdopt) => {
    expect(canAddGroup(count, 0)).toBe(mayAdd)
    expect(canAddGroup(0, count)).toBe(mayAdd)
    expect(canAdoptHeadings(0, count)).toBe(mayAdopt)
  })
})

describe('progressOf', () => {
  it('counts ticked against total', () => {
    const progress = progressOf([
      item({ id: '1', isDone: true }),
      item({ id: '2' }),
      item({ id: '3' }),
    ])

    expect(progress).toMatchObject({ total: 3, done: 1, open: 2 })
    expect(progress.ratio).toBeCloseTo(1 / 3)
    expect(progress.complete).toBe(false)
  })

  it('reports a finished list as complete', () => {
    expect(progressOf([item({ id: '1', isDone: true })]).complete).toBe(true)
  })

  it('never reports an empty list as complete, and never divides by zero', () => {
    const progress = progressOf([])
    expect(progress.ratio).toBe(0)
    expect(progress.complete).toBe(false)
  })

  it('multiplies weight by quantity', () => {
    expect(
      progressOf([item({ id: '1', weightGrams: 250, quantity: 3 })])
        .weightGrams,
    ).toBe(750)
  })

  it('treats a missing weight as nothing rather than as a hole', () => {
    expect(
      progressOf([
        item({ id: '1', weightGrams: null }),
        item({ id: '2', weightGrams: 100 }),
      ]).weightGrams,
    ).toBe(100)
  })

  it('reads a zero quantity as one, so a weight is never lost', () => {
    expect(
      progressOf([item({ id: '1', weightGrams: 100, quantity: 0 })])
        .weightGrams,
    ).toBe(100)
  })
})

describe('selectAllState', () => {
  it('is unchecked when nothing is ticked', () => {
    expect(selectAllState([item({ id: '1' }), item({ id: '2' })])).toBe(false)
  })

  it('is checked when everything is ticked', () => {
    expect(selectAllState([item({ id: '1', isDone: true })])).toBe(true)
  })

  it('is mixed for a partial list', () => {
    expect(
      selectAllState([item({ id: '1', isDone: true }), item({ id: '2' })]),
    ).toBe('indeterminate')
  })

  it('is unchecked for an empty list rather than mixed', () => {
    expect(selectAllState([])).toBe(false)
  })

  it('says nothing about weight until something is packed or a limit is set', () => {
    expect(weightSummary(0, null, 'en')).toBeNull()
  })

  it.each([
    ['en', 2000],
    ['de', 2000],
    ['de', 2500],
  ] as const)(
    'reads the packed weight alone when there is no limit (%s, %i g)',
    (locale, grams) => {
      expect(weightSummary(grams, null, locale)).toEqual({
        key: 'modules.lists.weight.packed',
        params: { weight: formatWeight(grams, locale) },
      })
    },
  )

  it('switches to the over key once the packed weight passes the limit', () => {
    expect(weightSummary(5000, 4000, 'en')?.key).toBe(
      'modules.lists.weight.packedOfOver',
    )
    expect(weightSummary(4000, 4000, 'en')?.key).toBe(
      'modules.lists.weight.packedOf',
    )
  })
})

describe('tickSlices', () => {
  it('cuts the ids into requests of at most 200, keeping every one in order', () => {
    const ids = Array.from({ length: 401 }, (_, index) => `item-${index}`)

    const slices = tickSlices(ids)

    expect(slices.map((slice) => slice.length)).toEqual([200, 200, 1])
    expect(slices.flat()).toEqual(ids)
  })

  it('sends nothing for no ids', () => {
    expect(tickSlices([])).toEqual([])
  })
})
