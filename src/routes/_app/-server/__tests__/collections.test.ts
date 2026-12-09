import { AsyncLocalStorage } from 'node:async_hooks'
import { beforeEach, afterEach, describe, it, expect, vi } from 'vitest'
import { createHarness } from '#/server/repos/__tests__/harness'
import {
  addCollectionPlace,
  createCollection,
  collectionsRepository,
  updateCollection,
  getCollection,
  collectionLabelsRepository,
  createLabel,
  listLabels,
} from '#/server/repos/collections'
import type { TenantScope } from '#/server/repos/base'
import type { Harness, SeededTenant } from '#/server/repos/__tests__/harness'

const stubs = vi.hoisted(() => ({ scope: null as TenantScope | null }))
vi.mock('../context', () => ({
  appScope: async () => {
    if (!stubs.scope) throw new Error('Unauthenticated')
    return stubs.scope
  },
}))
Object.assign(globalThis, {
  [Symbol.for('tanstack-start:start-storage-context')]: new AsyncLocalStorage(),
})
const boundary = {
  ...(await import('../collections-wire')),
  ...(await import('../collections-handlers')),
}
let harness: Harness
let tenant: SeededTenant
beforeEach(async () => {
  harness = await createHarness()
  tenant = await harness.seedTenant('boundary')
  stubs.scope = tenant.scope
})
afterEach(() => {
  vi.restoreAllMocks()
  harness.close()
})
describe('collections boundary', () => {
  it.each([
    'slug',
    'icon',
    'coverImageUrl',
    'visibility',
    'sortOrder',
    'ownerUserId',
  ])('refuses an extra %s field', (field) => {
    expect(
      boundary.updateCollectionSchema.safeParse({
        collectionId: 'collection',
        name: 'Later',
        description: '',
        colour: '#123456',
        [field]: 'forged',
      }).success,
    ).toBe(false)
  })
  it('requires the current name before deleting saved places, then deletes', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    await addCollectionPlace(tenant.scope, {
      collectionId: collection.id,
      name: 'Cafe',
    })
    await expect(
      boundary.deleteCollectionResult({ collectionId: collection.id }),
    ).rejects.toMatchObject({ name: 'ZodError' })
    expect(await getCollection(tenant.scope, collection.id)).not.toBeNull()
    await boundary.deleteCollectionResult({
      collectionId: collection.id,
      confirmName: 'Someday',
    })
    expect(await getCollection(tenant.scope, collection.id)).toBeNull()
  })
  it.each(['save', 'rename'] as const)(
    'refuses deletion when a concurrent %s invalidates confirmation after the summary',
    async (change) => {
      const collection = await createCollection(tenant.scope, {
        name: 'Someday',
      })
      if (change === 'rename') {
        await addCollectionPlace(tenant.scope, {
          collectionId: collection.id,
          name: 'Existing cafe',
        })
      }
      const findOne = collectionsRepository.findOne
      let reads = 0
      vi.spyOn(collectionsRepository, 'findOne').mockImplementation(
        async (scope, where) => {
          const row = await findOne(scope, where)
          reads += 1
          if (reads === 2) {
            if (change === 'save') {
              await addCollectionPlace(tenant.scope, {
                collectionId: collection.id,
                name: 'Concurrent cafe',
              })
            } else {
              await updateCollection(tenant.scope, collection.id, {
                name: 'Later',
              })
            }
          }
          return row
        },
      )
      await expect(
        boundary.deleteCollectionResult({
          collectionId: collection.id,
          ...(change === 'rename' ? { confirmName: 'Someday' } : {}),
        }),
      ).rejects.toMatchObject({ name: 'ZodError' })
      expect(await getCollection(tenant.scope, collection.id)).not.toBeNull()
      expect(
        await boundary.collectionDeleteSummaryResult({
          collectionId: collection.id,
        }),
      ).toMatchObject({ places: 1, requiresName: true })
    },
  )
  it('deletes an empty collection without a name and returns a closed update projection', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    const result = await boundary.updateCollectionResult({
      collectionId: collection.id,
      name: 'Later',
      description: '',
      colour: '#123456',
    })
    expect(result).toEqual({
      id: collection.id,
      name: 'Later',
      description: null,
      colour: '#123456',
    })
    await boundary.deleteCollectionResult({ collectionId: collection.id })
    expect(await getCollection(tenant.scope, collection.id)).toBeNull()
  })
  it('enforces the same-workspace role boundary and permits member status changes', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    const place = await addCollectionPlace(tenant.scope, {
      collectionId: collection.id,
      name: 'Cafe',
    })
    stubs.scope = tenant.scopeFor(await tenant.addUser('Member'))
    await expect(
      boundary.updateCollectionResult({
        collectionId: collection.id,
        name: 'Forged',
        description: '',
        colour: '#123456',
      }),
    ).rejects.toMatchObject({ code: 'FORBIDDEN' })
    await expect(
      boundary.collectionDeleteSummaryResult({ collectionId: collection.id }),
    ).rejects.toMatchObject({ code: 'FORBIDDEN' })
    await expect(
      boundary.deleteCollectionResult({
        collectionId: collection.id,
        confirmName: 'Someday',
      }),
    ).rejects.toMatchObject({ code: 'FORBIDDEN' })
    expect(
      await boundary.setPlaceStatusResult({
        collectionPlaceId: place.id,
        status: 'visited',
      }),
    ).toEqual({ id: place.id, status: 'visited' })
    stubs.scope = tenant.scopeFor(
      await tenant.addUser('Admin', 'admin'),
      'admin',
    )
    expect(
      await boundary.collectionDeleteSummaryResult({
        collectionId: collection.id,
      }),
    ).toEqual({ name: 'Someday', places: 1, labels: 0, requiresName: true })
    await boundary.updateCollectionResult({
      collectionId: collection.id,
      name: 'Later',
      description: '',
      colour: '#123456',
    })
    await expect(
      boundary.deleteCollectionResult({
        collectionId: collection.id,
        confirmName: 'Someday',
      }),
    ).rejects.toMatchObject({ name: 'ZodError' })
    await boundary.deleteCollectionResult({
      collectionId: collection.id,
      confirmName: 'Later',
    })
    expect(await getCollection(tenant.scope, collection.id)).toBeNull()
  })
  it('refuses all foreign directly addressed ids and all unexpected boundary fields', async () => {
    const other = await harness.seedTenant('other')
    const collection = await createCollection(other.scope, { name: 'Other' })
    const place = await addCollectionPlace(other.scope, {
      collectionId: collection.id,
      name: 'Cafe',
    })
    for (const call of [
      () =>
        boundary.updateCollectionResult({
          collectionId: collection.id,
          name: 'Forged',
          description: '',
          colour: '#123456',
        }),
      () =>
        boundary.collectionDeleteSummaryResult({ collectionId: collection.id }),
      () => boundary.deleteCollectionResult({ collectionId: collection.id }),
      () =>
        boundary.setPlaceStatusResult({
          collectionPlaceId: place.id,
          status: 'visited',
        }),
    ])
      await expect(call()).rejects.toMatchObject({ code: 'NOT_FOUND' })
    expect(
      boundary.collectionIdSchema.safeParse({
        collectionId: collection.id,
        ownerUserId: 'forged',
      }).success,
    ).toBe(false)
    expect(
      boundary.deleteCollectionSchema.safeParse({
        collectionId: collection.id,
        requiresName: false,
      }).success,
    ).toBe(false)
    expect(
      boundary.setPlaceStatusSchema.safeParse({
        collectionPlaceId: place.id,
        status: 'visited',
        collectionId: collection.id,
      }).success,
    ).toBe(false)
  })
})

