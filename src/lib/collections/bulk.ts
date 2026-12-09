/**
 * The ceilings on a bulk write into collections. Shared by the repository, the boundary schemas and
 * the dialogs, so what a control offers is exactly what the server accepts.
 *
 * A saved place binds one parameter per column, so 100 inserted rows are 34 statements of one batch
 * (D1 refuses a statement with more than 100 bound parameters): that, and the batch being one
 * transaction, is why a bulk write is capped at 100 rows.
 */

/** Rows one bulk call may write or name. */
export const MAX_BULK_PLACES = 100

/** Collections one copy may target. */
export const MAX_COPY_TARGETS = 10

/** Rows one copy may insert: `ids x targets`. */
export const MAX_COPY_ROWS = 100

/** How many collections a copy of `placeCount` places may name: the smaller of the two ceilings. */
export function maxCopyTargets(placeCount: number): number {
  if (placeCount <= 0) {
    return MAX_COPY_TARGETS
  }
  return Math.max(
    0,
    Math.min(MAX_COPY_TARGETS, Math.floor(MAX_COPY_ROWS / placeCount)),
  )
}
