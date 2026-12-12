/**
 * Who `GET /api/journal/photos/:photoId` hands a photograph to: whoever can read the journal, and
 * nobody else — every other refusal is the same 404.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  addPhoto,
  addTripMember,
  createEntry,
  createJourney,
  createTrip,
} from '#/server/repos'
import { createHarness } from '#/server/repos/__tests__/harness'
import { fakeBucket } from '#/server/storage/__tests__/fake-bucket'

import { serveJournalPhoto } from '../serve-journal-photo'

import type { TenantContext } from '#/server/auth/session'
import type { Harness, SeededTenant } from '#/server/repos/__tests__/harness'

const stubs = vi.hoisted(() => ({
  signedIn: true,
  ctx: null as TenantContext | null,
  db: null as unknown,
}))

vi.mock('#/server/auth/session', () => ({
  isAuthRequirementError: () => false,
  getSession: async () => (stubs.signedIn ? { user: {} } : null),
  requireOrg: async () => stubs.ctx,
}))
vi.mock('#/server/db/client', () => ({ getDb: () => stubs.db }))

describe('the journal photo route', () => {
  let harness: Harness
  let alpha: SeededTenant
  let tripId: string
  let photoId: string
  let key: string

  const actAs = (tenant: SeededTenant, userId: string) => {
    stubs.ctx = tenant.scopeFor(userId).ctx
  }

  beforeEach(async () => {
    harness = await createHarness()
    stubs.db = harness.db
    stubs.signedIn = true
    alpha = await harness.seedTenant('alpha')
    tripId = (await createTrip(alpha.scope, { title: 'Lisbon' })).id
    const journeyId = (
      await createJourney(alpha.scope, { tripId, title: 'Lisbon' })
    ).id
    const entryId = (
      await createEntry(alpha.scope, { journeyId, entryDate: '2026-04-10' })
    ).id
    key = `journeys/${alpha.organizationId}/${journeyId}/a.jpg`
    photoId = (
      await addPhoto(alpha.scope, {
        journeyId,
        entryId,
        storageKey: key,
        contentType: 'image/jpeg',
      })
    ).id
    actAs(alpha, alpha.ownerUserId)
  })
  afterEach(() => harness.close())

  const bucket = () =>
    fakeBucket({ [key]: { body: 'bytes', contentType: 'image/jpeg' } })

  it('serves the photograph privately to a reader, a trip viewer included', async () => {
    const userId = await alpha.addUser('Viewer')
    await addTripMember(alpha.scope, { tripId, userId, role: 'viewer' })
    actAs(alpha, userId)
    const response = await serveJournalPhoto(bucket(), photoId)
    expect(response.status).toBe(200)
    expect(await response.text()).toBe('bytes')
    expect(response.headers.get('content-type')).toBe('image/jpeg')
    expect(response.headers.get('cache-control')).toMatch(/^private/)
    expect(response.headers.get('x-content-type-options')).toBe('nosniff')
  })

  it('answers 401 without a session', async () => {
    stubs.signedIn = false
    expect((await serveJournalPhoto(bucket(), photoId)).status).toBe(401)
  })

  it('hides a journal the member cannot read, and another workspace’s', async () => {
    const stranger = await alpha.addUser('Stranger')
    actAs(alpha, stranger)
    expect((await serveJournalPhoto(bucket(), photoId)).status).toBe(404)
    const beta = await harness.seedTenant('beta')
    actAs(beta, beta.ownerUserId)
    expect((await serveJournalPhoto(bucket(), photoId)).status).toBe(404)
  })

  it('answers 404 when the object is gone or is not an image it stores', async () => {
    expect((await serveJournalPhoto(fakeBucket(), photoId)).status).toBe(404)
    const svg = fakeBucket({
      [key]: { body: '<svg/>', contentType: 'image/svg+xml' },
    })
    expect((await serveJournalPhoto(svg, photoId)).status).toBe(404)
  })
})
