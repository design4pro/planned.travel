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
  assignItemToCategory,
  createList,
  createListCategory,
  createListItem,
  deleteList,
  deleteListCategory,
  listItems,
  listPackingCategories,
  listTripCategories,
  listTripListsWithProgress,
  packingCategoriesRepository,
  packingItemsRepository,
  renameListCategory,
  reorderListCategories,
} from '../lists'
import { createTrip, deleteTrip } from '../trips'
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
    expect(await listTripCategories(tenant.scope, trip.id)).toEqual([])
    await listTripListsWithProgress(tenant.scope, trip.id)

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

    const created = await createListCategory(
      tenant.scope,
      trip.id,
      list.id,
      'Documents',
    )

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
      await createListCategory(tenant.scope, trip.id, list.id, `Group ${index}`)
    }

    const error = await captureError(() =>
      createListCategory(tenant.scope, trip.id, list.id, 'Group 40'),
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
      createListCategory(tenant.scope, trip.id, list.id, 'One more'),
    )
    expect(error).toMatchObject({ code: 'LIST_LIMIT' })
    expect(await listPackingCategories(tenant.scope, list.id)).toEqual([])
  })
})

describe('renaming and deleting packing groups', () => {
  let harness: Harness
  let tenant: SeededTenant

  beforeEach(async () => {
    harness = await createHarness({ ddl: 'migrations' })
    tenant = await harness.seedTenant('rename-delete')
  })

  afterEach(() => {
    harness.close()
  })

  function insertLinked(
    tripId: string,
    listId: string,
    groupId: string,
    rows: Array<{ id: string; name: string }>,
  ): void {
    rows.forEach((row, index) => {
      harness.sqlite.exec(
        `insert into packing_items (id, organization_id, trip_id, list_id, name, category, category_id, sort_order, is_done, created_at, updated_at)
         values ('${row.id}', '${tenant.scope.ctx.organizationId}', '${tripId}', '${listId}', '${row.name}', 'Clothes', '${groupId}', ${index}, 0, 0, 0)`,
      )
    })
  }

  async function seedGroup(name: string) {
    const trip = await createTrip(tenant.scope, { title: 'Trip' })
    const list = await createList(tenant.scope, {
      tripId: trip.id,
      name: 'Bag',
    })
    const group = await createListCategory(tenant.scope, trip.id, list.id, name)
    return { trip, list, group }
  }

  it('renames the group and rewrites the string mirror of its items', async () => {
    const { trip, list, group } = await seedGroup('Clothes')
    insertLinked(trip.id, list.id, group.id, [
      { id: 'item-socks', name: 'Socks' },
    ])

    const renamed = await renameListCategory(
      tenant.scope,
      trip.id,
      group.id,
      '  Garments ',
    )

    expect(renamed.name).toBe('Garments')
    const [stored] = await listItems(tenant.scope, list.id)
    expect(stored).toMatchObject({
      id: 'item-socks',
      category: 'Garments',
      categoryId: group.id,
    })
  })

  it('refuses a duplicate name case-insensitively', async () => {
    const { trip, list, group } = await seedGroup('Clothes')
    await createListCategory(tenant.scope, trip.id, list.id, 'Toiletries')

    const error = await captureError(() =>
      renameListCategory(tenant.scope, trip.id, group.id, 'TOILETRIES'),
    )
    expect(error).toMatchObject({ code: 'INVALID' })
  })

  it('throws NotFoundError when the group belongs to another trip', async () => {
    const { list, group } = await seedGroup('Clothes')
    const otherTrip = await createTrip(tenant.scope, { title: 'Other' })

    const error = await captureError(() =>
      renameListCategory(tenant.scope, otherTrip.id, group.id, 'Renamed'),
    )
    expect(error).toMatchObject({ code: 'NOT_FOUND' })
    expect(list.id).toBeDefined()
  })

  it('releases items on delete, keeping their ids and clearing both fields', async () => {
    const { trip, list, group } = await seedGroup('Clothes')
    insertLinked(trip.id, list.id, group.id, [
      { id: 'item-socks', name: 'Socks' },
      { id: 'item-shirt', name: 'Shirt' },
    ])

    const released = await deleteListCategory(tenant.scope, trip.id, group.id)

    expect(released).toBe(2)
    expect(tableCount(harness, 'packing_categories')).toBe(0)
    const items = await listItems(tenant.scope, list.id)
    expect(items.map((item) => item.id).sort()).toEqual([
      'item-shirt',
      'item-socks',
    ])
    for (const item of items) {
      expect(item).toMatchObject({ categoryId: null, category: null })
    }
  })

  it('throws NotFoundError on delete when the group belongs to another trip', async () => {
    const { list, group } = await seedGroup('Clothes')
    const otherTrip = await createTrip(tenant.scope, { title: 'Other' })

    const error = await captureError(() =>
      deleteListCategory(tenant.scope, otherTrip.id, group.id),
    )
    expect(error).toMatchObject({ code: 'NOT_FOUND' })
    expect(await listPackingCategories(tenant.scope, list.id)).toHaveLength(1)
  })
})

