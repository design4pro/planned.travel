import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import {
  JourneyWriterError,
  addPhoto,
  addTripMember,
  arrangeEntryPhotos,
  archiveTrip,
  createEntry,
  createJourney,
  createMood,
  createTrip,
  deleteEntry,
  deleteTrip,
  ensureDefaultMoods,
  getJournalWriter,
  getJourneyStory,
  listJourneyEntries,
  listMoods,
  removeTripMember,
  updateEntry,
} from '#/server/repos'
import { createHarness, subscribeTenant } from './harness'

import type { Harness, SeededTenant } from './harness'
import type { TenantScope } from '#/server/repos'

describe('journal entry writers (#2142)', () => {
  let harness: Harness
  let tenant: SeededTenant
  let owner: TenantScope
  let editor: TenantScope
  let viewer: TenantScope
  let outsider: TenantScope
  let tripId: string
  let journeyId: string
  let editorMemberId: string

  async function join(name: string, role: 'editor' | 'viewer' | 'owner') {
    const userId = await tenant.addUser(name)
    const row = await addTripMember(owner, { tripId, userId, role })
    return { scope: tenant.scopeFor(userId), memberId: row.id }
  }

  const write = (scope: TenantScope, date = '2026-04-10') =>
    createEntry(scope, { journeyId, entryDate: date })

  beforeEach(async () => {
    harness = await createHarness()
    tenant = await harness.seedTenant('journal-writers')
    owner = tenant.scope
    // Head-room for the second journal several cases need.
    await subscribeTenant(owner, 'crew')
    // Readable by the whole workspace, so a refusal below is about writing, not reading.
    tripId = (
      await createTrip(owner, { title: 'Lisbon', visibility: 'organization' })
    ).id
    const joined = await join('Editor', 'editor')
    editor = joined.scope
    editorMemberId = joined.memberId
    viewer = (await join('Viewer', 'viewer')).scope
    outsider = tenant.scopeFor(await tenant.addUser('Outsider'))
    journeyId = (await createJourney(owner, { tripId, title: 'Lisbon' })).id
  })

  afterEach(() => harness.close())

  it('lets the trip editor write, and records them as the author', async () => {
    const entry = await write(editor)
    expect(entry.authorUserId).toBe(editor.ctx.userId)
  })

  it('refuses a trip viewer and a member who is not on the trip', async () => {
    await expect(write(viewer)).rejects.toBeInstanceOf(JourneyWriterError)
    await expect(write(outsider)).rejects.toBeInstanceOf(JourneyWriterError)
    expect(await listJourneyEntries(owner, journeyId)).toEqual([])
  })

  it('lets the journal owner write when the trip does not count them', async () => {
    const journal = await createJourney(editor, { tripId, title: 'Mine' })
    await removeTripMember(owner, editorMemberId)
    await expect(
      createEntry(editor, { journeyId: journal.id, entryDate: '2026-04-10' }),
    ).resolves.toMatchObject({ authorUserId: editor.ctx.userId })
  })

  it('keeps writing open on an archived trip', async () => {
    await archiveTrip(owner, tripId)
    await expect(write(editor)).resolves.toBeDefined()
  })

  it('leaves a trip-less journal to its owner alone', async () => {
    const journal = await createJourney(editor, { title: 'Walks' })
    const input = { journeyId: journal.id, entryDate: '2026-04-10' }
    await expect(createEntry(owner, input)).rejects.toBeInstanceOf(
      JourneyWriterError,
    )
    await expect(createEntry(editor, input)).resolves.toBeDefined()
  })

  it('leaves a journal whose trip was deleted to its owner alone', async () => {
    await deleteTrip(owner, tripId)
    await expect(write(editor)).rejects.toMatchObject({ code: 'NOT_FOUND' })
    await expect(write(owner)).resolves.toBeDefined()
  })

  it('lets an author edit and delete their own entry only', async () => {
    const second = (await join('Second', 'editor')).scope
    const entry = await write(editor)

    await expect(
      updateEntry(second, entry.id, { title: 'Theirs' }),
    ).rejects.toBeInstanceOf(JourneyWriterError)
    await expect(deleteEntry(second, entry.id)).rejects.toBeInstanceOf(
      JourneyWriterError,
    )
    await expect(
      updateEntry(editor, entry.id, { title: 'Mine' }),
    ).resolves.toMatchObject({ title: 'Mine' })
    await deleteEntry(editor, entry.id)
    expect(await listJourneyEntries(owner, journeyId)).toEqual([])
  })

  const photograph = async (entryId: string, name: string) =>
    (
      await addPhoto(editor, {
        journeyId,
        entryId,
        storageKey: `journeys/${editor.ctx.organizationId}/${journeyId}/${name}.jpg`,
        contentType: 'image/jpeg',
      })
    ).id
  const shown = async () =>
    (await getJourneyStory(owner, journeyId)).entries.flatMap((row) =>
      row.photos.map((photo) => [photo.id, photo.caption]),
    )

  it('captions and orders an entry’s photographs, the first being first in the story', async () => {
    const entry = await write(editor)
    const first = await photograph(entry.id, 'a')
    const second = await photograph(entry.id, 'b')

    await arrangeEntryPhotos(editor, entry.id, [
      { id: second, caption: '  Harbour  ' },
      { id: first, caption: '' },
    ])

    expect(await shown()).toEqual([
      [second, 'Harbour'],
      [first, null],
    ])
  })

  it('keeps a photograph the order does not name after those it does, and ignores another entry’s', async () => {
    const entry = await write(editor)
    const first = await photograph(entry.id, 'a')
    const late = await photograph(entry.id, 'b')
    const other = await write(editor, '2026-04-11')
    const foreign = await photograph(other.id, 'c')
    const last = await photograph(entry.id, 'd')

    await arrangeEntryPhotos(editor, entry.id, [
      { id: foreign, caption: 'Planted' },
      { id: last, caption: null },
    ])

    expect(await shown()).toEqual([
      [last, null],
      [first, null],
      [late, null],
      [foreign, null],
    ])
  })

  it('lets only the author caption and order, not the journal owner or another writer', async () => {
    const second = (await join('Second', 'editor')).scope
    const entry = await write(editor)
    const id = await photograph(entry.id, 'a')

    for (const scope of [owner, second, viewer]) {
      await expect(
        arrangeEntryPhotos(scope, entry.id, [{ id, caption: 'Theirs' }]),
      ).rejects.toBeInstanceOf(JourneyWriterError)
    }
    await removeTripMember(owner, editorMemberId)
    await expect(
      arrangeEntryPhotos(editor, entry.id, [{ id, caption: 'Still mine' }]),
    ).rejects.toBeInstanceOf(JourneyWriterError)
    expect(await shown()).toEqual([[id, null]])
  })

  it('lets the journal owner delete but not edit another person’s entry', async () => {
    const entry = await write(editor)
    await expect(
      updateEntry(owner, entry.id, { title: 'Rewritten' }),
    ).rejects.toBeInstanceOf(JourneyWriterError)
    await deleteEntry(owner, entry.id)
    expect(await listJourneyEntries(owner, journeyId)).toEqual([])
  })

  it('takes edit and delete from an author who lost the writer role', async () => {
    const entry = await write(editor)
    await removeTripMember(owner, editorMemberId)
    await expect(
      updateEntry(editor, entry.id, { title: 'Still mine' }),
    ).rejects.toBeInstanceOf(JourneyWriterError)
    await expect(deleteEntry(editor, entry.id)).rejects.toBeInstanceOf(
      JourneyWriterError,
    )
  })

  it('tells a screen who the reader is to the journal', async () => {
    await expect(getJournalWriter(editor, journeyId)).resolves.toEqual({
      userId: editor.ctx.userId,
      journalOwnerUserId: owner.ctx.userId,
      isTripWriter: true,
    })
    await expect(getJournalWriter(outsider, journeyId)).resolves.toMatchObject({
      isTripWriter: false,
    })
  })

  it('puts a new entry, and a re-dated one, last within its day', async () => {
    const first = await write(owner)
    const other = await write(owner, '2026-04-11')
    const second = await write(owner)
    expect(second.sortOrder).toBeGreaterThan(first.sortOrder)

    const moved = await updateEntry(owner, other.id, {
      entryDate: '2026-04-10',
    })
    expect(moved.sortOrder).toBeGreaterThan(second.sortOrder)
    const unmoved = await updateEntry(owner, first.id, {
      entryDate: '2026-04-10',
    })
    expect(unmoved.sortOrder).toBe(first.sortOrder)
  })

  it('seeds the five default moods once, however many reads race', async () => {
    await Promise.all([ensureDefaultMoods(owner), ensureDefaultMoods(viewer)])
    expect((await listMoods(owner)).map((mood) => mood.key)).toEqual([
      'radiant',
      'calm',
      'awed',
      'weary',
      'hungry',
    ])
  })

  it('completes the defaults beside a workspace’s own moods', async () => {
    await createMood(owner, { key: 'calm', label: 'Still', emoji: '🪷' })
    const moods = await ensureDefaultMoods(owner)
    expect(moods).toHaveLength(5)
    expect(moods.find((mood) => mood.key === 'calm')?.label).toBe('Still')
  })
})
