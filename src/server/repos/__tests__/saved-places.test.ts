import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { upsertSubscription } from '../billing'
import {
  addCollectionPlace,
  createCollection,
  createLabel,
  deleteCollectionPlace,
  listCollectionPlaceProvenance,
  listCollectionPlacesWithLabels,
  listCollectionPlaces,
  saveTripPlaceToCollection,
  setCollectionPlaceLabels,
  setCollectionSharing,
} from '../collections'
import { QuotaExceededError } from '../context'
import { createPlace, placesMeter } from '../places'
import { assertSavedPlaceQuota, countSavedPlaces } from '../saved-places'
import {
  copyTripContents,
  createTrip,
  listTrips,
  startTripCopy,
  updateTrip,
} from '../trips'
import { createHarness } from './harness'
import type { Harness, SeededTenant } from './harness'

let harness: Harness
let tenant: SeededTenant
beforeEach(async () => {
  harness = await createHarness()
  tenant = await harness.seedTenant('saved-places')
})
afterEach(() => harness.close())

async function ceiling(target: SeededTenant, places: number) {
  await upsertSubscription(target.scope, {
    plan: 'business',
    status: 'active',
    quotaOverrides: { places },
  })
}

describe('the saved-place count and quota', () => {
  it('counts places in trips and in collections as one number, per workspace', async () => {
    const trip = await createTrip(tenant.scope, { title: 'Kyoto' })
    await createPlace(tenant.scope, { tripId: trip.id, name: 'Temple' })
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    await addCollectionPlace(tenant.scope, {
      collectionId: collection.id,
      name: 'Cafe',
    })
    const foreign = await harness.seedTenant('foreign')
    const foreignCollection = await createCollection(foreign.scope, {
      name: 'Theirs',
    })
    await addCollectionPlace(foreign.scope, {
      collectionId: foreignCollection.id,
      name: 'Bar',
    })
    expect(await countSavedPlaces(tenant.scope)).toBe(2)
    expect(await countSavedPlaces(foreign.scope)).toBe(1)
  })

  it('refuses a write at the ceiling with nothing written, while an identical workspace under its own ceiling succeeds', async () => {
    const other = await harness.seedTenant('other')
    await ceiling(tenant, 2)
    await ceiling(other, 3)
    const full = await createCollection(tenant.scope, { name: 'Full' })
    const roomy = await createCollection(other.scope, { name: 'Roomy' })
    for (const name of ['One', 'Two']) {
      await addCollectionPlace(tenant.scope, { collectionId: full.id, name })
      await addCollectionPlace(other.scope, { collectionId: roomy.id, name })
    }
    await expect(
      addCollectionPlace(tenant.scope, {
        collectionId: full.id,
        name: 'Three',
      }),
    ).rejects.toBeInstanceOf(QuotaExceededError)
    expect(
      await listCollectionPlaces(tenant.scope, { collectionId: full.id }),
    ).toHaveLength(2)
    await expect(
      addCollectionPlace(other.scope, {
        collectionId: roomy.id,
        name: 'Three',
      }),
    ).resolves.toMatchObject({ name: 'Three' })
  })

  it('counts a trip place against a collection write, and a collection place in the admin meter', async () => {
    await ceiling(tenant, 2)
    const trip = await createTrip(tenant.scope, { title: 'Kyoto' })
    await createPlace(tenant.scope, { tripId: trip.id, name: 'Temple' })
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    await addCollectionPlace(tenant.scope, {
      collectionId: collection.id,
      name: 'Cafe',
    })
    expect(await placesMeter(tenant.scope)).toEqual({ used: 2, limit: 2 })
    await expect(
      addCollectionPlace(tenant.scope, {
        collectionId: collection.id,
        name: 'More',
      }),
    ).rejects.toBeInstanceOf(QuotaExceededError)
  })

  it('asserts for the number of rows it is told about', async () => {
    await ceiling(tenant, 3)
    await expect(
      assertSavedPlaceQuota(tenant.scope, 3),
    ).resolves.toBeUndefined()
    await expect(assertSavedPlaceQuota(tenant.scope, 4)).rejects.toBeInstanceOf(
      QuotaExceededError,
    )
  })

  it('asserts the quota once, before the write, when a trip place is saved', async () => {
    await ceiling(tenant, 1)
    const trip = await createTrip(tenant.scope, { title: 'Kyoto' })
    const place = await createPlace(tenant.scope, {
      tripId: trip.id,
      name: 'Temple',
    })
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    await expect(
      saveTripPlaceToCollection(tenant.scope, {
        collectionId: collection.id,
        placeId: place.id,
      }),
    ).rejects.toBeInstanceOf(QuotaExceededError)
    expect(await countSavedPlaces(tenant.scope)).toBe(1)
  })
})