describe('adding groups and items', () => {
  let harness: Harness
  let tenant: SeededTenant

  beforeEach(async () => {
    harness = await createHarness({ ddl: 'migrations' })
    tenant = await harness.seedTenant('adding')
  })

  afterEach(() => {
    harness.close()
  })

  async function seedList() {
    const trip = await createTrip(tenant.scope, { title: 'Trip' })
    const list = await createList(tenant.scope, {
      tripId: trip.id,
      name: 'Bag',
    })
    return { trip, list }
  }

  function legacy(
    tripId: string,
    listId: string,
    heading: string,
    position = 0,
  ): void {
    harness.sqlite.exec(
      `insert into packing_items (id, organization_id, trip_id, list_id, name, category, sort_order, is_done, created_at, updated_at)
       values ('legacy-${position}', '${tenant.scope.ctx.organizationId}', '${tripId}', '${listId}', 'Socks', '${heading}', ${position}, 0, 0, 0)`,
    )
  }

  it.each([
    ['an empty name', '   '],
    ['a name over 60 characters', 'x'.repeat(61)],
    ['a name an old heading already has', ' CLOTHES '],
  ])('writes nothing for %s', async (_label, name) => {
    const { trip, list } = await seedList()
    legacy(trip.id, list.id, 'Clothes')
    const before = await listItems(tenant.scope, list.id)

    await expect(
      createListCategory(tenant.scope, trip.id, list.id, name),
    ).rejects.toThrow()

    expect(await listPackingCategories(tenant.scope, list.id)).toEqual([])
    expect(await listItems(tenant.scope, list.id)).toEqual(before)
  })

  it('adopts a heading longer than a typed name may be, unchanged', async () => {
    const { trip, list } = await seedList()
    const heading = 'h'.repeat(120)
    legacy(trip.id, list.id, heading)

    await adoptListCategories(tenant.scope, trip.id, list.id)

    const [group] = await listPackingCategories(tenant.scope, list.id)
    expect(group?.name).toBe(heading)
  })

  it('leaves the rows alone on a second adoption', async () => {
    const { trip, list } = await seedList()
    legacy(trip.id, list.id, 'Clothes')
    await adoptListCategories(tenant.scope, trip.id, list.id)
    const adopted = await listItems(tenant.scope, list.id)
    // An old stamp, so a rewrite inside the same clock tick still shows.
    harness.sqlite.exec('update packing_categories set updated_at = 0')
    const groups = await listPackingCategories(tenant.scope, list.id)

    expect(await adoptListCategories(tenant.scope, trip.id, list.id)).toBe(0)
    expect(await listItems(tenant.scope, list.id)).toEqual(adopted)
    expect(await listPackingCategories(tenant.scope, list.id)).toEqual(groups)
  })

  it('adopts in first-row order, after the groups the list already has', async () => {
    const { trip, list } = await seedList()
    await packingCategoriesRepository.insert(tenant.scope, {
      listId: list.id,
      tripId: trip.id,
      name: 'Documents',
      sortOrder: 5,
    })
    legacy(trip.id, list.id, 'Toiletries')
    legacy(trip.id, list.id, 'Clothes', 1)

    await adoptListCategories(tenant.scope, trip.id, list.id)

    const groups = await listPackingCategories(tenant.scope, list.id)
    expect(groups.map((group) => group.name)).toEqual([
      'Documents',
      'Toiletries',
      'Clothes',
    ])
  })

  it('leaves one group per name after two overlapping adoptions', async () => {
    const { trip, list } = await seedList()
    legacy(trip.id, list.id, 'Clothes')

    await Promise.all([
      adoptListCategories(tenant.scope, trip.id, list.id),
      adoptListCategories(tenant.scope, trip.id, list.id),
    ])

    const groups = await listPackingCategories(tenant.scope, list.id)
    expect(groups.map((group) => group.name)).toEqual(['Clothes'])
    const [item] = await listItems(tenant.scope, list.id)
    expect(item.categoryId).toBe(groups[0]?.id)
  })

  it('accepts the 500th item and refuses the 501st', async () => {
    const { trip, list } = await seedList()
    for (let index = 0; index < 500; index += 1) {
      await createListItem(tenant.scope, trip.id, {
        listId: list.id,
        name: `Item ${index}`,
      })
    }

    const error = await captureError(() =>
      createListItem(tenant.scope, trip.id, { listId: list.id, name: 'Extra' }),
    )
    expect(error).toMatchObject({ code: 'LIST_LIMIT' })
    expect(await listItems(tenant.scope, list.id)).toHaveLength(500)
  })

  it.each(['list', 'trip'])(
    'takes the groups with a deleted %s, on the migrated database',
    async (what) => {
      const { trip, list } = await seedList()
      const group = await createListCategory(
        tenant.scope,
        trip.id,
        list.id,
        'Clothes',
      )
      await createListItem(tenant.scope, trip.id, {
        listId: list.id,
        name: 'Socks',
        categoryId: group.id,
      })

      if (what === 'list') {
        await deleteList(tenant.scope, list.id)
      } else {
        await deleteTrip(tenant.scope, trip.id)
      }

      expect(tableCount(harness, 'packing_categories')).toBe(0)
      expect(tableCount(harness, 'packing_items')).toBe(0)
    },
  )

  it('moves a row into a full list’s group without converting any heading', async () => {
    const { trip, list } = await seedList()
    for (let index = 0; index < 40; index += 1) {
      await packingCategoriesRepository.insert(tenant.scope, {
        listId: list.id,
        tripId: trip.id,
        name: `Group ${index}`,
        sortOrder: index,
      })
    }
    const [target] = await listPackingCategories(tenant.scope, list.id)
    const item = await createListItem(tenant.scope, trip.id, {
      listId: list.id,
      name: 'Socks',
    })
    const legacy = await createListItem(tenant.scope, trip.id, {
      listId: list.id,
      name: 'Hat',
    })
    await packingItemsRepository.requireUpdate(tenant.scope, legacy.id, {
      category: 'Old heading',
    })

    await assignItemToCategory(tenant.scope, trip.id, item.id, target.id)

    expect(await listPackingCategories(tenant.scope, list.id)).toHaveLength(40)
    const rows = await listItems(tenant.scope, list.id)
    expect(rows.map((row) => [row.categoryId, row.category])).toEqual([
      [target.id, target.name],
      [null, 'Old heading'],
    ])

    // "No group" clears the mirrored heading with the group, a legacy one too.
    await assignItemToCategory(tenant.scope, trip.id, legacy.id, null)
    const [, cleared] = await listItems(tenant.scope, list.id)
    expect([cleared.categoryId, cleared.category]).toEqual([null, null])
  })
})

