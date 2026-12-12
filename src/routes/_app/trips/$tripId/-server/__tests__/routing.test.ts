/**
 * A day's routed segments: who may ask, which pairs are asked about, and what a refusal leaves.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { PLAN_RATE_CEILINGS } from '#/server/billing/limits'
import {
  NotFoundError,
  addTripMember,
  createAssignment,
  createPlace,
  createTrip,
  listTripDays,
} from '#/server/repos'
import { createHarness } from '#/server/repos/__tests__/harness'
import { RoutingProviderError } from '#/server/routing/route'

import type { OutboundRuntime } from '#/server/metering/outbound'
import type { TenantScope } from '#/server/repos'
import type { RoutingRuntimeOptions } from '#/server/routing/bindings'
import type { RoutingQuery, RoutingRuntime } from '#/server/routing/route'

vi.mock('#/server/routing/bindings', () => ({
  routingRuntime: () => {
    throw new Error('routingRuntime is not reached: these tests hand it in.')
  },
}))

vi.mock('../../../../-server/context', () => ({
  appScope: () => {
    throw new Error('appScope is not reached: these tests hand the scope in.')
  },
}))

const { loadDayRouting, dayRoutingInputSchema } = await import('../routing')

/** The allowance ships at zero until it is agreed, so the tests state their own. */
function allow(ceiling: number): void {
  vi.spyOn(
    PLAN_RATE_CEILINGS.free,
    'routing_requests_per_month',
    'get',
  ).mockReturnValue(ceiling)
}

let owner: TenantScope
let reader: TenantScope
let outsider: TenantScope
let foreign: TenantScope
let tripId: string
let dayId: string

beforeEach(async () => {
  vi.restoreAllMocks()
  const harness = await createHarness()
  const tenant = await harness.seedTenant('planner')
  owner = tenant.scope
  const readerId = await tenant.addUser('A reader')
  reader = tenant.scopeFor(readerId)
  outsider = tenant.scopeFor(await tenant.addUser('A colleague'))
  foreign = (await harness.seedTenant('elsewhere')).scope

  const trip = await createTrip(owner, {
    title: 'Lisbon',
    startDate: '2026-12-10',
    endDate: '2026-12-11',
    currency: 'EUR',
  })
  tripId = trip.id
  await addTripMember(owner, { tripId, userId: readerId, role: 'viewer' })
  dayId = (await listTripDays(owner, tripId))[0].id

  const stops = [
    { name: 'Hotel', lat: 38.7223, lng: -9.1393, mode: null },
    { name: 'Castle', lat: 38.7139, lng: -9.1335, mode: null },
    { name: 'Tower', lat: 38.6916, lng: -9.2159, mode: 'taxi' as const },
    { name: 'Airport', lat: 38.7742, lng: -9.1342, mode: 'metro' as const },
  ]
  for (const [orderIndex, entry] of stops.entries()) {
    const place = await createPlace(owner, {
      tripId,
      name: entry.name,
      lat: entry.lat,
      lng: entry.lng,
    })
    await createAssignment(owner, {
      tripId,
      dayId,
      placeId: place.id,
      orderIndex,
      transportMode: entry.mode,
    })
  }
})

function ports(fail?: (query: RoutingQuery) => Error | null) {
  const asked: Array<RoutingQuery> = []
  const store = new Map<string, string>()
  const kv = {
    get: (key: string) => Promise.resolve(store.get(key) ?? null),
    put: (key: string, value: string) => {
      store.set(key, value)
      return Promise.resolve()
    },
  }
  const routing = vi.fn((options: RoutingRuntimeOptions): RoutingRuntime => ({
    ...options,
    cache: kv,
    counters: kv,
    outbound: {
      db: null,
      waitUntil: () => undefined,
      logger: {
        debug: () => undefined,
        info: () => undefined,
        warn: () => undefined,
        error: () => undefined,
      } as unknown as OutboundRuntime['logger'],
      now: () => new Date(),
    },
    now: () => new Date(),
    client: {
      route: (query) => {
        asked.push(query)
        const failure = fail?.(query)
        if (failure) return Promise.reject(failure)
        return Promise.resolve({
          distanceMetres: 1000,
          durationSeconds: 600,
          geometry: [query.from, query.to],
          caching: {
            cacheControl: null,
            expires: null,
            date: null,
            age: null,
          },
        })
      },
    },
  }))
  return { routing, asked }
}

describe('loadDayRouting', () => {
  it('spends nothing while the plan allows no routed request', async () => {
    const { routing } = ports()

    const result = await loadDayRouting(owner, { tripId, dayId }, { routing })

    expect(result).toEqual({ dayId, signature: '', segments: [] })
    expect(routing).not.toHaveBeenCalled()
  })

  it('routes each segment in the mode of the stop it arrives at, for the asking member', async () => {
    allow(100)
    const { routing, asked } = ports()

    const result = await loadDayRouting(reader, { tripId, dayId }, { routing })

    // Hotel to Castle on foot, Castle to Tower by taxi; the metro leg is not routed.
    expect(asked.map((query) => query.mode)).toEqual(['pedestrian', 'taxi'])
    expect(result.segments.map((segment) => segment.mode)).toEqual([
      'pedestrian',
      'taxi',
    ])
    expect(result.signature.split('|')).toHaveLength(3)
    expect(routing).toHaveBeenCalledWith({
      organizationId: reader.ctx.organizationId,
      userId: reader.ctx.userId,
      ceiling: 100,
    })
  })

  it('answers without a segment that cannot be routed and carries on', async () => {
    allow(100)
    const { routing } = ports((query) =>
      query.mode === 'pedestrian'
        ? new RoutingProviderError('unroutable', 'no path')
        : null,
    )

    const result = await loadDayRouting(owner, { tripId, dayId }, { routing })

    expect(result.segments.map((segment) => segment.mode)).toEqual(['taxi'])
  })

  it('stops asking when the provider is down, without an error', async () => {
    allow(100)
    const { routing, asked } = ports(
      () => new RoutingProviderError('unreachable', 'down'),
    )

    const result = await loadDayRouting(owner, { tripId, dayId }, { routing })

    expect(result.segments).toEqual([])
    expect(asked).toHaveLength(1)
  })

  it('stops at the ceiling and keeps what it had', async () => {
    allow(1)
    const { routing } = ports()

    const result = await loadDayRouting(owner, { tripId, dayId }, { routing })

    expect(result.segments).toHaveLength(1)
  })

  it.each([
    ['a colleague who is not on the trip', () => outsider],
    ['another workspace', () => foreign],
  ])('is not found for %s, before anything is spent', async (_, who) => {
    allow(100)
    const { routing } = ports()

    await expect(
      loadDayRouting(who(), { tripId, dayId }, { routing }),
    ).rejects.toBeInstanceOf(NotFoundError)
    expect(routing).not.toHaveBeenCalled()
  })

  it('takes a trip and a day and nothing else', () => {
    expect(
      dayRoutingInputSchema.safeParse({ tripId, dayId, userId: 'x' }).success,
    ).toBe(false)
  })
})
