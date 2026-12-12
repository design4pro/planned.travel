import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { upsertSubscription } from '../billing'
import {
  addCollectionPlace,
  copyPlacesToCollections,
  createCollection,
  listCollectionPlaces,
  listPlaceLists,
  listTripOptions,
  listTripPlacesForSaving,
  saveTripPlaceToCollection,
  saveTripPlacesToCollection,
  setCollectionSharing,
} from '../collections'
import { NotFoundError, QuotaExceededError } from '../context'
import { createPlace } from '../places'
import { countSavedPlaces } from '../saved-places'
import { createTrip } from '../trips'
import { captureError, createHarness, subscribeTenant } from './harness'
import type { Harness, SeededTenant } from './harness'

let harness: Harness
let tenant: SeededTenant
beforeEach(async () => {
  harness = await createHarness()
  tenant = await harness.seedTenant('copy')
  await subscribeTenant(tenant.scope, 'crew')
})
afterEach(() => harness.close())

async function tripWith(
  names: ReadonlyArray<string>,
  options: { visibility?: 'private' | 'organization' } = {},
) {
  const trip = await createTrip(tenant.scope, {
    title: 'Kyoto',
    ...options,
  })
  const placeIds: Array<string> = []
  for (const [index, name] of names.entries()) {
    const place = await createPlace(tenant.scope, {
      tripId: trip.id,
      name,
      lat: 35 + index / 1000,
      lng: 135 + index / 1000,
      notes: `notes of ${name}`,
      description: `about ${name}`,
    })
    placeIds.push(place.id)
  }
  return { trip, placeIds }
}

async function ceiling(target: SeededTenant, places: number) {
  await upsertSubscription(target.scope, {
    plan: 'business',
    status: 'active',
    quotaOverrides: { places },
  })
}

function collectionRows(scope = tenant.scope) {
  return (collectionId: string) => listCollectionPlaces(scope, { collectionId })
}

describe('saving places of a trip into a collection', () => {
  it('copies the places once, skips what is there, and adds nothing the second time', async () => {
    const { trip, placeIds } = await tripWith(['Temple', 'Garden'])
    const collection = await createCollection(tenant.scope, { name: 'Someday' })

    const first = await saveTripPlacesToCollection(tenant.scope, {
      collectionId: collection.id,
      tripId: trip.id,
      placeIds,
    })
    expect(first).toEqual({ added: 2, skipped: 0 })

    const second = await saveTripPlacesToCollection(tenant.scope, {
      collectionId: collection.id,
      tripId: trip.id,
      placeIds,
    })
    expect(second).toEqual({ added: 0, skipped: 2 })

    const rows = await collectionRows()(collection.id)
    expect(rows.map((row) => row.name)).toEqual(['Temple', 'Garden'])
    expect(rows.map((row) => row.sortOrder)).toEqual([0, 1])
    expect(rows.every((row) => row.sourceTripId === trip.id)).toBe(true)
    expect(rows.every((row) => row.savedBy === tenant.ownerUserId)).toBe(true)
  })

  it('adds each place once when the same id is named twice', async () => {
    const { placeIds } = await tripWith(['Temple'])
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    const result = await saveTripPlacesToCollection(tenant.scope, {
      collectionId: collection.id,
      placeIds: [placeIds[0]!, placeIds[0]!],
    })
    expect(result).toEqual({ added: 1, skipped: 0 })
  })

  it('recognises the same place by name and position when it carries no source id', async () => {
    const { placeIds } = await tripWith(['Temple'])
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    await addCollectionPlace(tenant.scope, {
      collectionId: collection.id,
      name: '  TEMPLE ',
      lat: 35.00001,
      lng: 135.00001,
    })
    const result = await saveTripPlacesToCollection(tenant.scope, {
      collectionId: collection.id,
      placeIds,
    })
    expect(result).toEqual({ added: 0, skipped: 1 })
  })

  it('does not de-duplicate a place typed by hand', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    for (let index = 0; index < 2; index += 1) {
      await addCollectionPlace(tenant.scope, {
        collectionId: collection.id,
        name: 'Cafe',
      })
    }
    expect(await collectionRows()(collection.id)).toHaveLength(2)
  })

  it('writes 100 rows in one batch of 34 insert statements, each under the parameter ceiling', async () => {
    const names = Array.from({ length: 100 }, (_, index) => `Place ${index}`)
    const { placeIds } = await tripWith(names)
    const collection = await createCollection(tenant.scope, { name: 'Big' })
    harness.statements.length = 0
    const result = await saveTripPlacesToCollection(tenant.scope, {
      collectionId: collection.id,
      placeIds,
    })
    expect(result.added).toBe(100)
    const inserts = harness.statements.filter((statement) =>
      statement.startsWith('insert into "collection_places"'),
    )
    expect(inserts).toHaveLength(34)
    expect(await collectionRows()(collection.id)).toHaveLength(100)
  })

  it('refuses 101 ids at the boundary of the writer', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Big' })
    const error = await captureError(() =>
      saveTripPlacesToCollection(tenant.scope, {
        collectionId: collection.id,
        placeIds: Array.from({ length: 101 }, (_, index) => `id-${index}`),
      }),
    )
    expect(error).toBeTruthy()
    expect(error).not.toBeInstanceOf(NotFoundError)
  })

  it('writes nothing when one row of the batch fails', async () => {
    const { placeIds } = await tripWith(['Temple', 'Boom', 'Garden'])
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    harness.sqlite.exec(
      `create trigger refuse_boom before insert on collection_places
       when new.name = 'Boom' begin select raise(abort, 'forced failure'); end`,
    )
    const error = await captureError(() =>
      saveTripPlacesToCollection(tenant.scope, {
        collectionId: collection.id,
        placeIds,
      }),
    )
    expect(String(error)).toContain('forced failure')
    expect(await collectionRows()(collection.id)).toEqual([])
  })

  it('returns the row that already holds a place from the single-place function', async () => {
    const { placeIds } = await tripWith(['Temple'])
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    const first = await saveTripPlaceToCollection(tenant.scope, {
      collectionId: collection.id,
      placeId: placeIds[0]!,
    })
    const again = await saveTripPlaceToCollection(tenant.scope, {
      collectionId: collection.id,
      placeId: placeIds[0]!,
    })
    expect(again.id).toBe(first.id)
    expect(await collectionRows()(collection.id)).toHaveLength(1)
  })
})

