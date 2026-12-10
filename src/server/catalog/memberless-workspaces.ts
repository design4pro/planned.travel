/**
 * Memberless workspaces: the ones a console account deletion left with nobody who can read them.
 *
 * A named cross-tenant exception (docs/SPEC.md §5/§6). It reaches tenant tables by organization id
 * only, never through the tenant layer, and what it hands back is closed: an id, a creation date and
 * the subscription plan and status. No name, person, address, content, count or provider id.
 */
import { and, asc, eq, gt, notExists, or, sql } from 'drizzle-orm'
import { z } from 'zod'
import { invitation, member, organization } from '#/server/db/auth-schema'
import {
  newId,
  subscriptions,
  tripFiles,
  trips,
  workspaceDeletions as ledger,
} from '#/server/db/schema'
import { planIdFromRow } from '#/server/billing/limits'
import { WORKSPACE_DELETION_BLOCKING_STATUSES } from '#/server/billing/workspace-deletion-rule'
import type { Database } from '#/server/db/types'

export const MEMBERLESS_WORKSPACE_PAGE_SIZE = 25

export const memberlessWorkspaceCursor = z.strictObject({
  createdAt: z.number().int(),
  organizationId: z.string().min(1).max(64),
})
export type MemberlessWorkspaceCursor = z.infer<
  typeof memberlessWorkspaceCursor
>

export interface MemberlessWorkspace {
  readonly organizationId: string
  readonly createdAt: number
  /** `null` when the workspace has no subscription row. */
  readonly plan: string | null
  readonly status: string | null
}

const hasNoMember = (db: Database) =>
  notExists(
    db
      .select({ present: sql`1` })
      .from(member)
      .where(eq(member.organizationId, organization.id)),
  )

/** One keyset page, oldest first. */
export async function listMemberlessWorkspaces(
  db: Database,
  cursor: MemberlessWorkspaceCursor | null = null,
  limit = MEMBERLESS_WORKSPACE_PAGE_SIZE,
): Promise<{
  workspaces: Array<MemberlessWorkspace>
  nextCursor: MemberlessWorkspaceCursor | null
}> {
  const after = cursor
    ? or(
        gt(organization.createdAt, new Date(cursor.createdAt)),
        and(
          eq(organization.createdAt, new Date(cursor.createdAt)),
          gt(organization.id, cursor.organizationId),
        ),
      )
    : undefined
  const rows = await db
    .select({
      organizationId: organization.id,
      createdAt: organization.createdAt,
      plan: subscriptions.plan,
      status: subscriptions.status,
    })
    .from(organization)
    .leftJoin(subscriptions, eq(subscriptions.organizationId, organization.id))
    .where(and(hasNoMember(db), after))
    .orderBy(asc(organization.createdAt), asc(organization.id))
    .limit(limit + 1)
  const workspaces = rows.slice(0, limit).map((row) => ({
    organizationId: row.organizationId,
    createdAt: row.createdAt.getTime(),
    plan: row.plan,
    status: row.status,
  }))
  const last = workspaces.at(-1)
  return {
    workspaces,
    nextCursor:
      rows.length > limit && last
        ? { createdAt: last.createdAt, organizationId: last.organizationId }
        : null,
  }
}

const pendingInvitation = (organizationId: string, now: Date) =>
  sql`exists (select 1 from ${invitation} where ${invitation.organizationId} = ${organizationId}
    and ${invitation.status} = 'pending' and ${invitation.expiresAt} > ${now.getTime()})`

const livePaidSubscription = (organizationId: string) =>
  sql`exists (select 1 from ${subscriptions} where ${subscriptions.organizationId} = ${organizationId}
    and ${subscriptions.providerSubscriptionId} is not null and ${subscriptions.cancelAtPeriodEnd} = 0
    and ${subscriptions.status} in (${sql.join(
      WORKSPACE_DELETION_BLOCKING_STATUSES.map((status) => sql`${status}`),
      sql`, `,
    )}))`

const anyMember = (organizationId: string) =>
  sql`exists (select 1 from ${member} where ${member.organizationId} = ${organizationId})`