describe('collection label boundary', () => {
  async function setup() {
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    const place = await addCollectionPlace(tenant.scope, {
      collectionId: collection.id,
      name: 'Cafe',
    })
    return { collectionId: collection.id, placeId: place.id }
  }
  const colour = '#123456'

  it('answers duplicate for a case or form variant, and lets a rename keep its name', async () => {
    const { collectionId } = await setup()
    const first = await boundary.createLabelResult({
      collectionId,
      name: 'Café',
      colour,
    })
    if (!first.ok) throw new Error('expected a label')
    const labelId = first.label.id
    expect(
      await boundary.createLabelResult({
        collectionId,
        name: ' CAFE\u0301 ',
        colour,
      }),
    ).toEqual({ ok: false, reason: 'duplicate' })
    expect(
      await boundary.updateLabelResult({
        collectionId,
        labelId,
        name: 'CAFÉ',
      }),
    ).toMatchObject({ ok: true, label: { name: 'CAFÉ' } })
    const second = await boundary.createLabelResult({
      collectionId,
      name: 'Rain',
      colour,
    })
    if (!second.ok) throw new Error('expected a label')
    expect(
      await boundary.updateLabelResult({
        collectionId,
        labelId: second.label.id,
        name: 'café',
      }),
    ).toEqual({ ok: false, reason: 'duplicate' })
  })

  it('answers duplicate when the unique index catches a concurrent write', async () => {
    const { collectionId } = await setup()
    // The other tab's write lands between the pre-check and the insert.
    const count = collectionLabelsRepository.count
    vi.spyOn(collectionLabelsRepository, 'count').mockImplementationOnce(
      async (scope, where) => {
        await collectionLabelsRepository.insert(scope, {
          collectionId,
          name: 'Brunch',
        })
        return count(scope, where)
      },
    )
    expect(
      await boundary.createLabelResult({
        collectionId,
        name: 'Brunch',
        colour,
      }),
    ).toEqual({ ok: false, reason: 'duplicate' })
  })

  it('answers limit for the thirty-first label', async () => {
    const { collectionId } = await setup()
    for (let index = 0; index < 30; index += 1)
      await createLabel(tenant.scope, { collectionId, name: `label ${index}` })
    expect(
      await boundary.createLabelResult({
        collectionId,
        name: 'one more',
        colour,
      }),
    ).toEqual({ ok: false, reason: 'limit' })
  })

  it('lets a plain member manage labels and put them on a place', async () => {
    const { collectionId, placeId } = await setup()
    stubs.scope = tenant.scopeFor(await tenant.addUser('Member'))
    const created = await boundary.createLabelResult({
      collectionId,
      name: 'Food',
      colour,
    })
    if (!created.ok) throw new Error('expected a label')
    const labelId = created.label.id
    await boundary.updateLabelResult({ collectionId, labelId, colour })
    expect(
      await boundary.setPlaceLabelsResult({
        collectionPlaceId: placeId,
        labelIds: [labelId],
      }),
    ).toEqual({ labelIds: [labelId] })
    await boundary.deleteLabelResult({ collectionId, labelId })
    expect(await listLabels(tenant.scope, collectionId)).toEqual([])
  })

  it('refuses foreign ids, extra fields, long names and a seventeenth label', async () => {
    const other = await harness.seedTenant('other')
    const foreign = await createCollection(other.scope, { name: 'Other' })
    const theirs = await createLabel(other.scope, {
      collectionId: foreign.id,
      name: 'Theirs',
    })
    for (const call of [
      () =>
        boundary.createLabelResult({
          collectionId: foreign.id,
          name: 'Theirs',
          colour,
        }),
      () =>
        boundary.updateLabelResult({
          collectionId: foreign.id,
          labelId: theirs.id,
          name: 'Theirs',
        }),
      () =>
        boundary.deleteLabelResult({
          collectionId: foreign.id,
          labelId: theirs.id,
        }),
    ])
      await expect(call()).rejects.toMatchObject({ code: 'NOT_FOUND' })

    const base = { collectionId: 'collection', name: 'Food', colour }
    expect(
      boundary.createLabelSchema.safeParse({
        ...base,
        organizationId: 'forged',
      }).success,
    ).toBe(false)
    expect(
      boundary.createLabelSchema.safeParse({ ...base, name: 'x'.repeat(41) })
        .success,
    ).toBe(false)
    expect(
      boundary.updateLabelSchema.safeParse({
        collectionId: 'collection',
        labelId: 'label',
      }).success,
    ).toBe(false)
    expect(
      boundary.setPlaceLabelsSchema.safeParse({
        collectionPlaceId: 'place',
        labelIds: Array.from({ length: 17 }, (_, i) => `l${i}`),
      }).success,
    ).toBe(false)
  })
})