describe('the quota of a copy', () => {
  it('refuses a copy over the ceiling with nothing written, once, for the rows going in', async () => {
    const { placeIds } = await tripWith(['A', 'B', 'C'])
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    // The trip already holds 3; a ceiling of 4 leaves room for one.
    await ceiling(tenant, 4)
    const error = await captureError(() =>
      saveTripPlacesToCollection(tenant.scope, {
        collectionId: collection.id,
        placeIds,
      }),
    )
    expect(error).toBeInstanceOf(QuotaExceededError)
    expect(await countSavedPlaces(tenant.scope)).toBe(3)
    expect(await collectionRows()(collection.id)).toEqual([])
  })

  it('lets a copy of only duplicates through a workspace over its ceiling', async () => {
    const { placeIds } = await tripWith(['A', 'B'])
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    await saveTripPlacesToCollection(tenant.scope, {
      collectionId: collection.id,
      placeIds,
    })
    await ceiling(tenant, 1)
    const result = await saveTripPlacesToCollection(tenant.scope, {
      collectionId: collection.id,
      placeIds,
    })
    expect(result).toEqual({ added: 0, skipped: 2 })
  })

  it('holds a workspace at its ceiling while another under its own succeeds', async () => {
    const other = await harness.seedTenant('other')
    await subscribeTenant(other.scope, 'crew')
    await ceiling(tenant, 1)
    const mine = await tripWith(['A'])
    const mineCollection = await createCollection(tenant.scope, {
      name: 'Mine',
    })
    expect(
      await captureError(() =>
        saveTripPlaceToCollection(tenant.scope, {
          collectionId: mineCollection.id,
          placeId: mine.placeIds[0]!,
        }),
      ),
    ).toBeInstanceOf(QuotaExceededError)

    const theirTrip = await createTrip(other.scope, { title: 'Theirs' })
    const theirPlace = await createPlace(other.scope, {
      tripId: theirTrip.id,
      name: 'B',
    })
    const theirCollection = await createCollection(other.scope, { name: 'T' })
    await expect(
      saveTripPlaceToCollection(other.scope, {
        collectionId: theirCollection.id,
        placeId: theirPlace.id,
      }),
    ).resolves.toMatchObject({ name: 'B' })
  })
})

