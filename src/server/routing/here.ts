/**
 * The HERE Routing v8 client: one request, one response, parsed into our own shape.
 *
 * Nothing outside this directory imports it, and it decides nothing about whether a call is made or
 * its answer kept; that is `./route`. `fetch` is a parameter, so no test calls HERE. Only two
 * coordinates and a mode are sent, nothing that names a person.
 */

import { z } from 'zod'

import { cachingHeadersOf } from '#/lib/http-cache'
import { decodeFlexiblePolyline } from './flexible-polyline'
import { RoutingProviderError } from './route'

import type { LngLat } from '#/lib/map/bounds'
import type { RoutingAnswer, RoutingClient, RoutingQuery } from './route'

export const HERE_ROUTING_ENDPOINT = 'https://router.hereapi.com/v8/routes'
export const HERE_ROUTING_TIMEOUT_MS = 10_000

const wireResponse = z.object({
  routes: z.array(
    z.object({
      sections: z.array(
        z.object({
          summary: z.object({
            duration: z.number().min(0),
            length: z.number().min(0),
          }),
          polyline: z.string().min(1),
        }),
      ),
    }),
  ),
})

export interface HereRoutingOptions {
  /** `HERE_API_KEY`. Never a value a tenant supplies. */
  readonly apiKey: string
  readonly fetch: typeof fetch
  readonly endpoint?: string
}

function requestUrl(options: HereRoutingOptions, query: RoutingQuery): URL {
  const at = ([lng, lat]: LngLat) => `${lat},${lng}`
  const url = new URL(options.endpoint ?? HERE_ROUTING_ENDPOINT)
  url.searchParams.set('transportMode', query.mode)
  url.searchParams.set('origin', at(query.from))
  url.searchParams.set('destination', at(query.to))
  url.searchParams.set('return', 'polyline,summary')
  return url
}

export function createHereRoutingClient(
  options: HereRoutingOptions,
): RoutingClient {
  const apiKey = options.apiKey.trim()
  if (apiKey === '') {
    throw new RoutingProviderError(
      'unconfigured',
      'Routing is not configured on this deployment. Set HERE_API_KEY with `wrangler secret put HERE_API_KEY`.',
    )
  }

  return {
    async route(query: RoutingQuery): Promise<RoutingAnswer> {
      const url = requestUrl(options, query)
      // The key rides in the query, so the URL is never logged and never quoted in a failure.
      url.searchParams.set('apiKey', apiKey)

      let response: Response
      try {
        response = await options.fetch(url, {
          method: 'GET',
          headers: { accept: 'application/json' },
          signal: AbortSignal.timeout(HERE_ROUTING_TIMEOUT_MS),
        })
      } catch (cause) {
        throw new RoutingProviderError(
          'unreachable',
          'The routing service could not be reached.',
          null,
          { cause },
        )
      }
      if (!response.ok) {
        throw new RoutingProviderError(
          'refused',
          `The routing service refused the request (${response.status}).`,
          response.status,
        )
      }

      const malformed = (cause?: unknown) =>
        new RoutingProviderError(
          'malformed',
          'The routing service answered something this product cannot read.',
          response.status,
          { cause },
        )

      let body: unknown
      try {
        body = await response.json()
      } catch (cause) {
        throw malformed(cause)
      }
      const parsed = wireResponse.safeParse(body)
      if (!parsed.success) throw malformed()

      const sections = parsed.data.routes.at(0)?.sections ?? []
      if (sections.length === 0) {
        throw new RoutingProviderError(
          'unroutable',
          'The routing service found no route.',
          response.status,
        )
      }

      let geometry: Array<LngLat>
      try {
        geometry = sections.flatMap((section) =>
          decodeFlexiblePolyline(section.polyline),
        )
      } catch (cause) {
        throw malformed(cause)
      }
      if (geometry.length < 2) throw malformed()

      return {
        distanceMetres: sections.reduce(
          (total, section) => total + section.summary.length,
          0,
        ),
        durationSeconds: sections.reduce(
          (total, section) => total + section.summary.duration,
          0,
        ),
        geometry,
        caching: cachingHeadersOf(response.headers),
      }
    },
  }
}
