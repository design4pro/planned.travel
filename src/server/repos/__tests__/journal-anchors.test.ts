import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  JourneyOwnerError,
  JourneyTripAudienceError,
  MAX_ANCHORS_PER_CALL,
  addTripMember,
  archiveTrip,
  createAssignment,
  createEntry,
  createJourney,
  createPlace,
  createTrip,
  deletePlace,
  deleteTrip,
  importTripPlaceAnchors,
  listJourneyEntries,
  listJourneyTrips,
  listJourneysWithCounts,
  listLinkableTrips,
  listRecentEntries,
  listTripDays,
} from '#/server/repos'
import { createHarness, subscribeTenant } from './harness'

import type { Harness, SeededTenant } from './harness'
import type { TenantScope } from '#/server/repos'

const TODAY = '2026-12-12'

describe('a trip’s places as journal anchors (#1100)', () => {
  let harness: Harness
  let tenant: SeededTenant
  let owner: TenantScope
  let journeyId: string

  beforeEach(async () => {
    harness = await createHarness()
    tenant = await harness.seedTenant('anchors')
    owner = tenant.scope
    await subscribeTenant(owner, 'crew')
    journeyId = (await createJourney(owner, { title: 'Walks' })).id
  })

  afterEach(() => {
    vi.restoreAllMocks()
    harness.close()
  })

  const trip = async (
    title: string,
    visibility: 'private' | 'organization' | 'public' = 'organization',
    dates: { startDate?: string; endDate?: string } = {},
    scope: TenantScope = owner,
  ) => (await createTrip(scope, { title, visibility, ...dates })).id

  const place = async (
    tripId: string,
    name: string,
    extra: { lat?: number; lng?: number; sortOrder?: number } = {},
  ) => (await createPlace(owner, { tripId, name, ...extra })).id

  const bring = (tripId: string, journal = journeyId, scope = owner) =>
    importTripPlaceAnchors(scope, journal, tripId, { today: TODAY })

  const entries = (journal = journeyId) => listJourneyEntries(owner, journal)

  it('writes one anchor per place, stamped with the caller and dated by the chain', async () => {
    const tripId = await trip('Lisbon', 'organization', {
      startDate: '2026-04-10',
      endDate: '2026-04-12',
    })
    const [first, , third] = await listTripDays(owner, tripId)
    const castle = await place(tripId, 'Castle', { lat: 38.7, lng: -9.1 })
    const market = await place(tripId, 'Market')
    for (const dayId of [third!.id, first!.id]) {
      await createAssignment(owner, { tripId, dayId, placeId: market })
    }

    expect(await bring(tripId)).toEqual({ added: 2, skipped: 0, remaining: 0 })

    const written = await entries()
    expect(written).toHaveLength(2)
    expect(
      written.map((entry) => [entry.sourcePlaceId, entry.entryDate]),
    ).toEqual([
      [castle, '2026-04-10'],
      [market, '2026-04-10'],
    ])
    expect(written[0]).toMatchObject({
      organizationId: tenant.organizationId,
      authorUserId: tenant.ownerUserId,
      type: 'place',
      title: 'Castle',
      locationName: 'Castle',
      lat: 38.7,
      lng: -9.1,
      sourceTripId: tripId,
      body: null,
      moodId: null,
      tags: null,
    })
    expect(written[1]).toMatchObject({ lat: null, lng: null })
    expect(written[0]!.createdAt).toBeInstanceOf(Date)
    expect(written.map((entry) => entry.sortOrder)).toEqual([1, 2])
  })

  it('falls back to the journal’s start, then the import day', async () => {
    const tripId = await trip('Undated')
    await place(tripId, 'Somewhere')
    await bring(tripId)
    expect((await entries())[0]!.entryDate).toBe(TODAY)

    const dated = await createJourney(owner, {
      title: 'Dated',
      startedOn: '2026-01-05',
    })
    await bring(tripId, dated.id)
    expect((await entries(dated.id))[0]!.entryDate).toBe('2026-01-05')
  })

  it('adds nothing the second time, and nothing for a place already written about', async () => {
    const tripId = await trip('Porto')
    const cellar = await place(tripId, 'Cellar')
    await place(tripId, 'Bridge')
    await createEntry(owner, {
      journeyId,
      entryDate: '2026-02-02',
      sourceTripId: tripId,
      sourcePlaceId: cellar,
    })

    expect(await bring(tripId)).toEqual({ added: 1, skipped: 1, remaining: 0 })
    expect(await bring(tripId)).toEqual({ added: 0, skipped: 2, remaining: 0 })
    expect(await entries()).toHaveLength(2)
  })

  /** Runs `meanwhile` after an import has read and before its batch is sent. */
  function beforeTheBatch(meanwhile: () => Promise<unknown>) {
    const db = harness.db as unknown as {
      batch: (statements: Array<unknown>) => Promise<Array<unknown>>
    }
    const send = db.batch.bind(db)
    vi.spyOn(db, 'batch').mockImplementationOnce(async (statements) => {
      await meanwhile()
      return send(statements)
    })
  }

  it('leaves one anchor per place when a second request overlaps', async () => {
    const tripId = await trip('Faro')
    await place(tripId, 'Beach')
    await place(tripId, 'Lighthouse')

    let rival: unknown
    beforeTheBatch(async () => {
      rival = await bring(tripId)
    })
    const first = await bring(tripId)

    expect(rival).toEqual({ added: 2, skipped: 0, remaining: 0 })
    expect(first).toEqual({ added: 0, skipped: 2, remaining: 0 })
    expect(await entries()).toHaveLength(2)
  })

  it('skips a place deleted between the read and the write', async () => {
    const tripId = await trip('Braga')
    const gone = await place(tripId, 'Gone')
    await place(tripId, 'Stays')

    beforeTheBatch(() => deletePlace(owner, gone))

    expect(await bring(tripId)).toEqual({ added: 1, skipped: 1, remaining: 0 })
    expect((await entries()).map((entry) => entry.title)).toEqual(['Stays'])
  })

  it('takes 120 places in four calls, each within the statement budget', async () => {
    const tripId = await trip('Long')
    for (let index = 0; index < 120; index += 1) {
      await place(tripId, `Stop ${index}`, { sortOrder: index })
    }

    const results = []
    for (let call = 0; call < 4; call += 1) {
      harness.statements.length = 0
      results.push(await bring(tripId))
      // D1 counts each batch statement as a query and a free-plan request may issue 50.
      expect(harness.statements.length).toBeLessThanOrEqual(42)
    }

    expect(MAX_ANCHORS_PER_CALL).toBe(30)
    expect(results.map(({ added, remaining }) => [added, remaining])).toEqual([
      [30, 90],
      [30, 60],
      [30, 30],
      [30, 0],
    ])
    expect((await entries()).map((entry) => entry.title)).toEqual(
      Array.from({ length: 120 }, (_, index) => `Stop ${index}`),
    )
  })

  describe('the audience rule', () => {
    it.each(['private', 'public'] as const)(
      'refuses a %s trip into a journal the workspace reads, writing nothing',
      async (visibility) => {
        const tripId = await trip('Secret', visibility)
        await place(tripId, 'Hideout')

        await expect(bring(tripId)).rejects.toBeInstanceOf(
          JourneyTripAudienceError,
        )
        expect(await entries()).toEqual([])
      },
    )

    it('lets a trip-bound journal take its own private trip and no other', async () => {
      const own = await trip('Own', 'private')
      const other = await trip('Other', 'private')
      await place(own, 'Mine')
      await place(other, 'Theirs')
      const bound = await createJourney(owner, { tripId: own, title: 'Bound' })

      await expect(bring(other, bound.id)).rejects.toBeInstanceOf(
        JourneyTripAudienceError,
      )
      expect(await bring(own, bound.id)).toMatchObject({ added: 1 })
    })

    it('lets an orphaned journal take any trip its owner reads', async () => {
      const doomed = await trip('Doomed')
      const orphan = await createJourney(owner, {
        tripId: doomed,
        title: 'Orphan',
      })
      await deleteTrip(owner, doomed)
      const secret = await trip('Secret', 'private')
      await place(secret, 'Hideout')

      expect(await bring(secret, orphan.id)).toMatchObject({ added: 1 })
    })
  })

  describe('who may import', () => {
    it('refuses a reader who is not the owner', async () => {
      const tripId = await trip('Lisbon')
      await place(tripId, 'Castle')
      const reader = tenant.scopeFor(await tenant.addUser('Reader'))

      await expect(bring(tripId, journeyId, reader)).rejects.toBeInstanceOf(
        JourneyOwnerError,
      )
      await expect(listLinkableTrips(reader, journeyId)).rejects.toBeInstanceOf(
        JourneyOwnerError,
      )
      expect(await entries()).toEqual([])
    })

    it('answers an unreadable trip as a missing one', async () => {
      const memberId = await tenant.addUser('Member')
      const member = tenant.scopeFor(memberId)
      const tripId = await trip('Hidden', 'private')
      const theirs = await createJourney(member, { title: 'Theirs' })

      await expect(bring(tripId, theirs.id, member)).rejects.toMatchObject({
        code: 'NOT_FOUND',
      })
    })
  })

  describe('the trips a journal draws on', () => {
    it('lists the source trips and the one it was created against', async () => {
      const own = await trip('Own')
      const second = await trip('Second')
      await place(second, 'Museum')
      await place(second, 'Park')
      const bound = await createJourney(owner, { tripId: own, title: 'Bound' })
      await bring(second, bound.id)

      expect(await listJourneyTrips(owner, bound.id)).toEqual([
        { tripId: own, title: 'Own', anchorCount: 0 },
        { tripId: second, title: 'Second', anchorCount: 2 },
      ])
    })

    it('says nothing of a trip the viewer cannot read', async () => {
      const own = await trip('Own', 'private')
      const secret = await trip('Secret', 'private')
      await place(secret, 'Hideout')
      const viewerId = await tenant.addUser('Viewer')
      await addTripMember(owner, {
        tripId: own,
        userId: viewerId,
        role: 'viewer',
      })
      const doomed = await trip('Doomed')
      const orphaned = await createJourney(owner, {
        tripId: doomed,
        title: 'O',
      })
      await deleteTrip(owner, doomed)
      await bring(secret, orphaned.id)
      expect(await listJourneyTrips(owner, orphaned.id)).toHaveLength(1)

      // A journal everybody reads, holding an anchor from a trip that was made private afterwards.
      const shared = await trip('Shared')
      await place(shared, 'Square')
      await bring(shared)
      harness.sqlite
        .prepare("update trips set visibility = 'private' where id = ?")
        .run(shared)

      expect(
        await listJourneyTrips(tenant.scopeFor(viewerId), journeyId),
      ).toEqual([])
    })

    it('drops a deleted trip and keeps the text of its anchors', async () => {
      const tripId = await trip('Gone')
      await place(tripId, 'Ruin')
      await bring(tripId)
      await deleteTrip(owner, tripId)

      expect(await listJourneyTrips(owner, journeyId)).toEqual([])
      expect((await entries()).map((entry) => entry.title)).toEqual(['Ruin'])
    })
  })

  it('offers only the trips the audience rule admits, with what each would add', async () => {
    const early = await trip('Early', 'organization', {
      startDate: '2025-01-01',
      endDate: '2025-01-02',
    })
    const late = await trip('Late', 'organization', {
      startDate: '2026-01-01',
      endDate: '2026-01-02',
    })
    const undated = await trip('Undated')
    await trip('Private', 'private')
    await trip('Public', 'public')
    await archiveTrip(owner, await trip('Shelved'))
    await place(late, 'One')
    await place(late, 'Two')
    await place(early, 'Three')
    await bring(early)

    const offer = await listLinkableTrips(owner, journeyId)

    expect(offer.audience).toBe('workspace')
    expect(offer.audienceTripTitle).toBeNull()
    expect(offer.linkable.map((row) => [row.tripId, row.toAdd])).toEqual([
      [late, 2],
      [early, 0],
      [undated, 0],
    ])
  })

  it('counts anchors as places, not entries, and leaves them out of the recent strip', async () => {
    const tripId = await trip('Counted')
    await place(tripId, 'A')
    await place(tripId, 'B')
    await bring(tripId)
    await createEntry(owner, {
      journeyId,
      entryDate: '2026-02-02',
      title: 'Hi',
    })

    const [summary] = await listJourneysWithCounts(owner)
    expect(summary).toMatchObject({ entryCount: 1, placeCount: 2 })
    expect(
      (await listRecentEntries(owner)).map((row) => row.entry.title),
    ).toEqual(['Hi'])
  })
})