describe('sharing and the audit trail (#1132)', () => {
  const auditRows = () =>
    harness.sqlite
      .prepare(
        "SELECT action, entity_type, entity_id, metadata FROM audit_log WHERE action LIKE 'collection.%' ORDER BY id",
      )
      .all() as unknown as Array<{
      action: string
      entity_type: string
      entity_id: string
      metadata: string
    }>

  it('accepts the two enforceable audiences and no other field', () => {
    const input = { collectionId: 'c', visibility: 'private' }
    expect(boundary.setSharingSchema.safeParse(input).success).toBe(true)
    for (const bad of [
      { ...input, visibility: 'public' },
      { ...input, ownerUserId: 'someone' },
    ]) {
      expect(boundary.setSharingSchema.safeParse(bad).success).toBe(false)
    }
    expect(
      boundary.collectionIdSchema.safeParse({ collectionId: 'c', x: 1 })
        .success,
    ).toBe(false)
  })

  it('reports the audience and writes one entry per change, with no name', async () => {
    const collection = await createCollection(tenant.scope, {
      name: 'Secret name',
    })
    await addCollectionPlace(tenant.scope, {
      collectionId: collection.id,
      name: 'Secret cafe',
    })
    const set = () =>
      boundary.setSharingResult({
        collectionId: collection.id,
        visibility: 'private',
      })
    expect(await set()).toEqual({ visibility: 'private' })
    // Saving what is already stored changes nothing, so it records nothing.
    await set()
    expect(
      await boundary.loadSharingResult({ collectionId: collection.id }),
    ).toEqual({ visibility: 'private', isOwner: true, othersPlaces: 0 })

    await boundary.deleteCollectionResult({
      collectionId: collection.id,
      confirmName: 'Secret name',
    })
    const rows = auditRows()
    expect(rows).toMatchObject([
      {
        action: 'collection.sharing_changed',
        entity_type: 'collection',
        entity_id: collection.id,
      },
      {
        action: 'collection.deleted',
        entity_type: 'collection',
        entity_id: collection.id,
      },
    ])
    expect(rows.map((row) => JSON.parse(row.metadata))).toEqual([
      { from: 'organization', to: 'private' },
      { places: 1 },
    ])
    expect(JSON.stringify(rows)).not.toContain('Secret')
  })

  it('records nothing for a refused change or delete', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    stubs.scope = tenant.scopeFor(await tenant.addUser('Admin'), 'admin')
    await expect(
      boundary.setSharingResult({
        collectionId: collection.id,
        visibility: 'private',
      }),
    ).rejects.toMatchObject({ code: 'FORBIDDEN' })
    stubs.scope = tenant.scopeFor(await tenant.addUser('Member'), 'member')
    await expect(
      boundary.deleteCollectionResult({ collectionId: collection.id }),
    ).rejects.toMatchObject({ code: 'FORBIDDEN' })
    expect(auditRows()).toEqual([])
  })
})

