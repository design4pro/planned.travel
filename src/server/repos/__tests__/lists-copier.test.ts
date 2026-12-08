/**
 * The packing trip copier, through the trip-copier registry it is registered with.
 *
 * Built from the migrations rather than the schema: `packing_items.category_id` is `NO ACTION` as
 * deployed, so a clearing pass that only works with `set null` would pass on the other database.
 *
 * The cross-workspace cases are asserted in `tenant-isolation.test.ts`.
 */

import { beforeEach, describe, expect, it } from 'vitest'

import { LIST_KINDS } from '#/server/db/schema'
import { MAX_CATEGORIES_PER_LIST, MAX_ITEMS_PER_LIST } from '#/lib/lists/limits'
import {
  applyTemplateToTrip,
  createList,
  createListCategory,
  createListItem,
  createTemplate,
  listItems,
  listPackingCategories,
  listTripLists,
  packingCategoryMembersRepository,
  packingItemsRepository,
  setListItemDone,
} from '../lists'
import { copyTripContents, createTrip, startTripCopy } from '../trips'
import { createHarness } from './harness'
import type { Harness, SeededTenant } from './harness'

const LIST_TABLES = ['packing_lists', 'packing_categories', 'packing_items']

describe('copying a trip’s lists', () => {
  let harness: Harness
  let tenant: SeededTenant
  let sourceId: string

  beforeEach(async () => {
    harness = await createHarness({ ddl: 'migrations' })
    tenant = await harness.seedTenant('copier')
    sourceId = (await createTrip(tenant.scope, { title: 'Source' })).id
  })

  const startCopy = () =>
    startTripCopy(tenant.scope, sourceId, { title: 'Copy' })

  const copy = (targetId: string) =>
    copyTripContents(tenant.scope, sourceId, targetId)

  /** A packing list with one group, one grouped item, one legacy item and one loose item. */
  async function seedPackingList(tripId: string) {
    const list = await createList(tenant.scope, {
      tripId,
      name: 'Suitcase',
      colour: '#336699',
      icon: 'luggage',
      ownerUserId: tenant.ownerUserId,
      weightLimitGrams: 23_000,
      sortOrder: 3,
    })
    const group = await createListCategory(
      tenant.scope,
      tripId,
      list.id,
      'Clothes',
    )
    const shirt = await createListItem(tenant.scope, tripId, {
      listId: list.id,
      name: 'Shirt',
      categoryId: group.id,
      description: 'The blue one',
      quantity: 4,
      weightGrams: 200,
      assignedTo: tenant.ownerUserId,
      dueDate: '2026-05-01',
      priority: 'high',
    })
    await setListItemDone(tenant.scope, shirt.id, true)
    await packingItemsRepository.insert(tenant.scope, {
      tripId,
      listId: list.id,
      name: 'Charger',
      category: 'Electronics',
      sortOrder: 1,
    })
    await createListItem(tenant.scope, tripId, {
      listId: list.id,
      name: 'Passport',
    })
    await packingCategoryMembersRepository.insert(tenant.scope, {
      categoryId: group.id,
      userId: tenant.ownerUserId,
    })
    return { list, group }
  }

  function rowsOfTrip(tripId: string) {
    return LIST_TABLES.map((table) =>
      harness.sqlite
        .prepare(`select * from ${table} where trip_id = ? order by id`)
        .all(tripId),
    ).concat([
      harness.sqlite
        .prepare('select * from packing_category_members order by id')
        .all(),
    ])
  }

  it('copies each list with its groups and items under new ids', async () => {
    const source = await seedPackingList(sourceId)
    const targetId = await startCopy()

    const result = await copy(targetId)

    const [list] = await listTripLists(tenant.scope, targetId)
    expect(list).toMatchObject({
      name: 'Suitcase',
      kind: 'packing',
      colour: '#336699',
      icon: 'luggage',
      weightLimitGrams: 23_000,
      sortOrder: 3,
    })
    expect(list?.id).not.toBe(source.list.id)

    const groups = await listPackingCategories(tenant.scope, list!.id)
    expect(groups).toMatchObject([{ name: 'Clothes', tripId: targetId }])
    expect(groups[0]?.id).not.toBe(source.group.id)

    const items = await listItems(tenant.scope, list!.id)
    const byName = new Map(items.map((item) => [item.name, item]))
    expect(items).toHaveLength(3)
    expect(items.every((item) => item.tripId === targetId)).toBe(true)
    expect(byName.get('Shirt')).toMatchObject({
      categoryId: groups[0]?.id,
      category: 'Clothes',
      description: 'The blue one',
      quantity: 4,
      weightGrams: 200,
      dueDate: '2026-05-01',
      priority: 'high',
    })
    expect(byName.get('Charger')).toMatchObject({
      categoryId: null,
      category: 'Electronics',
      sortOrder: 1,
    })
    expect(byName.get('Passport')).toMatchObject({
      categoryId: null,
      category: null,
    })
    expect(result.extras).toContainEqual({ name: 'packing', rows: 5 })
  })

  it('copies every kind but to-do', async () => {
    for (const kind of LIST_KINDS) {
      await createList(tenant.scope, { tripId: sourceId, name: kind, kind })
    }
    const targetId = await startCopy()

    await copy(targetId)

    const copied = await listTripLists(tenant.scope, targetId)
    expect(copied.map((list) => list.kind).sort()).toEqual(
      LIST_KINDS.filter((kind) => kind !== 'todo').sort(),
    )
  })

  it('keeps the order of lists that share a sort order', async () => {
    for (let index = 0; index < 8; index += 1) {
      await createList(tenant.scope, { tripId: sourceId, name: `L${index}` })
    }
    const targetId = await startCopy()

    await copy(targetId)

    const names = async (tripId: string) =>
      (await listTripLists(tenant.scope, tripId)).map((list) => list.name)
    expect(await names(targetId)).toEqual(await names(sourceId))
  })

  it('unticks every item and carries no person across', async () => {
    await seedPackingList(sourceId)
    const targetId = await startCopy()

    await copy(targetId)

    const [list] = await listTripLists(tenant.scope, targetId)
    expect(list?.ownerUserId).toBeNull()
    for (const item of await listItems(tenant.scope, list!.id)) {
      expect(item).toMatchObject({
        isDone: false,
        doneAt: null,
        assignedTo: null,
      })
    }
    // The one row left is the source group's own.
    expect(await packingCategoryMembersRepository.count(tenant.scope)).toBe(1)
  })

  it('leaves one set of lists when delivered twice, and the source untouched', async () => {
    await seedPackingList(sourceId)
    const before = rowsOfTrip(sourceId)
    const targetId = await startCopy()

    await copy(targetId)
    await copy(targetId)

    const [lists, groups, items] = rowsOfTrip(targetId)
    expect([lists?.length, groups?.length, items?.length]).toEqual([1, 1, 3])
    expect(rowsOfTrip(sourceId)).toEqual(before)
  })

  it('neither copies a to-do list nor removes the target’s own', async () => {
    const todo = await createList(tenant.scope, {
      tripId: sourceId,
      name: 'Source chores',
      kind: 'todo',
    })
    await createListItem(tenant.scope, sourceId, {
      listId: todo.id,
      name: 'Water the plants',
    })
    const targetId = await startCopy()
    const kept = await createList(tenant.scope, {
      tripId: targetId,
      name: 'Target chores',
      kind: 'todo',
    })
    await createListItem(tenant.scope, targetId, {
      listId: kept.id,
      name: 'Feed the cat',
    })

    await copy(targetId)

    expect(
      (await listTripLists(tenant.scope, targetId)).map((list) => list.id),
    ).toEqual([kept.id])
    expect(
      (await listItems(tenant.scope, kept.id)).map((item) => item.name),
    ).toEqual(['Feed the cat'])
  })

  /** A list at both ceilings. */
  async function seedFullLists(count: number) {
    const template = await createTemplate(tenant.scope, {
      name: 'Full',
      items: Array.from({ length: MAX_ITEMS_PER_LIST }, (_, index) => ({
        name: `Item ${index}`,
        category: `Group ${index % MAX_CATEGORIES_PER_LIST}`,
      })),
    })
    for (let index = 0; index < count; index += 1) {
      await applyTemplateToTrip(tenant.scope, {
        templateId: template.id,
        tripId: sourceId,
      })
    }
  }

  const statementsOnListTables = (from: number) =>
    harness.statements
      .slice(from)
      .filter((statement) => /"packing_/.test(statement)).length

  it('copies a full list in at most 120 statements', async () => {
    await seedFullLists(1)
    const targetId = await startCopy()
    const from = harness.statements.length

    await copy(targetId)

    expect(statementsOnListTables(from)).toBeLessThanOrEqual(120)
    expect(
      await packingItemsRepository.count(tenant.scope),
    ).toBeGreaterThanOrEqual(2 * MAX_ITEMS_PER_LIST)
  })

  it('copies ten full lists whole, one batch per list', async () => {
    await seedFullLists(10)
    const targetId = await startCopy()
    const from = harness.statements.length

    await copy(targetId)

    // 3 reads, 1 clearing delete and one batch of 105 per list. D1 counts a batch as one query
    // against the per-invocation allowance, so this is 14 of them.
    expect(statementsOnListTables(from)).toBe(1_054)
    const copied = rowsOfTrip(targetId)[2]
    expect(copied).toHaveLength(10 * MAX_ITEMS_PER_LIST)
    expect(copied?.every((row) => row.category_id !== null)).toBe(true)
  })
})
