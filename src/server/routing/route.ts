/**
 * The road-routing proxy - plan gate, cache, refusal, provider gate, meter, vendor, cache write.
 *
 * Every caller goes through here and none reaches `./here` (ADR 0019). The order is the contract:
 *
 * 1. **A ceiling of zero first**, before the cache: it is a plan boundary rather than a rate limit.
 * 2. **The cache before the meter.** A cached answer costs nothing and spends nothing.
 * 3. **Japan and a missing credential after the cache and before the meter**, so a refusal that never
 *    leaves the Worker spends none of the workspace's allowance. A mode that is not routed never
 *    gets this far: `routingModeFor` has no mode to ask with.
 * 4. **The provider gate, then the meter, then the vendor**, inside `callProvider`, so an operator's
 *    block spends nothing and the ledger counts every call that leaves.
 * 5. **The cache write only when HERE's headers permit it** (Exhibit 2 §1.3), for no longer than
 *    they say and never more than 30 days (§6.4 j).
 *
 * ## The key carries the tenant and the member, and that is the point
 *
 * The geocoder's key is shared across tenants because its licence allows that. HERE's forbids
 * "scaling one Request to serve multiple End Users" (§6.4 l) and providing Results to another person
 * (§6.4 h), so a routed answer belongs to the member whose Request fetched it, as in the transit
 * proxy. Both ids come from the server-side scope, never from request input.
 *
 * Nothing is written to D1, nothing is pre-fetched, and no answer reaches a model (§6.4 f).
 */

import { z } from 'zod'

import { isInJapan } from '#/lib/geo/japan'
import { storableLifetimeSeconds } from '#/lib/http-cache'
import { callProvider } from '#/server/metering/outbound'
import { RateCeilingError, spendRateUnit } from '#/server/metering/rate'

import type { CachingHeaders } from '#/lib/http-cache'
import type { LngLat } from '#/lib/map/bounds'
import type { RoutingMode } from '#/lib/map/segments'
import type { OutboundRuntime } from '#/server/metering/outbound'
import type { RateCounterStore } from '#/server/metering/rate'

export interface RoutingQuery {
  readonly mode: RoutingMode
  readonly from: LngLat
  readonly to: LngLat
}

export interface Route {
  readonly distanceMetres: number
  readonly durationSeconds: number
  readonly geometry: ReadonlyArray<LngLat>
}

export interface RoutingAnswer extends Route {
  /** The response's own caching headers; the client reports them and decides nothing. */
  readonly caching: CachingHeaders
}

/** The provider seam. `./here` implements it; a test hands over a stub. */
export interface RoutingClient {
  route: (query: RoutingQuery) => Promise<RoutingAnswer>
}

/** Why there is no routed answer. None of these reaches the traveller as an error. */
export type RoutingFailureReason =
  | 'unconfigured'
  | 'unreachable'
  | 'refused'
  | 'malformed'
  | 'unroutable'
  | 'excluded-region'

export class RoutingProviderError extends Error {
  constructor(
    readonly reason: RoutingFailureReason,
    message: string,
    readonly status: number | null = null,
    options?: { cause?: unknown },
  ) {
    super(message, options)
    this.name = 'RoutingProviderError'
  }
}

/** The slice of Workers KV the proxy uses. */
export interface RoutingCache {
  get: (key: string) => Promise<string | null>
  put: (
    key: string,
    value: string,
    options?: { expirationTtl?: number },
  ) => Promise<void>
}

export const ROUTING_CACHE_MAX_TTL_SECONDS = 30 * 24 * 60 * 60

export interface RoutingRuntime {
  readonly cache: RoutingCache
  readonly counters: RateCounterStore
  /** `null` on a deployment holding no credential. */
  readonly client: RoutingClient | null
  readonly outbound: OutboundRuntime
  readonly organizationId: string
  readonly userId: string
  /** `resolveLimits().rates.routing_requests_per_month` for this workspace. */
  readonly ceiling: number
  readonly now: () => Date
  readonly logger?: { warn: (message: string, fields?: unknown) => void } | null
}

/**
 * `routing:v1:<organization>:<member>:<mode>:<lat,lng>:<lat,lng>`, coordinates to four places
 * (about eleven metres), as the geocoder rounds them.
 */
export function routingCacheKey(
  owner: { readonly organizationId: string; readonly userId: string },
  query: RoutingQuery,
): string {
  const at = ([lng, lat]: LngLat) => `${lat.toFixed(4)},${lng.toFixed(4)}`
  return [
    'routing:v1',
    owner.organizationId,
    owner.userId,
    query.mode,
    at(query.from),
    at(query.to),
  ].join(':')
}

const routeSchema = z.object({
  distanceMetres: z.number().min(0),
  durationSeconds: z.number().min(0),
  geometry: z.array(z.tuple([z.number(), z.number()])).min(2),
})

const cachedSchema = routeSchema.extend({ v: z.literal(1) })

async function cached(
  runtime: RoutingRuntime,
  key: string,
): Promise<Route | null> {
  try {
    const raw = await runtime.cache.get(key)
    if (raw === null) return null
    const parsed = cachedSchema.safeParse(JSON.parse(raw))
    if (!parsed.success) return null
    const { distanceMetres, durationSeconds, geometry } = parsed.data
    return { distanceMetres, durationSeconds, geometry }
  } catch (cause) {
    // A cache that cannot be read is a miss: the answer is one call away.
    runtime.logger?.warn('routing.cache.read_failed', {
      message: cause instanceof Error ? cause.message : String(cause),
    })
    return null
  }
}

/**
 * The road route between two points, for the member the runtime was built for.
 *
 * @throws {RoutingProviderError} excluded region, unconfigured, unreachable, refused, malformed or
 *   no route.
 * @throws {RateCeilingError} when the plan has no allowance, or it is spent.
 * @throws {ProviderBlockedError} when an operator has stopped the provider.
 */
export async function routeBetween(
  runtime: RoutingRuntime,
  query: RoutingQuery,
): Promise<Route> {
  if (runtime.ceiling <= 0) {
    throw new RateCeilingError('routing_requests_per_month', runtime.ceiling, 0)
  }

  const key = routingCacheKey(runtime, query)
  const hit = await cached(runtime, key)
  if (hit !== null) return hit

  if ([query.from, query.to].some(([lng, lat]) => isInJapan({ lat, lng }))) {
    throw new RoutingProviderError(
      'excluded-region',
      'No routed answer is requested in Japan.',
    )
  }
  const { client } = runtime
  if (client === null) {
    throw new RoutingProviderError(
      'unconfigured',
      'Routing is not configured on this deployment.',
    )
  }

  const { caching, ...route } = await callProvider(
    runtime.outbound,
    {
      provider: 'here',
      operation: 'routing.calculate',
      organizationId: runtime.organizationId,
    },
    () => client.route(query),
    undefined,
    async () => {
      await spendRateUnit(runtime.counters, {
        metric: 'routing_requests_per_month',
        organizationId: runtime.organizationId,
        ceiling: runtime.ceiling,
        now: runtime.now,
        logger: runtime.logger,
      })
    },
  )

  const lifetime = storableLifetimeSeconds(caching)
  if (lifetime !== null) {
    try {
      await runtime.cache.put(key, JSON.stringify({ v: 1, ...route }), {
        expirationTtl: Math.min(lifetime, ROUTING_CACHE_MAX_TTL_SECONDS),
      })
    } catch (cause) {
      runtime.logger?.warn('routing.cache.write_failed', {
        message: cause instanceof Error ? cause.message : String(cause),
      })
    }
  }
  return route
}
