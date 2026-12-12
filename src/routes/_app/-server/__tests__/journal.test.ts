/**
 * The journal write boundary. A server function runs only inside Start's `AsyncLocalStorage`, and
 * outside a Start build a call discards the handler's result, so what it did is read back through
 * the repository; `__executeServer` runs the boundary validator alone.
 */
import { AsyncLocalStorage } from 'node:async_hooks'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  createJourney,
  journeysRepository,
  publishJourney,
} from '#/server/repos/journey'
import { createHarness } from '#/server/repos/__tests__/harness'
import type { TenantScope } from '#/server/repos/base'
import type { Harness, SeededTenant } from '#/server/repos/__tests__/harness'

const stubs = vi.hoisted(() => ({ scope: null as TenantScope | null }))
vi.mock('../context', () => ({
  appScope: async () => {
    if (!stubs.scope) throw new Error('Unauthenticated')
    return stubs.scope
  },
}))

const startStorage = new AsyncLocalStorage<unknown>()
Object.assign(globalThis, {
  [Symbol.for('tanstack-start:start-storage-context')]: startStorage,
})
const startContext = () => ({
  getRouter: async () => ({}),
  request: new Request('http://localhost/'),
  startOptions: {},
  contextAfterGlobalMiddlewares: {},
  executedRequestMiddlewares: new Set(),
  handlerType: 'serverFn',
})

const { setJourneyStatusFn } = await import('../journal')

let harness: Harness
let tenant: SeededTenant
let journeyId: string

beforeEach(async () => {
  harness = await createHarness()
  tenant = await harness.seedTenant('journal')
  stubs.scope = tenant.scope
  journeyId = (await createJourney(tenant.scope, { title: 'A walk' })).id
})

afterEach(() => {
  harness.close()
})

const setStatus = (status: 'archived' | 'draft') =>
  startStorage.run(startContext(), () =>
    setJourneyStatusFn({ data: { journeyId, status } }),
  )

async function refusedAtBoundary(data: unknown): Promise<boolean> {
  const outcome = (await startStorage.run(startContext(), () =>
    (
      setJourneyStatusFn as unknown as {
        __executeServer: (options: {
          method: 'POST'
          data: unknown
        }) => Promise<{ error?: unknown }>
      }
    ).__executeServer({ method: 'POST', data }),
  )) as { error?: unknown }
  return outcome.error !== undefined
}

const row = () => journeysRepository.requireById(tenant.scope, journeyId)

describe('setJourneyStatusFn', () => {
  it('archives a published journal and clears its token', async () => {
    await publishJourney(tenant.scope, journeyId, 'a-token-long-enough-to-pass')

    await setStatus('archived')

    expect(await row()).toMatchObject({
      status: 'archived',
      publicToken: null,
    })
  })

  it('restores an archived journal to draft', async () => {
    await setStatus('archived')

    await setStatus('draft')

    expect((await row()).status).toBe('draft')
  })

  it.each([
    ['publishing', { status: 'published' }],
    ['a token', { status: 'draft', publicToken: 'forged' }],
    ['a user id', { status: 'draft', userId: 'somebody' }],
    ['no status', {}],
  ])('refuses %s at the boundary', async (_what, extra) => {
    expect(await refusedAtBoundary({ journeyId, ...extra })).toBe(true)
  })

  it('accepts its two values at the boundary', async () => {
    expect(await refusedAtBoundary({ journeyId, status: 'archived' })).toBe(
      false,
    )
  })

  it('refuses a reader who is not the owner and changes nothing', async () => {
    stubs.scope = tenant.scopeFor(await tenant.addUser('Reader'))

    await expect(setStatus('archived')).rejects.toMatchObject({
      code: 'FORBIDDEN',
    })
    expect((await row()).status).toBe('draft')
  })
})