describe('adding, editing and removing a place by hand (#1133)', () => {
  const placeAudit = () =>
    harness.sqlite
      .prepare(
        "SELECT entity_id, metadata FROM audit_log WHERE action = 'collection.places_removed' ORDER BY id",
      )
      .all() as unknown as Array<{ entity_id: string; metadata: string }>
  const valid = { collectionId: 'collection', name: 'Cafe' }

  it.each([
    'source',
    'externalId',
    'sortOrder',
    'savedBy',
    'status',
    'imageUrl',
  ])('refuses a forged %s on add and update', (field) => {
    expect(
      boundary.addPlaceSchema.safeParse({ ...valid, [field]: 'forged' })
        .success,
    ).toBe(false)
    expect(
      boundary.updatePlaceSchema.safeParse({
        collectionPlaceId: 'place',
        [field]: 'forged',
      }).success,
    ).toBe(false)
  })

  it('requires a name and a position given as a pair', () => {
    expect(
      boundary.addPlaceSchema.safeParse({ ...valid, name: '  ' }).success,
    ).toBe(false)
    expect(
      boundary.addPlaceSchema.safeParse({ ...valid, lat: 35.01 }).success,
    ).toBe(false)
    expect(
      boundary.addPlaceSchema.safeParse({ ...valid, lng: 135.7 }).success,
    ).toBe(false)
    expect(
      boundary.addPlaceSchema.safeParse({ ...valid, lat: 35.01, lng: 135.7 })
        .success,
    ).toBe(true)
    expect(
      boundary.addPlaceSchema.safeParse({ ...valid, lat: 91, lng: 0 }).success,
    ).toBe(false)
    expect(
      boundary.updatePlaceSchema.safeParse({ collectionPlaceId: 'p', lat: 1 })
        .success,
    ).toBe(false)
    expect(
      boundary.updatePlaceSchema.safeParse({
        collectionPlaceId: 'p',
        lat: null,
        lng: null,
      }).success,
    ).toBe(true)
  })

  it('refuses a price without a currency', () => {
    expect(
      boundary.addPlaceSchema.safeParse({ ...valid, priceMinor: 1200 }).success,
    ).toBe(false)
    expect(
      boundary.addPlaceSchema.safeParse({
        ...valid,
        priceMinor: 1200,
        currency: 'EUR',
      }).success,
    ).toBe(true)
  })

  it('adds a place and returns the created row, with the fields the sheet reads', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    const row = await boundary.addPlaceResult({
      collectionId: collection.id,
      name: 'Cafe',
      city: 'Kyoto',
      countryCode: 'JP',
      website: 'https://example.com',
      phone: '+81 75 000 000',
      notes: 'Ask for the back room',
      priceMinor: 1250,
      currency: 'JPY',
      lat: 35.01,
      lng: 135.76,
    })
    expect(row).toMatchObject({
      name: 'Cafe',
      city: 'Kyoto',
      countryCode: 'JP',
      phone: '+81 75 000 000',
      notes: 'Ask for the back room',
      priceMinor: 1250,
      currency: 'JPY',
      lat: 35.01,
      lng: 135.76,
      status: 'idea',
      labelIds: [],
      provenance: null,
    })
    expect(row.id).toEqual(expect.any(String))
  })

  it('clears an optional field with a blank string on update', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    const added = await boundary.addPlaceResult({
      collectionId: collection.id,
      name: 'Cafe',
      city: 'Kyoto',
      lat: 35,
      lng: 135,
    })
    const updated = await boundary.updatePlaceResult({
      collectionPlaceId: added.id,
      name: 'Cafe Two',
      city: '',
      lat: null,
      lng: null,
    })
    expect(updated).toMatchObject({
      name: 'Cafe Two',
      city: null,
      lat: null,
      lng: null,
    })
  })

  it('refuses a write at the places ceiling with the quota error', async () => {
    const { upsertSubscription } = await import('#/server/repos/billing')
    await upsertSubscription(tenant.scope, {
      plan: 'business',
      status: 'active',
      quotaOverrides: { places: 1 },
    })
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    await boundary.addPlaceResult({ collectionId: collection.id, name: 'One' })
    await expect(
      boundary.addPlaceResult({ collectionId: collection.id, name: 'Two' }),
    ).rejects.toMatchObject({ name: 'QuotaExceededError' })
  })

  it('removes a place for the owner, writing one entry with the count and no name', async () => {
    const collection = await createCollection(tenant.scope, {
      name: 'Secret name',
    })
    const added = await boundary.addPlaceResult({
      collectionId: collection.id,
      name: 'Secret cafe',
    })
    await boundary.deletePlaceResult({ collectionPlaceId: added.id })
    const rows = placeAudit()
    expect(rows).toHaveLength(1)
    expect(rows[0]?.entity_id).toBe(collection.id)
    expect(JSON.parse(rows[0]?.metadata ?? '')).toEqual({ count: 1 })
    expect(JSON.stringify(rows)).not.toContain('Secret')
  })

  it('refuses a plain member and records nothing', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    const added = await boundary.addPlaceResult({
      collectionId: collection.id,
      name: 'Cafe',
    })
    stubs.scope = tenant.scopeFor(await tenant.addUser('Member'), 'member')
    await expect(
      boundary.deletePlaceResult({ collectionPlaceId: added.id }),
    ).rejects.toMatchObject({ code: 'FORBIDDEN' })
    expect(placeAudit()).toEqual([])
  })
})

