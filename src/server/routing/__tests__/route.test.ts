/**
 * The routing proxy's order of operations: what is spent, what is called and what is kept.
 */
import { describe, expect, it, vi } from 'vitest'

import { RateCeilingError } from '#/server/metering/rate'
import {
  ROUTING_CACHE_MAX_TTL_SECONDS,
  routeBetween,
  routeSegments,
  routingCacheKey,
} from '../route'

import type { OutboundRuntime } from '#/server/metering/outbound'
import type { RoutingAnswer, RoutingQuery, RoutingRuntime } from '../route'

const LISBON: RoutingQuery = {
  mode: 'car',
  from: [-9.1393, 38.7223],
  to: [-9.2159, 38.6916],
}

function answer(cacheControl: string | null = 'max-age=3600'): RoutingAnswer {
  return {
    distanceMetres: 8200,
    durationSeconds: 840,
    geometry: [LISBON.from, [-9.18, 38.7], LISBON.to],
    caching: { cacheControl, expires: null, date: null, age: null },
  }
}

function setup(
  overrides: Partial<RoutingRuntime> & { answer?: RoutingAnswer } = {},
) {
  const entries = new Map<string, { value: string; ttl?: number }>()
  const counters = new Map<string, string>()
  const get = vi.fn((key: string) =>
    Promise.resolve(entries.get(key)?.value ?? null),
  )
  const route = vi.fn(() => Promise.resolve(overrides.answer ?? answer()))
  const runtime: RoutingRuntime = {
    cache: {
      get,
      put: (key, value, options) => {
        entries.set(key, { value, ttl: options?.expirationTtl })
        return Promise.resolve()
      },
    },
    counters: {
      get: (key) => Promise.resolve(counters.get(key) ?? null),
      put: (key, value) => {
        counters.set(key, value)
        return Promise.resolve()
      },
    },
    client: { route },
    outbound: {
      db: null,
      waitUntil: () => undefined,
      logger: {
        debug: () => undefined,
        info: () => undefined,
        warn: () => undefined,
        error: () => undefined,
      } as unknown as OutboundRuntime['logger'],
      now: () => new Date('2026-12-10T10:00:00Z'),
    },
    organizationId: 'org-a',
    userId: 'user-a',
    ceiling: 10,
    now: () => new Date('2026-12-10T10:00:00Z'),
    ...overrides,
  }
  const spent = () => [...counters.values()]
  return { runtime, route, get, entries, spent }
}

describe('routeBetween', () => {
  it('spends one unit on a miss and nothing on the hit that follows', async () => {
    const { runtime, route, spent } = setup()

    const first = await routeBetween(runtime, LISBON)
    const second = await routeBetween(runtime, LISBON)

    expect(second).toEqual(first)
    expect(first).not.toHaveProperty('caching')
    expect(route).toHaveBeenCalledTimes(1)
    expect(spent()).toEqual(['1'])
  })

  it('refuses a ceiling of zero before it reaches the cache', async () => {
    const { runtime, route, get } = setup({ ceiling: 0 })

    await expect(routeBetween(runtime, LISBON)).rejects.toBeInstanceOf(
      RateCeilingError,
    )
    expect(get).not.toHaveBeenCalled()
    expect(route).not.toHaveBeenCalled()
  })

  it('refuses an unconfigured deployment before the meter', async () => {
    const { runtime, spent } = setup({ client: null })

    await expect(routeBetween(runtime, LISBON)).rejects.toMatchObject({
      reason: 'unconfigured',
    })
    expect(spent()).toEqual([])
  })

  it.each([
    ['starts', { ...LISBON, from: [139.7671, 35.6812] as const }],
    ['ends', { ...LISBON, to: [135.5023, 34.6937] as const }],
  ])('never asks about a segment that %s in Japan', async (_, query) => {
    const { runtime, route, spent } = setup()

    await expect(routeBetween(runtime, query)).rejects.toMatchObject({
      reason: 'excluded-region',
    })
    expect(route).not.toHaveBeenCalled()
    expect(spent()).toEqual([])
  })

  it('stops at the ceiling without calling the vendor', async () => {
    const { runtime, route } = setup({ ceiling: 1 })
    await routeBetween(runtime, LISBON)

    await expect(
      routeBetween(runtime, { ...LISBON, mode: 'bus' }),
    ).rejects.toBeInstanceOf(RateCeilingError)
    expect(route).toHaveBeenCalledTimes(1)
  })

  it.each([null, 'no-store', 'private, max-age=600', 'max-age=30'])(
    'keeps nothing when the response says %s',
    async (cacheControl) => {
      const { runtime, entries } = setup({ answer: answer(cacheControl) })
      await routeBetween(runtime, LISBON)
      expect(entries.size).toBe(0)
    },
  )

  it('keeps an answer for as long as the headers say, and never past 30 days', async () => {
    const short = setup()
    await routeBetween(short.runtime, LISBON)
    expect([...short.entries.values()][0].ttl).toBe(3600)

    const long = setup({ answer: answer('max-age=99999999') })
    await routeBetween(long.runtime, LISBON)
    expect([...long.entries.values()][0].ttl).toBe(
      ROUTING_CACHE_MAX_TTL_SECONDS,
    )
  })
})

describe('routingCacheKey', () => {
  const owner = { organizationId: 'org-a', userId: 'user-a' }

  it('names the workspace, the member, the mode and both ends', () => {
    expect(routingCacheKey(owner, LISBON)).toBe(
      'routing:v1:org-a:user-a:car:38.7223,-9.1393:38.6916,-9.2159',
    )
  })

  it('is never shared between workspaces or between members', () => {
    const key = routingCacheKey(owner, LISBON)
    expect(
      routingCacheKey({ ...owner, organizationId: 'org-b' }, LISBON),
    ).not.toBe(key)
    expect(routingCacheKey({ ...owner, userId: 'user-b' }, LISBON)).not.toBe(
      key,
    )
  })
})

describe('a whole day at once', () => {
  const BACK: RoutingQuery = { ...LISBON, from: LISBON.to, to: LISBON.from }
  const WALK: RoutingQuery = { ...LISBON, mode: 'pedestrian' }

  it('writes the tally once however many segments it buys', async () => {
    const { runtime } = setup()
    const put = vi.spyOn(runtime.counters, 'put')
    const routes = await routeSegments(runtime, [LISBON, BACK, WALK])
    expect(routes.every((route) => route !== null)).toBe(true)
    expect(put).toHaveBeenCalledTimes(1)
    expect(put.mock.calls[0][1]).toBe('3')
  })

  it('stops at the allowance and still shows what was cached further along', async () => {
    const { runtime, route } = setup()
    await routeBetween(runtime, WALK)
    route.mockClear()
    // One unit was spent on the walk, so a ceiling of two leaves one.
    const routes = await routeSegments({ ...runtime, ceiling: 2 }, [
      LISBON,
      BACK,
      WALK,
    ])
    expect(routes.map((entry) => entry !== null)).toEqual([true, false, true])
    expect(route).toHaveBeenCalledTimes(1)
  })
})
