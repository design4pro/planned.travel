/**
 * Session-less archive-retention discovery (SPEC §5/§6, ADR 0055): organisation and trip ids only,
 * cutoff-filtered, bounded, read-only. The sole production caller is queue/trip-retention.ts, which
 * reads and writes everything else through a TenantScope. This module never reaches repositories.
 */
import { and, asc, eq, exists, isNotNull, isNull, lt } from 'drizzle-orm'

import { member } from '#/server/db/auth-schema'
import { tripMembers, trips } from '#/server/db/schema'
import {
  tripArchiveCutoff,
  tripDeletionCutoff,
} from '#/server/db/trip-retention'
import type { Database } from '#/server/db/types'

export interface TripRetentionCandidate {
  readonly organizationId: string
  readonly tripId: string
}

const columns = { organizationId: trips.organizationId, tripId: trips.id }

/**
 * Trips archived long enough to be told, oldest first. A trip with nobody left in the workspace to
 * tell is left out: nothing is deleted without a notice, and it must not fill the batch forever.
 */
export async function listTripsDueDeletionNotice(
  db: Database,
  now: Date,
  limit: number,
): Promise<Array<TripRetentionCandidate>> {
  return db
    .select(columns)
    .from(trips)
    .where(
      and(
        eq(trips.isArchived, true),
        isNull(trips.deletedAt),
        lt(trips.archivedAt, tripArchiveCutoff(now)),
        exists(
          db
            .select({ id: tripMembers.id })
            .from(tripMembers)
            .innerJoin(
              member,
              and(
                eq(member.userId, tripMembers.userId),
                eq(member.organizationId, tripMembers.organizationId),
              ),
            )
            .where(
              and(
                eq(tripMembers.tripId, trips.id),
                eq(tripMembers.organizationId, trips.organizationId),
              ),
            ),
        ),
      ),
    )
    .orderBy(asc(trips.archivedAt), asc(trips.id))
    .limit(limit)
}

/** Trips whose notice period has run out, oldest notice first. */
export async function listTripsDueDeletion(
  db: Database,
  now: Date,
  limit: number,
): Promise<Array<TripRetentionCandidate>> {
  return db
    .select(columns)
    .from(trips)
    .where(
      and(
        eq(trips.isArchived, true),
        isNotNull(trips.deletedAt),
        lt(trips.deletedAt, tripDeletionCutoff(now)),
      ),
    )
    .orderBy(asc(trips.deletedAt), asc(trips.id))
    .limit(limit)
}
