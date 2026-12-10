import { describe, expect, it, vi } from 'vitest'

import { decodeFlexiblePolyline } from '../flexible-polyline'
import { createHereRoutingClient } from '../here'

/** The example HERE publishes with the format. */
const ENCODED = 'BFoz5xJ67i1B1B7PzIhaxL7Y'
const DECODED = [
  [8.69821, 50.10228],
  [8.69567, 50.10201],
  [8.6915, 50.10063],
  [8.68752, 50.09878],
]

const QUERY = {
  mode: 'bicycle',
  from: [8.69821, 50.10228],
  to: [8.68752, 50.09878],
} as const

function clientAnswering(body: unknown, init?: ResponseInit) {
  const fetch = vi.fn((_url: URL) =>
    Promise.resolve(new Response(JSON.stringify(body), init)),
  )
  return {
    fetch,
    client: createHereRoutingClient({
      apiKey: 'key',
      fetch: fetch as unknown as typeof globalThis.fetch,
    }),
  }
}

describe('decodeFlexiblePolyline', () => {
  it('decodes the published example, longitude first', () => {
    expect(decodeFlexiblePolyline(ENCODED)).toEqual(DECODED)
  })

  it.each(['', 'B', 'BFoz5xJ', 'BF!!', 'CFoz5xJ67i1B'])(
    'refuses %j',
    (broken) => {
      expect(() => decodeFlexiblePolyline(broken)).toThrow()
    },
  )
})

describe('createHereRoutingClient', () => {
  const section = { summary: { duration: 120, length: 900 }, polyline: ENCODED }

  it('sends coordinates and a mode, and sums the sections as returned', async () => {
    const { client, fetch } = clientAnswering(
      { routes: [{ sections: [section, section] }] },
      { headers: { 'cache-control': 'max-age=60' } },
    )

    const answer = await client.route(QUERY)

    expect(answer.durationSeconds).toBe(240)
    expect(answer.distanceMetres).toBe(1800)
    expect(answer.geometry).toEqual([...DECODED, ...DECODED])
    expect(answer.caching.cacheControl).toBe('max-age=60')
    const url = fetch.mock.calls[0][0]
    expect(Object.fromEntries(url.searchParams)).toEqual({
      transportMode: 'bicycle',
      origin: '50.10228,8.69821',
      destination: '50.09878,8.68752',
      return: 'polyline,summary',
      apiKey: 'key',
    })
  })

  it.each([
    ['unroutable', { routes: [] }, 200],
    ['malformed', { unexpected: true }, 200],
    [
      'malformed',
      { routes: [{ sections: [{ ...section, polyline: '!' }] }] },
      200,
    ],
    ['refused', {}, 429],
  ])('answers %s', async (reason, body, status) => {
    const { client } = clientAnswering(body, { status })
    await expect(client.route(QUERY)).rejects.toMatchObject({ reason })
  })

  it('answers unreachable when no response arrives', async () => {
    const client = createHereRoutingClient({
      apiKey: 'key',
      fetch: () => Promise.reject(new TypeError('offline')),
    })
    await expect(client.route(QUERY)).rejects.toMatchObject({
      reason: 'unreachable',
    })
  })

  it('refuses to be built without a key', () => {
    expect(() => createHereRoutingClient({ apiKey: ' ', fetch })).toThrow()
  })
})
