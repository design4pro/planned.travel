import { describe, expect, it } from 'vitest'

import { anchorDate, inAnchorOrder } from '../anchors'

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
