/**
 * The trip roles a screen offers, and who may invite somebody to the workspace.
 *
 * The dialog never offers `owner` as a starting role. That is an interface rule only: the server's
 * authority is that the caller owns the trip, so `addTripMemberFn` accepts all three.
 *
 * Framework-free, with type-only imports from `src/server`, so screens and server functions can
 * both read it.
 */
import type { MessageKey } from '#/lib/i18n'
import type { OrganizationRole } from '#/server/db/auth-schema'
import type { TripRole } from '#/server/repos'

/** Every trip role, in the order a select offers them: most able first. */
export const TRIP_ROLES: ReadonlyArray<TripRole> = ['owner', 'editor', 'viewer']

/** A role somebody can be **started** with on a trip: its creator is the owner already. */
export type StartingRole = Exclude<TripRole, 'owner'>

export const STARTING_ROLES: ReadonlyArray<StartingRole> = TRIP_ROLES.filter(
  (role): role is StartingRole => role !== 'owner',
)

export const TRIP_ROLE_COPY = {
  owner: 'trips.people.role.owner',
  editor: 'trips.people.role.editor',
  viewer: 'trips.people.role.viewer',
} as const satisfies Record<TripRole, MessageKey>

/** Whether this workspace role may send a workspace invitation, and administer the workspace. */
export function canInviteToWorkspace(role: OrganizationRole): boolean {
  switch (role) {
    case 'owner':
    case 'admin':
      return true
    case 'member':
      return false
    default: {
      // A new workspace role stops compiling here until somebody decides what it may do.
      const unhandled: never = role
      void unhandled
      return false
    }
  }
}
