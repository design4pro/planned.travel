/** Per-list ceilings for packing groups (spec invariant I4). Checked in JS, so concurrent creates may overshoot by one. */
export const MAX_CATEGORIES_PER_LIST = 40

/** Whether `count` groups plus the legacy headings still to adopt stay within the ceiling. */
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
