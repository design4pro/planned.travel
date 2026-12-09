/**
 * Completes the account-security backfill in the local D1 so that, with
 * `ACCOUNT_SECURITY_ENFORCEMENT=active` in `.dev.vars`, the irreversible cutover can latch (ADR 0049).
 *
 * Only for the throwaway database of the `e2e-two-factor` job: run it after seeding and with no
 * server holding the database. Usage: `pnpm exec tsx scripts/e2e/activate-enforcement.ts`.
 */
import { readdirSync } from 'node:fs'
import { DatabaseSync } from 'node:sqlite'
import { join } from 'node:path'
import { drizzle } from 'drizzle-orm/sqlite-proxy'
import { authSchema } from '#/server/db/auth-schema'
import {
  backfillLegacyAuthority,
  recordAnchorBackfillCompletion,
} from '#/server/repos/account-security'

const directory = '.wrangler/state/v3/d1/miniflare-D1DatabaseObject'
const files = readdirSync(directory).filter(
  (name) => name.endsWith('.sqlite') && name !== 'metadata.sqlite',
)
if (files.length !== 1)
  throw new Error(`Expected one local D1 database, found ${files.length}`)

const sqlite = new DatabaseSync(join(directory, files[0]))
sqlite.exec('pragma busy_timeout = 10000')
const db = drizzle(
  async (query, params, method) => {
    const statement = sqlite.prepare(query)
    const bound = params.map((value) => (value === undefined ? null : value))
    if (method === 'run') {
      statement.run(...(bound as Array<never>))
      return { rows: [] }
    }
    statement.setReturnArrays(true)
    const rows = statement.all(...(bound as Array<never>)) as unknown as Array<
      Array<unknown>
    >
    return method === 'get' ? { rows: rows[0] ?? [] } : { rows }
  },
  { schema: authSchema },
)

const now = Date.now()
await backfillLegacyAuthority(db as never, now)
await recordAnchorBackfillCompletion(
  db as never,
  { runId: 'e2e-two-factor', completedAt: new Date(now - 1000).toISOString() },
  now,
)
sqlite.close()
console.log('account-security backfill complete')
