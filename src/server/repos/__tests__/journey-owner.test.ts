/**
 * Every journal-level change is the owner's alone (#1098), and archiving is a status that takes the
 * public link with it. The guard lives in the repository, so no server function can forget it.
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { NotFoundError } from '../context'
import {
  JourneyOwnerError,
  archiveJourney,
  createEntry,
  createJourney,
  deleteJourney,
  journeysRepository,
  listRecentEntries,
  publishJourney,
  restoreJourney,
  unpublishJourney,
  updateJourney,
} from '../journey'
import { createTrip, deleteTrip } from '../trips'
import { captureError, createHarness, subscribeTenant } from './harness'
import type { Harness, SeededTenant } from './harness'
import type { TenantScope } from '../base'

const TOKEN = 'a-token-long-enough-to-pass'

describe('the journal owner guard', () => {
  let harness: Harness
  let alpha: SeededTenant
  let beta: SeededTenant
  let readerId: string
  let reader: TenantScope

  const verbs = (scope: TenantScope, id: string) => [
    () => updateJourney(scope, id, { title: 'Hijacked' }),
    () => publishJourney(scope, id, TOKEN),
    () => unpublishJourney(scope, id),
    () => archiveJourney(scope, id),
    () => restoreJourney(scope, id),
    () => deleteJourney(scope, id),
  ]

  const row = (id: string) => journeysRepository.findById(alpha.scope, id)

  beforeEach(async () => {
    harness = await createHarness()
    alpha = await harness.seedTenant('alpha')
    beta = await harness.seedTenant('beta')
    readerId = await alpha.addUser('Reader')
    reader = alpha.scopeFor(readerId)
  })

  afterEach(() => {
    harness.close()
  })

  it('refuses a reader who is not the owner, and changes nothing', async () => {
    const journey = await createJourney(alpha.scope, { title: 'A walk' })
    await publishJourney(alpha.scope, journey.id, TOKEN)
    const before = await row(journey.id)

    for (const attempt of verbs(reader, journey.id)) {
      const error = await captureError(attempt)
      expect(error).toBeInstanceOf(JourneyOwnerError)
      expect(error).toMatchObject({ code: 'FORBIDDEN' })
    }

    expect(await row(journey.id)).toEqual(before)
  })

  it('refuses the workspace owner on a journal a member wrote', async () => {
    const journey = await createJourney(reader, { title: 'Theirs' })

    for (const attempt of verbs(alpha.scope, journey.id)) {
      expect(await captureError(attempt)).toBeInstanceOf(JourneyOwnerError)
    }

    expect(await row(journey.id)).toMatchObject({ title: 'Theirs' })
  })

  it('answers a foreign workspace with not-found', async () => {
    const journey = await createJourney(alpha.scope, { title: 'A walk' })
    const before = await row(journey.id)

    for (const attempt of verbs(beta.scope, journey.id)) {
      expect(await captureError(attempt)).toBeInstanceOf(NotFoundError)
    }

    expect(await row(journey.id)).toEqual(before)
  })

  it('answers a member who cannot read the trip’s journal with not-found', async () => {
    const trip = await createTrip(alpha.scope, {
      title: 'Lisbon',
      visibility: 'private',
    })
    const journey = await createJourney(alpha.scope, {
      title: 'Lisbon, written up',
      tripId: trip.id,
    })
    const before = await row(journey.id)

    for (const attempt of verbs(reader, journey.id)) {
      expect(await captureError(attempt)).toBeInstanceOf(NotFoundError)
    }

    expect(await row(journey.id)).toEqual(before)
  })

  it('keeps an orphan to its owner: everyone else gets not-found', async () => {
    const trip = await createTrip(reader, { title: 'Porto' })
    const journey = await createJourney(reader, {
      title: 'Porto, written up',
      tripId: trip.id,
    })
    await deleteTrip(reader, trip.id)

    for (const attempt of verbs(alpha.scope, journey.id)) {
      expect(await captureError(attempt)).toBeInstanceOf(NotFoundError)
    }
    expect((await archiveJourney(reader, journey.id)).status).toBe('archived')
  })

  describe('archive and restore', () => {
    it('archives a published journal and clears its public token', async () => {
      const journey = await createJourney(alpha.scope, { title: 'A walk' })
      await publishJourney(alpha.scope, journey.id, TOKEN)

      const archived = await archiveJourney(alpha.scope, journey.id)

      expect(archived).toMatchObject({ status: 'archived', publicToken: null })
    })

    it('leaves an archived journal as it is when archived again', async () => {
      const journey = await createJourney(alpha.scope, { title: 'A walk' })
      const first = await archiveJourney(alpha.scope, journey.id)

      expect(await archiveJourney(alpha.scope, journey.id)).toEqual(first)
    })

    it('restores to draft, whatever the journal was before', async () => {
      const journey = await createJourney(alpha.scope, { title: 'A walk' })
      await publishJourney(alpha.scope, journey.id, TOKEN)
      await archiveJourney(alpha.scope, journey.id)

      const restored = await restoreJourney(alpha.scope, journey.id)

      expect(restored).toMatchObject({ status: 'draft', publicToken: null })
    })

    it('leaves a journal that is not archived alone on restore', async () => {
      const journey = await createJourney(alpha.scope, { title: 'A walk' })
      await publishJourney(alpha.scope, journey.id, TOKEN)
      const published = await row(journey.id)

      expect(await restoreJourney(alpha.scope, journey.id)).toEqual(published)
    })

    it('clears the token on any update that results in archived', async () => {
      const journey = await createJourney(alpha.scope, { title: 'A walk' })
      await publishJourney(alpha.scope, journey.id, TOKEN)

      const archived = await updateJourney(alpha.scope, journey.id, {
        status: 'archived',
      })

      expect(archived.publicToken).toBeNull()
    })

    it('drops an archived journal’s entries from the recent strip', async () => {
      await subscribeTenant(alpha.scope, 'crew')
      const kept = await createJourney(alpha.scope, { title: 'Kept' })
      const shelved = await createJourney(alpha.scope, { title: 'Shelved' })
      for (const id of [kept.id, shelved.id]) {
        await createEntry(alpha.scope, {
          journeyId: id,
          entryDate: '2026-04-10',
        })
      }
      await archiveJourney(alpha.scope, shelved.id)

      expect(
        (await listRecentEntries(alpha.scope)).map((entry) => entry.journeyId),
      ).toEqual([kept.id])
    })
  })
})
