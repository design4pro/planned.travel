/**
 * The `admin` plugin's HTTP surface, proved shut from the outside (docs/ACCESS.md §2.6), the ban
 * chain proved end to end (§4.3), and the freshness of the session read that carries a ban forward.
 *
 * The third concern belongs here rather than beside `../session` because it needs exactly what this
 * file already builds: a real `auth` instance, a real cookie, and a real database to take a session
 * row out of. It is the same chain — a ban is only as immediate as the next session read is fresh.
 *
 * `__tests__/admin-options.test.ts` asserts the *array*. This file asserts the *surface*: it drives
 * the real `auth.handler` with a real `admin`-role session cookie and reads the status code. It
 * does not care how the closure was achieved, so it keeps passing if a later round replaces
 * `disabledPaths` with something better, and it fails if the array is right and the wiring is not —
 * `disabledPaths` written inside `admin({ … })` type-checks as an ignored extra property, and only
 * a test at this level notices.
 *
 * Two variants are here for a reason each. Matching is `Array.includes()` on a `basePath`-stripped
 * path, so it is exact and case-sensitive: a trailing slash is normalised away by
 * `normalizePathname` and *is* caught by the list, while a differently-cased path is not in the
 * list at all and is answered by the router having no such route. Both must be `404`, by whichever
 * mechanism, and asserting the outcome rather than the mechanism is the point.
 *
 * The mocks are the ones `src/server/email/__tests__/templates.test.tsx` already establishes:
 * `./env` imports `cloudflare:workers` and `./db` reaches it, so both are replaced with plain
 * values — an in-memory SQLite database behind the Drizzle proxy driver and an in-memory KV. Two
 * more are added and named: `./email` because rendering a React Email template on every sign-up is
 * unrelated cost, and `#/server/catalog/audit` because the ban tripwire's contract is that a
 * *throwing* writer cannot reach the caller, which is unobservable while the writer works.
 * Everything else — the plugin, the router, `disabledPaths`, the hooks, the cookies, the password
 * hashing — is the code that ships.
 */