describe('what a copy from a private trip carries', () => {
  it('leaves notes and description out of a collection shown to the workspace, and keeps them in a private one', async () => {
    const { placeIds } = await tripWith(['Temple'], { visibility: 'private' })
    const shared = await createCollection(tenant.scope, { name: 'Shared' })
    const mine = await createCollection(tenant.scope, { name: 'Mine' })
    await setCollectionSharing(tenant.scope, {
      collectionId: mine.id,
      visibility: 'private',
    })

    await saveTripPlacesToCollection(tenant.scope, {
      collectionId: shared.id,
      placeIds,
    })
    await saveTripPlacesToCollection(tenant.scope, {
      collectionId: mine.id,
      placeIds,
    })

    const [inShared] = await collectionRows()(shared.id)
    const [inMine] = await collectionRows()(mine.id)
    expect(inShared).toMatchObject({
      name: 'Temple',
      notes: null,
      description: null,
    })
    expect(inMine).toMatchObject({
      notes: 'notes of Temple',
      description: 'about Temple',
    })
  })

  it('keeps notes and description when the trip is visible to the whole workspace', async () => {
    const { placeIds } = await tripWith(['Temple'], {
      visibility: 'organization',
    })
    const shared = await createCollection(tenant.scope, { name: 'Shared' })
    await saveTripPlacesToCollection(tenant.scope, {
      collectionId: shared.id,
      placeIds,
    })
    const [row] = await collectionRows()(shared.id)
    expect(row).toMatchObject({ notes: 'notes of Temple' })
  })

  it('does not find a place of a private trip the caller is not on', async () => {
    const { placeIds } = await tripWith(['Temple'], { visibility: 'private' })
    const member = tenant.scopeFor(await tenant.addUser('Member'), 'member')
    const collection = await createCollection(member, { name: 'Theirs' })
    expect(
      await captureError(() =>
        saveTripPlacesToCollection(member, {
          collectionId: collection.id,
          placeIds,
        }),
      ),
    ).toBeInstanceOf(NotFoundError)
    expect(
      await captureError(() =>
        saveTripPlaceToCollection(member, {
          collectionId: collection.id,
          placeId: placeIds[0]!,
        }),
      ),
    ).toBeInstanceOf(NotFoundError)
    expect(await collectionRows(member)(collection.id)).toEqual([])
  })

  it('refuses a place that does not belong to the trip named', async () => {
    const { placeIds } = await tripWith(['Temple'])
    const other = await createTrip(tenant.scope, { title: 'Other' })
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    expect(
      await captureError(() =>
        saveTripPlacesToCollection(tenant.scope, {
          collectionId: collection.id,
          tripId: other.id,
          placeIds,
        }),
      ),
    ).toBeInstanceOf(NotFoundError)
    expect(await collectionRows()(collection.id)).toEqual([])
  })
})