describe('the trip writers count places in collections too', () => {
  async function seedTripAndCollection(tripPlaces: number) {
    const trip = await createTrip(tenant.scope, { title: 'Kyoto' })
    for (let index = 0; index < tripPlaces; index += 1) {
      await createPlace(tenant.scope, {
        tripId: trip.id,
        name: `Temple ${index}`,
      })
    }
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    return { tripId: trip.id, collectionId: collection.id }
  }

  it('refuses an itinerary place when collections and trips together fill the ceiling', async () => {
    const { tripId, collectionId } = await seedTripAndCollection(1)
    await addCollectionPlace(tenant.scope, { collectionId, name: 'Cafe' })
    await ceiling(tenant, 2)

    await expect(
      createPlace(tenant.scope, { tripId, name: 'More' }),
    ).rejects.toBeInstanceOf(QuotaExceededError)
    expect(await countSavedPlaces(tenant.scope)).toBe(2)
  })

  it('refuses to start a trip copy that would not fit, and mints no trip', async () => {
    const { tripId, collectionId } = await seedTripAndCollection(2)
    await addCollectionPlace(tenant.scope, { collectionId, name: 'Cafe' })
    await ceiling(tenant, 4)

    await expect(
      startTripCopy(tenant.scope, tripId, { title: 'Copy' }),
    ).rejects.toBeInstanceOf(QuotaExceededError)
    expect(await listTrips(tenant.scope)).toHaveLength(1)
    expect(await countSavedPlaces(tenant.scope)).toBe(3)
  })

  it('refuses the copy’s places when a collection filled the room after it started', async () => {
    const { tripId, collectionId } = await seedTripAndCollection(2)
    await ceiling(tenant, 4)
    const targetId = await startTripCopy(tenant.scope, tripId, {
      title: 'Copy',
    })
    await addCollectionPlace(tenant.scope, { collectionId, name: 'Cafe' })

    await expect(
      copyTripContents(tenant.scope, tripId, targetId),
    ).rejects.toBeInstanceOf(QuotaExceededError)
    expect(await countSavedPlaces(tenant.scope)).toBe(3)
  })
})

describe('removing a saved place', () => {
  it('lets the owner and an admin remove it and refuses a plain member, keeping the row', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    const member = tenant.scopeFor(await tenant.addUser('Member'), 'member')
    const admin = tenant.scopeFor(
      await tenant.addUser('Admin', 'admin'),
      'admin',
    )
    const first = await addCollectionPlace(member, {
      collectionId: collection.id,
      name: 'A',
    })
    const second = await addCollectionPlace(member, {
      collectionId: collection.id,
      name: 'B',
    })
    const third = await addCollectionPlace(member, {
      collectionId: collection.id,
      name: 'C',
    })

    await expect(deleteCollectionPlace(member, first.id)).rejects.toMatchObject(
      {
        code: 'FORBIDDEN',
      },
    )
    expect(
      await listCollectionPlaces(tenant.scope, { collectionId: collection.id }),
    ).toHaveLength(3)

    await deleteCollectionPlace(tenant.scope, second.id)
    await deleteCollectionPlace(admin, third.id)
    const left = await listCollectionPlaces(tenant.scope, {
      collectionId: collection.id,
    })
    expect(left.map((row) => row.id)).toEqual([first.id])
  })

  it('answers not-found for a private collection the caller cannot read, an admin included', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Mine' })
    const place = await addCollectionPlace(tenant.scope, {
      collectionId: collection.id,
      name: 'Secret',
    })
    await setCollectionSharing(tenant.scope, {
      collectionId: collection.id,
      visibility: 'private',
    })
    const admin = tenant.scopeFor(
      await tenant.addUser('Admin', 'admin'),
      'admin',
    )
    await expect(deleteCollectionPlace(admin, place.id)).rejects.toMatchObject({
      code: 'NOT_FOUND',
    })
  })

  it('answers not-found for another workspace’s place', async () => {
    const foreign = await harness.seedTenant('foreign')
    const collection = await createCollection(foreign.scope, { name: 'Theirs' })
    const place = await addCollectionPlace(foreign.scope, {
      collectionId: collection.id,
      name: 'Bar',
    })
    await expect(
      deleteCollectionPlace(tenant.scope, place.id),
    ).rejects.toMatchObject({
      code: 'NOT_FOUND',
    })
  })
})

