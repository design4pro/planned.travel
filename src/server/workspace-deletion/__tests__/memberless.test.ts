/** A memberless workspace, from the operator's list to the end of the shared deletion driver. */
import { eq } from 'drizzle-orm'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { invitation, member, organization } from '#/server/db/auth-schema'
import {
  newId,
  platformAuditLog,
  subscriptions,
  workspaceDeletions,
} from '#/server/db/schema'
import { createHarness } from '#/server/repos/__tests__/harness'
import { createTrip, requireTrip } from '#/server/repos/trips'
import {
  admitMemberlessWorkspaceDeletion,
  listMemberlessWorkspaces,
} from '#/server/catalog/memberless-workspaces'
import type { MemberlessDeletionRefusal } from '#/server/catalog/memberless-workspaces'
import { createLogger, createMemorySink } from '#/server/observability/logger'
import { createWorkspaceDeletionRuntime } from '../runtime'
import type { Harness, SeededTenant } from '#/server/repos/__tests__/harness'
import type { TaskBindings } from '#/server/queue/types'

let h: Harness
let clock: number
let objects: Set<string>
let rooms: Array<string>

beforeEach(async () => {
  h = await createHarness({ ddl: 'migrations' })
  clock = Date.now()
  objects = new Set()
  rooms = []
})
afterEach(() => h.close())

async function memberless(label: string): Promise<SeededTenant> {
  const tenant = await h.seedTenant(label)
  await h.db
    .delete(member)
    .where(eq(member.organizationId, tenant.organizationId))
  return tenant
}

function subscribe(
  organizationId: string,
  values: Partial<typeof subscriptions.$inferInsert> = {},
) {
  return h.db
    .insert(subscriptions)
    .values({ organizationId, plan: 'free', status: 'active', ...values })
}

async function invite(organizationId: string, expiresAt: Date) {
  const inviter = await h.seedTenant(`inviter-${newId()}`)
  await h.db.insert(invitation).values({
    id: newId(),
    organizationId,
    email: 'invitee@example.test',
    status: 'pending',
    inviterId: inviter.ownerUserId,
    expiresAt,
    createdAt: new Date(clock),
  })
}

async function admit(organizationId: string) {
  const operator = await h.seedTenant(`ops-${newId()}`)
  const admission = await admitMemberlessWorkspaceDeletion(
    h.db,
    {
      organizationId,
      operatorUserId: operator.ownerUserId,
      operatorRole: 'admin',
      requestRef: 'TICKET-7',
      objects: 1,
    },
    new Date(clock),
  )
  return { admission, operatorUserId: operator.ownerUserId }
}

const ledgerRows = () => h.db.select().from(workspaceDeletions)
const auditRows = () => h.db.select().from(platformAuditLog)

function runtime() {
  const env: TaskBindings = {
    DB: {} as D1Database,
    POLAR_ACCESS_TOKEN: 'test-token',
    POLAR_SERVER: 'sandbox',
    KV: {
      get: async () => null,
      put: async () => undefined,
      delete: async () => undefined,
      list: async () => ({ keys: [], list_complete: true }),
    },
    FILES: {
      get: async () => null,
      put: async () => undefined,
      head: async () => null,
      delete: async (keys) => {
        for (const key of [keys].flat()) objects.delete(key)
      },
      list: async (options) => ({
        objects: [...objects]
          .filter((key) => key.startsWith(options?.prefix ?? ''))
          .map((key) => ({ key, size: 1, uploaded: new Date(clock) })),
        truncated: false,
      }),
    } as TaskBindings['FILES'],
    TASKS: { send: async () => undefined, sendBatch: async () => undefined },
    TRIP_ROOM: {
      idFromName: (id) => {
        rooms.push(id)
        return {} as DurableObjectId
      },
      get: () => ({ fetch: async () => new Response(null) }),
    },
  }
  return createWorkspaceDeletionRuntime(h.db, env, {
    now: () => new Date(clock),
    logger: createLogger({ level: 'error', sink: createMemorySink() }),
    send: async () =>
      Response.json({
        items: [],
        pagination: { total_count: 0, max_page: 0 },
      }),
  })
}

async function drive(deletionId: string) {
  const driver = runtime()
  for (let step = 0; step < 10; step += 1) {
    if ((await driver.advance(deletionId)) === 'terminal') return
    clock += 900_001
  }
}

describe('the memberless list', () => {
  it('holds only workspaces with no member, and only the four fields', async () => {
    await h.seedTenant('with-one')
    const crowded = await h.seedTenant('with-two')
    await crowded.addUser('second')
    const empty = await memberless('empty')
    await subscribe(empty.organizationId, {
      providerSubscriptionId: 'sub_secret',
      providerCustomerId: 'cus_secret',
      status: 'canceled',
      plan: 'pro',
    })

    const page = await listMemberlessWorkspaces(h.db)

    expect(page).toEqual({
      workspaces: [
        {
          organizationId: empty.organizationId,
          createdAt: expect.any(Number),
          plan: 'pro',
          status: 'canceled',
        },
      ],
      nextCursor: null,
    })
  })

  it('pages by keyset without losing or repeating a workspace', async () => {
    const ids = []
    for (const label of ['a', 'b', 'c'])
      ids.push((await memberless(label)).organizationId)

    const first = await listMemberlessWorkspaces(h.db, null, 2)
    const second = await listMemberlessWorkspaces(h.db, first.nextCursor, 2)

    expect(
      [...first.workspaces, ...second.workspaces]
        .map((row) => row.organizationId)
        .sort(),
    ).toEqual(ids.sort())
    expect(second.nextCursor).toBeNull()
  })
})

