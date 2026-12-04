/**
 * Reading packing groups (category records), at the repository seam.
 *
 * Reads are SELECT-only: a group list never writes, so the legacy string headings on items stay
 * untouched until adoption (Phase 2 invariant I3). Ordering is by sort order then id, and a
 * workspace never sees another workspace's groups.
 */

import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import {
  adoptListCategories,
  createList,
  createListCategory,
  listItems,
  listPackingCategories,
  packingCategoriesRepository,
} from '../lists'
import { createTrip } from '../trips'
import { captureError, createHarness } from './harness'
import type { Harness, SeededTenant } from './harness'

function tableCount(harness: Harness, table: string): number {
  const statement = harness.sqlite.prepare(`select count(*) as n from ${table}`)
  return Number((statement.get() as { n: number | bigint }).n)
}

describe('reading packing groups', () => {
  let harness: Harness
  let tenant: SeededTenant

  beforeEach(async () => {
    harness = await createHarness({ ddl: 'migrations' })
    tenant = await harness.seedTenant('categories')
  })

  it('lists groups of one list in sort order, then id', async () => {
    const trip = await createTrip(tenant.scope, { title: 'Trip' })
    const list = await createList(tenant.scope, {
      tripId: trip.id,
      name: 'Packing',
    })
    const other = await createList(tenant.scope, {
      tripId: trip.id,
      name: 'Other',
    })

    await packingCategoriesRepository.insert(tenant.scope, {
      listId: list.id,
      tripId: trip.id,
      name: 'Clothes',
      sortOrder: 2,
    })
    await packingCategoriesRepository.insert(tenant.scope, {
      listId: list.id,
      tripId: trip.id,
      name: 'Toiletries',
      sortOrder: 1,
    })
    await packingCategoriesRepository.insert(tenant.scope, {
      listId: other.id,
      tripId: trip.id,
      name: 'Elsewhere',
      sortOrder: 0,
    })

    const groups = await listPackingCategories(tenant.scope, list.id)
    expect(groups.map((group) => group.name)).toEqual(['Toiletries', 'Clothes'])
  })

  it('never writes while reading over legacy string headings', async () => {
    const trip = await createTrip(tenant.scope, { title: 'Trip' })
    const list = await createList(tenant.scope, {
      tripId: trip.id,
      name: 'Packing',
    })
    harness.sqlite.exec(
      `insert into packing_items (id, organization_id, trip_id, list_id, name, category, sort_order, is_done, created_at, updated_at)
       values ('legacy-1', '${tenant.scope.ctx.organizationId}', '${trip.id}', '${list.id}', 'Socks', 'Clothes', 0, 0, 0, 0)`,
    )
    const before = {
      categories: tableCount(harness, 'packing_categories'),
      members: tableCount(harness, 'packing_category_members'),
      items: tableCount(harness, 'packing_items'),
    }

    expect(await listPackingCategories(tenant.scope, list.id)).toEqual([])
    await listItems(tenant.scope, list.id)

    expect({
      categories: tableCount(harness, 'packing_categories'),
      members: tableCount(harness, 'packing_category_members'),
      items: tableCount(harness, 'packing_items'),
    }).toEqual(before)
  })

  it('hides groups from another workspace', async () => {
    const intruder = await harness.seedTenant('intruder')
    const trip = await createTrip(tenant.scope, { title: 'Trip' })
    const list = await createList(tenant.scope, {
      tripId: trip.id,
      name: 'Packing',
    })
    await packingCategoriesRepository.insert(tenant.scope, {
      listId: list.id,
      tripId: trip.id,
      name: 'Private',
      sortOrder: 0,
    })

    expect(await listPackingCategories(intruder.scope, list.id)).toEqual([])
  })
})

