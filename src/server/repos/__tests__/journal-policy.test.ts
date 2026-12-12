import { describe, expect, it } from 'vitest'

import {
  canDeleteEntry,
  canEditEntry,
  canWriteJournal,
} from '../journal-policy'

import type { JournalWriter } from '../journal-policy'

const person = (
  userId: string,
  tripRole: JournalWriter['tripRole'],
): JournalWriter => ({ userId, journalOwnerUserId: 'keeper', tripRole })

describe('journal writer and author rules', () => {
  it.each([
    ['the journal owner with no trip role', person('keeper', null), true],
    ['a trip owner', person('other', 'owner'), true],
    ['a trip editor', person('other', 'editor'), true],
    ['a trip viewer', person('other', 'viewer'), false],
    ['a member with no trip role', person('other', null), false],
  ])('%s may write: %s', (_who, writer, expected) => {
    expect(canWriteJournal(writer)).toBe(expected)
  })

  it('keeps editing to the author who is still a writer', () => {
    expect(canEditEntry(person('a', 'editor'), 'a')).toBe(true)
    expect(canEditEntry(person('a', 'viewer'), 'a')).toBe(false)
    expect(canEditEntry(person('a', 'editor'), 'b')).toBe(false)
    expect(canEditEntry(person('keeper', null), 'b')).toBe(false)
  })

  it('adds the journal owner to those who may delete', () => {
    expect(canDeleteEntry(person('keeper', null), 'b')).toBe(true)
    expect(canDeleteEntry(person('a', 'editor'), 'a')).toBe(true)
    expect(canDeleteEntry(person('a', 'owner'), 'b')).toBe(false)
    expect(canDeleteEntry(person('a', 'viewer'), 'a')).toBe(false)
  })
})
