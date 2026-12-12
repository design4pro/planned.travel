/**
 * Seeding a packing list from the starter set (Phase 5), at the repository seam: the groups and the
 * rows land in one batch on an empty packing list and nowhere else.
 */

import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { MAX_CATEGORIES_PER_LIST, MAX_ITEMS_PER_LIST } from '#/lib/lists/limits'
import {
  createList,
  createListCategory,
  createListItem,
  listItems,
  listPackingCategories,
  seedStarterCategories,
} from '../lists'
import { NotFoundError, RepositoryError } from '../context'
import { createTrip } from '../trips'
import { captureError, createHarness } from './harness'
import type { Harness, SeededTenant } from './harness'

const SET = [
  { name: 'Documents', items: ['Passport', 'Insurance', 'Tickets', 'Cards'] },
  { name: 'Clothing', items: ['T-shirts', 'Socks', 'Jacket', 'Shoes'] },
  { name: 'Toiletries', items: ['Brush', 'Shampoo', 'Deodorant', 'Sunscreen'] },
  { name: 'Tech', items: ['Charger', 'Power bank', 'Adapter', 'Headphones'] },
  { name: 'Health', items: ['Pills', 'First aid', 'Painkillers', 'Sanitiser'] },
].map((entry) => ({
  name: entry.name,
  items: entry.items.map((name) => ({ name, quantity: 1 })),
}))

describe('seeding the starter set', () => {
  let harness: Harness
  let tenant: SeededTenant

  beforeEach(async () => {
    harness = await createHarness({ ddl: 'migrations' })
    tenant = await harness.seedTenant('starter')
  })

  afterEach(() => {
    harness.close()
  })

  async function emptyList(kind: 'packing' | 'todo' = 'packing') {
    const trip = await createTrip(tenant.scope, { title: 'Trip' })
    const list = await createList(tenant.scope, {
      tripId: trip.id,
      name: 'Pack',
      kind,
    })
    return { trip, list }
  }

  it('creates five groups and twenty unticked rows on their groups', async () => {
    const { trip, list } = await emptyList()

    const result = await seedStarterCategories(
      tenant.scope,
      trip.id,
      list.id,
      SET,
    )

    expect(result).toEqual({ categories: 5, items: 20 })
    const groups = await listPackingCategories(tenant.scope, list.id)
    expect(groups.map((group) => group.name)).toEqual(SET.map((s) => s.name))
    expect(groups.map((group) => group.sortOrder)).toEqual([0, 1, 2, 3, 4])
    const items = await listItems(tenant.scope, list.id)
    expect(items).toHaveLength(20)
    for (const item of items) {
      expect(item.isDone).toBe(false)
      expect(item.quantity).toBe(1)
      const group = groups.find((entry) => entry.id === item.categoryId)
      expect(group?.name).toBe(item.category)
    }
    expect(new Set(items.map((item) => item.sortOrder)).size).toBe(20)
  })

  it('refuses a list that is not a packing list, writing nothing', async () => {
    const { trip, list } = await emptyList('todo')

    const error = await captureError(() =>
      seedStarterCategories(tenant.scope, trip.id, list.id, SET),
    )

    expect(error).toBeInstanceOf(RepositoryError)
    expect(await listPackingCategories(tenant.scope, list.id)).toEqual([])
    expect(await listItems(tenant.scope, list.id)).toEqual([])
  })

  it('refuses a list that already has a group', async () => {
    const { trip, list } = await emptyList()
    await createListCategory(tenant.scope, trip.id, list.id, 'Mine')

    const error = await captureError(() =>
      seedStarterCategories(tenant.scope, trip.id, list.id, SET),
    )

    expect(error).toBeInstanceOf(RepositoryError)
    expect(await listPackingCategories(tenant.scope, list.id)).toHaveLength(1)
    expect(await listItems(tenant.scope, list.id)).toEqual([])
  })

  it('refuses a list that already has an item', async () => {
    const { trip, list } = await emptyList()
    await createListItem(tenant.scope, trip.id, { listId: list.id, name: 'X' })

    const error = await captureError(() =>
      seedStarterCategories(tenant.scope, trip.id, list.id, SET),
    )

    expect(error).toBeInstanceOf(RepositoryError)
    expect(await listPackingCategories(tenant.scope, list.id)).toEqual([])
    expect(await listItems(tenant.scope, list.id)).toHaveLength(1)
  })

  it('does nothing the second time', async () => {
    const { trip, list } = await emptyList()
    await seedStarterCategories(tenant.scope, trip.id, list.id, SET)

    const error = await captureError(() =>
      seedStarterCategories(tenant.scope, trip.id, list.id, SET),
    )

    expect(error).toBeInstanceOf(RepositoryError)
    expect(await listPackingCategories(tenant.scope, list.id)).toHaveLength(5)
    expect(await listItems(tenant.scope, list.id)).toHaveLength(20)
  })

  it('checks both ceilings before it writes', async () => {
    const { trip, list } = await emptyList()
    const tooManyGroups = Array.from(
      { length: MAX_CATEGORIES_PER_LIST + 1 },
      (_, index) => ({ name: `G${index}`, items: [] }),
    )
    const tooManyItems = [
      {
        name: 'Big',
        items: Array.from({ length: MAX_ITEMS_PER_LIST + 1 }, (_, index) => ({
          name: `I${index}`,
          quantity: 1,
        })),
      },
    ]

    for (const groups of [tooManyGroups, tooManyItems]) {
      const error = await captureError(() =>
        seedStarterCategories(tenant.scope, trip.id, list.id, groups),
      )
      expect(error).toBeInstanceOf(RepositoryError)
    }
    expect(await listPackingCategories(tenant.scope, list.id)).toEqual([])
    expect(await listItems(tenant.scope, list.id)).toEqual([])
  })

  it('refuses duplicate group names before writing', async () => {
    const { trip, list } = await emptyList()

    const error = await captureError(() =>
      seedStarterCategories(tenant.scope, trip.id, list.id, [
        { name: 'Tech', items: [] },
        { name: ' tech ', items: [] },
      ]),
    )

    expect(error).toBeInstanceOf(RepositoryError)
    expect(await listPackingCategories(tenant.scope, list.id)).toEqual([])
  })

  it('refuses a list of another trip and a list of another workspace', async () => {
    const { list } = await emptyList()
    const otherTrip = await createTrip(tenant.scope, { title: 'Other' })
    const intruder = await harness.seedTenant('intruder')
    const foreignTrip = await createTrip(intruder.scope, { title: 'Theirs' })

    expect(
      await captureError(() =>
        seedStarterCategories(tenant.scope, otherTrip.id, list.id, SET),
      ),
    ).toBeInstanceOf(NotFoundError)
    expect(
      await captureError(() =>
        seedStarterCategories(intruder.scope, foreignTrip.id, list.id, SET),
      ),
    ).toBeInstanceOf(NotFoundError)
    expect(await listPackingCategories(tenant.scope, list.id)).toEqual([])
    expect(await listItems(tenant.scope, list.id)).toEqual([])
  })
})
