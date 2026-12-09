/**
 * The saved-place count and its quota, in a module that imports no repository.
 *
 * A saved place is a saved place, wherever it lives: a row of `places` (in a trip) or a row of
 * `collection_places` (in a collection) counts once against the workspace's one `places` ceiling.
 * It reads the two tables directly so `places.ts` and `collections.ts` can both import it without a
 * cycle, and so the figure the quota enforces and the one the admin meter shows are one function.
 */

import { count } from 'drizzle-orm'
import { collectionPlaces, places } from '#/server/db/schema'
import { assertQuota, tenantFilter } from './base'
import type { TenantScope, TenantTable } from './base'

async function rowsOf(scope: TenantScope, table: TenantTable): Promise<number> {
  const rows = await scope.db
    .select({ value: count() })
    .from(table)
    .where(tenantFilter(scope, table))
  return rows[0]?.value ?? 0
}

/** Every place the workspace holds, in trips and in collections, whoever may read it. */
export async function countSavedPlaces(scope: TenantScope): Promise<number> {
  const [inTrips, inCollections] = await Promise.all([
    rowsOf(scope, places),
    rowsOf(scope, collectionPlaces),
  ])
  return inTrips + inCollections
}

/**
 * Refuses a write that would take the workspace past its `places` ceiling. Call it once per write,
 * before the write, with the number of rows that will really be inserted.
 */
export async function assertSavedPlaceQuota(
  scope: TenantScope,
  additional: number,
): Promise<void> {
  await assertQuota(scope, 'places', await countSavedPlaces(scope), additional)
}
