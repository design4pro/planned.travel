/**
 * The tenant scope a cron's notice about one trip runs under. The reminder sweep and archive
 * retention both use it.
 */
import { isOrganizationRole } from '#/server/auth/tenant'
import { createScope, getMembership, listTripMembers } from '#/server/repos'
import type { Database } from '#/server/db/types'
import type { TenantScope } from '#/server/repos'

/**
 * The user a probe read acts as before a real member is known.
 *
 * The one fabricated value in this path, and what bounds it is that both reads made through the
 * probe — `listTripMembers` and `getMembership` — are `tenantFilter()`-bound on `organization_id`
 * and compare no user id at all, so the probe can see exactly the rows the organization already
 * owns and nothing that depends on who is asking. The scope every subsequent read runs under is
 * built from a member the probe found, at the role that member actually holds. It is never used to
 * write.
 */
const PROBE_USER_ID = 'system'

/**
 * The tenant scope one trip's notice runs under, or `null` when nobody can receive it.
 *
 * Owner first, then any member, because a reminder should be attributed to the person who owns the
 * trip when there is one — and because "any member" is the only honest fallback for a trip whose
 * owner has since left the workspace. `getMembership` is the least-privilege read there is: a
 * tenant-filtered `findOne` that asserts no role, so the probe can only ever see the row that
 * decides the real one. A trip member with no workspace membership is skipped rather than trusted.
 */
export async function scopeForTrip(
  db: Database,
  due: { readonly tripId: string; readonly organizationId: string },
): Promise<TenantScope | null> {
  const probe = createScope(db, {
    userId: PROBE_USER_ID,
    organizationId: due.organizationId,
    role: 'member',
    impersonatedBy: null,
  })

  const members = await listTripMembers(probe, due.tripId)
  const candidates = [
    ...members.filter((row) => row.role === 'owner'),
    ...members.filter((row) => row.role !== 'owner'),
  ]

  for (const candidate of candidates) {
    const membership = await getMembership(probe, candidate.userId)
    if (membership === null) continue
    return createScope(db, {
      userId: candidate.userId,
      organizationId: due.organizationId,
      // An unrecognised value in the column resolves to the least privilege, never to
      // "unset, therefore permissive".
      role: isOrganizationRole(membership.role) ? membership.role : 'member',
      impersonatedBy: null,
    })
  }
  return null
}