describe('paging a collection (the paged server function)', () => {
  async function many(count: number) {
    const collection = await createCollection(tenant.scope, { name: 'Many' })
    const now = Date.now()
    const insert = harness.sqlite.prepare(
      `INSERT INTO collection_places (id, organization_id, collection_id, name, status, source, saved_by, sort_order, created_at, updated_at)
       VALUES (?, ?, ?, ?, 'idea', 'collection', ?, 0, ?, ?)`,
    )
    for (let index = 0; index < count; index += 1) {
      insert.run(
        `s-${String(index).padStart(3, '0')}`,
        tenant.organizationId,
        collection.id,
        `Place ${index}`,
        tenant.ownerUserId,
        now,
        now,
      )
    }
    return collection
  }

  it('returns 48, then the rest, with the savers of each page and no repeat', async () => {
    const collection = await many(60)
    const first = await boundary.loadCollectionPlacesResult({
      collectionId: collection.id,
    })
    expect(first.places).toHaveLength(48)
    expect(first.next).not.toBeNull()
    expect(first.people.map((person) => person.userId)).toEqual([
      tenant.ownerUserId,
    ])
    const second = await boundary.loadCollectionPlacesResult({
      collectionId: collection.id,
      cursor: first.next ?? undefined,
    })
    expect(second.places).toHaveLength(12)
    expect(second.next).toBeNull()
    const ids = [...first.places, ...second.places].map((row) => row.id)
    expect(new Set(ids).size).toBe(60)
  })

  it('answers a foreign or unknown collection with not-found, not an empty page', async () => {
    const other = await harness.seedTenant('other-paging')
    const foreign = await createCollection(other.scope, { name: 'Theirs' })
    for (const collectionId of [foreign.id, 'missing']) {
      await expect(
        boundary.loadCollectionPlacesResult({ collectionId }),
      ).rejects.toMatchObject({ code: 'NOT_FOUND' })
    }
  })

  it('binds the label input at 30 and refuses a stray field or a bad cursor', async () => {
    const collection = await many(1)
    const labels = Array.from({ length: 31 }, (_, index) => `l-${index}`)
    expect(
      boundary.loadCollectionPlacesSchema.safeParse({
        collectionId: collection.id,
        labels,
      }).success,
    ).toBe(false)
    expect(
      boundary.loadCollectionPlacesSchema.safeParse({
        collectionId: collection.id,
        labels: labels.slice(0, 30),
      }).success,
    ).toBe(true)
    expect(
      boundary.loadCollectionPlacesSchema.safeParse({
        collectionId: collection.id,
        organizationId: 'x',
      }).success,
    ).toBe(false)
    await expect(
      boundary.loadCollectionPlacesResult({
        collectionId: collection.id,
        cursor: 'garbage',
      }),
    ).rejects.toBeDefined()
  })

  it('treats a label that is not one of the collection as no narrowing', async () => {
    const collection = await many(3)
    const page = await boundary.loadCollectionPlacesResult({
      collectionId: collection.id,
      labels: ['not-a-label'],
    })
    expect(page.places).toHaveLength(3)
  })
})

