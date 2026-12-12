import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  ForbiddenError,
  NotFoundError,
  TenantIsolationError,
  createCollection,
  createJourney,
  createTrip,
  setCollectionSharing,
} from '#/server/repos'
import { createHarness } from '#/server/repos/__tests__/harness'
import { AuthRequirementError } from '#/server/auth/tenant'

import type { Harness, SeededTenant } from '#/server/repos/__tests__/harness'
import type { TenantScope } from '#/server/repos'
import type * as ReactStart from '@tanstack/react-start'
import type * as Repos from '#/server/repos'

const stubs = vi.hoisted(() => ({
  scope: null as TenantScope | null,
  scopeError: null as Error | null,
  repoError: null as Error | null,
}))

const scopeOrThrow = async () => {
  if (stubs.scopeError) throw stubs.scopeError
  return stubs.scope
}

// `cloudflare:workers` does not resolve in the Node test project, so both context modules are
// replaced by the scope the case seeded.
vi.mock('#/routes/_app/-server/context', () => ({ appScope: scopeOrThrow }))
vi.mock('#/server/fns/context', () => ({
  appScope: scopeOrThrow,
  mirrorToRoom: async () => undefined,
  patch: () => ({}),
  tombstone: () => ({}),
  orNull: (value: string | undefined) => value ?? null,
}))

// Outside a Start build the wrapper discards return values; keep the registered handler callable.
vi.mock('@tanstack/react-start', async (importOriginal) => ({
  ...(await importOriginal<typeof ReactStart>()),
  createServerFn: () => {
    const builder = {
      validator: () => builder,
      handler: (handler: unknown) => handler,
    }
    return builder
  },
}))

vi.mock('#/server/billing/runtime.cloudflare', () => ({ billingRuntime: {} }))
vi.mock('#/server/transit/bindings', () => ({ transitRuntime: {} }))
vi.mock('#/server/auth/env', () => ({ authSecret: () => 'test-secret' }))

// Lets a case make the next trip lookup fail with an arbitrary repository error.
vi.mock('#/server/repos', async (importOriginal) => {
  const repos = await importOriginal<typeof Repos>()
  return {
    ...repos,
    requireTrip: (...args: Parameters<typeof repos.requireTrip>) => {
      if (stubs.repoError) throw stubs.repoError
      return repos.requireTrip(...args)
    },
  }
})

const { loadTripLists, loadTripFiles } = await import('../trip')
const { loadJourneyStory, loadCollectionDetail } = await import('../library')
const { loadCosts } = await import('#/server/fns/costs')
const { loadBookingDeskFn } = await import('#/server/fns/reservations')
const { loadTransportDeskFn } = await import('#/server/fns/transports')
const { loadTripCollab } =
  await import('#/routes/_app/trips/$tripId/-server/collab')
const { loadTripPeople } =
  await import('#/routes/_app/trips/$tripId/-server/people')
const { loadPlanBoard } =
  await import('#/routes/_app/trips/$tripId/-server/plan')
const { loadDayNotes } =
  await import('#/routes/_app/trips/$tripId/-server/day-notes')
const { loadPlanTransports } =
  await import('#/routes/_app/trips/$tripId/-server/plan-transports')

type Read = (input: { data: Record<string, string> }) => Promise<unknown>

const tripReads: ReadonlyArray<readonly [string, Read]> = [
  ['costs', loadCosts as unknown as Read],
  ['book', loadBookingDeskFn as unknown as Read],
  ['transports', loadTransportDeskFn as unknown as Read],
  ['collab', loadTripCollab as unknown as Read],
  ['people', loadTripPeople as unknown as Read],
  ['plan board', loadPlanBoard as unknown as Read],
  ['plan notes', loadDayNotes as unknown as Read],
  ['plan transports', loadPlanTransports as unknown as Read],
  ['files', loadTripFiles as unknown as Read],
  ['lists', loadTripLists as unknown as Read],
]

