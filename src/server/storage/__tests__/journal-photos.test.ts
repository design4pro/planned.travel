import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import {
  JourneyWriterError,
  QuotaExceededError,
  addTripMember,
  createEntry,
  createJourney,
  createTrip,
  deleteEntry,
  getJourneyStory,
  getStorageUsage,
  removeTripMember,
  reserveStorage,
  upsertSubscription,
} from '#/server/repos'
import {
  createHarness,
  subscribeTenant,
} from '#/server/repos/__tests__/harness'
import { createErasureScope } from '#/server/erasure/scope'
import {
  eraseJournals,
  removeJournalPhoto,
  storeJournalPhoto,
} from '../journal-photos'
import { fakeBucket } from './fake-bucket'

import type { Harness, SeededTenant } from '#/server/repos/__tests__/harness'
import type { TenantScope } from '#/server/repos'
import type { FakeBucket } from './fake-bucket'

const jpeg = () =>
  new File([new Uint8Array([0xff, 0xd8, 0xff, 0xd9])], 'a.jpg', {
    type: 'image/jpeg',
  })

describe('journal photos (#2145)', () => {
  let harness: Harness
  let tenant: SeededTenant
  let owner: TenantScope
  let editor: TenantScope
  let viewer: TenantScope
  let journeyId: string
  let editorEntry: string
  let editorMemberId: string
  let store: FakeBucket

  beforeEach(async () => {
    harness = await createHarness()
    tenant = await harness.seedTenant('journal-photos')
    owner = tenant.scope
    await subscribeTenant(owner, 'crew')
    const tripId = (
      await createTrip(owner, { title: 'Lisbon', visibility: 'organization' })
    ).id
    const join = async (name: string, role: 'editor' | 'viewer') => {
      const userId = await tenant.addUser(name)
      const row = await addTripMember(owner, { tripId, userId, role })
      return { scope: tenant.scopeFor(userId), memberId: row.id }
    }
    const joined = await join('Editor', 'editor')
    editor = joined.scope
    editorMemberId = joined.memberId
    viewer = (await join('Viewer', 'viewer')).scope
    journeyId = (await createJourney(owner, { tripId, title: 'Lisbon' })).id
    editorEntry = (
      await createEntry(editor, { journeyId, entryDate: '2026-04-10' })
    ).id
    store = fakeBucket()
  })
  afterEach(() => harness.close())

  const upload = (scope: TenantScope, entryId = editorEntry) =>
    storeJournalPhoto(scope, store, {
      entryId,
      file: jpeg(),
      width: 10,
      height: 8,
    })
  const photos = async () =>
    (await getJourneyStory(owner, journeyId)).entries[0]!.photos

  it('stores the author’s photo on their entry and charges it once', async () => {
    const first = await upload(editor)
    const second = await upload(editor)
    expect((await photos()).map((photo) => photo.id)).toEqual([
      first.id,
      second.id,
    ])
    expect(first.storageKey).toMatch(
      new RegExp(`^journeys/${tenant.organizationId}/${journeyId}/`),
    )
    expect(store.remaining).toEqual(
      new Set([first.storageKey, second.storageKey]),
    )
    expect(await getStorageUsage(owner)).toMatchObject({
      fileCount: 2,
      bytes: 8,
    })
  })

  it('lets only the entry’s author add or remove its photos', async () => {
    const photo = await upload(editor)
    for (const scope of [owner, viewer]) {
      await expect(upload(scope)).rejects.toBeInstanceOf(JourneyWriterError)
      await expect(
        removeJournalPhoto(scope, store, photo.id),
      ).rejects.toBeInstanceOf(JourneyWriterError)
    }
    await removeTripMember(owner, editorMemberId)
    await expect(upload(editor)).rejects.toThrow()
    expect(store.remaining).toEqual(new Set([photo.storageKey]))
  })

  it('refuses a viewer a journal storage reservation', async () => {
    const reserve = (scope: TenantScope, name: string) =>
      reserveStorage(scope, {
        journeyId,
        storageKey: `journeys/${tenant.organizationId}/${journeyId}/${name}`,
        sizeBytes: 1,
      })
    await expect(reserve(editor, 'mine')).resolves.toBeDefined()
    await expect(reserve(viewer, 'theirs')).rejects.toBeInstanceOf(
      JourneyWriterError,
    )
  })

  it('refuses what is not a JPEG before anything is stored', async () => {
    await expect(
      storeJournalPhoto(editor, store, {
        entryId: editorEntry,
        file: new File(['<svg/>'], 'a.jpg', { type: 'image/jpeg' }),
        width: 1,
        height: 1,
      }),
    ).rejects.toThrow()
    expect(store.remaining.size).toBe(0)
  })

  it('leaves no stored object when the storage limit refuses it', async () => {
    await upsertSubscription(owner, { quotaOverrides: { files: 1 } })
    await upload(editor)
    await expect(upload(editor)).rejects.toBeInstanceOf(QuotaExceededError)
    expect(store.remaining.size).toBe(1)
    expect((await photos()).length).toBe(1)
  })

  it('removes the object and releases its charge at once', async () => {
    const photo = await upload(editor)
    await removeJournalPhoto(editor, store, photo.id)
    expect(store.remaining.size).toBe(0)
    expect(await photos()).toEqual([])
    expect(await getStorageUsage(owner)).toMatchObject({ fileCount: 0 })
  })

  it('erases a person’s photographs, objects and charges, and no one else’s', async () => {
    await upload(editor)
    const mine = (
      await createEntry(owner, {
        journeyId,
        entryDate: '2026-04-11',
      })
    ).id
    const kept = await upload(owner, mine)

    await eraseJournals(
      createErasureScope(harness.db, tenant.organizationId),
      store,
      editor.ctx.userId,
      'erased_one',
      async () => {},
    )

    expect(store.remaining).toEqual(new Set([kept.storageKey]))
    expect(await getStorageUsage(owner)).toMatchObject({ fileCount: 1 })
  })

  it('leaves nothing stored or charged when the row cannot be published', async () => {
    const put = store.put
    // The entry goes while the bytes are on their way.
    store.put = async (key, value, options) => {
      const written = await put(key, value, options)
      if (options?.onlyIf) await deleteEntry(owner, editorEntry)
      return written
    }
    await expect(upload(editor)).rejects.toThrow()
    store.put = put
    expect(await getStorageUsage(owner)).toMatchObject({
      fileCount: 0,
      bytes: 0,
    })
  })
})
