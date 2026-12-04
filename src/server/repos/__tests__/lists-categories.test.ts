/**
 * Reading packing groups (category records), at the repository seam.
 *
 * Reads are SELECT-only: a group list never writes, so the legacy string headings on items stay
 * untouched until adoption (Phase 2 invariant I3). Ordering is by sort order then id, and a
 * workspace never sees another workspace's groups.
 */

import { beforeEach, describe, expect, it } from 'vitest'

import {
  createList,
  listItems,
  listPackingCategories,
  packingCategoriesRepository,
} from '../lists'
import { createTrip } from '../trips'
import { createHarness } from './harness'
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