import { prepareWorkspaceDeletionRefusal } from '#/server/catalog/__tests__/workspace-deletion-fixture'
import { DatabaseSync } from 'node:sqlite'
import { betterAuth } from 'better-auth'
import { symmetricDecrypt } from 'better-auth/crypto'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import {
  generateSQLiteDrizzleJson,
  generateSQLiteMigration,
} from 'drizzle-kit/api'
import { drizzle } from 'drizzle-orm/sqlite-proxy'
import {
  afterAll,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest'
import { BANNED_USER_MESSAGE } from '#/server/auth/admin-options'
import { authSchema, accountSecuritySchema } from '#/server/db/auth-schema'
import {
  platformAuditLog,
  staffApiTokens,
  subscriptions,
  workspaceParticipants,
  workspaceDeletions,
} from '#/server/db/schema'
import { accountIssuerField, stampAccountIssuer } from '../account-issuer'
import { DISABLED_ADMIN_PATHS } from '../admin-options'
import type * as CatalogAudit from '#/server/catalog/audit'
import type { AuthDb } from '../db'
import type { Auth } from '../index'
import type { SqliteRemoteDatabase } from 'drizzle-orm/sqlite-proxy'

const BASE_URL = 'http://localhost:3000'
const AUTH_BASE = `${BASE_URL}/api/auth`
const PASSWORD = 'correct-horse-battery-staple'

/** The value types `node:sqlite` accepts as a bound parameter. */
type SqliteValue = null | number | bigint | string | Uint8Array

/** Whatever `auth.api.getSession` takes, so the captured argument is never widened by a cast. */
type GetSessionArgument = NonNullable<Parameters<Auth['api']['getSession']>[0]>

const shared = vi.hoisted(() => {
  /** Filled in `beforeAll`; the auth instance is memoised, so one database serves the file. */
  const db: { current: unknown } = { current: null }
  /** What the mocked `getRequest()` hands `../session`. Set per test. */
  const request: { current: Request } = {
    current: new Request('http://localhost:3000'),
  }
  return {
    enforced: false,
    db,
    request,
    kv: new Map<string, string>(),
    appendPlatformAudit: vi.fn(),
  }
})

vi.mock('#/server/auth/env', () => ({
  securityEnforcement: () => shared.enforced,
  APP_NAME: 'planned.travel',
  appUrl: () => BASE_URL,
  appleBundleIdentifier: () => undefined,
  appleCredentials: () => null,
  authSecret: () => 'test-secret-not-used-outside-this-process',
  d1: () => ({}),
  googleCredentials: () => null,
  relyingPartyId: () => 'localhost',
  sessionStore: () => ({
    get: async (key: string, type?: string) => {
      const value = shared.kv.get(key)
      if (value === undefined) return null
      return type === 'json' ? JSON.parse(value) : value
    },
    put: async (key: string, value: string) => {
      shared.kv.set(key, value)
    },
    delete: async (key: string) => {
      shared.kv.delete(key)
    },
  }),
  taskQueue: () => {
    throw new Error('The queue is not exercised by an HTTP-surface test.')
  },
  trustedOrigins: () => [BASE_URL],
}))

vi.mock('#/server/auth/db', () => ({
  authDb: () => shared.db.current,
  authRepositoryDb: () => repositoryDatabase,
}))

vi.mock('#/server/auth/email', () => ({
  queueAuthEmail: async () => undefined,
}))

vi.mock('#/server/catalog/audit', async (importOriginal) => {
  const actual = await importOriginal<typeof CatalogAudit>()
  return { ...actual, appendPlatformAudit: shared.appendPlatformAudit }
})

// `../session` is the one module under test here that needs a request in scope. Only `getRequest`
// is replaced: the rest of the module is never reached from this file.
vi.mock('@tanstack/react-start/server', () => ({
  getRequest: () => shared.request.current,
}))

const { PLATFORM_ACTIONS, PLATFORM_SYSTEM_ACTOR } =
  await import('#/server/catalog/audit')
const { getAuth } = await import('../index')
const { WORKSPACE_LIMIT, createOrganizationFor } =
  await import('../provisioning')
const { getSession } = await import('../session')
const {
  inviteToWorkspace,
  resendWorkspaceInvitation,
  revokeWorkspaceInvitation,
} = await import('#/server/fns/workspace-invitation-writes')
const {
  backfillLegacyAuthority,
  recordAnchorBackfillCompletion,
  AccountAuthorityError,
} = await import('#/server/repos/account-security')

/* -------------------------------------------------------------------------------------------------
 * The database
 * ---------------------------------------------------------------------------------------------- */

function toSqliteParams(params: ReadonlyArray<unknown>): Array<SqliteValue> {
  return params.map((param) => {
    if (param === null || param === undefined) return null
    if (typeof param === 'boolean') return param ? 1 : 0
    if (param instanceof Date) return param.getTime()
    if (
      typeof param === 'number' ||
      typeof param === 'bigint' ||
      typeof param === 'string' ||
      param instanceof Uint8Array
    ) {
      return param
    }
    return JSON.stringify(param)
  })
}

function runStatement(
  sqlite: DatabaseSync,
  query: string,
  params: ReadonlyArray<unknown>,
  method: 'run' | 'all' | 'values' | 'get',
): { rows: Array<unknown> } {
  const statement = sqlite.prepare(query)
  const bound = toSqliteParams(params)

  if (method === 'run') {
    statement.run(...bound)
    return { rows: [] }
  }

  // Drizzle maps result rows positionally, so rows must come back as arrays.
  statement.setReturnArrays(true)
  const rows = statement.all(...bound) as unknown as Array<Array<unknown>>
  return method === 'get' ? { rows: rows[0] ?? [] } : { rows }
}

let sqlite: DatabaseSync
/** The same handle `authDb()` is mocked to return, kept typed for the reference instance below. */
let authDatabase: SqliteRemoteDatabase<typeof authSchema>
let repositoryDatabase: SqliteRemoteDatabase
let interleave: (() => Promise<void>) | undefined

beforeAll(async () => {
  const statements = await generateSQLiteMigration(
    await generateSQLiteDrizzleJson({}),
    await generateSQLiteDrizzleJson({
      ...authSchema,
      ...accountSecuritySchema,
      workspaceParticipants,
      workspaceDeletions,
      platformAuditLog,
      staffApiTokens,
      subscriptions,
    }),
  )
  sqlite = new DatabaseSync(':memory:')
  for (const statement of statements) sqlite.exec(statement)

  authDatabase = drizzle(
    async (query, params, method) => {
      const result = runStatement(sqlite, query, params, method)
      if (
        interleave &&
        query.startsWith('update "invitation"') &&
        params.includes('accepted')
      ) {
        const action = interleave
        interleave = undefined
        await action()
      }
      return result
    },
    async (queries) => {
      sqlite.exec('BEGIN')
      try {
        const result = queries.map((entry) =>
          runStatement(sqlite, entry.sql, entry.params, entry.method),
        )
        sqlite.exec('COMMIT')
        return result
      } catch (error) {
        sqlite.exec('ROLLBACK')
        throw error
      }
    },
    { schema: authSchema },
  )
  repositoryDatabase = drizzle(
    async (q, p, m) => runStatement(sqlite, q, p, m),
    async (queries) => {
      sqlite.exec('BEGIN')
      try {
        const result = queries.map((entry) =>
          runStatement(sqlite, entry.sql, entry.params, entry.method),
        )
        sqlite.exec('COMMIT')
        if (interleave) {
          const action = interleave
          interleave = undefined
          await action()
        }
        return result
      } catch (error) {
        if (sqlite.isTransaction) sqlite.exec('ROLLBACK')
        throw error
      }
    },
  )
  shared.db.current = authDatabase
})

afterAll(() => {
  sqlite.close()
})

// The writer spy is created in `vi.hoisted`, outside the per-file mock registry `restoreMocks`
// sweeps, so its call log survives a test boundary unless it is reset here.
beforeEach(() => {
  shared.appendPlatformAudit.mockReset()
})

/* -------------------------------------------------------------------------------------------------
 * Driving the real handler
 * ---------------------------------------------------------------------------------------------- */

function post(path: string, body: unknown, cookie?: string): Promise<Response> {
  const headers = new Headers({
    'content-type': 'application/json',
    origin: BASE_URL,
  })
  if (cookie) headers.set('cookie', cookie)
  return getAuth().handler(
    new Request(`${AUTH_BASE}${path}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    }),
  )
}

function get(url: string, cookie?: string): Promise<Response> {
  const headers = new Headers({ origin: BASE_URL })
  if (cookie) headers.set('cookie', cookie)
  return getAuth().handler(new Request(url, { method: 'GET', headers }))
}

/** The `planned.session_token` pair, ready to be sent straight back as a `Cookie` header. */
function sessionCookie(response: Response): string {
  const setCookies = response.headers.getSetCookie()
  const token = setCookies.find((entry) =>
    entry.startsWith('planned.session_token='),
  )
  if (token === undefined) {
    throw new Error(`no session cookie in ${JSON.stringify(setCookies)}`)
  }
  return token.split(';')[0]
}

async function createAccount(email: string): Promise<string> {
  const response = await post('/sign-up/email', {
    email,
    password: PASSWORD,
    name: email.split('@')[0],
  })
  expect(response.status).toBe(200)
  const row = sqlite.prepare('select id from user where email = ?').get(email)
  const id = (row as { id?: unknown } | undefined)?.id
  if (typeof id !== 'string') throw new Error(`no user row for ${email}`)
  return id
}

/**
 * Signs in fresh, so the session is created *after* whatever the test just wrote to the row.
 *
 * Better Auth resolves a session token from KV before it would look at D1, so a cookie minted
 * before a `role` or `banned` write keeps answering with the snapshot it was minted from. Every
 * test here therefore signs in after its setup rather than reusing an earlier cookie — which is
 * the same property the ban path in the console has to respect, one layer down.
 */
function signIn(email: string): Promise<Response> {
  return post('/sign-in/email', { email, password: PASSWORD })
}

function setRole(userId: string, role: string): void {
  sqlite.prepare('update user set role = ? where id = ?').run(role, userId)
}

function applyBan(userId: string, expiresAt: Date | null): void {
  sqlite
    .prepare(
      'update user set banned = 1, ban_reason = ?, ban_expires = ? where id = ?',
    )
    .run('spam', expiresAt === null ? null : expiresAt.getTime(), userId)
}

function banStateOf(userId: string): { banned: number } {
  const row = sqlite
    .prepare('select banned from user where id = ?')
    .get(userId) as { banned: number }
  return row
}

/* -------------------------------------------------------------------------------------------------
 * The tests
 * ---------------------------------------------------------------------------------------------- */

describe('the fifteen /api/auth/admin/* paths answer 404', () => {
  let cookie: string
  let adminUserId: string

  beforeAll(async () => {
    adminUserId = await createAccount('operator@planned.travel')
    setRole(adminUserId, 'admin')
    // The sign-up already minted a session from the pre-promotion row; drop the cached blobs so
    // the sign-in below reads the promoted row rather than that snapshot.
    shared.kv.clear()
    cookie = sessionCookie(await signIn('operator@planned.travel'))
  })

  it('holds a real session whose user carries the admin platform role', async () => {
    // The positive control. Without it a blanket 404 from a broken handler would look like a
    // closed surface, and an unauthenticated request would look like one too.
    const response = await get(`${AUTH_BASE}/get-session`, cookie)
    expect(response.status).toBe(200)

    const body: {
      user: { id: string; role: string | null }
      session: { activeOrganizationId: string | null }
    } = await response.json()
    expect(body.user.id).toBe(adminUserId)
    expect(body.user.role).toBe('admin')
  })

  it('still lands that session inside a tenant, with the ban hook composed ahead', async () => {
    // Plugin `databaseHooks` queue rather than merge, plugin-first and ours last, so registering
    // `admin()` in front of everything must not have displaced the organization provisioning in
    // `session.create.before`. If it had, every authenticated screen would see a null tenant.
    const response = await get(`${AUTH_BASE}/get-session`, cookie)
    const body: { session: { activeOrganizationId: string | null } } =
      await response.json()
    expect(body.session.activeOrganizationId).not.toBeNull()
  })

  it('answers a live core endpoint for the same cookie (positive control)', async () => {
    const response = await get(`${AUTH_BASE}/list-sessions`, cookie)
    expect(response.status).toBe(200)
  })

  it.each(DISABLED_ADMIN_PATHS)('404s POST %s', async (path) => {
    const response = await post(path, {}, cookie)
    expect(response.status).toBe(404)
  })

  it.each(DISABLED_ADMIN_PATHS)('404s GET %s', async (path) => {
    const response = await get(`${AUTH_BASE}${path}`, cookie)
    expect(response.status).toBe(404)
  })

  it('404s a trailing-slash variant, which normalisation folds into the list', async () => {
    const response = await get(`${AUTH_BASE}/admin/list-users/`, cookie)
    expect(response.status).toBe(404)
  })

  it('404s a differently-cased variant, which the list never matches', async () => {
    // `includes()` is case-sensitive, so this one is not closed by `disabledPaths` at all — the
    // router simply has no such route. Same outcome, different mechanism, and the surface is what
    // is being asserted.
    const response = await get(`${AUTH_BASE}/admin/List-Users`, cookie)
    expect(response.status).toBe(404)
  })

  it('leaves the endpoints reachable in process, which is the whole point', async () => {
    // `auth.api` is built by `getEndpoints()` and never passes through `router()`, so the console
    // server functions still have a way to perform the action that the browser does not.
    const listed = await getAuth().api.listUsers({
      query: { limit: 1 },
      headers: new Headers({ cookie }),
    })
    expect(listed.users.length).toBeGreaterThan(0)
  })
})

describe('the ban chain', () => {
  it('refuses a banned account at sign-in, in repo copy', async () => {
    const userId = await createAccount('banned@planned.travel')
    applyBan(userId, null)
    shared.kv.clear()

    const response = await signIn('banned@planned.travel')
    expect(response.status).toBe(403)

    const body: { code?: string; message?: string } = await response.json()
    expect(body.code).toBe('BANNED_USER')
    expect(body.message).toBe(BANNED_USER_MESSAGE)
    expect(body.message).not.toContain('banned from this application')
  })

  it('audits an expired ban that lifts itself, as a system actor', async () => {
    const userId = await createAccount('temporary@planned.travel')
    applyBan(userId, new Date(Date.now() - 60_000))
    shared.kv.clear()

    const response = await signIn('temporary@planned.travel')
    expect(response.status).toBe(200)
    expect(banStateOf(userId).banned).toBe(0)

    expect(shared.appendPlatformAudit).toHaveBeenCalledTimes(1)
    const [, actor, entry] = shared.appendPlatformAudit.mock.calls[0] as [
      unknown,
      typeof PLATFORM_SYSTEM_ACTOR,
      { action: string; entityId: string | null },
    ]
    expect(actor).toEqual(PLATFORM_SYSTEM_ACTOR)
    expect(actor.actorKind).toBe('system')
    expect(entry.action).toBe(PLATFORM_ACTIONS.USER_UNBANNED)
    expect(entry.entityId).toBe(userId)
  })

  it('does not audit an ordinary sign-in, so the ledger stays a ledger', async () => {
    await createAccount('ordinary@planned.travel')
    shared.kv.clear()

    const response = await signIn('ordinary@planned.travel')
    expect(response.status).toBe(200)
    expect(shared.appendPlatformAudit).not.toHaveBeenCalled()
  })

  it('lets the sign-in succeed even when the audit writer throws', async () => {
    // `queueAfterTransactionHook` runs an `after` hook inline when no transaction is open, and no
    // endpoint on this stack opens one — so an unguarded rejection here would surface as a failed
    // sign-in for an account whose ban has just expired. The tripwire swallows it.
    shared.appendPlatformAudit.mockRejectedValueOnce(
      new Error('the audit sink is unreachable'),
    )

    const userId = await createAccount('unreachable@planned.travel')
    applyBan(userId, new Date(Date.now() - 60_000))
    shared.kv.clear()

    const response = await signIn('unreachable@planned.travel')
    expect(response.status).toBe(200)
    expect(shared.appendPlatformAudit).toHaveBeenCalledTimes(1)
    expect(banStateOf(userId).banned).toBe(0)
  })
})

/* -------------------------------------------------------------------------------------------------
 * The freshness of the session read (docs/ACCESS.md §4.3)
 * ---------------------------------------------------------------------------------------------- */

/**
 * A second Better Auth instance, identical to nothing in production except that it still has
 * `session.cookieCache` switched on.
 *
 * It exists because the production instance no longer has one, which is exactly what makes the
 * mistake this section guards against invisible. `dist/api/routes/session.mjs:48` gates the cached
 * read on `sessionDataPayload?.session && options.session?.cookieCache?.enabled &&
 * !ctx.query?.disableCookieCache`, so with `cookieCache` absent the third clause is dead code:
 * moving `disableCookieCache` out of `query` changes no behaviour, breaks no test, and arms a
 * 300-second window the moment anyone turns the cache back on. Proving the spelling matters needs an
 * instance where that clause is live, and the only honest place to get one is here.
 *
 * Deliberately minimal, and deliberately not derived from `buildAuth()`'s options: it is a reference
 * for one library mechanism, not a second copy of our configuration. No secondary storage, so the
 * database row is the only thing behind the cache and removing it is enough to tell the two apart.
 */
function referenceAuthWithCookieCache() {
  return betterAuth({
    baseURL: BASE_URL,
    basePath: '/api/auth',
    secret: 'test-secret-not-used-outside-this-process',
    trustedOrigins: [BASE_URL],
    database: drizzleAdapter(authDatabase, {
      provider: 'sqlite',
      schema: authSchema,
      usePlural: false,
    }),
    session: { cookieCache: { enabled: true, maxAge: 300 } },
    account: { additionalFields: accountIssuerField },
    databaseHooks: { account: { create: { before: stampAccountIssuer } } },
    emailAndPassword: { enabled: true, autoSignIn: true },
    advanced: { cookiePrefix: 'cachecheck' },
  })
}

/** An object's own keys, read without the declared type deciding which ones may be asked about. */
function keysOf(value: object): Array<string> {
  return Object.keys(value)
}

/** Every cookie a response set, folded back into one `Cookie` request header. */
function allCookies(response: Response): string {
  return response.headers
    .getSetCookie()
    .map((entry) => entry.split(';')[0])
    .join('; ')
}

describe('getSession() asks for an uncached read, in the only spelling that works', () => {
  /** The exact argument `../session` handed `auth.api.getSession` on a real call. */
  let capturedArgument: GetSessionArgument
  let liveSession: Awaited<ReturnType<typeof getSession>>
  let liveUserId: string

  beforeAll(async () => {
    liveUserId = await createAccount('fresh-read@planned.travel')
    shared.kv.clear()
    const cookie = sessionCookie(await signIn('fresh-read@planned.travel'))
    shared.request.current = new Request(BASE_URL, { headers: { cookie } })

    // Spying rather than stubbing: the call runs for real, so the argument recorded here is the one
    // that just resolved a live session rather than a shape asserted in isolation.
    const spy = vi.spyOn(getAuth().api, 'getSession')
    liveSession = await getSession()

    if (spy.mock.calls.length !== 1) {
      throw new Error(
        `getSession() reached auth.api.getSession ${spy.mock.calls.length} times, expected once`,
      )
    }
    const argument = spy.mock.calls[0][0]
    if (argument === undefined) {
      throw new Error('getSession() passed no options at all')
    }
    capturedArgument = argument
    spy.mockRestore()
  })

  it('resolves a real session through the production call site (positive control)', () => {
    // Without this, the argument shape asserted below could belong to a call that returns nothing.
    expect(liveSession?.user.id).toBe(liveUserId)
  })

  it('passes disableCookieCache as a query parameter, never as a sibling option', () => {
    expect(keysOf(capturedArgument).sort()).toEqual(['headers', 'query'])
    expect(capturedArgument.query).toEqual({ disableCookieCache: true })
    // Named explicitly, because this is the whole mistake: a sibling type-checks and does nothing.
    expect(Object.hasOwn(capturedArgument, 'disableCookieCache')).toBe(false)
  })

  it('hands over the request headers rather than a copy of some of them', () => {
    expect(capturedArgument.headers).toBe(shared.request.current.headers)
  })

  it('leaves no cookie cache in the shipped options for the flag to fight', () => {
    // The other half of the same decision, and just as silent if it regresses: the flag removes a
    // 300-second window, and so does the absence of the block that would open it.
    //
    // Read as keys rather than as `options.session.cookieCache`, which does not type-check at all
    // while the block is absent — a compile error is a fine guarantee but a poor regression test,
    // since re-adding the block would make the property exist and the expression pass.
    expect(keysOf(getAuth().options.session)).not.toContain('cookieCache')
  })

  describe('against an instance whose cookie cache is live', () => {
    let referenceAuth: ReturnType<typeof referenceAuthWithCookieCache>
    let cachedHeaders: Headers

    beforeAll(async () => {
      referenceAuth = referenceAuthWithCookieCache()
      const signedUp = await referenceAuth.handler(
        new Request(`${AUTH_BASE}/sign-up/email`, {
          method: 'POST',
          headers: { 'content-type': 'application/json', origin: BASE_URL },
          body: JSON.stringify({
            email: 'cached-read@planned.travel',
            password: PASSWORD,
            name: 'cached',
          }),
        }),
      )
      expect(signedUp.status).toBe(200)
      cachedHeaders = new Headers({ cookie: allCookies(signedUp) })

      // Take the row away. From here the signed cookie snapshot is the only thing that can still
      // answer, so "did this read consult the database" becomes observable from the outside.
      sqlite
        .prepare(
          'delete from session where user_id in (select id from user where email = ?)',
        )
        .run('cached-read@planned.travel')
    })

    it('serves the stale snapshot when the flag is spelled as a sibling option', async () => {
      // The control that gives the assertion below its meaning. `getSessionQuerySchema` strips keys
      // it does not declare and the endpoint reads `ctx.query`, so a sibling is not rejected, not
      // warned about and not read — it is simply somewhere the code never looks.
      const siblingSpelling = {
        headers: cachedHeaders,
        disableCookieCache: true,
      }
      const served = await referenceAuth.api.getSession(siblingSpelling)
      expect(served?.session).toBeDefined()
    })

    it('bypasses it for the argument the production call site actually builds', async () => {
      const bypassed = await referenceAuth.api.getSession({
        ...capturedArgument,
        headers: cachedHeaders,
      })
      expect(bypassed).toBeNull()
    })
  })
})

/* -------------------------------------------------------------------------------------------------
 * Switching the active workspace (the workspace switcher, #640)
 * ---------------------------------------------------------------------------------------------- */

/**
 * `organization/set-active` is the only server-side check the switcher relies on, so it is pinned
 * here against the real plugin rather than assumed from its documentation. A Better Auth upgrade
 * that changes what a refused switch does must fail this file instead of shipping.
 *
 * What the library does today, and what the switcher's error branch is written around: a switch to
 * a workspace the caller does not belong to clears `session.activeOrganizationId` *before* it
 * answers 403, so a refusal is not "nothing changed" - the next request resolves through the
 * oldest membership instead.
 */
describe('organization/set-active', () => {
  let cookie: string
  let ownOrganizationId: string
  let foreignOrganizationId: string
  let secondOrganizationId: string

  function organizationOf(email: string): string {
    const row = sqlite
      .prepare(
        'select m.organization_id as id from member m join user u on u.id = m.user_id where u.email = ?',
      )
      .get(email) as { id: string } | undefined
    if (row === undefined) throw new Error(`no membership for ${email}`)
    return row.id
  }

  /** The workspace the reader's session row points at, read from the table rather than the API. */
  function activeOrganizationOf(email: string): string | null {
    const row = sqlite
      .prepare(
        'select s.active_organization_id as id from session s join user u on u.id = s.user_id where u.email = ? order by s.created_at desc limit 1',
      )
      .get(email) as { id: string | null } | undefined
    if (row === undefined) throw new Error(`no session for ${email}`)
    return row.id
  }

  beforeAll(async () => {
    await createAccount('switcher@planned.travel')
    await createAccount('stranger@planned.travel')
    ownOrganizationId = organizationOf('switcher@planned.travel')
    foreignOrganizationId = organizationOf('stranger@planned.travel')

    shared.kv.clear()
    cookie = sessionCookie(await signIn('switcher@planned.travel'))

    // A second workspace the reader genuinely belongs to. Written as rows rather than through the
    // plugin's create endpoint, which is a different feature (#804) and may be closed to the client.
    const userId = (
      sqlite
        .prepare('select id from user where email = ?')
        .get('switcher@planned.travel') as { id: string }
    ).id
    secondOrganizationId = 'org_second_workspace'
    sqlite
      .prepare(
        'insert into organization (id, name, slug, created_at) values (?, ?, ?, ?)',
      )
      .run(
        secondOrganizationId,
        'Second workspace',
        'second-workspace',
        Date.now(),
      )
    sqlite
      .prepare(
        'insert into member (id, organization_id, user_id, role, created_at) values (?, ?, ?, ?, ?)',
      )
      .run(
        'mem_second_workspace',
        secondOrganizationId,
        userId,
        'member',
        Date.now(),
      )
  })

  it('moves the session to another workspace the reader belongs to', async () => {
    const response = await post(
      '/organization/set-active',
      { organizationId: secondOrganizationId },
      cookie,
    )

    expect(response.status).toBe(200)
    expect(activeOrganizationOf('switcher@planned.travel')).toBe(
      secondOrganizationId,
    )

    const back = await post(
      '/organization/set-active',
      { organizationId: ownOrganizationId },
      cookie,
    )
    expect(back.status).toBe(200)
    expect(activeOrganizationOf('switcher@planned.travel')).toBe(
      ownOrganizationId,
    )
  })

  it('refuses a workspace the reader does not belong to, and never leaves it active', async () => {
    const response = await post(
      '/organization/set-active',
      { organizationId: foreignOrganizationId },
      cookie,
    )

    expect(response.status).toBe(403)
    const active = activeOrganizationOf('switcher@planned.travel')
    expect(active).not.toBe(foreignOrganizationId)
    // Cleared rather than kept: the behaviour the switcher's FORBIDDEN branch re-syncs around.
    expect(active).toBeNull()
  })
})

/* -------------------------------------------------------------------------------------------------
 * Creating a workspace is server-side only (#804)
 * ---------------------------------------------------------------------------------------------- */

/**
 * `createWorkspace` carries the plan gate, the role rule, the workspace limit and the impersonation
 * veto, and the plugin's own endpoint carries none of them. `allowUserToCreateOrganization: false`
 * is what keeps a hand-made `POST /api/auth/organization/create` from being a way round all four,
 * so it is pinned against the real handler rather than read off the options. `disabledPaths` stays
 * the admin plugin's list (docs/ACCESS.md §2.6): this closure lives inside the plugin's own config.
 */
describe('organization/create', () => {
  let cookie: string
  let activeBefore: string | null

  function organizationCount(): number {
    const row = sqlite
      .prepare('select count(*) as n from organization')
      .get() as {
      n: number
    }
    return row.n
  }

  function activeOrganizationOf(email: string): string | null {
    const row = sqlite
      .prepare(
        'select s.active_organization_id as id from session s join user u on u.id = s.user_id where u.email = ? order by s.created_at desc limit 1',
      )
      .get(email) as { id: string | null } | undefined
    if (row === undefined) throw new Error(`no session for ${email}`)
    return row.id
  }

  beforeAll(async () => {
    await createAccount('creator@planned.travel')
    shared.kv.clear()
    cookie = sessionCookie(await signIn('creator@planned.travel'))
    activeBefore = activeOrganizationOf('creator@planned.travel')
  })

  it('refuses a signed-in caller with 403 and writes nothing', async () => {
    const before = organizationCount()

    const response = await post(
      '/organization/create',
      { name: 'Sneaky', slug: 'sneaky' },
      cookie,
    )

    expect(response.status).toBe(403)
    // The plugin's own refusal, so a 403 from an origin check or other middleware cannot stand in.
    const body: { code?: string } = await response.json()
    expect(body.code).toBe('YOU_ARE_NOT_ALLOWED_TO_CREATE_A_NEW_ORGANIZATION')
    expect(organizationCount()).toBe(before)
  })

  it('answers an anonymous caller with 401', async () => {
    const response = await post('/organization/create', {
      name: 'Anonymous',
      slug: 'anonymous',
    })

    expect(response.status).toBe(401)
  })

  it('leaves organization/set-active answering for the same session (positive control)', async () => {
    expect(activeBefore).not.toBeNull()

    const response = await post(
      '/organization/set-active',
      { organizationId: activeBefore },
      cookie,
    )

    expect(response.status).toBe(200)
  })

  it('makes an in-process activation visible on the next getSession(), read uncached', async () => {
    // `createWorkspace` activates the new workspace in process, with the request's headers. The
    // reader must land in it on the very next request, so the session row is what is asserted.
    const userId = (
      sqlite
        .prepare('select id from user where email = ?')
        .get('creator@planned.travel') as { id: string }
    ).id
    const created = await createOrganizationFor(
      authDatabase as unknown as AuthDb,
      { id: userId },
      { name: 'Created in process', metadata: null },
    )
    shared.request.current = new Request(BASE_URL, { headers: { cookie } })

    await getAuth().api.setActiveOrganization({
      headers: shared.request.current.headers,
      body: { organizationId: created },
    })
    const spy = vi.spyOn(getAuth().api, 'getSession')
    const session = await getSession()

    expect(session?.session.activeOrganizationId).toBe(created)
    expect(spy.mock.calls[0][0]?.query).toEqual({ disableCookieCache: true })
    spy.mockRestore()
    // And the new workspace is listed for the caller, which is what the switcher reads.
    const listed = await getAuth().api.listOrganizations({
      headers: shared.request.current.headers,
    })
    expect(listed.map((entry) => entry.id)).toContain(created)
  })

  it('reads the workspace limit from the one exported constant', () => {
    // The plugin enforces `organizationLimit` only inside its own create endpoint, and creation
    // no longer goes through it: `createWorkspace` counts against the same constant.
    const plugin = getAuth().options.plugins?.find(
      (entry) => entry.id === 'organization',
    )
    const options =
      plugin !== undefined && 'options' in plugin ? plugin.options : undefined

    expect(options).toMatchObject({
      organizationLimit: WORKSPACE_LIMIT,
      allowUserToCreateOrganization: false,
      disableOrganizationDeletion: true,
    })
  })
})

/* -------------------------------------------------------------------------------------------------
 * Deleting a workspace is closed at the handler (#999)
 * ---------------------------------------------------------------------------------------------- */

/**
 * The plugin's `organization/delete` removes the `organization` row and lets `orgRef()` cascade over
 * every tenant table, and it cancels no subscription, purges no storage and writes no audit entry.
 * `disableOrganizationDeletion` is checked before the session is looked up, so the refusal is the
 * same for an owner and for an anonymous caller. The closure is pinned against the real handler;
 * the product-owned path that replaces it is #1000, and it must decide the flag explicitly: it stays
 * for a deletion done through repository SQL.
 */
describe('organization/delete', () => {
  let cookie: string
  let organizationId: string

  function count(table: 'organization' | 'member' | 'invitation'): number {
    const column = table === 'organization' ? 'id' : 'organization_id'
    const row = sqlite
      .prepare(`select count(*) as n from ${table} where ${column} = ?`)
      .get(organizationId) as { n: number }
    return row.n
  }

  beforeAll(async () => {
    const userId = await createAccount('deleter@planned.travel')
    organizationId = (
      sqlite
        .prepare('select organization_id as id from member where user_id = ?')
        .get(userId) as { id: string }
    ).id
    // A row in a table that `organization` cascades over, standing in for a tenant table: the
    // in-memory database carries the auth tables only.
    sqlite
      .prepare(
        'insert into invitation (id, organization_id, email, role, status, inviter_id, expires_at, created_at) values (?, ?, ?, ?, ?, ?, ?, ?)',
      )
      .run(
        'inv_tenant_row',
        organizationId,
        'guest@planned.travel',
        'member',
        'pending',
        userId,
        Date.now() + 60_000,
        Date.now(),
      )
    shared.kv.clear()
    cookie = sessionCookie(await signIn('deleter@planned.travel'))
  })

  it('refuses the owner of the workspace with 404 and deletes nothing', async () => {
    const response = await post(
      '/organization/delete',
      { organizationId },
      cookie,
    )

    expect(response.status).toBe(404)
    // The plugin's own refusal, so a 404 from the router having no such route cannot stand in.
    const body: { code?: string } = await response.json()
    expect(body.code).toBe('ORGANIZATION_DELETION_DISABLED')
    expect(count('organization')).toBe(1)
    expect(count('member')).toBeGreaterThan(0)
    expect(count('invitation')).toBe(1)
  })

  it('answers an anonymous caller the same way, not with the 401 organization/create gives', async () => {
    const response = await post('/organization/delete', { organizationId })

    expect(response.status).toBe(404)
    const body: { code?: string } = await response.json()
    expect(body.code).toBe('ORGANIZATION_DELETION_DISABLED')
    expect(count('organization')).toBe(1)
  })

  it('refuses the in-process call too', async () => {
    await expect(
      getAuth().api.deleteOrganization({
        headers: new Headers({ cookie }),
        body: { organizationId },
      }),
    ).rejects.toMatchObject({
      body: { code: 'ORGANIZATION_DELETION_DISABLED' },
    })
    expect(count('organization')).toBe(1)
  })

  it('leaves organization/set-active answering for the same session (positive control)', async () => {
    const response = await post(
      '/organization/set-active',
      { organizationId },
      cookie,
    )

    expect(response.status).toBe(200)
  })
})

/* -------------------------------------------------------------------------------------------------
 * Changing a member's role is server-side only (#995)
 * ---------------------------------------------------------------------------------------------- */

/**
 * `changeRole` audits a role change, holds the owner ceiling and refuses an impersonated session;
 * the plugin's `organization/update-member-role` does none of those and accepts a comma-joined role
 * string, so a hand-made `POST` would be a way round all three. It is closed over HTTP by
 * `DISABLED_ORGANIZATION_PATHS`, a list of its own beside the admin list (docs/ACCESS.md §2.6), and
 * stays usable in process, which `last-owner-plugin.test.ts` drives.
 */
describe('organization/update-member-role', () => {
  let cookie: string
  let organizationId: string
  let memberId: string

  function roleOf(id: string): string {
    return (
      sqlite.prepare('select role from member where id = ?').get(id) as {
        role: string
      }
    ).role
  }

  beforeAll(async () => {
    const ownerId = await createAccount('role-owner@planned.travel')
    const colleagueId = await createAccount('role-colleague@planned.travel')
    organizationId = (
      sqlite
        .prepare('select organization_id as id from member where user_id = ?')
        .get(ownerId) as { id: string }
    ).id
    memberId = 'mem_role_colleague'
    sqlite
      .prepare(
        'insert into member (id, organization_id, user_id, role, created_at) values (?, ?, ?, ?, ?)',
      )
      .run(memberId, organizationId, colleagueId, 'member', Date.now())
    shared.kv.clear()
    cookie = sessionCookie(await signIn('role-owner@planned.travel'))
  })

  it.each([
    '/organization/update-member-role',
    '/organization/update-member-role/',
  ])(
    'answers a real owner session at %s with 404 and changes nothing',
    async (path) => {
      for (const role of ['admin', 'owner', 'admin,owner']) {
        const response = await post(
          path,
          { memberId, role, organizationId },
          cookie,
        )

        expect(response.status).toBe(404)
        expect(roleOf(memberId)).toBe('member')
      }
    },
  )

  it('closes invitation creation, resend and cancellation over HTTP', async () => {
    for (const [path, body] of [
      [
        '/organization/invite-member',
        { email: 'closed@example.com', role: 'member', organizationId },
      ],
      [
        '/organization/invite-member',
        {
          email: 'closed@example.com',
          role: 'owner',
          organizationId,
          resend: true,
        },
      ],
      ['/organization/cancel-invitation', { invitationId: 'pending' }],
    ] as const) {
      expect((await post(path, body, cookie)).status).toBe(404)
    }
    expect(
      sqlite
        .prepare('select count(*) as n from invitation where email = ?')
        .get('closed@example.com'),
    ).toEqual({ n: 0 })
  })

  it('leaves organization/set-active answering for the same session (positive control)', async () => {
    const response = await post(
      '/organization/set-active',
      { organizationId },
      cookie,
    )

    expect(response.status).toBe(200)
  })

  it('stays usable in process, which is the audited path’s own building block', async () => {
    await getAuth().api.updateMemberRole({
      body: { memberId, role: 'admin', organizationId },
      headers: new Headers({ cookie }),
    })

    expect(roleOf(memberId)).toBe('admin')
  })
})

/* -------------------------------------------------------------------------------------------------
 * Removing a member is server-side only (#1010)
 * ---------------------------------------------------------------------------------------------- */

/**
 * The plugin's `organization/remove-member` deletes the `member` row for an owner or an admin with
 * none of the product's guards (no owner ceiling for an admin, no audit entry, nothing refused during
 * impersonation). It is closed over HTTP by `DISABLED_ORGANIZATION_PATHS`, beside
 * `organization/update-member-role`, and stays usable in process: `auth.api.removeMember` is what
 * the product-owned removal (#1008) must call, because the after-hook that queues the removed
 * person's room eviction hangs off it (`room-eviction.test.ts` pins that). `organization/leave`
 * is closed too; the guarded product departure uses its in-process API.
 */
describe('organization/remove-member', () => {
  let cookie: string
  let organizationId: string
  let memberId: string

  function memberCount(id: string): number {
    return (
      sqlite
        .prepare('select count(*) as n from member where id = ?')
        .get(id) as {
        n: number
      }
    ).n
  }

  beforeAll(async () => {
    const ownerId = await createAccount('remove-owner@planned.travel')
    const colleagueId = await createAccount('remove-colleague@planned.travel')
    organizationId = (
      sqlite
        .prepare('select organization_id as id from member where user_id = ?')
        .get(ownerId) as { id: string }
    ).id
    memberId = 'mem_remove_colleague'
    sqlite
      .prepare(
        'insert into member (id, organization_id, user_id, role, created_at) values (?, ?, ?, ?, ?)',
      )
      .run(memberId, organizationId, colleagueId, 'member', Date.now())
    shared.kv.clear()
    cookie = sessionCookie(await signIn('remove-owner@planned.travel'))
  })

  it('answers a real owner session with 404 and removes nobody', async () => {
    const response = await post(
      '/organization/remove-member',
      { memberIdOrEmail: memberId, organizationId },
      cookie,
    )

    expect(response.status).toBe(404)
    expect(memberCount(memberId)).toBe(1)
  })

  it('answers a GET with 404 too', async () => {
    const response = await getAuth().handler(
      new Request(`${AUTH_BASE}/organization/remove-member`, {
        headers: { cookie },
      }),
    )

    expect(response.status).toBe(404)
    expect(memberCount(memberId)).toBe(1)
  })

  it('leaves organization/set-active answering for the same session (positive control)', async () => {
    const response = await post(
      '/organization/set-active',
      { organizationId },
      cookie,
    )

    expect(response.status).toBe(200)
  })

  it('stays usable in process, which is where the product-owned removal will call it', async () => {
    await getAuth().api.removeMember({
      body: { memberIdOrEmail: memberId, organizationId },
      headers: new Headers({ cookie }),
    })

    expect(memberCount(memberId)).toBe(0)
  })
})

/* -------------------------------------------------------------------------------------------------
 * A workspace switch inside an impersonated session is audited (#959, docs/ACCESS.md §6.4)
 * ---------------------------------------------------------------------------------------------- */

/**
 * `databaseHooks.session.update` is the one place every change of `activeOrganizationId` passes
 * through, so the tests drive the real handler and the real plugin endpoints and read the writer's
 * spy, never a hook in isolation. The session is made the way the console makes it: `admin()`'s own
 * `impersonateUser`, in process (its HTTP path answers `404`).
 */
describe('a workspace switch inside an impersonated session', () => {
  const ACTION = 'platform.user.impersonation_workspace_changed'

  let operatorId: string
  let targetId: string
  let targetEmail: string
  let operatorCookie: string
  let ownOrganizationId: string
  let secondOrganizationId: string
  let foreignOrganizationId: string
  let inviterCookie: string
  let inviterOrganizationId: string

  function organizationOf(email: string): string {
    const row = sqlite
      .prepare(
        'select m.organization_id as id from member m join user u on u.id = m.user_id where u.email = ?',
      )
      .get(email) as { id: string } | undefined
    if (row === undefined) throw new Error(`no membership for ${email}`)
    return row.id
  }

  function activeOrganizationOf(sessionCookieValue: string): string | null {
    const token = decodeURIComponent(sessionCookieValue.split('=')[1]).split(
      '.',
    )[0]
    const row = sqlite
      .prepare(
        'select active_organization_id as id from session where token = ?',
      )
      .get(token) as { id: string | null } | undefined
    if (row === undefined) throw new Error('no session row for the cookie')
    return row.id
  }

  /** A fresh impersonated session of the target, worn by the operator, as a `Cookie` header value. */
  async function impersonate(): Promise<string> {
    const result = await getAuth().api.impersonateUser({
      body: { userId: targetId },
      headers: new Headers({ cookie: operatorCookie }),
      returnHeaders: true,
    })
    // `impersonateUser` first expires the operator's cookie and then sets the worn one, under the
    // same name: the last `session_token` entry is the one that counts.
    const worn = result.headers
      .getSetCookie()
      .filter((entry) => entry.startsWith('planned.session_token='))
      .at(-1)
    if (worn === undefined) throw new Error('no worn session cookie')
    return worn.split(';')[0]
  }

  /** What the one expected row was written with. */
  function onlyEntry(): {
    actor: unknown
    entry: unknown
  } {
    expect(shared.appendPlatformAudit).toHaveBeenCalledTimes(1)
    const [, actor, entry] = shared.appendPlatformAudit.mock.calls[0] as [
      unknown,
      unknown,
      unknown,
    ]
    return { actor, entry }
  }

  const OPERATOR_ACTOR = () => ({
    userId: operatorId,
    actorKind: 'human',
    role: 'admin',
    tokenId: null,
  })

  beforeAll(async () => {
    operatorId = await createAccount('operator-959@planned.travel')
    setRole(operatorId, 'admin')
    targetEmail = 'target-959@planned.travel'
    targetId = await createAccount(targetEmail)
    // Accepting an invitation needs a verified address; the sign-up above does not send one here.
    sqlite
      .prepare('update user set email_verified = 1 where id = ?')
      .run(targetId)
    await createAccount('inviter-959@planned.travel')
    await createAccount('stranger-959@planned.travel')
    ownOrganizationId = organizationOf(targetEmail)
    foreignOrganizationId = organizationOf('stranger-959@planned.travel')
    inviterOrganizationId = organizationOf('inviter-959@planned.travel')

    secondOrganizationId = 'org_959_second'
    sqlite
      .prepare(
        'insert into organization (id, name, slug, created_at) values (?, ?, ?, ?)',
      )
      .run(secondOrganizationId, 'Second workspace', 'second-959', Date.now())
    sqlite
      .prepare(
        'insert into member (id, organization_id, user_id, role, created_at) values (?, ?, ?, ?, ?)',
      )
      .run(
        'mem_959_second',
        secondOrganizationId,
        targetId,
        'member',
        Date.now(),
      )

    shared.kv.clear()
    operatorCookie = sessionCookie(await signIn('operator-959@planned.travel'))
    inviterCookie = sessionCookie(await signIn('inviter-959@planned.travel'))
  })

  it('writes one row for an impersonated set-active over HTTP, naming the operator and both ids', async () => {
    const cookie = await impersonate()
    expect(activeOrganizationOf(cookie)).toBe(ownOrganizationId)

    const response = await post(
      '/organization/set-active',
      { organizationId: secondOrganizationId },
      cookie,
    )

    expect(response.status).toBe(200)
    expect(activeOrganizationOf(cookie)).toBe(secondOrganizationId)
    const { actor, entry } = onlyEntry()
    // The operator's own role, read from the operator's own row: the worn session is the target's.
    expect(actor).toEqual(OPERATOR_ACTOR())
    expect(entry).toEqual({
      action: ACTION,
      entityId: targetId,
      changes: {
        before: { organizationId: ownOrganizationId },
        after: { organizationId: secondOrganizationId },
      },
    })
  })

  it('records consecutive workspace pairs for two sequential HTTP switches', async () => {
    const cookie = await impersonate()

    for (const organizationId of [secondOrganizationId, ownOrganizationId]) {
      const response = await post(
        '/organization/set-active',
        { organizationId },
        cookie,
      )
      expect(response.status).toBe(200)
      expect(activeOrganizationOf(cookie)).toBe(organizationId)
    }

    expect(
      shared.appendPlatformAudit.mock.calls.map(([, actor, entry]) => ({
        actor,
        entry,
      })),
    ).toEqual([
      {
        actor: OPERATOR_ACTOR(),
        entry: {
          action: ACTION,
          entityId: targetId,
          changes: {
            before: { organizationId: ownOrganizationId },
            after: { organizationId: secondOrganizationId },
          },
        },
      },
      {
        actor: OPERATOR_ACTOR(),
        entry: {
          action: ACTION,
          entityId: targetId,
          changes: {
            before: { organizationId: secondOrganizationId },
            after: { organizationId: ownOrganizationId },
          },
        },
      },
    ])
  })

  it('leaves KV advanced without an audit row when the D1 session update fails over HTTP', async () => {
    const cookie = await impersonate()
    const token = decodeURIComponent(cookie.split('=')[1]).split('.')[0]
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    const { adapter } = await getAuth().$context
    const originalUpdate = adapter.update.bind(adapter)
    const update = vi
      .spyOn(adapter, 'update')
      .mockImplementation(async (input) => {
        if (
          input.model === 'session' &&
          Object.hasOwn(input.update, 'activeOrganizationId')
        ) {
          throw new Error('Injected D1 session update failure')
        }
        return originalUpdate(input)
      })
    const response = await post(
      '/organization/set-active',
      { organizationId: secondOrganizationId },
      cookie,
    )
    update.mockRestore()

    expect(response.status).toBe(500)
    expect(activeOrganizationOf(cookie)).toBe(ownOrganizationId)
    expect(JSON.parse(shared.kv.get(token) ?? 'null')).toMatchObject({
      session: {
        activeOrganizationId: secondOrganizationId,
      },
    })
    expect(shared.appendPlatformAudit).not.toHaveBeenCalled()
    const diagnostics = error.mock.calls.map(([line]) => String(line))
    expect(
      diagnostics.some((line) => {
        try {
          const diagnostic = JSON.parse(line)
          return (
            diagnostic.scope === 'auth' &&
            diagnostic.level === 'error' &&
            diagnostic.event === 'api.error'
          )
        } catch {
          return false
        }
      }),
    ).toBe(true)
    expect(diagnostics.join('\n')).not.toContain(token)
    expect(diagnostics.join('\n')).not.toContain(cookie)
  })

  it('writes the same row for the in-process call, which is what the server functions make', async () => {
    const cookie = await impersonate()

    await getAuth().api.setActiveOrganization({
      headers: new Headers({ cookie }),
      body: { organizationId: secondOrganizationId },
    })

    expect(onlyEntry().entry).toMatchObject({
      action: ACTION,
      entityId: targetId,
      changes: {
        before: { organizationId: ownOrganizationId },
        after: { organizationId: secondOrganizationId },
      },
    })
  })

  it('carries ids and nothing else in changes', async () => {
    const cookie = await impersonate()

    await post(
      '/organization/set-active',
      { organizationId: secondOrganizationId },
      cookie,
    )

    const { entry } = onlyEntry()
    const changes = (entry as { changes: { before: object; after: object } })
      .changes
    expect(Object.keys(changes)).toEqual(['before', 'after'])
    expect(Object.keys(changes.before)).toEqual(['organizationId'])
    expect(Object.keys(changes.after)).toEqual(['organizationId'])
  })

  it('writes the row for an accepted invitation, which activates the new workspace', async () => {
    const invitation = await getAuth().api.createInvitation({
      headers: new Headers({ cookie: inviterCookie }),
      body: {
        email: targetEmail,
        role: 'member',
        organizationId: inviterOrganizationId,
      },
    })
    const cookie = await impersonate()

    await getAuth().api.acceptInvitation({
      headers: new Headers({ cookie }),
      body: { invitationId: invitation.id },
    })

    expect(activeOrganizationOf(cookie)).toBe(inviterOrganizationId)
    expect(
      sqlite
        .prepare(
          'select count(*) as n from workspace_participants where organization_id = ? and user_id = ?',
        )
        .get(inviterOrganizationId, targetId),
    ).toEqual({ n: 1 })
    expect(onlyEntry().entry).toMatchObject({
      action: ACTION,
      entityId: targetId,
      changes: {
        before: { organizationId: ownOrganizationId },
        after: { organizationId: inviterOrganizationId },
      },
    })
  })

  it('refuses impersonated HTTP leave without deleting membership or recording a workspace change', async () => {
    // A workspace of its own, so the membership this test deletes is not one the other tests use.
    const leavingOrganizationId = 'org_959_leave'
    sqlite
      .prepare(
        'insert into organization (id, name, slug, created_at) values (?, ?, ?, ?)',
      )
      .run(leavingOrganizationId, 'Leaving workspace', 'leave-959', Date.now())
    sqlite
      .prepare(
        'insert into member (id, organization_id, user_id, role, created_at) values (?, ?, ?, ?, ?)',
      )
      .run(
        'mem_959_leave',
        leavingOrganizationId,
        targetId,
        'member',
        Date.now(),
      )
    const cookie = await impersonate()
    await post(
      '/organization/set-active',
      { organizationId: leavingOrganizationId },
      cookie,
    )
    shared.appendPlatformAudit.mockClear()

    const response = await post(
      '/organization/leave',
      { organizationId: leavingOrganizationId },
      cookie,
    )

    expect(response.status).toBe(404)
    expect(activeOrganizationOf(cookie)).toBe(leavingOrganizationId)
    expect(shared.appendPlatformAudit).not.toHaveBeenCalled()
  })

  it('logs at error, and writes no row, when an impersonated update reaches the hook with no request context', async () => {
    // Better Auth passes `context = null` when its async-local request context is missing. Nothing
    // pairs such an update with a previous workspace, so the gap must be named, never silent.
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    const after = getAuth().options.databaseHooks?.session?.update?.after

    await after?.(
      {
        userId: targetId,
        impersonatedBy: operatorId,
        activeOrganizationId: secondOrganizationId,
      } as never,
      null,
    )
    const lines = error.mock.calls.map(([line]) => String(line))
    error.mockRestore()

    expect(after).toBeTypeOf('function')
    expect(shared.appendPlatformAudit).not.toHaveBeenCalled()
    expect(
      lines.some((line) =>
        line.includes('audit.impersonation-workspace.no-context'),
      ),
    ).toBe(true)
  })

  it('has no create-organization path to audit: the plugin refuses it, and so does createWorkspace', async () => {
    const cookie = await impersonate()

    const response = await post(
      '/organization/create',
      { name: 'Operator made', slug: 'operator-made-959' },
      cookie,
    )

    expect(response.status).toBe(403)
    expect(shared.appendPlatformAudit).not.toHaveBeenCalled()
  })

  it('writes the row, with a null after, when set-active refuses a workspace the target is not in', async () => {
    // The plugin clears the active workspace *before* it refuses (`crud-org.mjs`), so the session
    // did move: a refused request still changed `activeOrganizationId`, and the ledger says so.
    const cookie = await impersonate()

    const response = await post(
      '/organization/set-active',
      { organizationId: foreignOrganizationId },
      cookie,
    )

    expect(response.status).toBe(403)
    expect(activeOrganizationOf(cookie)).toBeNull()
    expect(onlyEntry().entry).toEqual({
      action: ACTION,
      entityId: targetId,
      changes: {
        before: { organizationId: ownOrganizationId },
        after: { organizationId: null },
      },
    })
  })

  it('writes the row, with a null after, when get-organization clears the workspace of a non-member', async () => {
    const cookie = await impersonate()

    const response = await get(
      `${AUTH_BASE}/organization/get-organization?organizationId=${foreignOrganizationId}`,
      cookie,
    )

    expect(response.status).toBe(403)
    expect(onlyEntry().entry).toMatchObject({
      action: ACTION,
      changes: {
        before: { organizationId: ownOrganizationId },
        after: { organizationId: null },
      },
    })
  })

  it('writes nothing for a switch made by a session nobody is wearing', async () => {
    shared.kv.clear()
    const cookie = sessionCookie(await signIn(targetEmail))

    const response = await post(
      '/organization/set-active',
      { organizationId: secondOrganizationId },
      cookie,
    )

    expect(response.status).toBe(200)
    expect(shared.appendPlatformAudit).not.toHaveBeenCalled()
  })

  it('writes nothing, and reads nothing, when an impersonated session is merely refreshed', async () => {
    // An impersonated session lives 900 seconds against a 30-day `expiresIn`, so every read of it is
    // past `updateAge` and rewrites `expiresAt`: the update that must stay free.
    const cookie = await impersonate()
    const { adapter } = await getAuth().$context
    const findOne = vi.spyOn(adapter, 'findOne')

    const response = await get(`${AUTH_BASE}/get-session`, cookie)

    expect(response.status).toBe(200)
    expect(shared.appendPlatformAudit).not.toHaveBeenCalled()
    expect(
      findOne.mock.calls.filter(([query]) => query.model === 'user'),
    ).toEqual([])
    findOne.mockRestore()
  })

  it('lets the switch succeed when the audit insert is rejected', async () => {
    shared.appendPlatformAudit.mockRejectedValueOnce(
      new Error('the audit sink is unreachable'),
    )
    const cookie = await impersonate()

    const response = await post(
      '/organization/set-active',
      { organizationId: secondOrganizationId },
      cookie,
    )

    expect(response.status).toBe(200)
    expect(activeOrganizationOf(cookie)).toBe(secondOrganizationId)
    expect(shared.appendPlatformAudit).toHaveBeenCalledTimes(1)
  })

  it("writes no row, and still switches, when the operator's role cannot be read", async () => {
    // Never `role: null`: that resolves to `user`, and a row with the wrong role is worse than none.
    const cookie = await impersonate()
    const { adapter } = await getAuth().$context
    const original = adapter.findOne.bind(adapter)
    const findOne = vi
      .spyOn(adapter, 'findOne')
      .mockImplementation((query) =>
        query.model === 'user' && query.select?.[0] === 'role'
          ? Promise.reject(new Error('the user table is unreachable'))
          : original(query),
      )

    const response = await post(
      '/organization/set-active',
      { organizationId: secondOrganizationId },
      cookie,
    )
    findOne.mockRestore()

    expect(response.status).toBe(200)
    expect(activeOrganizationOf(cookie)).toBe(secondOrganizationId)
    expect(shared.appendPlatformAudit).not.toHaveBeenCalled()
  })
})

/** Product-created invitations retain the real recipient checks and participation anchor. */
describe('product workspace invitations and the recipient HTTP endpoints', () => {
  it('accepts once, rejects expired/revoked invitations, and preserves the participation anchor', async () => {
    const { createScope } = await import('#/server/repos/base')
    const { subscribeTenant } = await import('#/server/repos/__tests__/harness')
    const inviterId = await createAccount('lifecycle-owner@planned.travel')
    const recipientEmail = 'lifecycle-recipient@planned.travel'
    const recipientId = await createAccount(recipientEmail)
    sqlite
      .prepare('update user set email_verified = 1 where id = ?')
      .run(recipientId)
    const org = sqlite
      .prepare('select organization_id as id from member where user_id = ?')
      .get(inviterId) as { id: string }
    const scope = createScope(
      drizzle(async (query, params, method) =>
        runStatement(sqlite, query, params, method),
      ),
      {
        userId: inviterId,
        organizationId: org.id,
        role: 'owner',
        impersonatedBy: null,
      },
    )
    await subscribeTenant(scope, 'crew', 10)
    const send = vi.fn().mockResolvedValue(undefined)
    const audit = vi.fn().mockResolvedValue(undefined)
    const ports = {
      scope,
      baseUrl: BASE_URL,
      now: () => new Date(),
      send,
      audit,
    }
    const invited = await inviteToWorkspace(ports, {
      email: recipientEmail,
      role: 'member',
    })
    if (!invited.ok) throw new Error('invitation was refused')
    const recipientCookie = sessionCookie(await signIn(recipientEmail))
    const ownerCookie = sessionCookie(
      await signIn('lifecycle-owner@planned.travel'),
    )
    expect(
      (
        await post(
          '/organization/accept-invitation',
          { invitationId: invited.invitationId },
          ownerCookie,
        )
      ).status,
    ).toBe(403)
    sqlite
      .prepare('update invitation set expires_at = ? where id = ?')
      .run(Date.now() - 10000, invited.invitationId)
    expect(
      (
        await post(
          '/organization/accept-invitation',
          { invitationId: invited.invitationId },
          recipientCookie,
        )
      ).status,
    ).toBe(400)
    expect(
      await resendWorkspaceInvitation(ports, {
        invitationId: invited.invitationId,
      }),
    ).toMatchObject({ ok: true, delivered: true })
    expect(
      (
        await post(
          '/organization/accept-invitation',
          { invitationId: invited.invitationId },
          recipientCookie,
        )
      ).status,
    ).toBe(200)
    expect(
      (
        await post(
          '/organization/accept-invitation',
          { invitationId: invited.invitationId },
          recipientCookie,
        )
      ).status,
    ).toBe(400)
    expect(
      sqlite
        .prepare(
          'select count(*) as n from workspace_participants where organization_id = ? and user_id = ?',
        )
        .get(org.id, recipientId),
    ).toEqual({ n: 1 })
    expect(
      await revokeWorkspaceInvitation(ports, {
        invitationId: invited.invitationId,
      }),
    ).toMatchObject({ ok: false, reason: 'not-found' })
    const withdrawn = await inviteToWorkspace(ports, {
      email: 'withdrawn@example.com',
      role: 'member',
    })
    if (!withdrawn.ok) throw new Error('invitation was refused')
    await revokeWorkspaceInvitation(ports, {
      invitationId: withdrawn.invitationId,
    })
    expect(
      (
        await post(
          '/organization/accept-invitation',
          { invitationId: withdrawn.invitationId },
          recipientCookie,
        )
      ).status,
    ).toBe(400)
    expect(send).toHaveBeenCalledTimes(3)
  })
})

it('keeps recipient rejection open and lets only one of acceptance or revocation win', async () => {
  const { createScope } = await import('#/server/repos/base')
  const { subscribeTenant } = await import('#/server/repos/__tests__/harness')
  const inviterId = await createAccount('race-owner@planned.travel')
  const recipientEmail = 'race-recipient@planned.travel'
  const recipientId = await createAccount(recipientEmail)
  sqlite
    .prepare('update user set email_verified = 1 where id = ?')
    .run(recipientId)
  const org = sqlite
    .prepare('select organization_id as id from member where user_id = ?')
    .get(inviterId) as { id: string }
  const db = drizzle(async (query, params, method) =>
    runStatement(sqlite, query, params, method),
  )
  const scope = createScope(db, {
    userId: inviterId,
    organizationId: org.id,
    role: 'owner',
    impersonatedBy: null,
  })
  await subscribeTenant(scope, 'crew', 10)
  const ports = {
    scope,
    baseUrl: BASE_URL,
    now: () => new Date(),
    send: vi.fn().mockResolvedValue(undefined),
    audit: vi.fn().mockResolvedValue(undefined),
  }
  const cookie = sessionCookie(await signIn(recipientEmail))
  const declined = await inviteToWorkspace(ports, {
    email: recipientEmail,
    role: 'member',
  })
  if (!declined.ok) throw new Error('invitation was refused')
  expect(
    (
      await post(
        '/organization/reject-invitation',
        { invitationId: declined.invitationId },
        cookie,
      )
    ).status,
  ).toBe(200)
  expect(
    await resendWorkspaceInvitation(ports, {
      invitationId: declined.invitationId,
    }),
  ).toMatchObject({ ok: false, reason: 'not-found' })
  const raced = await inviteToWorkspace(ports, {
    email: recipientEmail,
    role: 'member',
  })
  if (!raced.ok) throw new Error('invitation was refused')
  const [acceptance, revocation] = await Promise.all([
    post(
      '/organization/accept-invitation',
      { invitationId: raced.invitationId },
      cookie,
    ),
    revokeWorkspaceInvitation(ports, { invitationId: raced.invitationId }),
  ])
  const state = sqlite
    .prepare('select status from invitation where id = ?')
    .get(raced.invitationId) as { status: string }
  const membership = sqlite
    .prepare(
      'select count(*) as n from member where organization_id = ? and user_id = ?',
    )
    .get(org.id, recipientId)
  if (state.status === 'accepted') {
    expect(acceptance.status).toBe(200)
    expect(revocation).toMatchObject({ ok: false, reason: 'not-found' })
    expect(membership).toEqual({ n: 1 })
  } else {
    expect(state.status).toBe('canceled')
    expect(acceptance.status).toBe(400)
    expect(revocation).toMatchObject({ ok: true })
    expect(membership).toEqual({ n: 0 })
  }
})

it('review: acceptance must not release a reserved seat before membership insert', async () => {
  shared.kv.clear()
  const { createScope } = await import('#/server/repos/base')
  const { subscribeTenant } = await import('#/server/repos/__tests__/harness')
  const { createInvitation, listPendingInvitations, countMembers } =
    await import('#/server/repos/members')
  const owner = await createAccount('boundary-owner@planned.travel')
  const email = 'boundary-recipient@planned.travel'
  const recipient = await createAccount(email)
  sqlite
    .prepare('update user set email_verified = 1 where id = ?')
    .run(recipient)
  const org = sqlite
    .prepare('select organization_id as id from member where user_id = ?')
    .get(owner) as { id: string }
  const db = drizzle(async (q, p, m) => runStatement(sqlite, q, p, m))
  const scope = createScope(db, {
    userId: owner,
    organizationId: org.id,
    role: 'owner',
    impersonatedBy: null,
  })
  await subscribeTenant(scope, 'crew', 10)
  const invitation = await createInvitation(scope, {
    email,
    expiresAt: new Date(Date.now() + 86400000),
  })
  for (let i = 0; i < 8; i++)
    await createInvitation(scope, {
      email: `reserved${i}@example.com`,
      expiresAt: new Date(Date.now() + 86400000),
    })
  expect(
    (await countMembers(scope)) + (await listPendingInvitations(scope)).length,
  ).toBe(10)
  const cookie = sessionCookie(await signIn(email))
  const competingClaim = vi.fn(async () => {
    await expect(
      createInvitation(scope, {
        email,
        expiresAt: new Date(Date.now() + 86400000),
      }),
    ).rejects.toMatchObject({ code: 'ALREADY_MEMBER' })
    await expect(
      createInvitation(scope, {
        email: 'stolen-seat@example.com',
        expiresAt: new Date(Date.now() + 86400000),
      }),
    ).rejects.toThrow()
  })
  interleave = competingClaim
  expect(
    (
      await post(
        '/organization/accept-invitation',
        { invitationId: invitation.id },
        cookie,
      )
    ).status,
  ).toBe(200)
  expect(competingClaim).toHaveBeenCalledTimes(1)
  expect(interleave).toBeUndefined()
  expect(
    (await countMembers(scope)) + (await listPendingInvitations(scope)).length,
  ).toBe(10)
})

it('keeps the in-process acceptance contract and durable membership after activation failure', async () => {
  shared.kv.clear()
  const { createScope } = await import('#/server/repos/base')
  const { createInvitation } = await import('#/server/repos/members')
  const { subscribeTenant } = await import('#/server/repos/__tests__/harness')
  const owner = await createAccount('atomic-api-owner@planned.travel')
  const email = 'atomic-api-recipient@planned.travel'
  const recipient = await createAccount(email)
  sqlite
    .prepare('update user set email_verified = 1 where id = ?')
    .run(recipient)
  const org = sqlite
    .prepare('select organization_id as id from member where user_id = ?')
    .get(owner) as { id: string }
  const ownerScope = createScope(repositoryDatabase, {
    userId: owner,
    organizationId: org.id,
    role: 'owner',
    impersonatedBy: null,
  })
  await subscribeTenant(ownerScope, 'crew', 10)
  const invitation = await createInvitation(ownerScope, {
    email,
    expiresAt: new Date(Date.now() + 86400000),
  })
  const cookie = sessionCookie(await signIn(email))
  const headers = new Headers({ cookie })
  const context = await getAuth().$context
  const activation = vi
    .spyOn(context.internalAdapter, 'updateSession')
    .mockRejectedValueOnce(new Error('KV activation unavailable'))
  try {
    await expect(
      getAuth().api.acceptInvitation({
        body: { invitationId: invitation.id },
        headers,
      }),
    ).rejects.toMatchObject({
      body: { code: 'USER_IS_ALREADY_A_MEMBER_OF_THIS_ORGANIZATION' },
    })
  } finally {
    activation.mockRestore()
  }
  expect(
    sqlite
      .prepare('select status from invitation where id = ?')
      .get(invitation.id),
  ).toEqual({ status: 'accepted' })
  expect(
    sqlite
      .prepare(
        'select count(*) as n from member where organization_id = ? and user_id = ?',
      )
      .get(org.id, recipient),
  ).toEqual({ n: 1 })
  expect(
    sqlite
      .prepare(
        'select count(*) as n from workspace_participants where organization_id = ? and user_id = ?',
      )
      .get(org.id, recipient),
  ).toEqual({ n: 1 })
  expect(
    (
      await post(
        '/organization/accept-invitation',
        { invitationId: invitation.id },
        cookie,
      )
    ).status,
  ).toBe(400)
  expect(
    (await post('/organization/set-active', { organizationId: org.id }, cookie))
      .status,
  ).toBe(200)
  const session = await getAuth().api.getSession({ headers })
  expect(session?.session.activeOrganizationId).toBe(org.id)

  const nextEmail = 'atomic-api-next@planned.travel'
  const next = await createAccount(nextEmail)
  sqlite.prepare('update user set email_verified = 1 where id = ?').run(next)
  const nextInvite = await createInvitation(ownerScope, {
    email: nextEmail,
    expiresAt: new Date(Date.now() + 86400000),
  })
  const nextHeaders = new Headers({
    cookie: sessionCookie(await signIn(nextEmail)),
  })
  const accepted = await getAuth().api.acceptInvitation({
    body: { invitationId: nextInvite.id },
    headers: nextHeaders,
    returnHeaders: true,
  })
  expect(accepted.response.invitation).toMatchObject({
    id: nextInvite.id,
    status: 'accepted',
    organizationId: org.id,
  })
  expect(accepted.response.member).toMatchObject({
    userId: next,
    role: 'member',
    organizationId: org.id,
  })
  expect(accepted.headers).toBeInstanceOf(Headers)
  expect(
    (await getAuth().api.getSession({ headers: nextHeaders }))?.session
      .activeOrganizationId,
  ).toBe(org.id)
})

describe('two-factor setup protects a working factor', () => {
  let nextAccount = 0
  let nextAddress = 0

  // Every call has a new IP; the plugin's production 3-per-10-seconds limit stays intact.
  function factorPost(path: string, body: unknown, cookie?: string) {
    return getAuth().handler(
      new Request(`${AUTH_BASE}${path}`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          origin: BASE_URL,
          'cf-connecting-ip': `192.0.2.${++nextAddress}`,
          ...(cookie ? { cookie } : {}),
        },
        body: JSON.stringify(body),
      }),
    )
  }

  async function person() {
    const email = `factor-${++nextAccount}@planned.travel`
    const created = await factorPost('/sign-up/email', {
      email,
      password: PASSWORD,
      name: email,
    })
    expect(created.status).toBe(200)
    const { user } = (await created.json()) as { user: { id: string } }
    const signedIn = await factorPost('/sign-in/email', {
      email,
      password: PASSWORD,
    })
    expect(signedIn.status).toBe(200)
    return { id: user.id, cookie: sessionCookie(signedIn) }
  }

  function stored(id: string) {
    return sqlite.prepare('select * from two_factor where user_id = ?').get(id)
  }

  async function codeFor(id: string) {
    const row = stored(id) as { secret: string }
    const context = await getAuth().$context
    const secret = await symmetricDecrypt({
      key: context.secretConfig,
      data: row.secret,
    })
    return (await getAuth().api.generateTOTP({ body: { secret } })).code
  }

  async function enrol(cookie: string) {
    const response = await factorPost(
      '/two-factor/enable',
      { password: PASSWORD },
      cookie,
    )
    expect(response.status).toBe(200)
    return response.json()
  }

  it('bounds password guesses across calls per session and leaves another session usable', async () => {
    const { cookie } = await person()
    const other = await factorPost('/sign-in/email', {
      email: `factor-${nextAccount}@planned.travel`,
      password: PASSWORD,
    })
    for (let i = 0; i < 5; i++) {
      const response = await factorPost(
        i % 2 ? '/change-password' : '/two-factor/enable',
        i % 2
          ? { currentPassword: 'wrong-password', newPassword: PASSWORD }
          : { password: 'wrong-password' },
        cookie,
      )
      expect(await response.json()).toMatchObject({ code: 'INVALID_PASSWORD' })
    }
    const context = await getAuth().$context
    const verify = vi.spyOn(context.password, 'verify')
    for (const path of [
      '/two-factor/enable',
      '/two-factor/get-totp-uri',
      '/two-factor/generate-backup-codes',
      '/two-factor/disable',
      '/change-password',
    ]) {
      for (const password of [PASSWORD, 'wrong-password']) {
        const response = await factorPost(
          path,
          { password, currentPassword: password, newPassword: PASSWORD },
          cookie,
        )
        expect(response.status).toBe(403)
        expect(await response.json()).toMatchObject({
          code: 'PASSWORD_ATTEMPTS_LOCKED',
        })
      }
    }
    expect(verify).not.toHaveBeenCalled()
    expect(
      (
        await factorPost(
          '/two-factor/enable',
          { password: PASSWORD },
          sessionCookie(other),
        )
      ).status,
    ).toBe(200)
  })

  it('resets wrong guesses after a successful password check', async () => {
    const { cookie } = await person()
    for (let round = 0; round < 2; round++) {
      for (let i = 0; i < 4; i++) {
        const response = await factorPost(
          '/two-factor/enable',
          { password: 'wrong-password' },
          cookie,
        )
        expect(await response.json()).toMatchObject({
          code: 'INVALID_PASSWORD',
        })
      }
      expect(
        (await factorPost('/two-factor/enable', { password: PASSWORD }, cookie))
          .status,
      ).toBe(200)
    }
  })

  it.each([
    '/two-factor/get-totp-uri',
    '/two-factor/generate-backup-codes',
    '/two-factor/disable',
  ])('counts wrong passwords on %s', async (path) => {
    const { id, cookie: initialCookie } = await person()
    await enrol(initialCookie)
    const confirmed = await factorPost(
      '/two-factor/verify-totp',
      { code: await codeFor(id) },
      initialCookie,
    )
    expect(confirmed.status).toBe(200)
    const cookie = sessionCookie(confirmed)
    for (let i = 0; i < 5; i++) {
      const response = await factorPost(
        path,
        { password: 'wrong-password' },
        cookie,
      )
      expect(await response.json()).toMatchObject({ code: 'INVALID_PASSWORD' })
    }
    expect(
      (
        await factorPost(
          '/change-password',
          { currentPassword: PASSWORD, newPassword: PASSWORD },
          cookie,
        )
      ).status,
    ).toBe(403)
  })

  it.each(['read', 'create', 'reserve', 'finalize'] as const)(
    'fails closed on a counter %s error',
    async (operation) => {
      const { cookie } = await person()
      if (operation === 'reserve') {
        await factorPost(
          '/change-password',
          { currentPassword: 'wrong-password', newPassword: PASSWORD },
          cookie,
        )
      }
      const context = await getAuth().$context
      const verify = vi.spyOn(context.password, 'verify')
      let fault: { mockRestore: () => void }
      if (operation === 'read') {
        const original = context.adapter.findOne.bind(context.adapter)
        fault = vi
          .spyOn(context.adapter, 'findOne')
          .mockImplementation(async (input) => {
            if (input.model === 'verification')
              throw new Error('counter unavailable')
            return original(input)
          })
      } else if (operation === 'create') {
        const original = context.adapter.create.bind(context.adapter)
        fault = vi
          .spyOn(context.adapter, 'create')
          .mockImplementation(async (input) => {
            if (input.model === 'verification')
              throw new Error('counter unavailable')
            return original(input)
          })
      } else {
        const original = context.adapter.update.bind(context.adapter)
        fault = vi
          .spyOn(context.adapter, 'update')
          .mockImplementation(async (input) => {
            if (input.model === 'verification')
              throw new Error('counter unavailable')
            return original(input)
          })
      }
      const response = await factorPost(
        '/change-password',
        {
          currentPassword: PASSWORD,
          newPassword: operation === 'finalize' ? `${PASSWORD}-new` : PASSWORD,
        },
        cookie,
      )
      expect(response.status).toBe(403)
      expect(await response.json()).toMatchObject({
        code:
          operation === 'finalize'
            ? 'PASSWORD_ATTEMPTS_RESULT_UNKNOWN'
            : 'PASSWORD_ATTEMPTS_LOCKED',
      })
      if (operation !== 'finalize') expect(verify).not.toHaveBeenCalled()
      fault.mockRestore()
      if (operation === 'finalize') {
        expect(
          (
            await factorPost('/sign-in/email', {
              email: `factor-${nextAccount}@planned.travel`,
              password: `${PASSWORD}-new`,
            })
          ).status,
        ).toBe(200)
        expect(
          (
            await factorPost(
              '/change-password',
              {
                currentPassword: PASSWORD,
                newPassword:
                  operation === 'finalize' ? `${PASSWORD}-new` : PASSWORD,
              },
              cookie,
            )
          ).status,
        ).toBe(403)
      }
    },
  )

  it('reports an uncertain outcome when backup codes changed before finalization failed', async () => {
    const { id, cookie: initialCookie } = await person()
    await enrol(initialCookie)
    const confirmed = await factorPost(
      '/two-factor/verify-totp',
      { code: await codeFor(id) },
      initialCookie,
    )
    const cookie = sessionCookie(confirmed)
    const before = stored(id)
    const context = await getAuth().$context
    const original = context.adapter.update.bind(context.adapter)
    const fault = vi
      .spyOn(context.adapter, 'update')
      .mockImplementation(async (input) => {
        if (
          input.model === 'verification' &&
          typeof input.update.value === 'string' &&
          input.update.value.includes('"pending":false')
        )
          throw new Error('finalization unavailable')
        return original(input)
      })
    const response = await factorPost(
      '/two-factor/generate-backup-codes',
      { password: PASSWORD },
      cookie,
    )
    expect(response.status).toBe(403)
    expect(await response.json()).toMatchObject({
      code: 'PASSWORD_ATTEMPTS_RESULT_UNKNOWN',
    })
    expect(stored(id)).not.toEqual(before)
    fault.mockRestore()
    expect(
      (
        await factorPost(
          '/change-password',
          { currentPassword: PASSWORD, newPassword: PASSWORD },
          cookie,
        )
      ).status,
    ).toBe(403)
  })

  it('refuses a missing session without retrying the read in the password endpoint', async () => {
    const { cookie } = await person()
    const context = await getAuth().$context
    const verify = vi.spyOn(context.password, 'verify')
    const find = vi
      .spyOn(context.internalAdapter, 'findSession')
      .mockResolvedValueOnce(null)
    const response = await factorPost(
      '/change-password',
      { currentPassword: PASSWORD, newPassword: PASSWORD },
      cookie,
    )
    expect(response.status).toBe(401)
    expect(find).toHaveBeenCalledTimes(1)
    expect(verify).not.toHaveBeenCalled()
  })

  it('refuses an unconfirmed counter insert before checking the password', async () => {
    const { cookie } = await person()
    const context = await getAuth().$context
    const verify = vi.spyOn(context.password, 'verify')
    vi.spyOn(context.adapter, 'create').mockResolvedValueOnce({})
    const response = await factorPost(
      '/change-password',
      { currentPassword: PASSWORD, newPassword: PASSWORD },
      cookie,
    )
    expect(response.status).toBe(403)
    expect(verify).not.toHaveBeenCalled()
  })

  it.each([false, true])(
    'refuses concurrent losers before checking a password (existing=%s)',
    async (existing) => {
      const { cookie } = await person()
      if (existing)
        await factorPost(
          '/change-password',
          { currentPassword: 'wrong-password', newPassword: PASSWORD },
          cookie,
        )
      const context = await getAuth().$context
      const verify = vi.spyOn(context.password, 'verify')
      const original = context.adapter.findOne.bind(context.adapter)
      let release: () => void = () => undefined
      const barrier = new Promise<void>((resolve) => {
        release = resolve
      })
      let reads = 0
      vi.spyOn(context.adapter, 'findOne').mockImplementation(async (input) => {
        const row = await original(input)
        if (input.model === 'verification') {
          if (++reads === 2) release()
          await barrier
        }
        return row
      })
      const responses = await Promise.all(
        [1, 2].map(() =>
          factorPost(
            '/change-password',
            { currentPassword: 'wrong-password', newPassword: PASSWORD },
            cookie,
          ),
        ),
      )
      expect(responses.map((response) => response.status).sort()).toEqual([
        400, 403,
      ])
      expect(verify).toHaveBeenCalledTimes(1)
    },
  )

  it('uses only the Cloudflare address for session metadata and rate-limit buckets', async () => {
    const { cookie } = await person()
    const call = (ip: string, forwarded: string) =>
      getAuth().handler(
        new Request(`${AUTH_BASE}/change-password`, {
          method: 'POST',
          headers: {
            cookie,
            origin: BASE_URL,
            'content-type': 'application/json',
            'cf-connecting-ip': ip,
            'x-forwarded-for': forwarded,
          },
          body: JSON.stringify({
            currentPassword: PASSWORD,
            newPassword: PASSWORD,
          }),
        }),
      )
    for (const forwarded of ['1.2.3.4', '9.8.7.6', '1.2.3.4, 5.6.7.8'])
      expect((await call('198.51.100.1', forwarded)).status).toBe(200)
    expect((await call('198.51.100.1', '8.8.8.8')).status).toBe(429)
    expect((await call('198.51.100.2', '8.8.8.8')).status).toBe(200)
    const signed = await getAuth().handler(
      new Request(`${AUTH_BASE}/sign-in/email`, {
        method: 'POST',
        headers: {
          origin: BASE_URL,
          'content-type': 'application/json',
          'cf-connecting-ip': '198.51.100.3',
          'x-forwarded-for': '1.2.3.4, 5.6.7.8',
        },
        body: JSON.stringify({
          email: `factor-${nextAccount}@planned.travel`,
          password: PASSWORD,
        }),
      }),
    )
    const session = await getAuth().api.getSession({
      headers: new Headers({ cookie: sessionCookie(signed) }),
    })
    expect(session?.session.ipAddress).toBe('198.51.100.3')
  })

  it('includes passkey removal guesses in the session counter', async () => {
    const { id, cookie } = await person()
    const context = await getAuth().$context
    const passkey = await context.adapter.create<{ id: string }>({
      model: 'passkey',
      data: {
        userId: id,
        credentialId: crypto.randomUUID(),
        publicKey: 'unused',
        algorithm: -7,
        counter: 0,
        deviceType: 'singleDevice',
        backedUp: false,
        createdAt: new Date(),
      },
    })
    for (let i = 0; i < 5; i++) {
      const response = await factorPost(
        i % 2 ? '/change-password' : '/passkey/delete',
        i % 2
          ? { currentPassword: 'wrong-password', newPassword: PASSWORD }
          : { id: passkey.id, password: 'wrong-password' },
        cookie,
      )
      expect(await response.json()).toMatchObject({
        code: i % 2 ? 'INVALID_PASSWORD' : 'PASSKEY_INVALID_PASSWORD',
      })
    }
    const verify = vi.spyOn(context.password, 'verify')
    expect(
      (
        await factorPost(
          '/passkey/delete',
          { id: passkey.id, password: PASSWORD },
          cookie,
        )
      ).status,
    ).toBe(403)
    expect(verify).not.toHaveBeenCalled()
    expect(
      await context.adapter.findOne({
        model: 'passkey',
        where: [{ field: 'id', value: passkey.id }],
      }),
    ).toBeTruthy()
  })

  it('does not reset wrong guesses on unrelated passkey refusals or passwordless success', async () => {
    const { id, cookie } = await person()
    const context = await getAuth().$context
    for (let i = 0; i < 4; i++) {
      await factorPost(
        '/change-password',
        { currentPassword: 'wrong-password', newPassword: PASSWORD },
        cookie,
      )
    }
    expect(
      (
        await factorPost(
          '/passkey/delete',
          { id: 'not-my-passkey', password: PASSWORD },
          cookie,
        )
      ).status,
    ).toBe(404)
    const key = await context.adapter.create<{ id: string }>({
      model: 'passkey',
      data: {
        userId: id,
        credentialId: crypto.randomUUID(),
        publicKey: 'unused',
        algorithm: -7,
        counter: 0,
        deviceType: 'singleDevice',
        backedUp: false,
        createdAt: new Date(),
      },
    })
    expect(
      (await factorPost('/passkey/delete', { id: key.id }, cookie)).status,
    ).toBe(400)
    const account = await context.internalAdapter.findCredentialAccount(id)
    if (!account) throw new Error('Missing credential account')
    await context.adapter.update({
      model: 'account',
      where: [{ field: 'id', value: account.id }],
      update: { password: null },
    })
    expect(
      (await factorPost('/passkey/delete', { id: key.id }, cookie)).status,
    ).toBe(200)
    await context.adapter.update({
      model: 'account',
      where: [{ field: 'id', value: account.id }],
      update: { password: account.password },
    })
    expect(
      (
        await factorPost(
          '/change-password',
          { currentPassword: 'wrong-password', newPassword: PASSWORD },
          cookie,
        )
      ).status,
    ).toBe(400)
    expect(
      (
        await factorPost(
          '/change-password',
          { currentPassword: PASSWORD, newPassword: PASSWORD },
          cookie,
        )
      ).status,
    ).toBe(403)
  })

  it.each([
    '/two-factor/enable',
    '/two-factor/get-totp-uri',
    '/two-factor/generate-backup-codes',
    '/two-factor/disable',
  ])('keeps the three-per-ten-second window on %s', async (path) => {
    const { id, cookie: initialCookie } = await person()
    let cookie = initialCookie
    if (path !== '/two-factor/enable') {
      await enrol(cookie)
      const confirmed = await factorPost(
        '/two-factor/verify-totp',
        { code: await codeFor(id) },
        cookie,
      )
      cookie = sessionCookie(confirmed)
    }
    const ip = `203.0.113.${++nextAddress}`
    const call = () =>
      getAuth().handler(
        new Request(`${AUTH_BASE}${path}`, {
          method: 'POST',
          headers: {
            cookie,
            origin: BASE_URL,
            'content-type': 'application/json',
            'cf-connecting-ip': ip,
          },
          body: JSON.stringify({ password: 'wrong-password' }),
        }),
      )
    for (let i = 0; i < 3; i++) expect((await call()).status).toBe(400)
    expect((await call()).status).toBe(429)
  })

  it('closes the unused verify-password HTTP endpoint', async () => {
    const { cookie } = await person()
    expect(
      (await factorPost('/verify-password', { password: PASSWORD }, cookie))
        .status,
    ).toBe(404)
  })

  it.each([
    { flag: true, row: 'verified' },
    { flag: true, row: 'none' },
    { flag: true, row: 'unverified' },
    { flag: false, row: 'verified' },
  ])(
    'refuses flag=$flag with $row row using fresh state',
    async ({ flag, row }) => {
      const { id, cookie } = await person()
      if (row !== 'none') await enrol(cookie)
      sqlite
        .prepare('update user set two_factor_enabled = ? where id = ?')
        .run(flag ? 1 : 0, id)
      if (row !== 'none') {
        sqlite
          .prepare('update two_factor set verified = ? where user_id = ?')
          .run(row === 'verified' ? 1 : 0, id)
      }
      const attemptsBefore = sqlite
        .prepare(
          "select id, value from verification where id like 'password-attempts:%' order by id",
        )
        .all()
      const before = stored(id)
      const response = await factorPost(
        '/two-factor/enable',
        { password: PASSWORD },
        cookie,
      )
      expect(response.status).toBe(400)
      expect(await response.json()).toMatchObject({
        code: 'TWO_FACTOR_ALREADY_ENABLED',
      })
      expect(
        sqlite
          .prepare(
            "select id, value from verification where id like 'password-attempts:%' order by id",
          )
          .all(),
      ).toEqual(attemptsBefore)
      expect(stored(id)).toEqual(before)
      if (row === 'verified') {
        const verification = await factorPost(
          '/two-factor/verify-totp',
          { code: await codeFor(id) },
          cookie,
        )
        expect(verification.status).toBe(200)
      }
    },
  )

  it('allows a new setup, an abandoned setup, and a setup after disable', async () => {
    const { id, cookie } = await person()
    await enrol(cookie)
    const abandoned = stored(id)
    await enrol(cookie)
    expect(stored(id)).not.toEqual(abandoned)
    const verified = await factorPost(
      '/two-factor/verify-totp',
      { code: await codeFor(id) },
      cookie,
    )
    expect(verified.status).toBe(200)
    const enabledCookie = sessionCookie(verified)
    const disabled = await factorPost(
      '/two-factor/disable',
      { password: PASSWORD },
      enabledCookie,
    )
    expect(disabled.status).toBe(200)
    expect(stored(id)).toBeUndefined()
    await enrol(sessionCookie(disabled))
  })

  it('leaves an unauthenticated request to the endpoint 401', async () => {
    const response = await factorPost('/two-factor/enable', {
      password: PASSWORD,
    })
    expect(response.status).toBe(401)
    expect(await response.json()).toMatchObject({ code: 'UNAUTHORIZED' })
  })

  it.each(['session', 'store'] as const)(
    'fails closed when the %s read throws',
    async (read) => {
      const { id, cookie } = await person()
      await enrol(cookie)
      const before = stored(id)
      const context = await getAuth().$context
      const verifyPassword = vi.spyOn(context.password, 'verify')
      const update = vi.spyOn(context.adapter, 'update')
      const create = vi.spyOn(context.adapter, 'create')
      const session = vi.spyOn(context.internalAdapter, 'findSession')
      const find = vi.spyOn(context.adapter, 'findOne')
      if (read === 'session')
        session.mockRejectedValueOnce(new Error('session unavailable'))
      else find.mockRejectedValueOnce(new Error('auth store unavailable'))
      const response = await factorPost(
        '/two-factor/enable',
        { password: PASSWORD },
        cookie,
      )
      expect(response.status).toBe(500)
      expect(verifyPassword).not.toHaveBeenCalled()
      expect(update).not.toHaveBeenCalled()
      expect(create).not.toHaveBeenCalled()
      expect(stored(id)).toEqual(before)
      if (read === 'session') expect(session).toHaveBeenCalledTimes(1)
    },
  )

  it('keeps the plugin after-sign-in challenge running', async () => {
    const { id, cookie } = await person()
    await enrol(cookie)
    const confirmed = await factorPost(
      '/two-factor/verify-totp',
      { code: await codeFor(id) },
      cookie,
    )
    expect(confirmed.status).toBe(200)
    const signedIn = await factorPost('/sign-in/email', {
      email: `factor-${nextAccount}@planned.travel`,
      password: PASSWORD,
    })
    expect(signedIn.status).toBe(200)
    expect(await signedIn.json()).toMatchObject({ twoFactorRedirect: true })
    expect(
      signedIn.headers
        .getSetCookie()
        .some((value) => value.startsWith('planned.two_factor=')),
    ).toBe(true)
  })

  it('does not apply another person’s factor to the signed-in person', async () => {
    const other = await person()
    await enrol(other.cookie)
    sqlite
      .prepare('update two_factor set verified = 1 where user_id = ?')
      .run(other.id)
    const before = stored(other.id)
    const own = await person()
    await enrol(own.cookie)
    expect(stored(other.id)).toEqual(before)
  })
})

describe('authoritative other-device revocation', () => {
  it('refuses a revoked device even when its old KV session blob reappears', async () => {
    const email = 'authority-stale-cache@planned.travel'
    await createAccount(email)
    const first = await signIn(email)
    const firstCookie = sessionCookie(first)
    const firstBody = (await first.json()) as { token: string }
    const blob = shared.kv.get(firstBody.token)
    expect(blob).toBeDefined()
    const current = await signIn(email)
    const currentCookie = sessionCookie(current)
    await backfillLegacyAuthority(repositoryDatabase, Date.now())
    await recordAnchorBackfillCompletion(
      repositoryDatabase,
      { runId: 'fixture-complete', completedAt: new Date().toISOString() },
      Date.now(),
    )
    shared.enforced = true
    const intent = crypto.randomUUID()
    const registered = await post(
      '/account-security/register-operation',
      { intent },
      currentCookie,
    )
    expect(registered.status).toBe(200)
    const { id } = (await registered.json()) as { id: string }
    const receipt = registered.headers
      .getSetCookie()
      .map((cookie) => cookie.split(';')[0])
      .join('; ')
    const revoked = await post(
      '/account-security/revoke-other-sessions',
      { id, intent, confirm: true },
      `${currentCookie}; ${receipt}`,
    )
    expect(revoked.status).toBe(200)
    expect(await revoked.json()).toMatchObject({ status: 'committed' })
    shared.kv.set(firstBody.token, blob ?? '')
    const stale = await get(`${AUTH_BASE}/get-session`, firstCookie)
    expect(stale.status).toBe(200)
    expect((await stale.json()) === null).toBe(true)
    const retained = await get(`${AUTH_BASE}/get-session`, currentCookie)
    expect(await retained.json()).not.toBeNull()
  })
})

async function enableAuthorityForTest(): Promise<void> {
  const row = sqlite
    .prepare('select cutover from account_security_fence where id = 1')
    .get() as { cutover: number } | undefined
  if (!row?.cutover)
    await backfillLegacyAuthority(repositoryDatabase, Date.now())
  await recordAnchorBackfillCompletion(
    repositoryDatabase,
    { runId: 'fixture-complete', completedAt: new Date().toISOString() },
    Date.now(),
  )
  shared.enforced = true
}

async function confirmedRevocation(cookie: string) {
  const intent = crypto.randomUUID()
  const registered = await post(
    '/account-security/register-operation',
    { intent },
    cookie,
  )
  expect(registered.status).toBe(200)
  const { id } = (await registered.json()) as { id: string }
  const receipt = registered.headers
    .getSetCookie()
    .map((entry) => entry.split(';')[0])
    .join('; ')
  const authorized = `${cookie}; ${receipt}`
  const response = await post(
    '/account-security/revoke-other-sessions',
    { id, intent, confirm: true },
    authorized,
  )
  expect(response.status).toBe(200)
  expect(((await response.json()) as { status: string }).status).toBe(
    'committed',
  )
  return { id, intent, cookie: authorized }
}

function authorityBarrier() {
  let release = () => undefined as void
  const waiting = new Promise<void>((resolve) => {
    release = resolve
  })
  return { waiting, release }
}

describe('authoritative proof ordering at public HTTP and in-process entry points', () => {
  beforeEach(() => shared.kv.clear())
  for (const mode of ['http', 'api'] as const)
    for (const seam of ['before-identity', 'after-identity'] as const) {
      it(`${mode} refuses a sign-in held ${seam} across account revocation`, async () => {
        await enableAuthorityForTest()
        const email = `authority-${mode}-${seam}@planned.travel`
        await createAccount(email)
        const current = sessionCookie(await signIn(email))
        const context = await getAuth().$context
        const started = authorityBarrier()
        const resume = authorityBarrier()
        let restore: () => void
        if (seam === 'before-identity') {
          const original = context.internalAdapter.findUserByEmail.bind(
            context.internalAdapter,
          )
          const spy = vi
            .spyOn(context.internalAdapter, 'findUserByEmail')
            .mockImplementationOnce(async (...args) => {
              started.release()
              await resume.waiting
              return original(...args)
            })
          restore = () => spy.mockRestore()
        } else {
          const original = context.password.verify.bind(context.password)
          const spy = vi
            .spyOn(context.password, 'verify')
            .mockImplementationOnce(async (...args) => {
              started.release()
              await resume.waiting
              return original(...args)
            })
          restore = () => spy.mockRestore()
        }
        const pending =
          mode === 'http'
            ? signIn(email)
            : getAuth().api.signInEmail({
                body: { email, password: PASSWORD },
                headers: new Headers({ origin: BASE_URL }),
                asResponse: true,
              })
        await started.waiting
        try {
          await confirmedRevocation(current)
        } finally {
          resume.release()
        }
        const result = await pending.then(
          (response) => ({ status: response.status, error: null }),
          (error: unknown) => ({ status: null, error }),
        )
        restore()
        if (mode === 'api')
          expect(result.error instanceof AccountAuthorityError).toBe(true)
        else expect(result.status !== null && result.status >= 400).toBe(true)
        const stillCurrent = await get(`${AUTH_BASE}/get-session`, current)
        expect((await stillCurrent.json()) !== null).toBe(true)
      })
    }

  it('cannot use a receipt alone, a conflicting intent or an account selector to mutate', async () => {
    await enableAuthorityForTest()
    const email = 'authority-receipt-boundary@planned.travel'
    const userId = await createAccount(email)
    const current = sessionCookie(await signIn(email))
    const intent = crypto.randomUUID()
    const selected = await post(
      '/account-security/register-operation',
      { intent, userId },
      current,
    )
    expect(selected.status >= 400).toBe(true)
    const registered = await post(
      '/account-security/register-operation',
      { intent },
      current,
    )
    expect(registered.status).toBe(200)
    const { id } = (await registered.json()) as { id: string }
    const receipt = registered.headers
      .getSetCookie()
      .map((entry) => entry.split(';')[0])
      .join('; ')
    const noReceipt = await post(
      '/account-security/revoke-other-sessions',
      { id, intent, confirm: true },
      current,
    )
    expect(noReceipt.status).toBe(403)
    const noSession = await post(
      '/account-security/revoke-other-sessions',
      { id, intent, confirm: true },
      receipt,
    )
    expect(noSession.status).toBe(401)
    const conflicting = await post(
      '/account-security/register-operation',
      { intent: crypto.randomUUID() },
      current,
    )
    expect(conflicting.status).toBe(403)
    const before = sqlite
      .prepare('select revision from account_security where user_id = ?')
      .get(userId)
    const status = await get(
      `${AUTH_BASE}/account-security/operation-status?id=${id}`,
      receipt,
    )
    expect(status.status).toBe(200)
    expect(await status.json()).toMatchObject({ status: 'unknown' })
    expect(
      sqlite
        .prepare('select revision from account_security where user_id = ?')
        .get(userId),
    ).toEqual(before)
  })

  it('reconciles loss of the entire commit response using the pre-issued receipt and no session', async () => {
    await enableAuthorityForTest()
    const email = 'authority-lost-response@planned.travel'
    await createAccount(email)
    const current = sessionCookie(await signIn(email))
    const operation = await confirmedRevocation(current)
    const receiptOnly = operation.cookie
      .split('; ')
      .filter((entry) => !entry.startsWith('planned.session_token='))
      .join('; ')
    const status = await get(
      `${AUTH_BASE}/account-security/operation-status?id=${operation.id}`,
      receiptOnly,
    )
    expect(status.status).toBe(200)
    expect(await status.json()).toMatchObject({ status: 'committed' })
    expect(status.headers.get('cache-control')).toBe('no-store')
  })

  it('keeps a native sign-out revoked while other-device cleanup is pending', async () => {
    await enableAuthorityForTest()
    const email = 'authority-native-signout@planned.travel'
    await createAccount(email)
    const first = await signIn(email)
    const cookie = sessionCookie(first)
    const { token } = (await first.json()) as { token: string }
    const operation = await confirmedRevocation(cookie)
    const blob = shared.kv.get(token)
    expect(blob !== undefined).toBe(true)
    const ended = await post('/sign-out', {}, cookie)
    expect(ended.status).toBe(200)
    shared.kv.set(token, blob ?? '')
    const result = await get(`${AUTH_BASE}/get-session`, cookie)
    expect((await result.json()) === null).toBe(true)
    const status = await get(
      `${AUTH_BASE}/account-security/operation-status?id=${operation.id}`,
      operation.cookie,
    )
    expect(((await status.json()) as { status: string }).status).toBe(
      'committed',
    )
  })
})

it('fences the real Better Auth member, invitation and recipient interfaces during deletion', async () => {
  const {
    insertWorkspaceDeletion,
    acquireDeletionLease,
    transitionWorkspaceDeletion,
  } = await import('#/server/catalog/workspace-deletions')
  const ownerEmail = 'deletion-hook-owner@planned.travel'
  const recipientEmail = 'deletion-hook-recipient@planned.travel'
  const ownerId = await createAccount(ownerEmail)
  const recipientId = await createAccount(recipientEmail)
  sqlite
    .prepare('update user set email_verified = 1 where id = ?')
    .run(recipientId)
  const org = sqlite
    .prepare('select organization_id as id from member where user_id = ?')
    .get(ownerId) as { id: string }
  const ownerCookie = sessionCookie(await signIn(ownerEmail))
  const recipientCookie = sessionCookie(await signIn(recipientEmail))
  const invitation = await getAuth().api.createInvitation({
    headers: new Headers({ cookie: ownerCookie }),
    body: { email: recipientEmail, role: 'member', organizationId: org.id },
  })
  const row = await insertWorkspaceDeletion(repositoryDatabase, {
    organizationId: org.id,
    initiator: 'owner',
    requestedBy: ownerId,
  })
  await expect(
    getAuth().api.addMember({
      body: { userId: recipientId, role: 'member', organizationId: org.id },
    }),
  ).rejects.toThrow('WORKSPACE_DELETION_PENDING')
  await expect(
    getAuth().api.createInvitation({
      headers: new Headers({ cookie: ownerCookie }),
      body: {
        email: 'another@planned.travel',
        role: 'member',
        organizationId: org.id,
      },
    }),
  ).rejects.toThrow('WORKSPACE_DELETION_PENDING')
  await expect(
    getAuth().api.acceptInvitation({
      headers: new Headers({ cookie: recipientCookie }),
      body: { invitationId: invitation.id },
    }),
  ).rejects.toThrow('WORKSPACE_DELETION_PENDING')
  const token = await acquireDeletionLease(repositoryDatabase, row.id)
  if (!token) throw new Error('Missing lease')
  await prepareWorkspaceDeletionRefusal(repositoryDatabase, row.id, token)
  await transitionWorkspaceDeletion(
    repositoryDatabase,
    row.id,
    token,
    'requested',
    'refused',
  )
  await getAuth().api.acceptInvitation({
    headers: new Headers({ cookie: recipientCookie }),
    body: { invitationId: invitation.id },
  })
})
