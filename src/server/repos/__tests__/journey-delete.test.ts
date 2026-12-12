/**
 * Deleting a journal (#1099): what it holds is read behind the owner guard, and whether the owner
 * must type its title is derived from those counts.
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import {
  JourneyOwnerError,
  addPhoto,
  createEntry,
  createJourney,
  deleteJourney,
  journeysRepository,
  readJournalDeleteSummary,
} from '../journey'
import { captureError, createHarness } from './harness'
import type { Harness, SeededTenant } from './harness'

describe('deleting a journal', () => {
  let harness: Harness
  let tenant: SeededTenant
  let journeyId: string

  beforeEach(async () => {
    harness = await createHarness()
    tenant = await harness.seedTenant('delete')
    journeyId = (await createJourney(tenant.scope, { title: 'A walk' })).id
  })

  afterEach(() => {
    harness.close()
  })

  const entry = (type?: 'note' | 'place') =>
    createEntry(tenant.scope, { journeyId, entryDate: '2026-04-11', type })
  const photo = async () =>
    addPhoto(tenant.scope, {
      journeyId,
      entryId: (await entry()).id,
      storageKey: `journeys/${tenant.scope.ctx.organizationId}/${journeyId}/a.jpg`,
      contentType: 'image/jpeg',
    })
  const summary = () => readJournalDeleteSummary(tenant.scope, journeyId)

  it('counts nothing in an empty journal and asks for no title', async () => {
    expect(await summary()).toEqual({
      title: 'A walk',
      entries: 0,
      places: 0,
      photos: 0,
      requiresTitle: false,
    })
  })

  it('counts anchors as places and everything else as entries', async () => {
    await entry()
    await entry('note')
    await entry('place')
    await photo()

    expect(await summary()).toMatchObject({
      entries: 3,
      places: 1,
      photos: 1,
      requiresTitle: true,
    })
  })

  it.each([
    ['one anchor', () => entry('place')],
    ['one photograph', () => photo()],
  ])('asks for the title when the journal holds %s', async (_what, fill) => {
    await fill()

    expect((await summary()).requiresTitle).toBe(true)
  })

  it('is the owner’s alone', async () => {
    const reader = tenant.scopeFor(await tenant.addUser('Reader'))

    expect(
      await captureError(() => readJournalDeleteSummary(reader, journeyId)),
    ).toBeInstanceOf(JourneyOwnerError)
  })

  it.each([
    ['an entry', () => entry()],
    ['a photograph', () => photo()],
  ])(
    'refuses an unconfirmed delete once %s has arrived, keeping the journal',
    async (_what, fill) => {
      await fill()

      await expect(
        deleteJourney(tenant.scope, journeyId, { onlyIfEmpty: true }),
      ).rejects.toMatchObject({ code: 'JOURNAL_NOT_EMPTY' })
      expect(
        await journeysRepository.findById(tenant.scope, journeyId),
      ).not.toBeNull()
    },
  )

  it('deletes an empty journal', async () => {
    await deleteJourney(tenant.scope, journeyId, { onlyIfEmpty: true })

    expect(
      await journeysRepository.findById(tenant.scope, journeyId),
    ).toBeNull()
  })
})
