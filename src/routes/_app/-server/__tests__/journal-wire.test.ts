import { describe, expect, it } from 'vitest'

import {
  createJournalEntrySchema,
  updateJournalEntrySchema,
} from '../journal-wire'

const dateOnly = {
  journeyId: 'j1',
  entryDate: '2026-04-10',
  entryTime: '',
  title: '',
  body: '',
  moodId: '',
}

describe('journal entry boundary schemas', () => {
  it('accepts an entry that has only its date', () => {
    expect(createJournalEntrySchema.safeParse(dateOnly).success).toBe(true)
  })

  it.each([
    ['no date', { entryDate: '' }],
    ['an impossible date', { entryDate: '2026-02-30' }],
    ['a malformed time', { entryTime: '25:00' }],
    ['an over-long title', { title: 'a'.repeat(201) }],
    ['an over-long text', { body: 'a'.repeat(20_001) }],
    ['an author of its own', { authorUserId: 'someone' }],
  ])('refuses %s', (_what, patch) => {
    expect(
      createJournalEntrySchema.safeParse({ ...dateOnly, ...patch }).success,
    ).toBe(false)
  })

  it('names the entry, not the journal, on a change', () => {
    const { journeyId, ...fields } = dateOnly
    expect(
      updateJournalEntrySchema.safeParse({ ...fields, entryId: journeyId })
        .success,
    ).toBe(true)
    expect(updateJournalEntrySchema.safeParse(dateOnly).success).toBe(false)
  })
})
