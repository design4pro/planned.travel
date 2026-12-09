import { assertWorkspaceNotDeleting } from '#/server/catalog/workspace-deletions'
import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { admin, twoFactor } from 'better-auth/plugins'
import { drizzle } from 'drizzle-orm/d1'
import { nanoid } from 'nanoid'
import {
  PLATFORM_ACTIONS,
  PLATFORM_SYSTEM_ACTOR,
  appendPlatformAudit,
} from '#/server/catalog/audit'
import { authSchema } from '#/server/db/auth-schema'
import { readPlatformRole } from '#/server/fns/console/adapter-reads'
import { createLogger } from '#/server/observability'
import { accountIssuerField, stampAccountIssuer } from './account-issuer'
import { resolvePlatformRole } from './access'
import { DISABLED_PATHS, adminOptions } from './admin-options'
import { authDb, authRepositoryDb } from './db'
import { organizationWithAtomicInvitations } from './organization-invitations'
import { queueAuthEmail } from './email'
import { INVITATION_TTL_SECONDS } from './invitation-policy'
import {
  APP_NAME,
  appUrl,
  appleBundleIdentifier,
  appleCredentials,
  authSecret,
  d1,
  googleCredentials,
  relyingPartyId,
  sessionStore,
  securityEnforcement,
  taskQueue,
  trustedOrigins,
} from './env'
import {
  clampSessionExpiry,
  impersonationCookieGuard,
  impersonationExpiryGuard,
} from './impersonation-expiry'
import { createAccountAuthority } from './account-authority'
import { enqueueTasks } from '#/server/queue/jobs'
import { sweepAccountSecurity } from './account-security-cleanup'
import { accountSessionManagement } from './factor-management'
import { guardMemberDeletion } from './member-deletion'
import { logAuth } from './log'
import { recordParticipation } from './participation'
import { passkey } from './passkey/plugin'
import {
  provisionPersonalOrganization,
  resolveOrProvisionOrganization,
  WORKSPACE_LIMIT,
} from './provisioning'
import {
  queueRoomEviction,
  roomEvictionHook,
  roomEvictionPrepare,
  workspaceIdsOf,
} from './room-eviction'
import { createKvSecondaryStorage } from './secondary-storage'
import { seedSignupLocale } from './signup-locale'
import { passwordAttempts } from './password-attempts'
import { createTwoFactorEnableGuard } from './two-factor-guard'
import type { Database } from '#/server/db/types'
import type { Logger } from '#/server/observability'
import type { AuthReadAdapter } from '#/server/fns/console/adapter-reads'

export { APP_NAME } from './env'

/** Session lifetime and how often a live session is silently extended. */
const SESSION_EXPIRES_IN_SECONDS = 60 * 60 * 24 * 30
const SESSION_UPDATE_AGE_SECONDS = 60 * 60 * 24

const VERIFICATION_TOKEN_TTL_SECONDS = 60 * 60 * 24
const RESET_TOKEN_TTL_SECONDS = 60 * 60

/** Passwords: long enough to matter, short enough to be a real passphrase. */
export const MIN_PASSWORD_LENGTH = 10
export const MAX_PASSWORD_LENGTH = 128

function socialProviders() {
  const providers: NonNullable<
    Parameters<typeof betterAuth>[0]['socialProviders']
  > = {}

  const google = googleCredentials()
  if (google) {
    providers.google = {
      ...google,
      prompt: 'select_account',
      // Ask for a refresh token so long-lived integrations keep working.
      accessType: 'offline',
    }
  }

  const apple = appleCredentials()
  if (apple) {
    providers.apple = {
      ...apple,
      appBundleIdentifier: appleBundleIdentifier(),
    }
  }

  return providers
}

/** Which social providers the sign-in screens should offer. */
export function enabledSocialProviders(): Array<'google' | 'apple'> {
  const enabled: Array<'google' | 'apple'> = []
  if (googleCredentials()) enabled.push('google')
  if (appleCredentials()) enabled.push('apple')
  return enabled
}

/* -------------------------------------------------------------------------------------------------
 * The ban tripwire (docs/ACCESS.md §4.3)
 * ---------------------------------------------------------------------------------------------- */

/**
 * The two endpoints that already write their own `platform_audit_log` row.
 *
 * `src/server/fns/console/*` is their only reachable caller — the HTTP paths answer `404`
 * (docs/ACCESS.md §2.6) — and it appends a `human` row naming the operator. Auditing them here as
 * well would double every deliberate ban in the ledger and attribute half of each one to nobody.
 */
