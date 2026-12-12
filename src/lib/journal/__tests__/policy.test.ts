import { describe, expect, it } from 'vitest'

import {
  canDeleteEntry,
  canEditEntry,
  canImportTrip,
  canManageJourney,
  journalAudience,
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

describe('who may read what an import copies (#1100)', () => {
  const trip = (id: string, visibility: string) => ({ id, visibility })
  const tripless = { tripId: null, tripDeletedAt: null }
  const bound = { tripId: 'own', tripDeletedAt: null }
  const orphan = { tripId: null, tripDeletedAt: new Date(0) }

  it.each([
    ['tripless', tripless, 'workspace'],
    ['trip-bound', bound, 'trip'],
    ['orphaned', orphan, 'owner'],
  ] as const)('reads a %s journal as %s', (_, journal, audience) => {
    expect(journalAudience(journal)).toBe(audience)
  })

  it.each([
    ['tripless', tripless, trip('a', 'organization'), true],
    ['tripless', tripless, trip('a', 'public'), false],
    ['tripless', tripless, trip('a', 'private'), false],
    ['trip-bound, own trip', bound, trip('own', 'private'), true],
    ['trip-bound, other', bound, trip('a', 'organization'), true],
    ['trip-bound, other', bound, trip('a', 'public'), false],
    ['trip-bound, other', bound, trip('a', 'private'), false],
    ['orphaned', orphan, trip('a', 'private'), true],
    ['orphaned', orphan, trip('a', 'public'), true],
  ] as const)('%s journal with %o', (_, journal, candidate, allowed) => {
    expect(canImportTrip(journal, candidate)).toBe(allowed)
  })
})

describe('a placeholder (#2148)', () => {
  const writer = (userId: string, isTripWriter: boolean) => ({
    userId,
    journalOwnerUserId: 'owner',
    isTripWriter,
  })

  it('is open to every writer and removed by the journal owner alone', () => {
    expect(canEditEntry(writer('editor', true), 'owner', true)).toBe(true)
    expect(canEditEntry(writer('viewer', false), 'owner', true)).toBe(false)
    expect(canDeleteEntry(writer('owner', false), 'owner', true)).toBe(true)
    expect(canDeleteEntry(writer('editor', true), 'editor', true)).toBe(false)
  })
})
