import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import {
  COLLECTION_MAX_PINS,
  COLLECTION_PAGE_SIZE,
  createCollection,
  createLabel,
  listCollectionPins,
  listLabelPlaceCounts,
  listCollectionPlaceCounts,
  listCollectionPlacePage,
  listCollectionPlaces,
  setCollectionPlaceLabels,
} from '../collections'
import { createHarness } from './harness'
import type { Harness, SeededTenant } from './harness'

let harness: Harness
let tenant: SeededTenant
beforeEach(async () => {
  harness = await createHarness()
  tenant = await harness.seedTenant('paging')
})
afterEach(() => harness.close())

interface Seed {
  readonly id: string
  readonly sortOrder?: number
  readonly status?: string
  readonly lat?: number | null
  readonly lng?: number | null
}

function seed(collectionId: string, rows: ReadonlyArray<Seed>) {
  const now = Date.now()
  const insert = harness.sqlite.prepare(
    `INSERT INTO collection_places (id, organization_id, collection_id, name, status, source, saved_by, sort_order, lat, lng, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, 'collection', ?, ?, ?, ?, ?, ?)`,
  )
  for (const row of rows) {
    insert.run(
      row.id,
      tenant.organizationId,
      collectionId,
      `Name ${row.id}`,
      row.status ?? 'idea',
      tenant.ownerUserId,
      row.sortOrder ?? 0,
      row.lat ?? null,
      row.lng ?? null,
      now,
      now,
    )
  }
}

describe('listCollectionPlacePage', () => {
  it('orders by sort order ascending then id descending and pages by keyset without skipping or repeating across ties', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Ties' })
    const rows: Array<Seed> = []
    // 120 rows: sort orders 0..2 tie heavily, so the id tie-break is what keeps the cursor honest.
    for (let index = 0; index < 120; index += 1) {
      rows.push({
        id: `p-${String(index).padStart(3, '0')}`,
        sortOrder: index % 3,
      })
    }
    seed(collection.id, rows)

    const expected = (
      await listCollectionPlaces(tenant.scope, { collectionId: collection.id })
    ).map((row) => row.id)
    expect(expected).toHaveLength(120)

    const seen: Array<string> = []
    let cursor: string | null = null
    let pages = 0
    do {
      const page = await listCollectionPlacePage(tenant.scope, {
        collectionId: collection.id,
        cursor: cursor ?? undefined,
      })
      pages += 1
      expect(page.places.length).toBeLessThanOrEqual(COLLECTION_PAGE_SIZE)
      seen.push(...page.places.map((row) => row.id))
      cursor = page.next
    } while (cursor !== null)

    expect(pages).toBe(3)
    expect(seen).toEqual(expected)
    expect(new Set(seen).size).toBe(120)
  })

  it('resumes after the cursor position even when the cursor row has been removed', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Gone' })
    seed(
      collection.id,
      Array.from({ length: 60 }, (_, index) => ({
        id: `g-${String(index).padStart(3, '0')}`,
      })),
    )
    const first = await listCollectionPlacePage(tenant.scope, {
      collectionId: collection.id,
    })
    expect(first.places).toHaveLength(COLLECTION_PAGE_SIZE)
    const last = first.places[first.places.length - 1]
    harness.sqlite
      .prepare('DELETE FROM collection_places WHERE id = ?')
      .run(last?.id)
    const second = await listCollectionPlacePage(tenant.scope, {
      collectionId: collection.id,
      cursor: first.next ?? undefined,
    })
    expect(second.places).toHaveLength(60 - COLLECTION_PAGE_SIZE)
    expect(second.next).toBeNull()
    expect(second.places.map((row) => row.id)).not.toContain(last?.id)
    expect(
      second.places.some((row) => first.places.some((p) => p.id === row.id)),
    ).toBe(false)
  })

  it('narrows by status and by any of the labels and attaches the label ids of the page', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Narrow' })
    const food = await createLabel(tenant.scope, {
      collectionId: collection.id,
      name: 'Food',
    })
    const view = await createLabel(tenant.scope, {
      collectionId: collection.id,
      name: 'View',
    })
    seed(collection.id, [
      { id: 'a', status: 'idea' },
      { id: 'b', status: 'idea' },
      { id: 'c', status: 'visited' },
      { id: 'd', status: 'idea' },
    ])
    await setCollectionPlaceLabels(tenant.scope, 'a', [food.id])
    await setCollectionPlaceLabels(tenant.scope, 'c', [view.id])
    await setCollectionPlaceLabels(tenant.scope, 'd', [food.id, view.id])

    const any = await listCollectionPlacePage(tenant.scope, {
      collectionId: collection.id,
      labelIds: [food.id, view.id],
    })
    expect(any.places.map((row) => row.id).sort()).toEqual(['a', 'c', 'd'])
    const row = any.places.find((place) => place.id === 'd')
    expect([...(row?.labelIds ?? [])].sort()).toEqual([food.id, view.id].sort())

    const both = await listCollectionPlacePage(tenant.scope, {
      collectionId: collection.id,
      status: 'idea',
      labelIds: [food.id],
    })
    expect(both.places.map((place) => place.id).sort()).toEqual(['a', 'd'])
  })

  it('answers an unknown collection with not-found, where the older sibling returns an empty list', async () => {
    await expect(
      listCollectionPlacePage(tenant.scope, { collectionId: 'nope' }),
    ).rejects.toMatchObject({ code: 'NOT_FOUND' })
    expect(
      await listCollectionPlaces(tenant.scope, { collectionId: 'nope' }),
    ).toEqual([])
  })

  it('refuses more than 30 labels', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Many' })
    await expect(
      listCollectionPlacePage(tenant.scope, {
        collectionId: collection.id,
        labelIds: Array.from({ length: 31 }, (_, index) => `l-${index}`),
      }),
    ).rejects.toBeDefined()
  })

  it('binds at most 100 parameters at its widest: a cursor, a status, 30 labels and the readable subquery', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Wide' })
    const labelIds: Array<string> = []
    for (let index = 0; index < 30; index += 1) {
      labelIds.push(
        (
          await createLabel(tenant.scope, {
            collectionId: collection.id,
            name: `Label ${index}`,
          })
        ).id,
      )
    }
    seed(
      collection.id,
      Array.from({ length: 100 }, (_, index) => ({
        id: `w-${String(index).padStart(3, '0')}`,
      })),
    )
    for (let index = 0; index < 100; index += 1) {
      await setCollectionPlaceLabels(
        tenant.scope,
        `w-${String(index).padStart(3, '0')}`,
        labelIds.slice(0, 16),
      )
    }
    const first = await listCollectionPlacePage(tenant.scope, {
      collectionId: collection.id,
      status: 'idea',
      labelIds,
    })
    expect(first.places).toHaveLength(COLLECTION_PAGE_SIZE)
    const second = await listCollectionPlacePage(tenant.scope, {
      collectionId: collection.id,
      status: 'idea',
      labelIds,
      cursor: first.next ?? undefined,
    })
    expect(second.places).toHaveLength(COLLECTION_PAGE_SIZE)
  })
})

