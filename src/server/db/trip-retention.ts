/**
 * How long an archived trip is kept (issue #813). Shared by the cross-tenant discovery read and the
 * tenant-scoped repository, so both answer from one rule.
 */

/** Calendar months after archiving before the trip's members are told it will be deleted. */
export const TRIP_ARCHIVE_RETENTION_MONTHS = 12

/** Days between that notice and the delete. Restoring the trip in between keeps it. */
export const TRIP_DELETION_NOTICE_DAYS = 30

/** A trip archived before this instant is due its notice. */
export function tripArchiveCutoff(now: Date): Date {
  const cutoff = new Date(now.getTime())
  cutoff.setUTCMonth(cutoff.getUTCMonth() - TRIP_ARCHIVE_RETENTION_MONTHS)
  return cutoff
}

/** A trip whose notice went out before this instant is due its delete. */
export function tripDeletionCutoff(now: Date): Date {
  return new Date(now.getTime() - TRIP_DELETION_NOTICE_DAYS * 86_400_000)
}