export async function hasPendingInvitation(
  db: Database,
  organizationId: string,
  now: Date,
): Promise<boolean> {
  const rows = await db
    .select({ id: invitation.id })
    .from(invitation)
    .where(
      and(
        eq(invitation.organizationId, organizationId),
        eq(invitation.status, 'pending'),
        gt(invitation.expiresAt, now),
      ),
    )
    .limit(1)
  return rows.length !== 0
}

export type MemberlessDeletionRefusal =
  | 'not-found'
  | 'has-members'
  | 'pending-invitation'
  | 'live-subscription'
  | 'already-deleting'

export type MemberlessDeletionAdmission =
  | { readonly ok: true; readonly deletionId: string }
  | { readonly ok: false; readonly reason: MemberlessDeletionRefusal }

/**
 * Records an operator's deletion of a memberless workspace in the deletion ledger. Every condition
 * sits inside the one `INSERT`, so a refusal writes nothing and there is no gap between the check
 * and the write; the row then fences new members and invitations. Asking again for a workspace whose
 * deletion is already recorded returns the same row, which is how a failed run is started again.
 */
export async function admitMemberlessWorkspaceDeletion(
  db: Database,
  input: {
    organizationId: string
    operatorUserId: string
    operatorRole: string | null
    requestRef: string
    /** Stored objects found under the workspace's prefixes, for the audit row. */
    objects: number
  },
  now = new Date(),
): Promise<MemberlessDeletionAdmission> {
  const id = input.organizationId
  const count = (table: typeof trips | typeof tripFiles) =>
    sql`(select count(*) from ${table} where ${table.organizationId} = ${id})`
  // The sold plan as it stood when the deletion was asked for. It only describes the audit row.
  const [billing] = await db
    .select({
      plan: subscriptions.plan,
      seats: subscriptions.seats,
      providerProductId: subscriptions.providerProductId,
    })
    .from(subscriptions)
    .where(eq(subscriptions.organizationId, id))
    .limit(1)
  // json_patch drops the keys whose value is null, which the snapshot schema requires.
  const snapshot = sql`json_patch('{}', json_object(
    'plan', ${billing ? planIdFromRow(billing) : 'free'},
    'subscriptionStatus', (select ${subscriptions.status} from ${subscriptions} where ${subscriptions.organizationId} = ${id}),
    'trips', ${count(trips)},
    'fileRows', ${count(tripFiles)},
    'workspaceCreatedAt', (select ${organization.createdAt} from ${organization} where ${organization.id} = ${id}),
    'objects', cast(${input.objects} as integer),
    'operatorRole', ${input.operatorRole}))`

  await db.run(sql`insert into ${ledger}
    (id, organization_id, requested_by, initiator, state, attempts, snapshot, request_ref, requested_at, updated_at)
    select ${newId()}, ${id}, ${input.operatorUserId}, 'owner', 'requested', 0, ${snapshot},
      ${input.requestRef}, ${now.getTime()}, ${now.getTime()}
    where exists (select 1 from ${organization} where ${organization.id} = ${id})
      and not ${anyMember(id)}
      and not ${pendingInvitation(id, now)}
      and not ${livePaidSubscription(id)}
    on conflict do nothing`)

  const [live] = await db
    .select({ id: ledger.id, requestRef: ledger.requestRef })
    .from(ledger)
    .where(
      and(eq(ledger.organizationId, id), sql`${ledger.state} <> 'refused'`),
    )
    .limit(1)

  // The diagnosis reads only; the insert above has already decided.
  const [found] = await db
    .select({
      members: sql<number>`${anyMember(id)}`,
      invited: sql<number>`${pendingInvitation(id, now)}`,
      paid: sql<number>`${livePaidSubscription(id)}`,
    })
    .from(organization)
    .where(eq(organization.id, id))
    .limit(1)
  if (!found) return { ok: false, reason: 'not-found' }
  if (found.members) return { ok: false, reason: 'has-members' }
  if (found.invited) return { ok: false, reason: 'pending-invitation' }
  if (found.paid) return { ok: false, reason: 'live-subscription' }
  if (!live || live.requestRef === null)
    return { ok: false, reason: 'already-deleting' }
  return { ok: true, deletionId: live.id }
}
