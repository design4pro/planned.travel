import type { PlaceStatus } from './status-copy'

/** The selection, less ids that are not labels of this collection and repeats of one. */
export function selectedLabelIds(
  labelIds: ReadonlyArray<string> | undefined,
  knownLabelIds: ReadonlyArray<string>,
): Array<string> {
  return knownLabelIds.filter((id) => labelIds?.includes(id))
}

/** A place matches **any** selected label and the selected status; no selection narrows nothing. */
export function matchesFilter(
  place: {
    readonly status: PlaceStatus
    readonly labelIds: ReadonlyArray<string>
  },
  filter: {
    readonly status?: PlaceStatus
    readonly labelIds?: ReadonlyArray<string>
  },
  knownLabelIds: ReadonlyArray<string>,
): boolean {
  if (filter.status !== undefined && place.status !== filter.status)
    return false
  const selected = selectedLabelIds(filter.labelIds, knownLabelIds)
  return (
    selected.length === 0 || selected.some((id) => place.labelIds.includes(id))
  )
}
