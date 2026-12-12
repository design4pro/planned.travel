/**
 * The journal write boundary. A server function runs only inside Start's `AsyncLocalStorage`, and
 * outside a Start build a call discards the handler's result, so what it did is read back through
 * the repository; `__executeServer` runs the boundary validator alone.
 */
import { AsyncLocalStorage } from 'node:async_hooks'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  createEntry,
  createJourney,
  journeysRepository,
  getJourneyStory,
  listJourneyEntries,
  publishJourney,
} from '#/server/repos/journey'
import { createPlace } from '#/server/repos/places'
import { createTrip } from '#/server/repos/trips'
import { createHarness } from '#/server/repos/__tests__/harness'
import { getStorageUsage } from '#/server/repos/files'
import { fakeBucket } from '#/server/storage/__tests__/fake-bucket'
import { storeJournalPhoto } from '#/server/storage/journal-photos'
import type { FakeBucket } from '#/server/storage/__tests__/fake-bucket'
import type { TenantScope } from '#/server/repos/base'
import type { Harness, SeededTenant } from '#/server/repos/__tests__/harness'

const stubs = vi.hoisted(() => ({
  scope: null as TenantScope | null,
  bucket: null as FakeBucket | null,
}))
vi.mock('#/server/fns/context', () => ({
  filesBucket: () => stubs.bucket,
}))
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

const {
  arrangeJournalPhotosFn,
  deleteJournalEntryFn,
  deleteJourneyFn,
  deleteJournalPhotoFn,
  importTripPlacesFn,
  journalTripLinksFn,
  moveJournalEntryFn,
  uploadJournalPhotoFn,
  journalDeleteSummaryFn,
  setJourneyStatusFn,
  updateJourneyFn,
} = await import('../journal')

let harness: Harness
let tenant: SeededTenant
let journeyId: string

beforeEach(async () => {
  harness = await createHarness()
  tenant = await harness.seedTenant('journal')
  stubs.scope = tenant.scope
  stubs.bucket = fakeBucket()
  journeyId = (await createJourney(tenant.scope, { title: 'A walk' })).id
})

afterEach(() => {
  harness.close()
})

const setStatus = (status: 'archived' | 'draft') =>
  startStorage.run(startContext(), () =>
    setJourneyStatusFn({ data: { journeyId, status } }),
  )

