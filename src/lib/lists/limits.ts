/**
 * The ceilings and naming rules of packing groups (spec invariant I4), shared by the repository that
 * enforces them and the board that says why a control stops. Pure: no server and no JSX.
 */

export const MAX_CATEGORIES_PER_LIST = 40
export const MAX_ITEMS_PER_LIST = 500
/** The most items one tick request may name. */
export const MAX_TICK_IDS = 200

/** The longest name a traveller may give a group. */
export const GROUP_NAME_MAX = 60
/** An adopted or templated heading is kept as it is, up to what the old column allowed. */
export const HEADING_NAME_MAX = 200

/** Whether `recordGroups` plus the legacy headings still to adopt stay within the ceiling. */
export function canAdoptHeadings(
  recordGroups: number,
  legacyHeadings: number,
): boolean {
  return recordGroups + legacyHeadings <= MAX_CATEGORIES_PER_LIST
}

/** Whether one more group fits, counting legacy headings that would be adopted alongside it. */
export function canAddGroup(
  recordGroups: number,
  legacyHeadings: number,
): boolean {
  return recordGroups + legacyHeadings + 1 <= MAX_CATEGORIES_PER_LIST
}

/** A stored heading string as a heading: trimmed, or `null` when there is nothing in it. */
export function headingName(value: string | null | undefined): string | null {
  const heading = value?.trim() ?? ''
  return heading.length === 0 ? null : heading
}

/** Folds a name as SQLite's `lower()` does (ASCII only), so both sides call the same names equal. */
export function foldGroupName(name: string): string {
  return name.trim().replace(/[A-Z]/g, (letter) => letter.toLowerCase())
}