describe('copying saved places into other collections', () => {
  async function twoSaved() {
    const source = await createCollection(tenant.scope, { name: 'Source' })
    const a = await addCollectionPlace(tenant.scope, {
      collectionId: source.id,
      name: 'Cafe',
      lat: 1,
      lng: 1,
      notes: 'good',
    })
    const b = await addCollectionPlace(tenant.scope, {
      collectionId: source.id,
      name: 'Bar',
      lat: 2,
      lng: 2,
    })
    return { source, ids: [a.id, b.id] }
  }

  it('copies into several collections in one call and reports what was added', async () => {
    const { ids } = await twoSaved()
    const x = await createCollection(tenant.scope, { name: 'X' })
    const y = await createCollection(tenant.scope, { name: 'Y' })
    const result = await copyPlacesToCollections(tenant.scope, {
      fromIds: ids,
      toCollectionIds: [x.id, y.id],
    })
    expect(result).toEqual({ added: 4, skipped: 0 })
    const rows = await collectionRows()(x.id)
    expect(rows.map((row) => row.name)).toEqual(['Cafe', 'Bar'])
    expect(rows[0]).toMatchObject({ notes: 'good', lat: 1, lng: 1 })
  })

  it('adds nothing the second time and each place once for overlapping sets', async () => {
    const { ids } = await twoSaved()
    const x = await createCollection(tenant.scope, { name: 'X' })
    await copyPlacesToCollections(tenant.scope, {
      fromIds: [ids[0]!],
      toCollectionIds: [x.id],
    })
    const overlap = await copyPlacesToCollections(tenant.scope, {
      fromIds: ids,
      toCollectionIds: [x.id],
    })
    expect(overlap).toEqual({ added: 1, skipped: 1 })
    const again = await copyPlacesToCollections(tenant.scope, {
      fromIds: ids,
      toCollectionIds: [x.id],
    })
    expect(again).toEqual({ added: 0, skipped: 2 })
  })

  it('refuses ids x targets over 100 and 11 targets', async () => {
    const { ids } = await twoSaved()
    const targets: Array<string> = []
    for (let index = 0; index < 11; index += 1) {
      targets.push(
        (await createCollection(tenant.scope, { name: `T${index}` })).id,
      )
    }
    const error = await captureError(() =>
      copyPlacesToCollections(tenant.scope, {
        fromIds: ids,
        toCollectionIds: targets,
      }),
    )
    expect(error).toBeTruthy()
    expect(error).not.toBeInstanceOf(NotFoundError)
    for (const id of targets) {
      expect(await collectionRows()(id)).toEqual([])
    }
  })

  it('writes nothing over the ceiling, and lets duplicates through it', async () => {
    const { ids } = await twoSaved()
    const x = await createCollection(tenant.scope, { name: 'X' })
    await ceiling(tenant, 3)
    expect(
      await captureError(() =>
        copyPlacesToCollections(tenant.scope, {
          fromIds: ids,
          toCollectionIds: [x.id],
        }),
      ),
    ).toBeInstanceOf(QuotaExceededError)
    expect(await collectionRows()(x.id)).toEqual([])
    expect(
      await copyPlacesToCollections(tenant.scope, {
        fromIds: ids.slice(0, 1),
        toCollectionIds: [x.id],
      }),
    ).toEqual({ added: 1, skipped: 0 })
    expect(
      await copyPlacesToCollections(tenant.scope, {
        fromIds: ids.slice(0, 1),
        toCollectionIds: [x.id],
      }),
    ).toEqual({ added: 0, skipped: 1 })
  })

  it('is not found for a source or a target the caller cannot read, whatever else it names', async () => {
    const { ids } = await twoSaved()
    const x = await createCollection(tenant.scope, { name: 'X' })
    const member = tenant.scopeFor(await tenant.addUser('Member'), 'member')
    const hidden = await createCollection(tenant.scope, { name: 'Hidden' })
    await setCollectionSharing(tenant.scope, {
      collectionId: hidden.id,
      visibility: 'private',
    })
    const hiddenPlace = await addCollectionPlace(tenant.scope, {
      collectionId: hidden.id,
      name: 'Secret',
    })
    const mine = await createCollection(member, { name: 'Mine' })

    expect(
      await captureError(() =>
        copyPlacesToCollections(member, {
          fromIds: [hiddenPlace.id],
          toCollectionIds: [mine.id],
        }),
      ),
    ).toBeInstanceOf(NotFoundError)
    expect(
      await captureError(() =>
        copyPlacesToCollections(member, {
          fromIds: [ids[0]!],
          toCollectionIds: [mine.id, hidden.id],
        }),
      ),
    ).toBeInstanceOf(NotFoundError)
    expect(await collectionRows(member)(mine.id)).toEqual([])
    expect(await collectionRows()(x.id)).toEqual([])
  })
})

describe('across workspaces', () => {
  it('rejects a foreign place, source or target and leaves both workspaces unchanged', async () => {
    const other = await harness.seedTenant('b')
    await subscribeTenant(other.scope, 'crew')
    const mine = await createCollection(tenant.scope, { name: 'A list' })
    const mineSaved = await addCollectionPlace(tenant.scope, {
      collectionId: mine.id,
      name: 'Mine',
    })
    const theirTrip = await createTrip(other.scope, { title: 'B trip' })
    const theirPlace = await createPlace(other.scope, {
      tripId: theirTrip.id,
      name: 'Theirs',
    })
    const theirs = await createCollection(other.scope, { name: 'B list' })
    const theirSaved = await addCollectionPlace(other.scope, {
      collectionId: theirs.id,
      name: 'Theirs saved',
    })
    const before = [
      await countSavedPlaces(tenant.scope),
      await countSavedPlaces(other.scope),
    ]

    const attempts = [
      () =>
        saveTripPlaceToCollection(tenant.scope, {
          collectionId: mine.id,
          placeId: theirPlace.id,
        }),
      () =>
        saveTripPlacesToCollection(tenant.scope, {
          collectionId: mine.id,
          tripId: theirTrip.id,
          placeIds: [theirPlace.id],
        }),
      () =>
        copyPlacesToCollections(tenant.scope, {
          fromIds: [theirSaved.id],
          toCollectionIds: [mine.id],
        }),
      () =>
        copyPlacesToCollections(tenant.scope, {
          fromIds: [mineSaved.id],
          toCollectionIds: [theirs.id],
        }),
      () =>
        listTripPlacesForSaving(tenant.scope, {
          collectionId: theirs.id,
          tripId: theirTrip.id,
        }),
      () =>
        listTripPlacesForSaving(tenant.scope, {
          collectionId: mine.id,
          tripId: theirTrip.id,
        }),
      () => listPlaceLists(tenant.scope, theirSaved.id),
    ]
    for (const attempt of attempts) {
      expect(await captureError(attempt)).toBeInstanceOf(NotFoundError)
    }
    expect([
      await countSavedPlaces(tenant.scope),
      await countSavedPlaces(other.scope),
    ]).toEqual(before)
  })
})

