import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import {
  JourneyWriterError,
  addPhoto,
  addTripMember,
  createJourney,
  createPlace,
  createTrip,
  deleteEntry,
  ensureDefaultMoods,
  importTripPlaceAnchors,
  listJourneyEntries,
  listJourneysWithCounts,
  listRecentEntries,
  readJournalDeleteSummary,
  updateEntry,
} from '#/server/repos'
import { createHarness, subscribeTenant } from './harness'

import type { Harness, SeededTenant } from './harness'
import type { TenantScope } from '#/server/repos'

const TODAY = '2026-12-12'

describe('writing on an imported place (#2148)', () => {
  let harness: Harness
  let tenant: SeededTenant
  let owner: TenantScope
  let editor: TenantScope
  let second: TenantScope
  let viewer: TenantScope
  let tripId: string
  let journeyId: string

  async function join(name: string, role: 'editor' | 'viewer') {
    const userId = await tenant.addUser(name)
    await addTripMember(owner, { tripId, userId, role })
    return tenant.scopeFor(userId)
  }

  beforeEach(async () => {
    harness = await createHarness()
    tenant = await harness.seedTenant('placeholders')
    owner = tenant.scope
    await subscribeTenant(owner, 'crew')
    tripId = (
      await createTrip(owner, {
        title: 'Lisbon',
        visibility: 'organization',
        startDate: '2026-04-10',
        endDate: '2026-04-12',
      })
    ).id
    editor = await join('Editor', 'editor')
    second = await join('Second', 'editor')
    viewer = await join('Viewer', 'viewer')
    journeyId = (await createJourney(owner, { tripId, title: 'Lisbon' })).id
    await createPlace(owner, { tripId, name: 'Castle' })
    await importTripPlaceAnchors(owner, journeyId, tripId, { today: TODAY })
  })

  afterEach(() => harness.close())

  const only = async () => {
    const [entry, ...others] = await listJourneyEntries(owner, journeyId)
    expect(others).toEqual([])
    return entry!
  }

  const counts = async () => {
    const [journal] = await listJourneysWithCounts(owner)
    return [journal!.entryCount, journal!.placeCount]
  }

  /** What the composer sends for a placeholder left as it was. */
  const untouched = {
    entryDate: '2026-04-10',
    entryTime: null,
    title: 'Castle',
    body: null,
    moodId: null,
  }

  const photograph = (scope: TenantScope, entryId: string) =>
    addPhoto(scope, {
      journeyId,
      entryId,
      storageKey: `journeys/${tenant.organizationId}/${journeyId}/one.jpg`,
      contentType: 'image/jpeg',
      sizeBytes: 3,
    })

  it('lets another writer fill it with text and become its author', async () => {
    const placeholder = await only()
    expect(await counts()).toEqual([0, 1])

    await updateEntry(editor, placeholder.id, {
      ...untouched,
      body: 'Up the hill.',
    })

    expect(await only()).toMatchObject({
      authorUserId: editor.ctx.userId,
      body: 'Up the hill.',
      type: 'place',
      sourcePlaceId: placeholder.sourcePlaceId,
    })
    expect(await counts()).toEqual([1, 0])
    expect(await listRecentEntries(owner)).toHaveLength(1)
    await expect(
      updateEntry(second, placeholder.id, { ...untouched, body: 'Mine.' }),
    ).rejects.toBeInstanceOf(JourneyWriterError)
  })

  it('lets a writer fill it with photographs alone', async () => {
    const { id } = await only()
    await updateEntry(editor, id, untouched)
    expect(await counts()).toEqual([0, 1])

    await photograph(editor, id)

    expect((await only()).authorUserId).toBe(editor.ctx.userId)
    expect(await counts()).toEqual([1, 0])
    await expect(updateEntry(second, id, untouched)).rejects.toBeInstanceOf(
      JourneyWriterError,
    )
  })

  it('stays open to every writer while nothing is written on it', async () => {
    const { id } = await only()
    await updateEntry(editor, id, untouched)
    await updateEntry(second, id, { ...untouched, body: 'Got there first.' })
    expect((await only()).authorUserId).toBe(second.ctx.userId)
  })

  it('refuses a reader who is not a writer', async () => {
    const { id } = await only()
    await expect(
      updateEntry(viewer, id, { ...untouched, body: 'No.' }),
    ).rejects.toBeInstanceOf(JourneyWriterError)
    expect((await only()).body).toBeNull()
  })

  it('turns a deleted entry back into an empty placeholder', async () => {
    const placeholder = await only()
    const [mood] = await ensureDefaultMoods(owner)
    await updateEntry(editor, placeholder.id, {
      entryDate: '2026-04-11',
      entryTime: '09:30',
      title: 'The castle',
      body: 'Up the hill.',
      moodId: mood!.id,
    })
    const photo = await photograph(editor, placeholder.id)

    expect(await deleteEntry(editor, placeholder.id)).toEqual([
      photo.storageKey,
    ])

    expect(await only()).toMatchObject({
      id: placeholder.id,
      type: 'place',
      authorUserId: tenant.ownerUserId,
      entryDate: '2026-04-11',
      entryTime: null,
      title: null,
      body: null,
      moodId: null,
      locationName: 'Castle',
      sourcePlaceId: placeholder.sourcePlaceId,
    })
    expect(await counts()).toEqual([0, 1])
    expect(await readJournalDeleteSummary(owner, journeyId)).toMatchObject({
      entries: 0,
      places: 1,
      photos: 0,
    })
    expect(
      await importTripPlaceAnchors(owner, journeyId, tripId, { today: TODAY }),
    ).toMatchObject({ added: 0, skipped: 1 })
    expect(await counts()).toEqual([0, 1])
  })

  it('reverts for the journal owner too, then removes the empty placeholder', async () => {
    const { id } = await only()
    await updateEntry(editor, id, { ...untouched, body: 'Up the hill.' })

    await expect(deleteEntry(second, id)).rejects.toBeInstanceOf(
      JourneyWriterError,
    )
    await deleteEntry(owner, id)
    expect((await only()).body).toBeNull()
    await expect(deleteEntry(editor, id)).rejects.toBeInstanceOf(
      JourneyWriterError,
    )

    await deleteEntry(owner, id)
    expect(await listJourneyEntries(owner, journeyId)).toEqual([])
  })

  it('does not add a second entry for a filled place', async () => {
    const { id } = await only()
    await updateEntry(editor, id, { ...untouched, body: 'Up the hill.' })
    expect(
      await importTripPlaceAnchors(owner, journeyId, tripId, { today: TODAY }),
    ).toMatchObject({ added: 0, skipped: 1 })
    await only()
  })
})
