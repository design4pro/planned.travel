import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getStorageUsage, getTripStorageBytes, recordFile } from '../files'
import { createTrip, deleteTrip } from '../trips'
import {
  addPhoto,
  createEntry,
  createJourney,
  deleteJourney,
  deletePhoto,
} from '../journey'
import { upsertSubscription } from '../billing'
import { createHarness, subscribeTenant } from './harness'
import {
  abandonStorage,
  cleanupStorage,
  writeStorageObject,
} from '#/server/storage/admission'
import { fakeBucket } from '#/server/storage/__tests__/fake-bucket'
import { sweepWorkspaceObjects } from '#/server/storage/workspace-objects'
import {
  beginStorageWrite,
  findStorageObject,
  reserveStorage,
  settleStorage,
  STORAGE_RESERVATION_MS,
} from '../storage-admission'
import { NotFoundError } from '../context'
import type { FakeBucket } from '#/server/storage/__tests__/fake-bucket'
import type { Harness, SeededTenant } from './harness'

describe('journal objects in the storage ledger', () => {
  let harness: Harness
  let tenant: SeededTenant
  let tripId: string
  let journeyId: string
  let entryId: string
  let store: FakeBucket

  beforeEach(async () => {
    harness = await createHarness()
    tenant = await harness.seedTenant('journal-ledger')
    tripId = (await createTrip(tenant.scope, { title: 'Files' })).id
    journeyId = (await createJourney(tenant.scope, { title: 'Log', tripId })).id
    entryId = (
      await createEntry(tenant.scope, { journeyId, entryDate: '2026-04-10' })
    ).id
    store = fakeBucket()
  })
  afterEach(() => {
    vi.useRealTimers()
    harness.close()
  })

  const keyFor = (name: string) =>
    `journeys/${tenant.organizationId}/${journeyId}/${name}.jpg`
  const input = (name = 'photo', sizeBytes = 5) => ({
    journeyId,
    storageKey: keyFor(name),
    sizeBytes,
    kind: 'image' as const,
  })
  const tripFile = (name: string, sizeBytes: number) => ({
    tripId,
    storageKey: `trips/${tenant.organizationId}/${tripId}/${name}.pdf`,
    filename: `${name}.pdf`,
    contentType: 'application/pdf',
    sizeBytes,
  })

  async function upload(name = 'photo') {
    const reservation = await reserveStorage(tenant.scope, input(name))
    await writeStorageObject(
      tenant.scope,
      store,
      reservation,
      new Blob(['12345']).stream(),
    )
    await settleStorage(tenant.scope, reservation.id)
    return reservation
  }

  const photo = (name: string, thumbnail?: string) =>
    addPhoto(tenant.scope, {
      journeyId,
      entryId,
      storageKey: keyFor(name),
      thumbnailKey: thumbnail === undefined ? null : keyFor(thumbnail),
      contentType: 'image/jpeg',
      sizeBytes: 5,
    })

  it('counts a journal object in the workspace total and in no trip', async () => {
    const row = await upload()
    expect(row).toMatchObject({ journeyId, tripId: null })
    expect(await getStorageUsage(tenant.scope)).toMatchObject({
      fileCount: 1,
      bytes: 5,
      byKind: [{ kind: 'image', fileCount: 1, bytes: 5 }],
    })
    expect(await getTripStorageBytes(tenant.scope, tripId)).toBe(0)
  })

  it.each(['files', 'storage_bytes'] as const)(
    'holds trip uploads and journal objects to one %s ceiling',
    async (metric) => {
      await upsertSubscription(tenant.scope, {
        quotaOverrides: metric === 'files' ? { files: 1 } : {},
        storageLimitBytes: metric === 'storage_bytes' ? 8 : 1000,
      })
      await reserveStorage(tenant.scope, input())
      await expect(
        recordFile(tenant.scope, tripFile('over', 5)),
      ).rejects.toMatchObject({ metric })
      await expect(
        reserveStorage(tenant.scope, input('second')),
      ).rejects.toMatchObject({ metric })
    },
  )

  it('refuses a journal object once trip files fill the ceiling', async () => {
    await upsertSubscription(tenant.scope, { storageLimitBytes: 8 })
    await recordFile(tenant.scope, tripFile('first', 5))
    await expect(reserveStorage(tenant.scope, input())).rejects.toMatchObject({
      metric: 'storage_bytes',
    })
  })

  it('refuses keys outside the journal, two owners and no owner', async () => {
    await subscribeTenant(tenant.scope, 'crew')
    const other = (await createJourney(tenant.scope, { title: 'Other' })).id
    for (const storageKey of [
      `trips/${tenant.organizationId}/${tripId}/a.jpg`,
      `journeys/${tenant.organizationId}/${other}/a.jpg`,
      `journeys/${tenant.organizationId}/${journeyId}/../a.jpg`,
    ])
      await expect(
        reserveStorage(tenant.scope, { ...input(), storageKey }),
      ).rejects.toBeInstanceOf(NotFoundError)
    await expect(
      reserveStorage(tenant.scope, { ...input(), tripId } as never),
    ).rejects.toThrow()
    await expect(
      reserveStorage(tenant.scope, {
        storageKey: keyFor('ownerless'),
        sizeBytes: 1,
      } as never),
    ).rejects.toThrow()
    expect(await getStorageUsage(tenant.scope)).toMatchObject({ fileCount: 0 })
  })

  it('refuses a foreign workspace and a member who does not own the journal', async () => {
    const beta = await harness.seedTenant('beta')
    await expect(reserveStorage(beta.scope, input())).rejects.toThrow()
    const member = tenant.scopeFor(await tenant.addUser('member'), 'member')
    await expect(reserveStorage(member, input())).rejects.toThrow()

    const row = await reserveStorage(tenant.scope, input())
    await expect(beginStorageWrite(beta.scope, row.id)).rejects.toThrow()
    await expect(beginStorageWrite(member, row.id)).rejects.toThrow()
    await beginStorageWrite(tenant.scope, row.id)
    await expect(settleStorage(member, row.id)).rejects.toThrow()
    expect(await findStorageObject(beta.scope, row.storageKey)).toBeNull()
  })

  it('keeps objects a journal photo names, as the photo or its thumbnail', async () => {
    await upload('full')
    await upload('thumb')
    await photo('full', 'thumb')
    await cleanupStorage(tenant.scope, store)
    expect(store.remaining).toEqual(new Set([keyFor('full'), keyFor('thumb')]))
    expect(await getStorageUsage(tenant.scope)).toMatchObject({ fileCount: 2 })
  })

  it('removes journal objects nothing names and releases their charge', async () => {
    await upload('orphan')
    await upload('removed')
    const removed = await photo('removed')
    await deletePhoto(tenant.scope, removed.id)
    await cleanupStorage(tenant.scope, store)
    expect(store.remaining.size).toBe(0)
    expect(await getStorageUsage(tenant.scope)).toMatchObject({
      fileCount: 0,
      bytes: 0,
    })
  })

  it('removes the objects of a deleted journal', async () => {
    await upload()
    await photo('photo')
    await deleteJourney(tenant.scope, journeyId)
    await cleanupStorage(tenant.scope, store)
    expect(store.remaining.size).toBe(0)
    expect(await getStorageUsage(tenant.scope)).toMatchObject({ fileCount: 0 })
  })

  it('fences an expired journal write and an abandoned one', async () => {
    vi.useFakeTimers()
    const stuck = await reserveStorage(tenant.scope, input('stuck'))
    await beginStorageWrite(tenant.scope, stuck.id)
    const given = await reserveStorage(tenant.scope, input('given-up'))
    await beginStorageWrite(tenant.scope, given.id)
    await abandonStorage(tenant.scope, store, given.id)
    vi.advanceTimersByTime(STORAGE_RESERVATION_MS + 1)
    await cleanupStorage(tenant.scope, store)
    for (const name of ['stuck', 'given-up'])
      expect(store.objects.get(keyFor(name))?.body).toBe('')
    expect(await getStorageUsage(tenant.scope)).toMatchObject({ fileCount: 0 })
  })

  it('leaves journal objects in place when the trip is deleted', async () => {
    await upload()
    await photo('photo')
    await recordFile(tenant.scope, tripFile('ticket', 3))
    await deleteTrip(tenant.scope, tripId)
    await cleanupStorage(tenant.scope, store)
    expect(store.remaining).toEqual(new Set([keyFor('photo')]))
    expect(
      await findStorageObject(tenant.scope, keyFor('photo')),
    ).toMatchObject({ state: 'retained' })
    expect(await getStorageUsage(tenant.scope)).toMatchObject({
      fileCount: 1,
      bytes: 5,
    })
    // With the trip gone the owner still writes to the journal.
    await upload('after')
  })

  it('removes journal objects with the workspace', async () => {
    await upload()
    await sweepWorkspaceObjects(
      { delete: store.delete, list: store.list },
      tenant.organizationId,
    )
    expect(store.remaining.size).toBe(0)
  })
})
