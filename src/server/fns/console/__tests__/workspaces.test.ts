/**
 * The memberless-workspace functions with the real permission guard and the real database behind
 * them. Only the request-bound half of `openConsoleCall` is replaced.
 */
import { eq } from 'drizzle-orm'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { requirePermission } from '#/server/auth/guard'
import { member } from '#/server/db/auth-schema'
import { subscriptions, workspaceDeletions } from '#/server/db/schema'
import { createLogger, createMemorySink } from '#/server/observability'
import { createHarness } from '#/server/repos/__tests__/harness'
import type { AuthSession } from '#/server/auth/tenant'
import type { PlatformPermissionRequest } from '#/server/auth/access'
import type { Harness, SeededTenant } from '#/server/repos/__tests__/harness'
import type { ConsoleCall } from '../context'
import type * as ConsoleContext from '../context'

const shared = vi.hoisted(
  (): {
    db: unknown
    activated: boolean
    sent: Array<unknown>
    user: { role: string; banned: boolean; impersonatedBy: string | null }
    userId: string
  } => ({
    db: null,
    activated: true,
    sent: [],
    user: { role: 'admin', banned: false, impersonatedBy: null },
    userId: 'usr_ops',
  }),
)

function session(): AuthSession {
  return {
    user: {
      id: shared.userId,
      email: 'ops@planned.travel',
      name: 'Ops',
      emailVerified: true,
      image: null,
      twoFactorEnabled: true,
      role: shared.user.role,
      banned: shared.user.banned,
      banReason: null,
      banExpires: null,
    },
    session: {
      id: 'ses_1',
      token: 'tok_1',
      userId: shared.userId,
      activeOrganizationId: null,
      expiresAt: new Date('2027-01-01T00:00:00.000Z'),
      impersonatedBy: shared.user.impersonatedBy,
    },
  }
}

vi.mock('../bindings', () => ({
  platformDb: () => shared.db,
  workspaceDeletionBindings: () => ({
    activated: shared.activated,
    tasks: {
      send: async (message: unknown) => {
        shared.sent.push(message)
      },
    },
    files: { list: async () => ({ objects: [], truncated: false }) },
  }),
}))

vi.mock('../context', async (importOriginal) => ({
  ...(await importOriginal<typeof ConsoleContext>()),
  openConsoleCall: async (
    permission: PlatformPermissionRequest,
  ): Promise<ConsoleCall> => {
    const current = session()
    requirePermission(current, permission)
    return {
      session: current,
      actor: {
        userId: shared.userId,
        actorKind: 'human',
        role: shared.user.role,
        tokenId: null,
      },
      headers: new Headers(),
      ip: null,
      userAgent: null,
      logger: createLogger({ level: 'error', sink: createMemorySink() }),
    }
  },
}))

const { deleteMemberlessWorkspace, readMemberlessWorkspaces } =
  await import('../workspaces')

let h: Harness
let target: SeededTenant

beforeEach(async () => {
  h = await createHarness({ ddl: 'migrations' })
  const operator = await h.seedTenant('operator')
  target = await h.seedTenant('left-behind')
  await h.db
    .delete(member)
    .where(eq(member.organizationId, target.organizationId))
  shared.db = h.db
  shared.userId = operator.ownerUserId
  shared.activated = true
  shared.sent.length = 0
  shared.user = { role: 'admin', banned: false, impersonatedBy: null }
})
afterEach(() => h.close())

const input = (patch: Record<string, string> = {}) => ({
  organizationId: target.organizationId,
  confirmOrganizationId: target.organizationId,
  requestRef: 'TICKET-7',
  ...patch,
})

const ledger = () => h.db.select().from(workspaceDeletions)

describe('who may call', () => {
  it.each([
    ['curator', { role: 'curator', banned: false, impersonatedBy: null }],
    ['user', { role: 'user', banned: false, impersonatedBy: null }],
    ['banned admin', { role: 'admin', banned: true, impersonatedBy: null }],
    [
      'impersonated admin',
      { role: 'admin', banned: false, impersonatedBy: 'usr_other' },
    ],
  ])('refuses a %s on both functions', async (_label, user) => {
    shared.user = user
    await expect(
      readMemberlessWorkspaces({ cursor: null }),
    ).rejects.toMatchObject({ name: 'AuthRequirementError' })
    await expect(deleteMemberlessWorkspace(input())).rejects.toMatchObject({
      name: 'AuthRequirementError',
    })
    expect(await ledger()).toEqual([])
    expect(shared.sent).toEqual([])
  })

  it('lets an admin list', async () => {
    const page = await readMemberlessWorkspaces({ cursor: null })
    expect(page.workspaces.map((row) => row.organizationId)).toEqual([
      target.organizationId,
    ])
  })
})

describe('deleting', () => {
  it('records the request and sends it to the shared driver', async () => {
    const { deletionId } = await deleteMemberlessWorkspace(input())
    expect(await ledger()).toMatchObject([
      { id: deletionId, requestRef: 'TICKET-7', requestedBy: shared.userId },
    ])
    expect(shared.sent).toMatchObject([
      { kind: 'workspace-deletion', payload: { deletionId } },
    ])
  })

  it.each([
    ['a retyped id that differs', { confirmOrganizationId: 'org_other' }],
    ['an empty reference', { requestRef: '  ' }],
    ['a reference over 280 characters', { requestRef: 'x'.repeat(281) }],
    ['an address as the reference', { requestRef: 'jo@example.test' }],
  ])('rejects %s and writes nothing', async (_label, patch) => {
    await expect(deleteMemberlessWorkspace(input(patch))).rejects.toThrow()
    expect(await ledger()).toEqual([])
    expect(shared.sent).toEqual([])
  })

  it('refuses while the release latch is closed', async () => {
    shared.activated = false
    await expect(deleteMemberlessWorkspace(input())).rejects.toMatchObject({
      code: 'workspace-deletion-inactive',
    })
    expect(await ledger()).toEqual([])
    expect(shared.sent).toEqual([])
  })

  it('names the workspace when a paid subscription refuses it', async () => {
    await h.db.insert(subscriptions).values({
      organizationId: target.organizationId,
      plan: 'pro',
      status: 'active',
      providerSubscriptionId: 'sub_live',
    })
    await expect(deleteMemberlessWorkspace(input())).rejects.toMatchObject({
      code: 'workspace-live-subscription',
      message: expect.stringContaining(target.organizationId),
    })
    expect(await ledger()).toEqual([])
    expect(shared.sent).toEqual([])
  })
})
