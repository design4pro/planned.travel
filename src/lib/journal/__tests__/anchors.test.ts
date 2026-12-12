import { describe, expect, it } from 'vitest'

import { anchorDate, inAnchorOrder, isPlaceholder } from '../anchors'

describe('the date an anchor takes (#1100)', () => {
  const none = {
    assignedDates: [],
    tripStartDate: null,
    journalStartedOn: null,
    today: '2026-12-12',
  }

  it.each([
    [
      'the earliest dated day the place is on',
      {
        assignedDates: ['2026-05-03', null, '2026-05-01'],
        tripStartDate: '2026-04-30',
      },
      '2026-05-01',
    ],
    [
      "else the trip's start",
      {
        assignedDates: [null],
        tripStartDate: '2026-04-30',
        journalStartedOn: '2026-01-01',
      },
      '2026-04-30',
    ],
    [
      "else the journal's start",
      { journalStartedOn: '2026-01-01' },
      '2026-01-01',
    ],
    ['else the import day', {}, '2026-12-12'],
  ])('takes %s', (_, known, expected) => {
    expect(anchorDate({ ...none, ...known })).toBe(expected)
  })

  it('orders by date, then the place order, then its id', () => {
    const row = (id: string, date: string, sortOrder: number) => ({
      id,
      date,
      sortOrder,
    })
    expect(
      inAnchorOrder([
        row('d', '2026-05-02', 0),
        row('c', '2026-05-01', 2),
        row('b', '2026-05-01', 1),
        row('a', '2026-05-01', 2),
      ]).map((place) => place.id),
    ).toEqual(['b', 'a', 'c', 'd'])
  })
})

describe('a placeholder (#2148)', () => {
  const imported = {
    type: 'place',
    title: 'Castle',
    locationName: 'Castle',
    body: null,
    moodId: null,
    entryTime: null,
  }

  it.each([
    ['an imported place', {}, 0, true],
    ['one emptied by a delete', { title: null }, 0, true],
    ['one with text', { body: 'Up the hill.' }, 0, false],
    ['one with a photograph', {}, 1, false],
    ['one with a mood', { moodId: 'm1' }, 0, false],
    ['one with a time', { entryTime: '09:30' }, 0, false],
    ['one with its own title', { title: 'The castle' }, 0, false],
    ['an empty note', { type: 'note', title: null }, 0, false],
  ])('knows %s', (_, change, photos, expected) => {
    expect(isPlaceholder({ ...imported, ...change }, photos)).toBe(expected)
  })
})