const refusals: Array<[MemberlessDeletionRefusal, () => Promise<string>]> = [
  [
    'has-members',
    async () => {
      const seeded: SeededTenant = await h.seedTenant('one')
      return seeded.organizationId
    },
  ],
  [
    'pending-invitation',
    async () => {
      const seeded: SeededTenant = await memberless('invited')
      await invite(seeded.organizationId, new Date(clock + 60_000))
      return seeded.organizationId
    },
  ],
  ['not-found', async () => 'missing_workspace'],
]

describe('admission', () => {
  it.each(refusals)(
    'refuses with %s and writes nothing',
    async (reason, setup) => {
      const { admission } = await admit(await setup())

      expect(admission).toEqual({ ok: false, reason })
      expect(await ledgerRows()).toEqual([])
      expect(await auditRows()).toEqual([])
    },
  )

  it.each(['trialing', 'active', 'past_due', 'paused'] as const)(
    'refuses a live paid subscription that is %s',
    async (status) => {
      const { organizationId } = await memberless('paid')
      await subscribe(organizationId, {
        plan: 'pro',
        status,
        providerSubscriptionId: 'sub_1',
      })

      const { admission } = await admit(organizationId)

      expect(admission).toEqual({ ok: false, reason: 'live-subscription' })
      expect(await ledgerRows()).toEqual([])
    },
  )

  it('lets a free row and an expired invitation through', async () => {
    const { organizationId } = await memberless('free')
    await subscribe(organizationId)
    await invite(organizationId, new Date(clock - 1))

    expect((await admit(organizationId)).admission).toMatchObject({ ok: true })
  })

  it('returns the recorded row when asked again', async () => {
    const { organizationId } = await memberless('again')

    const first = (await admit(organizationId)).admission
    const second = (await admit(organizationId)).admission

    expect(second).toEqual(first)
    expect(await ledgerRows()).toHaveLength(1)
  })
})

describe('the driver', () => {
  it('deletes workspace A, audits it once, and leaves workspace B alone', async () => {
    const a = await h.seedTenant('alpha')
    const b = await h.seedTenant('beta')
    const doomed = await createTrip(a.scope, { title: 'Secret title' })
    const kept = await createTrip(b.scope, { title: 'Kept trip' })
    await h.db.delete(member).where(eq(member.organizationId, a.organizationId))
    await subscribe(b.organizationId)
    objects.add(`trips/${a.organizationId}/${doomed.id}/file`)
    objects.add(`trips/${b.organizationId}/${kept.id}/file`)

    const { admission, operatorUserId } = await admit(a.organizationId)
    if (!admission.ok) throw new Error(admission.reason)
    await drive(admission.deletionId)

    const left = await h.db.select({ id: organization.id }).from(organization)
    expect(left.map((row) => row.id)).not.toContain(a.organizationId)
    expect((await requireTrip(b.scope, kept.id)).id).toBe(kept.id)
    expect([...objects]).toEqual([`trips/${b.organizationId}/${kept.id}/file`])
    expect(rooms).toContain(doomed.id)
    expect(rooms).not.toContain(kept.id)
    expect(await h.db.select().from(subscriptions)).toHaveLength(1)

    const audit = await auditRows()
    expect(audit).toHaveLength(1)
    expect(audit[0]).toMatchObject({
      action: 'platform.workspace.deleted',
      entityType: 'workspace',
      entityId: a.organizationId,
      actorUserId: operatorUserId,
      actorRole: 'admin',
    })
    const changes = JSON.stringify(audit[0]?.changes)
    expect(changes).toContain('TICKET-7')
    expect(changes).toContain('"trips":1')
    expect(changes).toContain('"objects":1')
    expect(changes).toContain('workspaceCreatedAt')
    expect(changes).not.toMatch(/Secret title|Workspace alpha|@/)
    expect((await ledgerRows())[0]?.state).toBe('done')
  })

  it('refuses at run time when an invitation is pending, and keeps the workspace', async () => {
    const { organizationId } = await memberless('late-invite')
    const { admission } = await admit(organizationId)
    if (!admission.ok) throw new Error(admission.reason)
    await invite(organizationId, new Date(clock + 3_600_000))

    await runtime().advance(admission.deletionId)

    expect((await ledgerRows())[0]?.state).toBe('refused')
    expect((await listMemberlessWorkspaces(h.db)).workspaces).toHaveLength(1)
    expect((await auditRows()).map((row) => row.action)).toEqual([
      'platform.workspace.deletion_refused',
    ])
  })

  it('keeps the workspace when a member appears before the delete', async () => {
    const tenant = await memberless('joined')
    const { admission } = await admit(tenant.organizationId)
    if (!admission.ok) throw new Error(admission.reason)
    await tenant.addUser('late')

    await runtime().advance(admission.deletionId)

    expect((await ledgerRows())[0]?.state).toBe('refused')
    expect(
      await h.db
        .select()
        .from(organization)
        .where(eq(organization.id, tenant.organizationId)),
    ).toHaveLength(1)
  })

  it('never completes without its audit row', async () => {
    const { organizationId } = await memberless('unaudited')
    const { admission } = await admit(organizationId)
    if (!admission.ok) throw new Error(admission.reason)
    const driver = runtime()
    await driver.advance(admission.deletionId)
    await driver.advance(admission.deletionId)
    await h.db.run(
      "create trigger no_audit before insert on platform_audit_log begin select raise(abort, 'no'); end" as never,
    )

    await expect(driver.advance(admission.deletionId)).rejects.toThrow()

    expect((await ledgerRows())[0]?.state).toBe('rows_deleted')
  })
})