describe('copying places into collections', () => {
  it('refuses 101 ids and a forged field before reaching the repository', () => {
    const ids = Array.from({ length: 101 }, (_, index) => `p${index}`)
    expect(
      boundary.addFromTripSchema.safeParse({
        collectionId: 'c',
        tripId: 't',
        placeIds: ids,
      }).success,
    ).toBe(false)
    expect(
      boundary.addFromTripSchema.safeParse({
        collectionId: 'c',
        tripId: 't',
        placeIds: ids.slice(0, 100),
      }).success,
    ).toBe(true)
    expect(
      boundary.addFromTripSchema.safeParse({
        collectionId: 'c',
        tripId: 't',
        placeIds: ['p'],
        source: 'forged',
      }).success,
    ).toBe(false)
    expect(boundary.loadTripOptionsSchema.safeParse({ extra: 1 }).success).toBe(
      false,
    )
  })

  it('refuses more than ten target collections and none', () => {
    const targets = (count: number) =>
      Array.from({ length: count }, (_, index) => `c${index}`)
    const parse = (collectionIds: Array<string>) =>
      boundary.savePlaceToCollectionsSchema.safeParse({
        collectionPlaceId: 'p',
        collectionIds,
      }).success
    expect(parse(targets(10))).toBe(true)
    expect(parse(targets(11))).toBe(false)
    expect(parse([])).toBe(false)
  })

  it('adds a trip place once, reports the skip the second time, and lists what is saved', async () => {
    const { createTrip } = await import('#/server/repos/trips')
    const { createPlace } = await import('#/server/repos/places')
    const trip = await createTrip(tenant.scope, { title: 'Kyoto' })
    const place = await createPlace(tenant.scope, {
      tripId: trip.id,
      name: 'Temple',
    })
    const collection = await createCollection(tenant.scope, { name: 'Someday' })
    const input = {
      collectionId: collection.id,
      tripId: trip.id,
      placeIds: [place.id],
    }
    expect(await boundary.addFromTripResult(input)).toEqual({
      added: 1,
      skipped: 0,
    })
    expect(await boundary.addFromTripResult(input)).toEqual({
      added: 0,
      skipped: 1,
    })
    const options = await boundary.loadTripOptionsResult({})
    expect(options.trips).toMatchObject([{ id: trip.id, placeCount: 1 }])
    const listed = await boundary.loadTripPlacesResult({
      tripId: trip.id,
      collectionId: collection.id,
    })
    expect(listed.places).toMatchObject([
      { name: 'Temple', alreadySaved: true },
    ])
  })

  it('saves a place to several collections and shows where it already is', async () => {
    const { subscribeTenant } = await import('#/server/repos/__tests__/harness')
    await subscribeTenant(tenant.scope, 'crew')
    const source = await createCollection(tenant.scope, { name: 'Source' })
    const first = await createCollection(tenant.scope, { name: 'First' })
    const second = await createCollection(tenant.scope, { name: 'Second' })
    const place = await addCollectionPlace(tenant.scope, {
      collectionId: source.id,
      name: 'Cafe',
    })
    expect(
      await boundary.savePlaceToCollectionsResult({
        collectionPlaceId: place.id,
        collectionIds: [first.id, second.id],
      }),
    ).toEqual({ added: 2, skipped: 0 })
    const lists = await boundary.loadPlaceListsResult({
      collectionPlaceId: place.id,
    })
    expect(lists.collections.map((row) => row.alreadyIn)).toEqual([true, true])
  })

  it('is not found for a private collection the caller cannot read', async () => {
    const { setCollectionSharing } = await import('#/server/repos/collections')
    const hidden = await createCollection(tenant.scope, { name: 'Hidden' })
    await setCollectionSharing(tenant.scope, {
      collectionId: hidden.id,
      visibility: 'private',
    })
    const place = await addCollectionPlace(tenant.scope, {
      collectionId: hidden.id,
      name: 'Secret',
    })
    stubs.scope = tenant.scopeFor(await tenant.addUser('Member'), 'member')
    await expect(
      boundary.loadPlaceListsResult({ collectionPlaceId: place.id }),
    ).rejects.toMatchObject({ name: 'NotFoundError' })
    await expect(
      boundary.loadTripPlacesResult({ tripId: 't', collectionId: hidden.id }),
    ).rejects.toMatchObject({ name: 'NotFoundError' })
  })
})

