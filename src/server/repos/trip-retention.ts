/**
 * The tenant-scoped half of archive retention (issue #813). Neither function asserts a trip role:
 * the caller is the weekly cron, which has no session. Every statement instead repeats the retention
 * predicate, so a trip restored while the job runs is left alone.
 */
import { eq, exists, isNull, lt } from 'drizzle-orm'

import { journeys, trips } from '#/server/db/schema'
import {
  tripArchiveCutoff,
  tripDeletionCutoff,
} from '#/server/db/trip-retention'
import { allOf, tenantFilter } from './base'
import { runBatch } from './batch'
import { listTripStorageKeys } from './files'
import { retainTripStorage } from './storage-admission'
import { tripMemberUserIds, tripsRepository } from './trips'
import type { TenantScope } from './base'
import type { Trip } from '#/server/db/types'

function awaitingNotice(tripId: string, now: Date) {
  return allOf(
    eq(trips.id, tripId),
    eq(trips.isArchived, true),
    isNull(trips.deletedAt),
    lt(trips.archivedAt, tripArchiveCutoff(now)),
  )
}

function noticeExpired(tripId: string, now: Date) {
  return allOf(
    eq(trips.id, tripId),
    eq(trips.isArchived, true),
    lt(trips.deletedAt, tripDeletionCutoff(now)),
  )
}

/** The trip, if it is still archived long enough and has not been told yet. */
export async function findTripAwaitingDeletionNotice(
  scope: TenantScope,
  tripId: string,
  now: Date,
): Promise<Trip | null> {
  return tripsRepository.findOne(scope, awaitingNotice(tripId, now))
}

/** Starts the notice period. Restoring the trip clears it. */
export async function scheduleTripDeletion(
  scope: TenantScope,
  tripId: string,
  now: Date,
): Promise<void> {
  await scope.db
    .update(trips)
    .set({ deletedAt: now })
    .where(tenantFilter(scope, trips, awaitingNotice(tripId, now)))
}

export interface ExpiredTripRemoval {
  readonly trip: Trip
  readonly storageKeys: ReadonlyArray<string>
  readonly memberIds: ReadonlyArray<string>
}

/**
 * Deletes a trip whose notice period has run out, and answers what the caller has to clean up
 * outside D1. `null` when the trip is gone or no longer due. A journey written about it is marked in
 * the same batch, as `deleteTrip` does (ADR 0034).
 */
export async function deleteExpiredTrip(
  scope: TenantScope,
  tripId: string,
  now: Date,
): Promise<ExpiredTripRemoval | null> {
  const expired = noticeExpired(tripId, now)
  const trip = await tripsRepository.findOne(scope, expired)
  if (trip === null) return null
  const [fileKeys, memberIds] = await Promise.all([
    listTripStorageKeys(scope, tripId),
    tripMemberUserIds(scope, tripId),
  ])
  await retainTripStorage(scope, tripId)
  const stillExpired = scope.db
    .select({ id: trips.id })
    .from(trips)
    .where(tenantFilter(scope, trips, expired))
  await runBatch(scope, [
    scope.db
      .update(journeys)
      .set({ tripDeletedAt: now })
      .where(
        tenantFilter(
          scope,
          journeys,
          allOf(eq(journeys.tripId, tripId), exists(stillExpired)),
        ),
      ),
    scope.db.delete(trips).where(tenantFilter(scope, trips, expired)),
  ])
  if ((await tripsRepository.findById(scope, tripId)) !== null) return null
  const storageKeys = [...fileKeys, trip.coverImageKey ?? ''].filter(
    (key) => key !== '',
  )
  return { trip, storageKeys: [...new Set(storageKeys)], memberIds }
}
