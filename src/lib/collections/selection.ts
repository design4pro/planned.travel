/**
 * The selection of saved places a collection screen acts on together: an id set over the places the
 * screen has loaded, never larger than the most one bulk call may name. Pure, so the screen and its
 * tests share one definition of "toggle", "prune" and "at the cap".
 */

import { MAX_BULK_PLACES } from './bulk'

/** A selection is a list of distinct ids in the order they were chosen. */
export type Selection = ReadonlyArray<string>

export const EMPTY_SELECTION: Selection = []

/** Whether no further place can be chosen. */
export function atCap(selection: Selection, cap = MAX_BULK_PLACES): boolean {
  return selection.length >= cap
}

/** Adds `id`, removes it when it is there, and ignores an addition past the cap. */
export function toggle(
  selection: Selection,
  id: string,
  cap = MAX_BULK_PLACES,
): Selection {
  if (selection.includes(id)) {
    return selection.filter((chosen) => chosen !== id)
  }
  if (atCap(selection, cap)) {
    return selection
  }
  return [...selection, id]
}

/**
 * Keeps what is still visible. Returns the same array when nothing changes, so a state setter fed
 * the result does not re-render.
 */
export function prune(
  selection: Selection,
  visibleIds: ReadonlyArray<string>,
): Selection {
  if (selection.length === 0) {
    return selection
  }
  const visible = new Set(visibleIds)
  const kept = selection.filter((id) => visible.has(id))
  return kept.length === selection.length ? selection : kept
}

/** Drops the ids that no longer exist, for instance after a removal. */
export function without(
  selection: Selection,
  removed: ReadonlyArray<string>,
): Selection {
  if (removed.length === 0) {
    return selection
  }
  const gone = new Set(removed)
  const kept = selection.filter((id) => !gone.has(id))
  return kept.length === selection.length ? selection : kept
}

/** What a destructive action may touch: the rows that are both selected and visible. */
export function actionable(
  selection: Selection,
  visibleIds: ReadonlyArray<string>,
): Array<string> {
  return [...prune(selection, visibleIds)]
}