describe('listCollectionPins', () => {
  it('returns pins, the total and the unmapped count from the same predicate', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Pins' })
    seed(collection.id, [
      { id: 'm1', lat: 35, lng: 139, status: 'idea' },
      { id: 'm2', lat: 36, lng: 140, status: 'visited' },
      { id: 'u1', status: 'idea' },
      { id: 'u2', status: 'visited' },
    ])
    const all = await listCollectionPins(tenant.scope, {
      collectionId: collection.id,
    })
    expect(all.total).toBe(4)
    expect(all.unmapped).toBe(2)
    expect(all.pins.map((pin) => pin.id).sort()).toEqual(['m1', 'm2'])
    expect(all.pins[0]).toMatchObject({ name: expect.any(String) })

    const visited = await listCollectionPins(tenant.scope, {
      collectionId: collection.id,
      status: 'visited',
    })
    expect(visited).toMatchObject({ total: 2, unmapped: 1 })
    expect(visited.pins.map((pin) => pin.id)).toEqual(['m2'])
  })

  it('caps the pins at the limit in list order and still reports the true total', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Cap' })
    const now = Date.now()
    const insert = harness.sqlite.prepare(
      `INSERT INTO collection_places (id, organization_id, collection_id, name, status, source, saved_by, sort_order, lat, lng, created_at, updated_at)
       VALUES (?, ?, ?, ?, 'idea', 'collection', ?, ?, 1, 1, ?, ?)`,
    )
    harness.sqlite.exec('BEGIN')
    for (let index = 0; index < COLLECTION_MAX_PINS + 5; index += 1) {
      insert.run(
        `c-${String(index).padStart(4, '0')}`,
        tenant.organizationId,
        collection.id,
        `Name ${index}`,
        tenant.ownerUserId,
        index,
        now,
        now,
      )
    }
    harness.sqlite.exec('COMMIT')
    const result = await listCollectionPins(tenant.scope, {
      collectionId: collection.id,
    })
    expect(result.pins).toHaveLength(COLLECTION_MAX_PINS)
    expect(result.total).toBe(COLLECTION_MAX_PINS + 5)
    expect(result.unmapped).toBe(0)
    expect(result.pins[0]?.id).toBe('c-0000')
  })

  it('answers an unknown collection with not-found', async () => {
    await expect(
      listCollectionPins(tenant.scope, { collectionId: 'nope' }),
    ).rejects.toMatchObject({ code: 'NOT_FOUND' })
  })
})

describe('listCollectionPlaceCounts', () => {
  it('counts the whole collection by status, whatever the filter', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Counts' })
    seed(collection.id, [
      { id: 'a', status: 'idea' },
      { id: 'b', status: 'idea' },
      { id: 'c', status: 'visited' },
    ])
    const counts = await listCollectionPlaceCounts(tenant.scope, collection.id)
    expect(counts.total).toBe(3)
    expect(counts.byStatus).toEqual(
      expect.arrayContaining([
        { status: 'idea', value: 2 },
        { status: 'visited', value: 1 },
      ]),
    )
  })
})

describe('listLabelPlaceCounts', () => {
  it('counts the places of each label across the whole collection', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Labels' })
    const food = await createLabel(tenant.scope, {
      collectionId: collection.id,
      name: 'Food',
    })
    const view = await createLabel(tenant.scope, {
      collectionId: collection.id,
      name: 'View',
    })
    seed(collection.id, [{ id: 'a' }, { id: 'b' }, { id: 'c' }])
    await setCollectionPlaceLabels(tenant.scope, 'a', [food.id, view.id])
    await setCollectionPlaceLabels(tenant.scope, 'b', [food.id])
    const counts = await listLabelPlaceCounts(tenant.scope, collection.id)
    expect(counts.get(food.id)).toBe(2)
    expect(counts.get(view.id)).toBe(1)
  })
})