describe('absence of the thing a loader reads', () => {
  let harness: Harness
  let tenant: SeededTenant

  beforeEach(async () => {
    harness = await createHarness()
    tenant = await harness.seedTenant('absent-reader')
    stubs.scope = tenant.scope
    stubs.scopeError = null
    stubs.repoError = null
  })
  afterEach(() => {
    harness.close()
    vi.restoreAllMocks()
  })

  describe.each(tripReads)('the trip %s read', (_name, read) => {
    it('answers the same bare absence for a foreign, a missing and a private unreadable trip', async () => {
      const foreign = await harness.seedTenant('foreign')
      const foreignTrip = await createTrip(foreign.scope, {
        title: 'Foreign secret',
      })
      const privateTrip = await createTrip(tenant.scope, {
        title: 'Private secret',
        visibility: 'private',
      })
      stubs.scope = tenant.scopeFor(await tenant.addUser('non-participant'))
      for (const tripId of [
        foreignTrip.id,
        'missing-trip-id',
        privateTrip.id,
      ]) {
        await expect(read({ data: { tripId } })).resolves.toStrictEqual({
          found: false,
        })
      }
    })

    it('flags a readable trip as found', async () => {
      const trip = await createTrip(tenant.scope, { title: 'Readable' })
      await expect(read({ data: { tripId: trip.id } })).resolves.toMatchObject({
        found: true,
      })
    })

    it.each([
      new ForbiddenError('read', ['owner']),
      new TenantIsolationError('trip'),
      new Error('Database unavailable'),
    ])('still throws a failure that is not a not-found: %s', async (error) => {
      stubs.repoError = error
      await expect(read({ data: { tripId: 'trip' } })).rejects.toBe(error)
    })

    it('does not report a not-found raised while resolving the session as absence', async () => {
      stubs.scopeError = new AuthRequirementError('unauthenticated', 'refused')
      await expect(read({ data: { tripId: 'trip' } })).rejects.toBe(
        stubs.scopeError,
      )
      stubs.scopeError = new NotFoundError('session', 'revoked')
      await expect(read({ data: { tripId: 'trip' } })).rejects.toBe(
        stubs.scopeError,
      )
    })
  })

  it('answers the same bare absence for a foreign and a missing journey', async () => {
    const foreign = await harness.seedTenant('foreign-journey')
    const journey = await createJourney(foreign.scope, { title: 'Secret log' })
    for (const journeyId of [journey.id, 'missing-journey-id']) {
      await expect(
        loadJourneyStory({ data: { journeyId } }),
      ).resolves.toStrictEqual({ found: false })
    }
  })

  it('answers the same bare absence for a journey on a private trip the reader is not on', async () => {
    const privateTrip = await createTrip(tenant.scope, {
      title: 'Private secret',
      visibility: 'private',
    })
    const journey = await createJourney(tenant.scope, {
      title: 'Private write-up',
      tripId: privateTrip.id,
    })
    stubs.scope = tenant.scopeFor(await tenant.addUser('non-participant'))
    await expect(
      loadJourneyStory({ data: { journeyId: journey.id } }),
    ).resolves.toStrictEqual({ found: false })
  })

  it('flags a readable journey as found', async () => {
    const journey = await createJourney(tenant.scope, { title: 'Readable' })
    await expect(
      loadJourneyStory({ data: { journeyId: journey.id } }),
    ).resolves.toMatchObject({
      found: true,
      journey: { id: journey.id },
    })
  })

  it('answers the same bare absence for a foreign and a missing collection', async () => {
    const foreign = await harness.seedTenant('foreign-collection')
    const collection = await createCollection(foreign.scope, {
      name: 'Secret list',
    })
    for (const collectionId of [collection.id, 'missing-collection-id']) {
      await expect(
        loadCollectionDetail({ data: { collectionId } }),
      ).resolves.toStrictEqual({ found: false })
    }
  })

  it('flags a readable collection as found', async () => {
    const collection = await createCollection(tenant.scope, {
      name: 'Readable',
    })
    await expect(
      loadCollectionDetail({ data: { collectionId: collection.id } }),
    ).resolves.toMatchObject({
      found: true,
      collection: { id: collection.id },
    })
  })

  it('reads the first page, the pins and the true counts together, narrowed by one predicate', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Both' })
    const now = Date.now()
    const insert = harness.sqlite.prepare(
      `INSERT INTO collection_places (id, organization_id, collection_id, name, status, source, saved_by, sort_order, lat, lng, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, 'collection', ?, 0, ?, ?, ?, ?)`,
    )
    for (let index = 0; index < 60; index += 1) {
      const mapped = index % 2 === 0
      insert.run(
        `b-${String(index).padStart(3, '0')}`,
        tenant.organizationId,
        collection.id,
        `Place ${index}`,
        index < 10 ? 'visited' : 'idea',
        tenant.ownerUserId,
        mapped ? 10 : null,
        mapped ? 20 : null,
        now,
        now,
      )
    }
    const all = await loadCollectionDetail({
      data: { collectionId: collection.id },
    })
    expect(all).toMatchObject({
      found: true,
      collection: { placeCount: 60 },
      pins: { total: 60, unmapped: 30 },
    })
    if (!all.found) throw new Error('unreachable')
    expect(all.page.places).toHaveLength(48)
    expect(all.page.next).not.toBeNull()
    expect(all.pins.items).toHaveLength(30)
    expect(all.places).toEqual(all.page.places)

    const visited = await loadCollectionDetail({
      data: { collectionId: collection.id, status: 'visited' },
    })
    if (!visited.found) throw new Error('unreachable')
    // The list, the pins and the filter agree; the header keeps the true size.
    expect(visited.page.places).toHaveLength(10)
    expect(visited.pins).toMatchObject({ total: 10, unmapped: 5 })
    expect(visited.pins.items).toHaveLength(5)
    expect(visited.collection.placeCount).toBe(60)
    expect(visited.byStatus.find((row) => row.status === 'idea')?.value).toBe(
      50,
    )
  })

  it('answers a private collection with not-found for anyone but its owner', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Mine' })
    await setCollectionSharing(tenant.scope, {
      collectionId: collection.id,
      visibility: 'private',
    })
    const load = () =>
      loadCollectionDetail({ data: { collectionId: collection.id } })

    await expect(load()).resolves.toMatchObject({
      found: true,
      isOwner: true,
      ownerName: 'Owner absent-reader',
      collection: { visibility: 'private' },
    })
    stubs.scope = tenant.scopeFor(await tenant.addUser('Admin'), 'admin')
    await expect(load()).resolves.toStrictEqual({ found: false })
  })

  it('names no owner once the owner has left the workspace', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Left' })
    const member = tenant.scopeFor(await tenant.addUser('Member'), 'member')
    harness.sqlite
      .prepare('DELETE FROM member WHERE organization_id = ? AND user_id = ?')
      .run(tenant.organizationId, tenant.ownerUserId)
    stubs.scope = member

    await expect(
      loadCollectionDetail({ data: { collectionId: collection.id } }),
    ).resolves.toMatchObject({ found: true, isOwner: false, ownerName: null })
  })

  it('does not report a session not-found as an absent journey or collection', async () => {
    stubs.scopeError = new NotFoundError('session', 'revoked')
    await expect(loadJourneyStory({ data: { journeyId: 'j' } })).rejects.toBe(
      stubs.scopeError,
    )
    await expect(
      loadCollectionDetail({ data: { collectionId: 'c' } }),
    ).rejects.toBe(stubs.scopeError)
  })
})