describe('adopting legacy string headings', () => {
  let harness: Harness
  let tenant: SeededTenant

  beforeEach(async () => {
    harness = await createHarness({ ddl: 'migrations' })
    tenant = await harness.seedTenant('adoption')
  })

  afterEach(() => {
    harness.close()
  })

  function insertLegacy(
    tripId: string,
    listId: string,
    rows: Array<{ id: string; category: string | null }>,
  ): void {
    rows.forEach((row, index) => {
      const category = row.category === null ? 'null' : `'${row.category}'`
      harness.sqlite.exec(
        `insert into packing_items (id, organization_id, trip_id, list_id, name, category, sort_order, is_done, created_at, updated_at)
         values ('${row.id}', '${tenant.scope.ctx.organizationId}', '${tripId}', '${listId}', 'Item ${index}', ${category}, ${index}, 0, 0, 0)`,
      )
    })
  }

  it('turns each distinct heading into a group and links its items', async () => {
    const trip = await createTrip(tenant.scope, { title: 'Trip' })
    const list = await createList(tenant.scope, {
      tripId: trip.id,
      name: 'Packing',
    })
    insertLegacy(trip.id, list.id, [
      { id: 'a1', category: 'Clothes' },
      { id: 'b1', category: 'Toiletries' },
      { id: 'a2', category: 'Clothes' },
      { id: 'none', category: null },
      { id: 'blank', category: '   ' },
    ])

    expect(await adoptListCategories(tenant.scope, trip.id, list.id)).toBe(2)

    const groups = await listPackingCategories(tenant.scope, list.id)
    expect(groups.map((group) => group.name)).toEqual(['Clothes', 'Toiletries'])
    const items = await listItems(tenant.scope, list.id)
    const byId = new Map(items.map((item) => [item.id, item]))
    expect(byId.get('a1')?.categoryId).toBe(groups[0]?.id)
    expect(byId.get('a2')?.categoryId).toBe(groups[0]?.id)
    expect(byId.get('b1')?.categoryId).toBe(groups[1]?.id)
    expect(byId.get('none')?.categoryId).toBeNull()
    expect(byId.get('blank')?.categoryId).toBeNull()
    expect(byId.get('a1')?.category).toBe('Clothes')
  })

  it('refuses a list that belongs to another trip', async () => {
    const trip = await createTrip(tenant.scope, { title: 'Trip' })
    const other = await createTrip(tenant.scope, { title: 'Other' })
    const list = await createList(tenant.scope, {
      tripId: trip.id,
      name: 'Packing',
    })
    insertLegacy(trip.id, list.id, [{ id: 'a1', category: 'Clothes' }])

    await expect(
      adoptListCategories(tenant.scope, other.id, list.id),
    ).rejects.toThrow()
    expect(await listPackingCategories(tenant.scope, list.id)).toEqual([])
  })

  it('places a new group after the adopted headings', async () => {
    const trip = await createTrip(tenant.scope, { title: 'Trip' })
    const list = await createList(tenant.scope, {
      tripId: trip.id,
      name: 'Packing',
    })
    insertLegacy(trip.id, list.id, [
      { id: 'a1', category: 'Clothes' },
      { id: 'b1', category: 'Toiletries' },
    ])

    const created = await createListCategory(tenant.scope, list.id, 'Documents')

    const groups = await listPackingCategories(tenant.scope, list.id)
    expect(groups.map((group) => group.name)).toEqual([
      'Clothes',
      'Toiletries',
      'Documents',
    ])
    expect(created.sortOrder).toBe(2)
  })

  it('accepts 40 groups and refuses the 41st', async () => {
    const trip = await createTrip(tenant.scope, { title: 'Trip' })
    const list = await createList(tenant.scope, {
      tripId: trip.id,
      name: 'Packing',
    })
    for (let index = 0; index < 40; index += 1) {
      await createListCategory(tenant.scope, list.id, `Group ${index}`)
    }

    const error = await captureError(() =>
      createListCategory(tenant.scope, list.id, 'Group 40'),
    )
    expect(error).toMatchObject({ code: 'LIST_LIMIT' })
    expect(await listPackingCategories(tenant.scope, list.id)).toHaveLength(40)
  })

  it('counts pending legacy headings against the ceiling', async () => {
    const trip = await createTrip(tenant.scope, { title: 'Trip' })
    const list = await createList(tenant.scope, {
      tripId: trip.id,
      name: 'Packing',
    })
    insertLegacy(
      trip.id,
      list.id,
      Array.from({ length: 40 }, (_, index) => ({
        id: `legacy-${index}`,
        category: `Heading ${index}`,
      })),
    )

    const error = await captureError(() =>
      createListCategory(tenant.scope, list.id, 'One more'),
    )
    expect(error).toMatchObject({ code: 'LIST_LIMIT' })
    expect(await listPackingCategories(tenant.scope, list.id)).toEqual([])
  })
})
