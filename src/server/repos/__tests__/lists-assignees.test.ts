/**
 * Who a packing group is for, at the repository seam on the in-memory SQLite harness.
 *
 * Covers: replace-in-one-batch returning only the added ids, whole-call rejection of any id that is
 * not a member of the group's trip, de-duplication, the 50 cap, the trip compared before the
 * membership is read, and reads that show current members only.
 */

import { beforeEach, describe, expect, it } from 'vitest'

import {
  CATEGORY_ASSIGNEES_MAX,
  createList,
  createListCategory,
  listCategoryAssignees,
  packingCategoryMembersRepository,
  setCategoryAssignees,
} from '../lists'
import { NotFoundError, RepositoryError } from '../context'
import { addTripMember, createTrip, removeTripMember } from '../trips'
import { captureError, createHarness } from './harness'
import type { Harness, SeededTenant } from './harness'

describe('who a packing group is for', () => {
  let harness: Harness
  let tenant: SeededTenant
  let tripId: string
  let categoryId: string
  let jonas: string
  let mika: string
  let outsider: string
  let mikaMemberId: string

  beforeEach(async () => {
    harness = await createHarness({ ddl: 'migrations' })
    tenant = await harness.seedTenant('assignees')
    jonas = await tenant.addUser('Jonas')
    mika = await tenant.addUser('Mika')
    outsider = await tenant.addUser('Outsider')
    const trip = await createTrip(tenant.scope, { title: 'Trip' })
    tripId = trip.id
    await addTripMember(tenant.scope, {
      tripId,
      userId: jonas,
      role: 'editor',
    })
    mikaMemberId = (
      await addTripMember(tenant.scope, {
        tripId,
        userId: mika,
        role: 'viewer',
      })
    ).id
    const list = await createList(tenant.scope, { tripId, name: 'Packing' })
    categoryId = (
      await createListCategory(tenant.scope, tripId, list.id, 'Toiletries')
    ).id
  })

  it('returns only the ids that were added, and stores the whole set', async () => {
    expect(
      await setCategoryAssignees(tenant.scope, tripId, categoryId, [jonas]),
    ).toEqual([jonas])
    expect(
      await setCategoryAssignees(tenant.scope, tripId, categoryId, [
        jonas,
        mika,
      ]),
    ).toEqual([mika])
    const stored = await listCategoryAssignees(tenant.scope, tripId)
    expect([...(stored.get(categoryId) ?? [])].sort()).toEqual(
      [jonas, mika].sort(),
    )
  })

  it('replaces: a person left out is removed and added again later', async () => {
    await setCategoryAssignees(tenant.scope, tripId, categoryId, [jonas, mika])
    expect(
      await setCategoryAssignees(tenant.scope, tripId, categoryId, [mika]),
    ).toEqual([])
    expect(
      (await listCategoryAssignees(tenant.scope, tripId)).get(categoryId),
    ).toEqual([mika])
    expect(
      await setCategoryAssignees(tenant.scope, tripId, categoryId, [
        mika,
        jonas,
      ]),
    ).toEqual([jonas])
  })

  it('clears with an empty set', async () => {
    await setCategoryAssignees(tenant.scope, tripId, categoryId, [jonas])
    expect(
      await setCategoryAssignees(tenant.scope, tripId, categoryId, []),
    ).toEqual([])
    expect(
      (await listCategoryAssignees(tenant.scope, tripId)).get(categoryId),
    ).toBeUndefined()
  })

  it('de-duplicates', async () => {
    expect(
      await setCategoryAssignees(tenant.scope, tripId, categoryId, [
        jonas,
        jonas,
        mika,
        jonas,
      ]),
    ).toEqual([jonas, mika])
    expect(await packingCategoryMembersRepository.count(tenant.scope)).toBe(2)
  })

  it('rejects the whole call when any id is not a member of the trip, storing nothing', async () => {
    await setCategoryAssignees(tenant.scope, tripId, categoryId, [jonas])
    const error = await captureError(() =>
      setCategoryAssignees(tenant.scope, tripId, categoryId, [mika, outsider]),
    )
    expect(error).toBeInstanceOf(RepositoryError)
    expect((error as RepositoryError).code).toBe('INVALID')
    expect(
      (await listCategoryAssignees(tenant.scope, tripId)).get(categoryId),
    ).toEqual([jonas])
  })

  it('answers an id that does not exist exactly as one that exists elsewhere', async () => {
    const missing = await captureError(() =>
      setCategoryAssignees(tenant.scope, tripId, categoryId, ['no-such-user']),
    )
    const elsewhere = await captureError(() =>
      setCategoryAssignees(tenant.scope, tripId, categoryId, [outsider]),
    )
    expect((missing as Error).message).toBe((elsewhere as Error).message)
  })

  it('refuses more than the cap', async () => {
    const ids = Array.from({ length: CATEGORY_ASSIGNEES_MAX + 1 }, (_, i) =>
      i === 0 ? jonas : `user-${i}`,
    )
    const error = await captureError(() =>
      setCategoryAssignees(tenant.scope, tripId, categoryId, ids),
    )
    expect(error).toBeInstanceOf(RepositoryError)
  })

  it('refuses a group of another trip before it reads the membership', async () => {
    const other = await createTrip(tenant.scope, { title: 'Other' })
    const error = await captureError(() =>
      setCategoryAssignees(tenant.scope, other.id, categoryId, [outsider]),
    )
    expect(error).toBeInstanceOf(NotFoundError)
  })

  it('shows current members only, and a stale row returns on rejoin', async () => {
    await setCategoryAssignees(tenant.scope, tripId, categoryId, [jonas, mika])
    await removeTripMember(tenant.scope, mikaMemberId)
    expect(
      (await listCategoryAssignees(tenant.scope, tripId)).get(categoryId),
    ).toEqual([jonas])
    await addTripMember(tenant.scope, { tripId, userId: mika, role: 'viewer' })
    expect(
      [
        ...((await listCategoryAssignees(tenant.scope, tripId)).get(
          categoryId,
        ) ?? []),
      ].sort(),
    ).toEqual([jonas, mika].sort())
  })
})
