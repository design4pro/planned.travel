/**
 * Archive retention, a job of the weekly cron (issue #813, ADR 0055).
 *
 * A trip archived twelve months ago has its members told it will be deleted; thirty days later it is
 * deleted unless somebody restored it. The notice is sent *before* the trip is marked, so a run that
 * dies between the two repeats the notice next week rather than deleting a trip nobody heard about.
 * The email half repeats under the same envelope id and is dropped by the consumer.
 *
 * Failures isolate per trip, as in the reminder sweep.
 */
import {
  listTripsDueDeletion,
  listTripsDueDeletionNotice,
} from '#/server/catalog/trip-retention'
import { TRIP_DELETION_NOTICE_DAYS } from '#/server/db/trip-retention'
import { settleTripAccessChange } from '#/server/fns/-lib/trip-access-change'
import { dispatch } from '#/server/notifications/dispatch'
import { serializeError } from '#/server/observability'
import { createScope } from '#/server/repos/base'
import {
  deleteExpiredTrip,
  findTripAwaitingDeletionNotice,
  scheduleTripDeletion,
} from '#/server/repos/trip-retention'
import { enqueueTask } from './jobs'
import { tripPurgeTaskId } from './handlers/trip-purge'
import { affectedStatYears, enqueueTravelStats } from './travel-stats-fanout'
import { scopeForTrip } from './trip-scope'
import { MAX_PURGE_KEYS } from './types'
import type { TripRetentionCandidate } from '#/server/catalog/trip-retention'
import type { Database } from '#/server/db/types'
import type { Logger } from '#/server/observability'
import type { TaskBindings } from './types'

export const TRIP_DELETION_EVENT_KIND = 'trip.deletion_due'

/** No user row or member identity: the delete runs as the system, never as a person. */
export const TRIP_RETENTION_USER_ID = 'system:trip-retention'

/**
 * Trips per run, for each of the two halves. Small because the weekly invocation shares one D1 query
 * budget with its sibling jobs; what is left over is picked up the following week.
 */
export const TRIP_RETENTION_BATCH_SIZE = 10

type Settle = typeof settleTripAccessChange

async function sendNotice(
  db: Database,
  env: TaskBindings,
  logger: Logger,
  due: TripRetentionCandidate,
  now: Date,
): Promise<boolean> {
  const scope = await scopeForTrip(db, due)
  if (scope === null) return false
  const trip = await findTripAwaitingDeletionNotice(scope, due.tripId, now)
  if (trip === null || trip.archivedAt === null) return false

  const params = { tripTitle: trip.title, days: TRIP_DELETION_NOTICE_DAYS }
  await dispatch(
    scope,
    {
      kind: TRIP_DELETION_EVENT_KIND,
      tripId: trip.id,
      entityType: 'trip',
      // Keyed by the archive instant, so a trip restored and archived again is told again.
      entityId: `${trip.id}:${trip.archivedAt.getTime()}`,
      scope: 'trip',
      type: 'info',
      titleParams: params,
      bodyParams: params,
      actionUrl: `/trips/${trip.id}`,
    },
    { queue: env.TASKS, logger, appUrl: env.APP_URL, now: () => now.getTime() },
  )
  await scheduleTripDeletion(scope, trip.id, now)
  return true
}

async function removeTrip(
  db: Database,
  env: TaskBindings,
  logger: Logger,
  due: TripRetentionCandidate,
  now: Date,
  settle: Settle,
): Promise<boolean> {
  const scope = createScope(db, {
    organizationId: due.organizationId,
    userId: TRIP_RETENTION_USER_ID,
    role: 'member',
    impersonatedBy: null,
  })
  const removal = await deleteExpiredTrip(scope, due.tripId, now)
  if (removal === null) return false
  const { trip, storageKeys, memberIds } = removal

  // The rows are gone, so nothing below may fail the delete. Objects a lost purge message leaves
  // behind are collected by the weekly orphan upload retention.
  try {
    for (let start = 0; start < storageKeys.length; start += MAX_PURGE_KEYS) {
      await enqueueTask(env.TASKS, {
        kind: 'trip-purge',
        orgId: due.organizationId,
        id: tripPurgeTaskId(trip.id, start / MAX_PURGE_KEYS),
        payload: { keys: storageKeys.slice(start, start + MAX_PURGE_KEYS) },
      })
    }
    await enqueueTravelStats(
      scope,
      trip.id,
      affectedStatYears(trip.startDate),
      memberIds,
    )
    await settle(scope, { kind: 'trip-deleted', trip })
  } catch (cause) {
    logger.warn('an expired trip was deleted but not fully cleaned up', {
      tripId: trip.id,
      organizationId: due.organizationId,
      ...serializeError(cause),
    })
  }
  return true
}

export async function sweepArchivedTrips(
  db: Database,
  env: TaskBindings,
  logger: Logger,
  scheduledTime: number,
  options: { readonly settle?: Settle } = {},
) {
  const now = new Date(scheduledTime)
  const settle = options.settle ?? settleTripAccessChange
  let notified = 0
  let deleted = 0
  let failed = 0

  async function each(
    candidates: ReadonlyArray<TripRetentionCandidate>,
    run: (candidate: TripRetentionCandidate) => Promise<boolean>,
  ): Promise<number> {
    let done = 0
    for (const candidate of candidates) {
      try {
        if (await run(candidate)) done += 1
      } catch (cause) {
        failed += 1
        logger.warn('archive retention failed for one trip', {
          ...candidate,
          ...serializeError(cause),
        })
      }
    }
    return done
  }

  deleted = await each(
    await listTripsDueDeletion(db, now, TRIP_RETENTION_BATCH_SIZE),
    (due) => removeTrip(db, env, logger, due, now, settle),
  )
  notified = await each(
    await listTripsDueDeletionNotice(db, now, TRIP_RETENTION_BATCH_SIZE),
    (due) => sendNotice(db, env, logger, due, now),
  )

  const result = { notified, deleted, failed }
  logger.info('archived trip retention', result)
  return result
}