const SELF_AUDITING_BAN_PATHS: ReadonlySet<string> = new Set([
  '/admin/ban-user',
  '/admin/unban-user',
])

type BanAuditAction =
  typeof PLATFORM_ACTIONS.USER_BANNED | typeof PLATFORM_ACTIONS.USER_UNBANNED

/**
 * Ban changes seen in `update.before`, waiting for their row to commit.
 *
 * Keyed on the per-request endpoint context, which `getWithHooks` resolves once and hands to both
 * halves of the same update, so two concurrent requests cannot read each other's entry. Weak so a
 * request that dies between the two halves leaves nothing behind.
 */
const pendingBanAudit = new WeakMap<object, BanAuditAction>()

/**
 * The workspaces an account belonged to, read in `delete.before` and queued for a trip-room close
 * in `delete.after`.
 *
 * `removeUser` takes the account's `member` rows with it, so the list of workspaces is gone by the
 * time the row is. Keyed on the user object the adapter hands to both halves of one deletion, and
 * weak so a deletion that dies between them leaves nothing behind.
 */
const pendingRoomEviction = new WeakMap<object, Array<string>>()

/**
 * The handle the tripwire writes `platform_audit_log` through.
 *
 * Deliberately not `authDb()`. That handle is bound to the Better Auth schema and `platform_audit_log`
 * is not one of its tables; `appendPlatformAudit` takes the same plain, schema-less {@link Database}
 * every repository takes, and giving it one keeps the global table off the auth-scoped handle. The
 * wrapper is stateless, so one per isolate is the whole cost.
 */
let platformDbInstance: Database | null = null

function platformDb(): Database {
  platformDbInstance ??= drizzle(d1())
  return platformDbInstance
}

/** The audit writer's logger. One per isolate; it holds no request state. */
let auditLoggerInstance: Logger | null = null

function auditLogger(): Logger {
  auditLoggerInstance ??= createLogger({ context: { component: 'auth' } })
  return auditLoggerInstance
}

/**
 * Which of the two ban verbs this update payload performs, or `null` for every other user update.
 *
 * Read off the payload rather than the row because `banned` is absent from a payload that does not
 * touch it, and absent is the whole signal.
 */
function banTransition(patch: Record<string, unknown>): BanAuditAction | null {
  if (!Object.hasOwn(patch, 'banned')) return null
  if (patch.banned === true) return PLATFORM_ACTIONS.USER_BANNED
  if (patch.banned === false) return PLATFORM_ACTIONS.USER_UNBANNED
  return null
}

function banStateOf(record: Record<string, unknown>): Record<string, unknown> {
  const expires = record.banExpires
  return {
    banned: record.banned === true,
    banReason: typeof record.banReason === 'string' ? record.banReason : null,
    banExpires:
      expires instanceof Date
        ? expires.toISOString()
        : typeof expires === 'string'
          ? expires
          : null,
  }
}

/**
 * Appends the `system` row for a ban change nothing else audits.
 *
 * There is exactly one such change in the product today and it is the reason this tripwire exists:
 * a *temporary* ban lifts itself. The `admin` plugin's `session.create.before` writes
 * `{ banned: false, banReason: null, banExpires: null }` on the next ordinary sign-in once
 * `banExpires` has passed, with no console call to hang an append on (docs/ACCESS.md §4.3, first
 * stated exception). Without this, the ban ledger would record every ban and only the deliberate
 * half of the unbans, which is the shape of an audit trail that quietly stops being one.
 *
 * It swallows every error it can raise, and that is a correctness requirement rather than caution.
 * `queueAfterTransactionHook` runs an `after` hook inline when no transaction is open, and no
 * endpoint on this stack opens one, so a rejection here surfaces to whoever called `auth.api.*` —
 * which for the auto-unban case is the user's own sign-in. A logging failure would become a
 * sign-in failure for an account whose ban has just expired.
 */
async function auditBanTransition(
  action: BanAuditAction,
  user: Record<string, unknown> & { id: string },
): Promise<void> {
  try {
    const after = banStateOf(user)
    await appendPlatformAudit(
      platformDb(),
      PLATFORM_SYSTEM_ACTOR,
      {
        action,
        entityId: user.id,
        changes: { before: { banned: after.banned !== true }, after },
      },
      auditLogger(),
    )
  } catch (cause) {
    logAuth('error', 'audit.ban-tripwire.failed', {
      userId: user.id,
      action,
      reason: cause instanceof Error ? cause.message : 'unknown',
    })
  }
}