describe('ordering packing groups', () => {
  let harness: Harness
  let tenant: SeededTenant
  let tripId: string
  let listId: string
  let ids: Array<string>

  const names = async () =>
    (await listPackingCategories(tenant.scope, listId)).map(
      (group) => group.name,
    )

  beforeEach(async () => {
    harness = await createHarness({ ddl: 'migrations' })
    tenant = await harness.seedTenant('ordering')
    tripId = (await createTrip(tenant.scope, { title: 'Trip' })).id
    listId = (await createList(tenant.scope, { tripId, name: 'Packing' })).id
    ids = []
    for (const name of ['A', 'B', 'C']) {
      ids.push(
        (await createListCategory(tenant.scope, tripId, listId, name)).id,
      )
    }
  })

  it('takes the array order as the order of the groups', async () => {
    await reorderListCategories(tenant.scope, tripId, listId, [
      ids[2],
      ids[0],
      ids[1],
    ])

    expect(await names()).toEqual(['C', 'A', 'B'])
  })

  it.each([
    ['a missing id', () => ids.slice(1)],
    ['a repeated id', () => [ids[0], ids[0], ids[1]]],
    ['an extra id', () => [...ids, 'unknown']],
    ['a foreign id', () => [ids[0], ids[1], 'unknown']],
  ])('refuses %s and changes nothing', async (_, forged) => {
    const error = await captureError(() =>
      reorderListCategories(tenant.scope, tripId, listId, forged()),
    )

    expect(error).toMatchObject({ name: 'NotFoundError' })
    expect(await names()).toEqual(['A', 'B', 'C'])
  })

  it('refuses a list of another trip', async () => {
    const other = await createTrip(tenant.scope, { title: 'Other' })

    const error = await captureError(() =>
      reorderListCategories(tenant.scope, other.id, listId, ids),
    )

    expect(error).toMatchObject({ name: 'NotFoundError' })
  })

  it('refuses another workspace', async () => {
    const stranger = await harness.seedTenant('stranger')

    const error = await captureError(() =>
      reorderListCategories(stranger.scope, tripId, listId, ids),
    )

    expect(error).toMatchObject({ name: 'NotFoundError' })
    expect(await names()).toEqual(['A', 'B', 'C'])
  })

  it('writes the order in one batch: a failure halfway leaves it as it was', async () => {
    harness.sqlite.exec(
      `create trigger stop_halfway before update on packing_categories
       when old.name = 'A' begin select raise(abort, 'halfway'); end`,
    )

    // 'C' is written first, so a loop of single writes would leave it moved.
    await captureError(() =>
      reorderListCategories(tenant.scope, tripId, listId, [
        ids[2],
        ids[0],
        ids[1],
      ]),
    )

    expect(await names()).toEqual(['A', 'B', 'C'])
  })
})
