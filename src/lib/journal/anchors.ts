/**
 * An anchor is a journal entry that stands for a place copied from a trip. Pure, so the counts, the
 * import and the screens agree on what one is and which day it takes.
 */

/** The entry type that makes an entry an anchor. */
export const ANCHOR_ENTRY_TYPE = 'place'

export function isAnchor(entry: { readonly type: string }): boolean {
  return entry.type === ANCHOR_ENTRY_TYPE
}

/** The first of: an assigned day's date, the trip's start, the journal's start, the import day. */
export function anchorDate(known: {
  readonly assignedDates: ReadonlyArray<string | null>
  readonly tripStartDate: string | null
  readonly journalStartedOn: string | null
  readonly today: string
}): string {
  const earliest = known.assignedDates
    .filter((date) => date !== null)
    .sort()
    .at(0)
  return (
    earliest ?? known.tripStartDate ?? known.journalStartedOn ?? known.today
  )
}

/** The order anchors are written in, so a journal reads the same however they arrived. */
export function inAnchorOrder<
  T extends {
    readonly date: string
    readonly sortOrder: number
    readonly id: string
  },
>(places: ReadonlyArray<T>): Array<T> {
  return [...places].sort(
    (a, b) =>
      a.date.localeCompare(b.date) ||
      a.sortOrder - b.sortOrder ||
      a.id.localeCompare(b.id),
  )
}