/**
 * The workspace an update that carries `activeOrganizationId` is moving the session away from,
 * waiting in `session.update.before` for the commit that `after` follows.
 *
 * `before` is the only half that sees the payload and `after` the only half that sees the row, and
 * the previous value is in neither: it is the one the request's own session carried when it was
 * resolved, which is the session whose token every such update names. Keyed on the per-request
 * endpoint context for the reason {@link pendingBanAudit} is, and weak for the same one.
 */
const pendingWorkspaceSwitch = new WeakMap<object, string | null>()

function nonEmptyString(value: unknown): string | null {
  return typeof value === 'string' && value.length > 0 ? value : null
}

/**
 * Appends the `platform.user.impersonation_workspace_changed` row for one committed session update
 * (docs/ACCESS.md §4.3, §6.4), or nothing at all when the session is not an impersonated one.
 *
 * The actor is the operator, never the worn session: `actor_user_id` is `impersonatedBy` and
 * `actor_role` is read from the operator's own `user` row at this moment, through the adapter
 * `readPlatformRole` is written for. A role that cannot be read writes no row, because
 * `resolvePlatformRole(null)` is `user` and a row that says an admin acted as `user` is worse than
 * a gap the `error` line names. `changes` holds the two workspace ids and nothing else: no name, no
 * slug, nothing from inside a tenant.
 *
 * It swallows every error it can raise, for the reason {@link auditBanTransition} gives: an `after`
 * hook runs inline with no transaction open, so a rejection here would fail the very switch it
 * describes.
 */
async function auditImpersonatedWorkspaceChange(
  session: Record<string, unknown>,
  before: string | null,
  adapter: AuthReadAdapter,
): Promise<void> {
  const operatorId = nonEmptyString(session.impersonatedBy)
  const targetUserId = nonEmptyString(session.userId)
  if (operatorId === null || targetUserId === null) return

  try {
    const read = await readPlatformRole(async () => adapter, operatorId)
    if (!read.ok) {
      logAuth('error', 'audit.impersonation-workspace.role-unreadable', {
        operatorId,
        targetUserId,
        reason: read.reason,
      })
      return
    }
    await appendPlatformAudit(
      platformDb(),
      {
        userId: operatorId,
        actorKind: 'human',
        role: resolvePlatformRole(read.role),
        tokenId: null,
      },
      {
        action: PLATFORM_ACTIONS.USER_IMPERSONATION_WORKSPACE_CHANGED,
        entityId: targetUserId,
        changes: {
          before: { organizationId: before },
          after: {
            organizationId: nonEmptyString(session.activeOrganizationId),
          },
        },
      },
      auditLogger(),
    )
  } catch (cause) {
    logAuth('error', 'audit.impersonation-workspace.failed', {
      operatorId,
      targetUserId,
      reason: cause instanceof Error ? cause.message : 'unknown',
    })
  }
}

