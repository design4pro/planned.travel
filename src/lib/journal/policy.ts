/**
 * Who may change a journal. Pure, so the repository guard and the loaders' `canManage` hint are one
 * rule and cannot disagree. Every journal-level change is the owner's alone; a workspace role grants
 * no override.
 */
export function canManageJourney(
  journey: { readonly ownerUserId: string },
  userId: string,
): boolean {
  return journey.ownerUserId === userId
}
