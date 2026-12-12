/**
 * An anchor is a journal entry that stands for a place copied from a trip. Pure, so the counts, the
 * import and the screens agree on what one is and which day it takes.
 */

/** The entry type that makes an entry an anchor. */
export const ANCHOR_ENTRY_TYPE = 'place'

export function isAnchor(entry: { readonly type: string }): boolean {
  return entry.type === ANCHOR_ENTRY_TYPE
}

/**
 * A placeholder is an anchor nothing is written on: no text, photograph, mood, time or title of
 * its own (the import's title is the place's name). Every writer may fill it, it counts as a place,
 * and a written anchor counts as an entry until deleting it empties it again (#2148).
 */
export function isPlaceholder(
  entry: {
    readonly type: string
    readonly title: string | null
    readonly locationName: string | null
    readonly body: string | null
    readonly moodId: string | null
    readonly entryTime: string | null
  },
  photoCount: number,
): boolean {
  return (
    isAnchor(entry) &&
    photoCount === 0 &&
    !entry.body &&
    !entry.moodId &&
    !entry.entryTime &&
    (!entry.title || entry.title === entry.locationName)
  )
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