describe('the readers behind the dialogs', () => {
  it('lists the trips the caller can read with their place counts, and leaves a private one out', async () => {
    await tripWith(['A', 'B'], { visibility: 'organization' })
    const empty = await createTrip(tenant.scope, {
      title: 'Empty',
      visibility: 'organization',
    })
    await tripWith(['Hidden'], { visibility: 'private' })
    const member = tenant.scopeFor(await tenant.addUser('Member'), 'member')

    const options = await listTripOptions(member)
    expect(options.map((option) => option.placeCount).sort()).toEqual([0, 2])
    expect(options.find((option) => option.id === empty.id)).toMatchObject({
      placeCount: 0,
      visibleToWorkspace: true,
    })
    expect(await listTripOptions(tenant.scope)).toHaveLength(3)
  })

  it('marks the places the collection already holds', async () => {
    const { trip, placeIds } = await tripWith(['Temple', 'Garden'])
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    await saveTripPlacesToCollection(tenant.scope, {
      collectionId: collection.id,
      placeIds: [placeIds[0]!],
    })
    const listed = await listTripPlacesForSaving(tenant.scope, {
      collectionId: collection.id,
      tripId: trip.id,
    })
    expect(
      listed.places.map((place) => [place.name, place.alreadySaved]),
    ).toEqual([
      ['Temple', true],
      ['Garden', false],
    ])
  })

  it('does not reveal what a private collection holds to a member', async () => {
    const { trip } = await tripWith(['Temple'], { visibility: 'organization' })
    const hidden = await createCollection(tenant.scope, { name: 'Hidden' })
    await setCollectionSharing(tenant.scope, {
      collectionId: hidden.id,
      visibility: 'private',
    })
    const member = tenant.scopeFor(await tenant.addUser('Member'), 'member')
    expect(
      await captureError(() =>
        listTripPlacesForSaving(member, {
          collectionId: hidden.id,
          tripId: trip.id,
        }),
      ),
    ).toBeInstanceOf(NotFoundError)
  })

  it('lists the collections a place can be saved to and marks those that hold it', async () => {
    const source = await createCollection(tenant.scope, { name: 'Source' })
    const holding = await createCollection(tenant.scope, { name: 'Holding' })
    const free = await createCollection(tenant.scope, { name: 'Free' })
    const hidden = await createCollection(tenant.scope, { name: 'Hidden' })
    await setCollectionSharing(tenant.scope, {
      collectionId: hidden.id,
      visibility: 'private',
    })
    const place = await addCollectionPlace(tenant.scope, {
      collectionId: source.id,
      name: 'Cafe',
      lat: 1,
      lng: 1,
    })
    await copyPlacesToCollections(tenant.scope, {
      fromIds: [place.id],
      toCollectionIds: [holding.id],
    })

    const lists = await listPlaceLists(tenant.scope, place.id)
    expect(lists.currentCollectionId).toBe(source.id)
    const byName = new Map(lists.collections.map((row) => [row.name, row]))
    expect(byName.get('Holding')?.alreadyIn).toBe(true)
    expect(byName.get('Free')?.alreadyIn).toBe(false)
    expect(byName.has('Source')).toBe(false)
    expect(byName.has('Hidden')).toBe(true)

    const member = tenant.scopeFor(await tenant.addUser('Member'), 'member')
    const asMember = await listPlaceLists(member, place.id)
    expect(asMember.collections.map((row) => row.name)).not.toContain('Hidden')
    expect(free.id).toBeTruthy()
  })
})
