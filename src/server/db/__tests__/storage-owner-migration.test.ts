import { expect, it } from 'vitest'
import {
  openReplayDatabase,
  shippedMigrations,
  statementsOf,
} from './migration-files'

it('lets a ledger object belong to a journal and leaves trip objects unchanged', () => {
  const sqlite = openReplayDatabase()
  try {
    const migrations = shippedMigrations()
    const start = migrations.findIndex((migration) =>
      migration.sql.includes('ALTER TABLE `storage_objects` ADD `journey_id`'),
    )
    expect(start).toBeGreaterThan(0)
    const apply = (list: typeof migrations) => {
      for (const migration of list)
        for (const sql of statementsOf(migration.sql)) sqlite.exec(sql)
    }
    apply(migrations.slice(0, start))
    sqlite.exec('PRAGMA foreign_keys=OFF')
    const insert = (id: string, columns = '', values = '') =>
      sqlite.exec(
        `insert into storage_objects (id,organization_id,trip_id,storage_key,size_bytes,state,expires_at,created_at,updated_at${columns}) values ('${id}','org','trip','key-${id}',7,'retained',1,1,1${values})`,
      )
    insert('before')
    const read = () =>
      sqlite.prepare("select * from storage_objects where id='before'").get()
    const before = read()

    apply(migrations.slice(start))
    // The rebuild ends by switching keys back on; these rows have no organization behind them.
    sqlite.exec('PRAGMA foreign_keys=OFF')

    expect(read()).toEqual({ ...before, journey_id: null })
    // The previous Worker names no journal.
    insert('old-worker')
    const journal = (id: string, trip: string, journey: string) =>
      sqlite.exec(
        `insert into storage_objects (id,organization_id,trip_id,journey_id,storage_key,size_bytes,state,expires_at,created_at,updated_at) values ('${id}','org',${trip},${journey},'key-${id}',7,'retained',1,1,1)`,
      )
    journal('journal', 'null', "'journal-id'")
    expect(() => journal('both', "'trip'", "'journal-id'")).toThrow()
    expect(() => journal('neither', 'null', 'null')).toThrow()
  } finally {
    sqlite.close()
  }
})
