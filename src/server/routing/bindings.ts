/// <reference types="@cloudflare/workers-types" />

/**
 * The one `cloudflare:workers` seam of `src/server/routing/**`, on the shape of
 * `../transit/bindings.ts`. It assembles ports and decides nothing.
 *
 * The credential is the `HERE_API_KEY` secret transit already uses (ADR 0019), declared in
 * `../transit/cloudflare-env.d.ts`. A deployment without it gets no client, so `./route` refuses
 * before the meter.
 */

import { env } from 'cloudflare:workers'

import { requestOutboundRuntime } from '#/server/metering/bindings'
import { createHereRoutingClient } from './here'

import type { RoutingClient, RoutingRuntime } from './route'

export interface RoutingRuntimeOptions {
  readonly organizationId: string
  /** From the session, never from the request. */
  readonly userId: string
  readonly ceiling: number
}

export function routingRuntime(options: RoutingRuntimeOptions): RoutingRuntime {
  return {
    cache: env.KV,
    counters: env.KV,
    client: hereClient(),
    outbound: requestOutboundRuntime(),
    organizationId: options.organizationId,
    userId: options.userId,
    ceiling: options.ceiling,
    now: () => new Date(),
  }
}

function hereClient(): RoutingClient | null {
  try {
    return createHereRoutingClient({ apiKey: env.HERE_API_KEY ?? '', fetch })
  } catch {
    return null
  }
}