describe('acting on a selection (#1136)', () => {
  const removedAudit = () =>
    harness.sqlite
      .prepare(
        "SELECT entity_id, metadata FROM audit_log WHERE action = 'collection.places_removed' ORDER BY id",
      )
      .all() as unknown as Array<{ entity_id: string; metadata: string }>
  const ids = (count: number) =>
    Array.from({ length: count }, (_, index) => `id-${index}`)

  it('bounds every bulk input at 100 ids and refuses a forged field', () => {
    const base = { collectionPlaceIds: ids(100) }
    expect(
      boundary.setPlacesStatusSchema.safeParse({ ...base, status: 'visited' })
        .success,
    ).toBe(true)
    expect(
      boundary.setPlacesStatusSchema.safeParse({
        collectionPlaceIds: ids(101),
        status: 'visited',
      }).success,
    ).toBe(false)
    expect(
      boundary.addLabelToPlacesSchema.safeParse({
        collectionPlaceIds: ids(101),
        labelId: 'l',
      }).success,
    ).toBe(false)
    expect(
      boundary.deletePlacesSchema.safeParse({ collectionPlaceIds: ids(101) })
        .success,
    ).toBe(false)
    expect(
      boundary.deletePlacesSchema.safeParse({ collectionPlaceIds: [] }).success,
    ).toBe(false)
    expect(
      boundary.deletePlacesSchema.safeParse({ ...base, source: 'forged' })
        .success,
    ).toBe(false)
  })

  it('refuses ids x targets over 100 and more than 10 targets', () => {
    expect(
      boundary.copyPlacesSchema.safeParse({
        collectionPlaceIds: ids(10),
        collectionIds: ids(10),
      }).success,
    ).toBe(true)
    expect(
      boundary.copyPlacesSchema.safeParse({
        collectionPlaceIds: ids(34),
        collectionIds: ids(3),
      }).success,
    ).toBe(false)
    expect(
      boundary.copyPlacesSchema.safeParse({
        collectionPlaceIds: ids(1),
        collectionIds: ids(11),
      }).success,
    ).toBe(false)
  })

  it('removes places and writes one audit entry per collection, with the count and no name', async () => {
    const scope = tenant.scope
    const a = await createCollection(scope, { name: 'Alpha' })
    const b = await createCollection(scope, { name: 'Beta' })
    const placeIds: Array<string> = []
    for (const [collectionId, names] of [
      [a.id, ['One', 'Two', 'Three']],
      [b.id, ['Four']],
    ] as const) {
      for (const name of names) {
        placeIds.push(
          (await addCollectionPlace(scope, { collectionId, name })).id,
        )
      }
    }
    await expect(
      boundary.deletePlacesResult({ collectionPlaceIds: placeIds }),
    ).resolves.toEqual({ removed: 4 })
    const rows = removedAudit()
    expect(
      rows.map((row) => [row.entity_id, JSON.parse(row.metadata)]),
    ).toEqual(
      expect.arrayContaining([
        [a.id, { count: 3 }],
        [b.id, { count: 1 }],
      ]),
    )
    expect(rows).toHaveLength(2)
    for (const row of rows) {
      expect(row.metadata).not.toMatch(/One|Two|Three|Four|Alpha|Beta/)
    }
  })

  it('writes no audit entry when the removal is refused', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Alpha' })
    const place = await addCollectionPlace(tenant.scope, {
      collectionId: collection.id,
      name: 'One',
    })
    stubs.scope = tenant.scopeFor(await tenant.addUser('Member'), 'member')
    await expect(
      boundary.deletePlacesResult({ collectionPlaceIds: [place.id] }),
    ).rejects.toMatchObject({ name: 'ForbiddenError' })
    expect(removedAudit()).toEqual([])
  })

  it('answers a full label as a result, and a status change with the count', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Alpha' })
    const place = await addCollectionPlace(tenant.scope, {
      collectionId: collection.id,
      name: 'One',
    })
    await expect(
      boundary.setPlacesStatusResult({
        collectionPlaceIds: [place.id],
        status: 'visited',
      }),
    ).resolves.toEqual({ updated: 1, status: 'visited' })
    const label = await createLabel(tenant.scope, {
      collectionId: collection.id,
      name: 'Brunch',
      colour: '#112233',
    })
    await expect(
      boundary.addLabelToPlacesResult({
        collectionPlaceIds: [place.id],
        labelId: label.id,
      }),
    ).resolves.toEqual({ ok: true, added: 1 })
  })
})