async function refusedAtBoundary(
  data: unknown,
  fn: unknown = setJourneyStatusFn,
): Promise<boolean> {
  const outcome = (await startStorage.run(startContext(), () =>
    (
      fn as {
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

const details = {
  title: 'A long walk',
  subtitle: 'Two days',
  startedOn: '2026-04-10',
  endedOn: '2026-04-11',
}

describe('updateJourneyFn', () => {
  const update = (patch: Partial<typeof details> = {}) =>
    startStorage.run(startContext(), () =>
      updateJourneyFn({ data: { journeyId, ...details, ...patch } }),
    )

  it('saves the four details and leaves the slug alone', async () => {
    const { slug } = await row()

    await update()

    expect(await row()).toMatchObject({ ...details, slug })
  })

  it('clears a blank subtitle and blank dates', async () => {
    await update()

    await update({ subtitle: '', startedOn: '', endedOn: '' })

    expect(await row()).toMatchObject({
      subtitle: null,
      startedOn: null,
      endedOn: null,
    })
  })

  it.each([
    ['a status', { status: 'published' }],
    ['a visibility', { visibility: 'public' }],
    ['a slug', { slug: 'mine' }],
    ['a cover', { coverImageUrl: 'https://example.test/a.jpg' }],
    ['a token', { publicToken: 'forged' }],
    ['a blank title', { title: ' ' }],
    ['an end before the start', { endedOn: '2026-04-09' }],
    ['a date that is not one', { startedOn: 'soon' }],
  ])('refuses %s at the boundary', async (_what, extra) => {
    expect(
      await refusedAtBoundary(
        { journeyId, ...details, ...extra },
        updateJourneyFn,
      ),
    ).toBe(true)
  })
})

describe('deleteJourneyFn', () => {
  const remove = (confirmTitle?: string) =>
    startStorage.run(startContext(), () =>
      deleteJourneyFn({ data: { journeyId, confirmTitle } }),
    )
  const write = () =>
    createEntry(tenant.scope, { journeyId, entryDate: '2026-04-11' })
  const stored = () => journeysRepository.findById(tenant.scope, journeyId)

  it('deletes an empty journal without a title', async () => {
    await remove()

    expect(await stored()).toBeNull()
  })

  it.each([
    ['no title', undefined],
    ['a wrong title', 'a walk'],
  ])(
    'refuses a journal that holds an entry, given %s, and removes nothing',
    async (_what, confirmTitle) => {
      await write()

      await expect(remove(confirmTitle)).rejects.toThrow()

      expect(await stored()).not.toBeNull()
      expect(await listJourneyEntries(tenant.scope, journeyId)).toHaveLength(1)
    },
  )

  it('deletes it and its entries given the exact title', async () => {
    await write()

    await remove('A walk')

    expect(await stored()).toBeNull()
  })

  it('refuses a reader who is not the owner', async () => {
    stubs.scope = tenant.scopeFor(await tenant.addUser('Reader'))

    await expect(remove('A walk')).rejects.toMatchObject({ code: 'FORBIDDEN' })
    expect(await stored()).not.toBeNull()
  })

  it('takes nothing but the id and the title', async () => {
    expect(
      await refusedAtBoundary(
        { journeyId, requiresTitle: false },
        deleteJourneyFn,
      ),
    ).toBe(true)
    expect(await refusedAtBoundary({ journeyId }, journalDeleteSummaryFn)).toBe(
      false,
    )
  })
})

describe('importTripPlacesFn', () => {
  const seedTrip = async () => {
    const trip = await createTrip(tenant.scope, {
      title: 'Lisbon',
      visibility: 'organization',
    })
    await createPlace(tenant.scope, { tripId: trip.id, name: 'Castle' })
    return trip.id
  }
  const importPlaces = (tripId: string) =>
    startStorage.run(startContext(), () =>
      importTripPlacesFn({ data: { journeyId, tripId } }),
    )

  it('writes the anchors', async () => {
    await importPlaces(await seedTrip())

    expect(
      (await listJourneyEntries(tenant.scope, journeyId)).map(
        (entry) => entry.title,
      ),
    ).toEqual(['Castle'])
  })

  it('refuses a reader who is not the owner and writes nothing', async () => {
    const tripId = await seedTrip()
    stubs.scope = tenant.scopeFor(await tenant.addUser('Reader'))

    await expect(importPlaces(tripId)).rejects.toMatchObject({
      code: 'FORBIDDEN',
    })
    expect(await listJourneyEntries(tenant.scope, journeyId)).toEqual([])
  })

  it.each([
    ['an organization', { organizationId: 'org' }],
    ['a user', { userId: 'somebody' }],
    ['a date', { today: '2026-01-01' }],
  ])('takes no %s at the boundary', async (_what, extra) => {
    expect(
      await refusedAtBoundary(
        { journeyId, tripId: journeyId, ...extra },
        importTripPlacesFn,
      ),
    ).toBe(true)
  })

  it('takes the journal alone to list what can be imported', async () => {
    expect(await refusedAtBoundary({ journeyId }, journalTripLinksFn)).toBe(
      false,
    )
    expect(
      await refusedAtBoundary({ journeyId, tripId: 'x' }, journalTripLinksFn),
    ).toBe(true)
  })
})

describe('journal photographs at the boundary', () => {
  const entry = () =>
    createEntry(tenant.scope, { journeyId, entryDate: '2026-04-10' })
  const form = (entryId: string, patch: Record<string, string> = {}) => {
    const data = new FormData()
    const fields = { entryId, width: '20', height: '10', ...patch }
    for (const [key, value] of Object.entries(fields)) data.set(key, value)
    data.set(
      'file',
      new File([new Uint8Array([0xff, 0xd8, 0xff, 0xd9])], 'a.jpg', {
        type: 'image/jpeg',
      }),
    )
    return data
  }
  // A call outside a Start build skips the validator, so the fixture is stored beneath it.
  const upload = (entryId: string) =>
    storeJournalPhoto(tenant.scope, stubs.bucket!, {
      entryId,
      file: form(entryId).get('file') as File,
      width: 20,
      height: 10,
    })
  const charged = async () => (await getStorageUsage(tenant.scope)).fileCount

  it('refuses a photograph wider than the limit, and a field it does not know', async () => {
    const { id } = await entry()
    const patches: Array<Record<string, string>> = [
      { width: '2561' },
      { caption: 'no' },
    ]
    for (const patch of patches) {
      expect(
        await refusedAtBoundary(form(id, patch), uploadJournalPhotoFn),
      ).toBe(true)
    }
    expect(stubs.bucket!.remaining.size).toBe(0)
  })

  it.each([
    [
      'its entry',
      (entryId: string) => deleteJournalEntryFn({ data: { entryId } }),
    ],
    [
      'its journal',
      () => deleteJourneyFn({ data: { journeyId, confirmTitle: 'A walk' } }),
    ],
  ])('removes the object and its charge with %s', async (_, remove) => {
    const { id } = await entry()
    await upload(id)
    expect(await charged()).toBe(1)

    await startStorage.run(startContext(), () => remove(id))

    expect(stubs.bucket!.remaining.size).toBe(0)
    expect(await charged()).toBe(0)
  })

  it('captions and orders an entry’s photographs', async () => {
    const { id } = await entry()
    await upload(id)
    await upload(id)
    const photos = async () =>
      (await getJourneyStory(tenant.scope, journeyId)).entries[0]!.photos
    const [first, second] = (await photos()).map((photo) => photo.id)

    await startStorage.run(startContext(), () =>
      arrangeJournalPhotosFn({
        data: {
          entryId: id,
          photos: [
            { id: second!, caption: 'Harbour' },
            { id: first!, caption: '' },
          ],
        },
      }),
    )

    expect((await photos()).map((photo) => [photo.id, photo.caption])).toEqual([
      [second, 'Harbour'],
      [first, null],
    ])
  })

  it.each([
    ['a caption too long', { id: 'p1', caption: 'x'.repeat(201) }],
    ['a field it does not know', { id: 'p1', caption: '', sortOrder: 1 }],
  ])('refuses %s when arranging', async (_what, photo) => {
    expect(
      await refusedAtBoundary(
        { entryId: 'e1', photos: [photo] },
        arrangeJournalPhotosFn,
      ),
    ).toBe(true)
  })

  it('exposes photo removal', async () => {
    expect(await refusedAtBoundary({ photoId: '' }, deleteJournalPhotoFn)).toBe(
      true,
    )
  })
})

describe('moveJournalEntryFn', () => {
  it('moves the entry within its day', async () => {
    const write = (title: string) =>
      createEntry(tenant.scope, { journeyId, entryDate: '2026-04-10', title })
    await write('a')
    const { id } = await write('b')

    await startStorage.run(startContext(), () =>
      moveJournalEntryFn({ data: { entryId: id, direction: 'up' } }),
    )

    expect(
      (await listJourneyEntries(tenant.scope, journeyId)).map((e) => e.title),
    ).toEqual(['b', 'a'])
  })

  it.each([
    ['a direction it does not know', { entryId: 'e1', direction: 'first' }],
    ['a position', { entryId: 'e1', direction: 'up', position: 1 }],
  ])('refuses %s', async (_what, data) => {
    expect(await refusedAtBoundary(data, moveJournalEntryFn)).toBe(true)
  })
})
