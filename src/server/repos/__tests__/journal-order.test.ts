import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import {
  JourneyWriterError,
  addTripMember,
  createEntry,
  createJourney,
  createTrip,
  listJourneyEntries,
  moveEntry,
} from '#/server/repos'
import { createHarness } from './harness'

import type { Harness, SeededTenant } from './harness'
import type { TenantScope } from '#/server/repos'

describe('ordering the entries of a day (#2143)', () => {
  let harness: Harness
  let tenant: SeededTenant
  let owner: TenantScope
  let editor: TenantScope
  let viewer: TenantScope
  let journeyId: string

  const write = async (title: string, entryDate = '2026-04-10') =>
    (await createEntry(owner, { journeyId, entryDate, title })).id
  const titles = async () =>
    (await listJourneyEntries(owner, journeyId)).map((entry) => entry.title)

  beforeEach(async () => {
    harness = await createHarness()
    tenant = await harness.seedTenant('journal-order')
    owner = tenant.scope
    const tripId = (
      await createTrip(owner, { title: 'Lisbon', visibility: 'organization' })
    ).id
    const join = async (name: string, role: 'editor' | 'viewer') => {
      const userId = await tenant.addUser(name)
      await addTripMember(owner, { tripId, userId, role })
      return tenant.scopeFor(userId)
    }
    editor = await join('Editor', 'editor')
    viewer = await join('Viewer', 'viewer')
    journeyId = (await createJourney(owner, { tripId, title: 'Lisbon' })).id
  })

  afterEach(() => harness.close())

  it('moves an entry one place up or down and says where it landed', async () => {
    await write('a')
    const b = await write('b')
    await write('c')

    expect(await moveEntry(owner, b, 'up')).toEqual({ position: 1, count: 3 })
    expect(await titles()).toEqual(['b', 'a', 'c'])

    expect(await moveEntry(owner, b, 'down')).toEqual({ position: 2, count: 3 })
    expect(await titles()).toEqual(['a', 'b', 'c'])
  })

  it('leaves the other days alone and stops at the ends of its own', async () => {
    await write('before', '2026-04-09')
    const a = await write('a')
    const b = await write('b')
    await write('after', '2026-04-11')

    expect(await moveEntry(owner, a, 'up')).toEqual({ position: 1, count: 2 })
    expect(await moveEntry(owner, b, 'down')).toEqual({ position: 2, count: 2 })
    expect(await titles()).toEqual(['before', 'a', 'b', 'after'])
  })

  it('separates entries that share a position', async () => {
    for (const title of ['a', 'b']) {
      await createEntry(owner, {
        journeyId,
        entryDate: '2026-04-10',
        title,
        sortOrder: 0,
      })
    }
    const [first] = await listJourneyEntries(owner, journeyId)

    await moveEntry(owner, first.id, 'down')

    expect((await titles()).at(1)).toBe(first.title)
  })

  it('keeps an entry written afterwards last', async () => {
    await write('a')
    const b = await write('b')
    await moveEntry(owner, b, 'up')

    await write('c')

    expect(await titles()).toEqual(['b', 'a', 'c'])
  })

  it('lets a trip editor move an entry somebody else wrote', async () => {
    await write('a')
    const b = await write('b')

    await moveEntry(editor, b, 'up')

    expect(await titles()).toEqual(['b', 'a'])
  })

  it('refuses a trip viewer', async () => {
    await write('a')
    const b = await write('b')

    await expect(moveEntry(viewer, b, 'up')).rejects.toBeInstanceOf(
      JourneyWriterError,
    )
    expect(await titles()).toEqual(['a', 'b'])
  })
})
