import { describe, expect, it } from 'vitest'

import {
  canDeleteEntry,
  canEditEntry,
  canManageJourney,
  canWriteJournal,
} from '../policy'

import type { JournalWriter } from '../policy'

describe('canManageJourney', () => {
  it('lets the owner manage their journal', () => {
    expect(canManageJourney({ ownerUserId: 'ada' }, 'ada')).toBe(true)
  })

  it('refuses every other reader', () => {
    expect(canManageJourney({ ownerUserId: 'ada' }, 'ben')).toBe(false)
  })
})

const person = (userId: string, isTripWriter: boolean): JournalWriter => ({
  userId,
  journalOwnerUserId: 'keeper',
  isTripWriter,
})

describe('journal writer and author rules', () => {
  it.each([
    ['the journal owner who writes no trip', person('keeper', false), true],
    ['a trip writer', person('other', true), true],
    ['anybody else', person('other', false), false],
  ])('%s may write: %s', (_who, writer, expected) => {
    expect(canWriteJournal(writer)).toBe(expected)
  })

  it('keeps editing to the author who is still a writer', () => {
    expect(canEditEntry(person('a', true), 'a')).toBe(true)
    expect(canEditEntry(person('a', false), 'a')).toBe(false)
    expect(canEditEntry(person('a', true), 'b')).toBe(false)
    expect(canEditEntry(person('keeper', false), 'b')).toBe(false)
  })

  it('adds the journal owner to those who may delete', () => {
    expect(canDeleteEntry(person('keeper', false), 'b')).toBe(true)
    expect(canDeleteEntry(person('a', true), 'a')).toBe(true)
    expect(canDeleteEntry(person('a', true), 'b')).toBe(false)
    expect(canDeleteEntry(person('a', false), 'a')).toBe(false)
  })
})