describe('a collection of 150 saved places', () => {
  it('loads with its labels and provenance, binding at most 100 parameters a statement', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Big' })
    const label = await createLabel(tenant.scope, {
      collectionId: collection.id,
      name: 'Food',
    })
    const trip = await createTrip(tenant.scope, {
      title: 'Kyoto',
      startDate: '2026-03-10',
    })
    const source = await createPlace(tenant.scope, {
      tripId: trip.id,
      name: 'Source',
    })
    const now = Date.now()
    const insert = harness.sqlite.prepare(
      `INSERT INTO collection_places (id, organization_id, collection_id, name, status, source, source_trip_id, source_place_id, saved_by, sort_order, created_at, updated_at)
       VALUES (?, ?, ?, ?, 'idea', ?, ?, ?, ?, ?, ?, ?)`,
    )
    const link = harness.sqlite.prepare(
      `INSERT INTO collection_place_labels (organization_id, collection_place_id, label_id, created_at) VALUES (?, ?, ?, ?)`,
    )
    for (let index = 0; index < 150; index += 1) {
      const id = `cp-${String(index).padStart(3, '0')}`
      insert.run(
        id,
        tenant.organizationId,
        collection.id,
        `Place ${index}`,
        'collection',
        trip.id,
        source.id,
        tenant.ownerUserId,
        index,
        now,
        now,
      )
      link.run(tenant.organizationId, id, label.id, now)
    }

    const rows = await listCollectionPlacesWithLabels(
      tenant.scope,
      collection.id,
    )
    expect(rows).toHaveLength(150)
    expect(rows.every((row) => row.labelIds.length === 1)).toBe(true)

    const provenance = await listCollectionPlaceProvenance(tenant.scope, rows)
    expect(provenance.size).toBe(150)
    expect(provenance.get('cp-000')).toEqual({
      tripName: 'Kyoto',
      tripStartDate: '2026-03-10',
    })
  })

  it('sets labels on a place of a 150-place collection', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Big' })
    const label = await createLabel(tenant.scope, {
      collectionId: collection.id,
      name: 'Food',
    })
    const place = await addCollectionPlace(tenant.scope, {
      collectionId: collection.id,
      name: 'Cafe',
    })
    await expect(
      setCollectionPlaceLabels(tenant.scope, place.id, [label.id]),
    ).resolves.toEqual([label.id])
  })
})

describe('provenance', () => {
  it('names the source trip only when the caller may read it', async () => {
    const trip = await createTrip(tenant.scope, {
      title: 'Secret trip',
      startDate: '2026-03-10',
    })
    const place = await createPlace(tenant.scope, {
      tripId: trip.id,
      name: 'Temple',
    })
    const collection = await createCollection(tenant.scope, { name: 'Shared' })
    await saveTripPlaceToCollection(tenant.scope, {
      collectionId: collection.id,
      placeId: place.id,
    })
    const hand = await addCollectionPlace(tenant.scope, {
      collectionId: collection.id,
      name: 'By hand',
    })
    await updateTrip(tenant.scope, trip.id, { visibility: 'private' })

    const member = tenant.scopeFor(await tenant.addUser('Member'), 'member')
    const rows = await listCollectionPlacesWithLabels(member, collection.id)
    const saved = rows.find((row) => row.name === 'Temple')!
    const asMember = await listCollectionPlaceProvenance(member, rows)
    expect(asMember.get(saved.id)).toEqual({
      tripName: null,
      tripStartDate: null,
    })
    expect(asMember.get(hand.id)).toBeNull()

    const asOwner = await listCollectionPlaceProvenance(tenant.scope, rows)
    expect(asOwner.get(saved.id)).toEqual({
      tripName: 'Secret trip',
      tripStartDate: '2026-03-10',
    })
  })

  it('says only "a trip" once the source trip is deleted', async () => {
    const trip = await createTrip(tenant.scope, { title: 'Gone' })
    const place = await createPlace(tenant.scope, {
      tripId: trip.id,
      name: 'Temple',
    })
    const collection = await createCollection(tenant.scope, { name: 'Shared' })
    const saved = await saveTripPlaceToCollection(tenant.scope, {
      collectionId: collection.id,
      placeId: place.id,
    })
    harness.sqlite.prepare('DELETE FROM trips WHERE id = ?').run(trip.id)
    const rows = await listCollectionPlacesWithLabels(
      tenant.scope,
      collection.id,
    )
    const provenance = await listCollectionPlaceProvenance(tenant.scope, rows)
    expect(provenance.get(saved.id)).toEqual({
      tripName: null,
      tripStartDate: null,
    })
  })
})