function buildAuth() {
  const baseUrl = appUrl()
  const db = authDb()
  const authority = createAccountAuthority(db, securityEnforcement)

  const auth = betterAuth({
    appName: APP_NAME,
    baseURL: baseUrl,
    basePath: '/api/auth',
    secret: authSecret(),
    trustedOrigins: trustedOrigins(),

    database: (options: Parameters<ReturnType<typeof drizzleAdapter>>[0]) =>
      authority.guardAdapter(
        guardMemberDeletion(
          drizzleAdapter(db, {
            provider: 'sqlite',
            schema: authSchema,
            usePlural: false,
          })(options),
        ),
      ),

    // Sessions, OAuth state and rate-limit counters live at the edge in KV;
    // D1 remains the durable record so a KV miss degrades to a slower read
    // rather than a signed-out user.
    secondaryStorage: createKvSecondaryStorage(sessionStore()),

    // No `cookieCache`. A signed session snapshot in a cookie is the cheapest
    // possible read and it is also a five-minute window in which a banned or
    // demoted account keeps its old authority, because nothing re-reads the row
    // until the snapshot expires. `./session` asks for a fresh read explicitly
    // as well, so a caller reaching `auth.api.getSession` directly cannot
    // reintroduce the window by omission.
    session: {
      expiresIn: SESSION_EXPIRES_IN_SECONDS,
      updateAge: SESSION_UPDATE_AGE_SECONDS,
      storeSessionInDatabase: true,
    },

    // The `admin` plugin's fifteen HTTP paths and the organization plugin's role-change path, closed
    // (docs/ACCESS.md §2.6).
    // Top-level and a sibling of `plugins`: inside `admin({ … })` this is an
    // ignored extra property that closes nothing.
    disabledPaths: DISABLED_PATHS,

    // Single-use tokens are consumed transactionally in D1: KV's eventual
    // consistency is not a safe substrate for one-shot credentials.
    verification: { storeInDatabase: true },

    emailAndPassword: {
      enabled: true,
      autoSignIn: true,
      requireEmailVerification: false,
      minPasswordLength: MIN_PASSWORD_LENGTH,
      maxPasswordLength: MAX_PASSWORD_LENGTH,
      resetPasswordTokenExpiresIn: RESET_TOKEN_TTL_SECONDS,
      revokeSessionsOnPasswordReset: true,
      sendResetPassword: async ({ user, url }) => {
        await queueAuthEmail({
          kind: 'auth.reset-password',
          to: user.email,
          name: user.name,
          url,
          expiresInMinutes: RESET_TOKEN_TTL_SECONDS / 60,
        })
      },
      onPasswordReset: async ({ user }) => {
        logAuth('info', 'password.reset', { userId: user.id })
      },
    },

    emailVerification: {
      sendOnSignUp: true,
      autoSignInAfterVerification: true,
      expiresIn: VERIFICATION_TOKEN_TTL_SECONDS,
      sendVerificationEmail: async ({ user, url }) => {
        await queueAuthEmail({
          kind: 'auth.verify-email',
          to: user.email,
          name: user.name,
          url,
          expiresInMinutes: VERIFICATION_TOKEN_TTL_SECONDS / 60,
        })
      },
    },

    socialProviders: socialProviders(),

    account: {
      additionalFields: accountIssuerField,
      accountLinking: {
        enabled: true,
        // Only providers that assert a verified address may auto-link, so a
        // spoofed profile email cannot take over an existing account.
        trustedProviders: ['google', 'apple'],
      },
    },

    rateLimit: {
      enabled: true,
      storage: 'secondary-storage',
      window: 60,
      max: 100,
      customRules: {
        '/account-security/register-operation': { window: 300, max: 5 },
        '/account-security/revoke-other-sessions': { window: 300, max: 5 },
        '/account-security/prepare-factor': { window: 300, max: 5 },
        '/account-security/commit-factor': { window: 300, max: 10 },
        '/account-security/disable-factor': { window: 300, max: 5 },
        '/account-security/replace-backup-codes': { window: 300, max: 5 },
        '/account-security/operation-status': { window: 60, max: 20 },
        '/account-security/backup-code-count': { window: 60, max: 20 },
        '/sign-in/email': { window: 60, max: 10 },
        '/sign-up/email': { window: 300, max: 5 },
        '/request-password-reset': { window: 300, max: 5 },
        '/reset-password': { window: 300, max: 10 },
        '/send-verification-email': { window: 300, max: 5 },
        '/two-factor/verify-totp': { window: 60, max: 10 },
        '/two-factor/verify-backup-code': { window: 300, max: 5 },
        '/passkey/authenticate/verify': { window: 60, max: 20 },
        '/organization/accept-invitation': { window: 300, max: 20 },
      },
    },

    advanced: {
      cookiePrefix: 'planned',
      // Cloudflare terminates the connection, so `cf-connecting-ip` is the client address and no
      // visitor can set it. The default, `x-forwarded-for`, is the visitor's own value with the
      // client appended: a visitor who sends the header produces two values, which resolve to no
      // address and drop every such request into one shared `no-trusted-ip` bucket per path. The
      // same header is read by `src/server/audit/trail.ts` and `src/server/fns/console/context.ts`.
      ipAddress: { ipAddressHeaders: ['cf-connecting-ip'] },
      database: {
        // Short, URL-safe, collision-resistant ids, matching the rest of the app.
        generateId: () => nanoid(24),
      },
      defaultCookieAttributes: {
        sameSite: 'lax',
        httpOnly: true,
      },
    },

    // Closes a person's open trip-room sockets once they lose their place in a workspace (#1073) or
    // end their own session (#1093; its `before` half is the `roomEvictionPrepare` plugin below), and
    // deletes the cached session blobs a password reset, revoke-all or revoking password change ended (#1176),
    // and ends the other sessions a revoke-other-sessions missed because the per-user index did not name them (#1240).
    hooks: {
      before: createTwoFactorEnableGuard(authority.enforced),
      after: roomEvictionHook,
    },

    databaseHooks: {
      account: { create: { before: stampAccountIssuer } },
      user: {
        create: {
          after: async (user, context) => {
            const organizationId = await provisionPersonalOrganization(
              authDb(),
              { id: user.id, name: user.name, email: user.email },
            )
            logAuth('info', 'organization.provisioned', {
              userId: user.id,
              organizationId,
            })
            // The only place a sign-up's language is carried into the account; the sign-in fallback
            // in `session.create.before` never seeds. Best-effort: it cannot fail the sign-up.
            await seedSignupLocale(() => authRepositoryDb(), context, {
              userId: user.id,
              organizationId,
            })
          },
        },
        delete: {
          // Returns nothing on purpose: `false` would cancel the deletion.
          before: async (user) => {
            pendingRoomEviction.set(user, await workspaceIdsOf(user.id))
          },
          after: async (user) => {
            const organizationIds = pendingRoomEviction.get(user)
            pendingRoomEviction.delete(user)
            if (organizationIds !== undefined) {
              await queueRoomEviction(user.id, organizationIds, 'user.delete')
            }
          },
        },
        update: {
          // Half one of the ban tripwire: the update *payload* is the only place
          // the direction of the change is visible. `update.after` receives the
          // finished row, which cannot say whether this call is what moved
          // `banned` or merely a profile edit on an account that happens not to
          // be banned.
          before: async (data, context) => {
            if (!context) return
            const action = banTransition(data)
            if (action === null) return
            if (SELF_AUDITING_BAN_PATHS.has(context.path)) return
            pendingBanAudit.set(context, action)
          },
          after: async (user, context) => {
            if (!context) return
            const action = pendingBanAudit.get(context)
            if (action === undefined) return
            pendingBanAudit.delete(context)
            await auditBanTransition(action, user)
          },
        },
      },
      session: {
        create: {
          // Land every new session inside a tenant so no authenticated screen
          // ever has to cope with a null organization.
          before: async (session) => {
            const organizationId = await resolveOrProvisionOrganization(
              authDb(),
              session.userId,
            )
            if (!organizationId) return
            return {
              data: { ...session, activeOrganizationId: organizationId },
            }
          },
        },
        // Every change of `activeOrganizationId` passes through `updateSession`: set-active,
        // accept-invitation, a leave, and the non-member refusals that clear it. Inside an
        // impersonated session each one is a row of the impersonation timeline (docs/ACCESS.md §6.4).
        // A payload without that key (the `updateAge` refresh, every impersonated read) records nothing.
        //
        // An impersonated session never lives past `impersonationSessionDuration`
        // (docs/ACCESS.md §6.2). Better Auth's sliding refresh rewrites `expiresAt` to 30 days from
        // now, and only a client-supplied cookie skips it, so the patch is clamped here. The
        // hook sees the patch and not the row; the row is the one the endpoint resolved.
        update: {
          before: async (data, context) => {
            if (context && Object.hasOwn(data, 'activeOrganizationId')) {
              pendingWorkspaceSwitch.set(
                context,
                nonEmptyString(
                  context.context.session?.session.activeOrganizationId,
                ),
              )
            }
            const clamped = clampSessionExpiry(
              data,
              context?.context.session?.session ?? null,
            )
            return clamped && { data: clamped }
          },
          after: async (session, context) => {
            if (!session) return
            if (!context) {
              // No request context means no `before` to pair with, so an impersonated update is
              // unrecorded; say so instead of leaving the gap silent (docs/ACCESS.md §4.3).
              const operatorId = nonEmptyString(session.impersonatedBy)
              if (operatorId !== null) {
                logAuth('error', 'audit.impersonation-workspace.no-context', {
                  operatorId,
                  targetUserId: nonEmptyString(session.userId),
                })
              }
              return
            }
            const before = pendingWorkspaceSwitch.get(context)
            if (before === undefined) return
            pendingWorkspaceSwitch.delete(context)
            await auditImpersonatedWorkspaceChange(
              session,
              before,
              context.context.adapter,
            )
          },
        },
      },
    },

    plugins: [
      // First in the array, deliberately. Plugin `databaseHooks` do not merge —
      // `runPluginInit` queues them in registration order and appends the user
      // hooks below last (`dist/context/helpers.mjs`) — so position decides who
      // sees a new session first. The `admin` plugin's `session.create.before`
      // is the ban check, and a banned account should be refused before any
      // other plugin, and before our own organization provisioning, does work on
      // its behalf. Nothing here replaces the hooks below; both run.
      admin(adminOptions),
      authority.plugin,
      accountSessionManagement(db, authority, authority.enforced, async () =>
        sweepAccountSecurity(db, {
          key: authSecret(),
          store: sessionStore(),
          now: Date.now(),
          discoveryDb: authRepositoryDb(),
          publish: async (
            userId,
            accountSecurityOperationId,
            organizations,
          ) => {
            await enqueueTasks(
              taskQueue(),
              organizations.map((orgId) => ({
                kind: 'trip-room-evict' as const,
                orgId,
                payload: { userId, accountSecurityOperationId },
              })),
            )
          },
        }),
      ),

      // Reads the person a session-ending endpoint is about before it deletes the session (#1093).
      roomEvictionPrepare,
      passwordAttempts,

      // Keeps the refresh from re-issuing an impersonated session's cookie for 30 days, and ends an
      // expired impersonated session on the library's own endpoints (docs/ACCESS.md §6.2).
      impersonationCookieGuard,
      impersonationExpiryGuard,

      twoFactor({
        issuer: APP_NAME,
        totpOptions: { digits: 6, period: 30 },
        backupCodeOptions: { amount: 10, length: 10 },
        accountLockout: {
          enabled: true,
          maxFailedAttempts: 8,
          durationSeconds: 900,
        },
      }),

      organizationWithAtomicInvitations(
        {
          // Creation is deliberately server-side only: the plan gate, the role rule, the workspace
          // limit and the impersonation veto live in `createWorkspace`, and `organization/create` over
          // HTTP would skip every one of them. `organization/set-active` is unaffected.
          allowUserToCreateOrganization: false,
          // Deletion is closed for the same reason, and until the product owns it (#1000) there is no
          // path at all: `organization/delete` removes the row and cascades over every tenant table
          // while billing, storage and the audit log are never told. The flag is checked before the
          // session lookup, so it refuses an owner and an anonymous caller alike, in process too.
          disableOrganizationDeletion: true,
          organizationLimit: WORKSPACE_LIMIT,
          membershipLimit: 100,
          requireEmailVerificationOnInvitation: true,
          creatorRole: 'owner',
          invitationLimit: 50,
          invitationExpiresIn: INVITATION_TTL_SECONDS,
          cancelPendingInvitationsOnReInvite: true,
          // The participation anchor (ADR 0043) is written before the library inserts the membership,
          // so a person who joins and leaves is still found by a later erasure. A throw here aborts
          // the join; an anchor left behind by a join that then fails is harmless. The organization
          // id comes from what the library resolved or from the invitation row, never from a body.
          organizationHooks: {
            beforeCreateInvitation: async ({ organization: workspace }) => {
              await assertWorkspaceNotDeleting(authRepositoryDb(), workspace.id)
            },
            beforeAcceptInvitation: async ({ organization: workspace }) => {
              await assertWorkspaceNotDeleting(authRepositoryDb(), workspace.id)
            },
            beforeAddMember: async ({ member, organization: workspace }) => {
              await assertWorkspaceNotDeleting(authRepositoryDb(), workspace.id)
              await recordParticipation(authDb(), workspace.id, member.userId)
            },
          },
          sendInvitationEmail: async (data) => {
            await queueAuthEmail({
              kind: 'auth.organization-invitation',
              to: data.email,
              invitedByName: data.inviter.user.name,
              invitedByEmail: data.inviter.user.email,
              organizationName: data.organization.name,
              role: data.role,
              url: `${baseUrl}/accept-invitation/${data.id}`,
              expiresInHours: INVITATION_TTL_SECONDS / 3600,
            })
          },
        },
        () => authRepositoryDb(),
      ),

      passkey({
        relyingPartyId: relyingPartyId(),
        relyingPartyName: APP_NAME,
        origins: trustedOrigins(),
      }),
    ],

    onAPIError: {
      onError: (error) => {
        logAuth('error', 'api.error', {
          reason: error instanceof Error ? error.message : 'unknown',
        })
      },
    },
  })
  return authority.wrap(auth)
}

export type Auth = ReturnType<typeof buildAuth>

let instance: Auth | null = null

/**
 * The Better Auth instance for this isolate.
 *
 * Built lazily and memoised: bindings are only available inside a request, and
 * rebuilding per request would re-read every binding and re-derive the adapter.
 */
export function getAuth(): Auth {
  instance ??= buildAuth()
  return instance
}
