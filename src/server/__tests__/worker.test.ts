/** Weekly cron coverage with isolated jobs and observable failures. */

import { describe, expect, it, vi } from 'vitest'
import type * as CatalogAudit from '../catalog/audit'
import type * as CatalogProviderUsage from '../catalog/provider-usage'
import type * as DeadLetterRetention from '../queue/dead-letter-retention'
import type * as Observability from '../observability/logger'
import type * as TenantAuditRetention from '../audit/retention'
import type * as WeeklyRetention from '../storage/weekly-retention'
import type * as WorkspaceDeletionLedger from '../workspace-deletion/ledger'
import type { LogContext, LogFields, LogRecord } from '#/server/observability'
import type { Database } from '#/server/db/types'

const harness = vi.hoisted(() => {
  const records: Array<LogRecord> = []
  return {
    database: undefined as Database | undefined,
    records,
    sink: {
      write(record: LogRecord): void {
        records.push(record)
      },
    },
    tenantPrune: vi.fn().mockResolvedValue({
      deleted: 0,
      batches: 0,
      organizations: 0,
      drained: true,
    }),
    prune: vi.fn(),
    rollUp: vi.fn(),
    deadLetters: vi
      .fn()
      .mockResolvedValue({ listed: 0, deleted: 0, drained: true }),
    objectPrune: vi.fn().mockResolvedValue(undefined),
    sweep: vi.fn(),
    archiveSweep: vi.fn(),
    securitySweep: vi.fn(),
    deletionPrune: vi.fn().mockResolvedValue(0),
    deletionRecover: vi.fn().mockResolvedValue([]),
    gallerySweep: vi.fn(),
  }
})

// Both Durable Objects, because `../worker` re-exports both: a mock that names only one fails the
// whole file at import time rather than in an assertion.
vi.mock('../do', () => ({
  TripRoom: class TripRoom {},
  SandcastleRegistry: class SandcastleRegistry {},
}))

vi.mock('@tanstack/react-start/server', () => ({
  createStartHandler: () => (): Response => new Response(null),
  defaultStreamHandler: (): Response => new Response(null),
}))

vi.mock('../db/client', () => ({
  createDb: () => harness.database ?? { name: 'platform-db' },
}))

vi.mock('../storage/weekly-retention', () => ({
  pruneWeeklyObjects: harness.objectPrune,
}))

vi.mock('../queue/consumer', () => ({ consumeTaskBatch: vi.fn() }))

vi.mock('../audit/retention', () => ({
  pruneTenantAuditLog: harness.tenantPrune,
}))

vi.mock('../queue/reminders', () => ({ sweepReminders: harness.sweep }))
vi.mock('../queue/trip-retention', () => ({
  sweepArchivedTrips: harness.archiveSweep,
}))
vi.mock('../community/expiry', () => ({
  sweepGalleryPreviews: harness.gallerySweep,
}))
vi.mock('../auth/account-security-scheduled', () => ({
  sweepScheduledAccountSecurity: harness.securitySweep,
}))

vi.mock('../workspace-deletion/runtime', () => ({
  createWorkspaceDeletionRuntime: () => ({ recover: harness.deletionRecover }),
}))

vi.mock('../workspace-deletion/ledger', () => ({
  pruneCompletedWorkspaceDeletions: harness.deletionPrune,
}))

vi.mock('../catalog/audit', async (importOriginal) => {
  const actual = await importOriginal<typeof CatalogAudit>()
  return { ...actual, prunePlatformAuditLog: harness.prune }
})

vi.mock('../queue/dead-letter-retention', async (importOriginal) => {
  const actual = await importOriginal<typeof DeadLetterRetention>()
  return { ...actual, pruneDeadLetters: harness.deadLetters }
})

vi.mock('../catalog/provider-usage', async (importOriginal) => {
  const actual = await importOriginal<typeof CatalogProviderUsage>()
  return { ...actual, rollUpProviderUsage: harness.rollUp }
})

vi.mock('../observability/logger', async (importOriginal) => {
  const actual = await importOriginal<typeof Observability>()
  return {
    ...actual,
    loggerFromEnv: (
      _env: unknown,
      options?: { context?: LogContext & LogFields },
    ) =>
      actual.createLogger({
        level: 'debug',
        sink: harness.sink,
        context: options?.context,
      }),
  }
})

const { PLATFORM_SYSTEM_ACTOR } = await import('../catalog/audit')
const worker = (await import('../worker')).default

const RETENTION_CRON = '17 4 * * 1'
const SCHEDULED_AT = Date.UTC(2026, 7, 24, 4, 17)

const env = {
  DB: { binding: 'DB' },
  BACKUP_RETENTION_DAYS: 30,
  FILES: { binding: 'FILES' },
} as unknown as Cloudflare.Env

it('reports the actually serving version and never invents deployment evidence', async () => {
  const request = new Request('https://planned.travel/api/version')
  const unknown = await worker.fetch(request, env)
  expect(unknown.status).toBe(503)
  const known = await worker.fetch(request, {
    ...env,
    CF_VERSION_METADATA: {
      id: 'version-id',
      tag: 'sha',
      timestamp: '2026-11-03T00:00:00Z',
    },
  })
  expect(await known.json()).toEqual({ id: 'version-id', sha: 'sha' })
  expect(known.headers.get('cache-control')).toBe('no-store')
})

function controller(cron: string): ScheduledController {
  return { cron, scheduledTime: SCHEDULED_AT, noRetry: () => undefined }
}

/**
 * The third argument the runtime always passes and this test used to omit.
 *
 * It became load-bearing when the entry was wrapped in `Sentry.withSentry`: the wrapper flushes
 * pending events through `ctx.waitUntil`, because a Worker isolate can be torn down the moment a
 * handler resolves and an unflushed report is a lost one. Omitting it never described how the
 * handler is really called.
 */
function executionContext(): ExecutionContext {
  return {
    waitUntil: () => undefined,
    passThroughOnException: () => undefined,
    props: {},
  } as unknown as ExecutionContext
}

function pendingWarnings(): Array<LogRecord> {
  return harness.records.filter(
    (record) => record.msg === 'cron half has no handler yet',
  )
}

describe('the weekly retention slot', () => {
  it.each(['exports', 'trips'])(
    'runs sibling jobs when %s retention fails',
    async (family) => {
      harness.prune.mockReset().mockResolvedValue(undefined)
      harness.rollUp.mockReset().mockResolvedValue(undefined)
      harness.deadLetters.mockReset().mockResolvedValue(undefined)
      harness.objectPrune.mockReset().mockImplementation(async (candidate) => {
        if (candidate === family)
          throw new Error('object retention unavailable')
      })

      try {
        await expect(
          worker.scheduled(controller(RETENTION_CRON), env, executionContext()),
        ).rejects.toThrow('object retention unavailable')
        expect(harness.objectPrune.mock.calls.map(([name]) => name)).toEqual([
          'exports',
          'trips',
        ])
        expect(harness.prune).toHaveBeenCalled()
        expect(harness.rollUp).toHaveBeenCalled()
        expect(harness.deadLetters).toHaveBeenCalled()
        expect(harness.archiveSweep).toHaveBeenCalled()
      } finally {
        harness.objectPrune.mockReset().mockResolvedValue(undefined)
      }
    },
  )

  it('reports a workspace deletion prune failure after sibling retention jobs run', async () => {
    harness.deletionPrune.mockRejectedValueOnce(
      new Error('deletion prune unavailable'),
    )
    harness.prune
      .mockReset()
      .mockResolvedValue({ deleted: 0, batches: 0, drained: true })
    harness.rollUp
      .mockReset()
      .mockResolvedValue({ folded: 0, batches: 0, drained: true })
    await expect(
      worker.scheduled(controller(RETENTION_CRON), env, executionContext()),
    ).rejects.toThrow('deletion prune unavailable')
    expect(harness.prune).toHaveBeenCalledTimes(1)
    expect(harness.rollUp).toHaveBeenCalledTimes(1)
  })

  it('prunes completed workspace deletions even if a sibling retention job fails', async () => {
    harness.deletionPrune.mockClear()
    harness.prune.mockReset().mockRejectedValue(new Error('audit unavailable'))
    harness.rollUp
      .mockReset()
      .mockResolvedValue({ folded: 0, batches: 0, drained: true })
    await expect(
      worker.scheduled(controller(RETENTION_CRON), env, executionContext()),
    ).rejects.toThrow('audit unavailable')
    expect(harness.deletionPrune.mock.calls).toEqual([
      [{ name: 'platform-db' }, new Date(SCHEDULED_AT)],
    ])
  })

  it('runs the audit prune as the platform itself, at the tick it was scheduled for', async () => {
    harness.records.length = 0
    harness.prune
      .mockReset()
      .mockResolvedValue({ deleted: 12, batches: 1, drained: true })
    harness.rollUp
      .mockReset()
      .mockResolvedValue({ folded: 0, batches: 1, drained: true })

    await worker.scheduled(controller(RETENTION_CRON), env, executionContext())

    expect(harness.prune).toHaveBeenCalledTimes(1)
    const [db, actor, logger, options] = harness.prune.mock.calls[0]
    expect(db).toEqual({ name: 'platform-db' })
    expect(actor).toBe(PLATFORM_SYSTEM_ACTOR)
    expect(logger).toBeDefined()
    expect(options).toEqual({ now: new Date(SCHEDULED_AT), maxBatches: 200 })
    // The prune reports its own row count; the branch adds nothing about it.
    expect(
      harness.records.filter((record) =>
        record.msg.includes('retention prune'),
      ),
    ).toEqual([])
  })

  it('names the half of the slot that is still unwritten', async () => {
    harness.records.length = 0
    harness.prune
      .mockReset()
      .mockResolvedValue({ deleted: 0, batches: 1, drained: true })
    harness.rollUp
      .mockReset()
      .mockResolvedValue({ folded: 0, batches: 1, drained: true })

    await worker.scheduled(controller(RETENTION_CRON), env, executionContext())

    const warnings = pendingWarnings()
    expect(warnings).toHaveLength(1)
    expect(warnings[0]?.level).toBe('warn')
    expect(warnings[0]?.pending).toBe('backup retention')
    expect(warnings[0]?.cron).toBe(RETENTION_CRON)
    expect(warnings[0]?.retentionDays).toBe(30)
  })

  it('still names it when the prune rejects, which is the week it matters', async () => {
    // The ordering property, and the whole reason this file exists. Sequenced after the prune, the
    // warning would go missing in precisely the week the slot is unhealthy — a signal that is
    // present only while everything else works is not a signal.
    harness.records.length = 0
    harness.prune.mockReset().mockRejectedValue(new Error('D1 unavailable'))
    harness.rollUp
      .mockReset()
      .mockResolvedValue({ folded: 0, batches: 1, drained: true })

    await expect(
      worker.scheduled(controller(RETENTION_CRON), env, executionContext()),
    ).rejects.toThrow('D1 unavailable')

    expect(harness.prune).toHaveBeenCalledTimes(1)
    expect(pendingWarnings()).toHaveLength(1)
  })

  it('runs the provider rollup as the platform itself, at the same tick', async () => {
    harness.records.length = 0
    harness.prune
      .mockReset()
      .mockResolvedValue({ deleted: 0, batches: 1, drained: true })
    harness.rollUp
      .mockReset()
      .mockResolvedValue({ folded: 3, batches: 1, drained: true })

    await worker.scheduled(controller(RETENTION_CRON), env, executionContext())

    expect(harness.rollUp).toHaveBeenCalledTimes(1)
    const [db, actor, logger, options] = harness.rollUp.mock.calls[0]
    expect(db).toEqual({ name: 'platform-db' })
    expect(actor).toBe(PLATFORM_SYSTEM_ACTOR)
    expect(logger).toBeDefined()
    expect(options).toEqual({
      now: new Date(SCHEDULED_AT),
      maxBatches: 1,
      batchSize: 50,
    })
  })

  it('still runs the rollup when the audit prune rejects, which is the week it matters', async () => {
    // The reason the two jobs are `allSettled` rather than awaited in sequence. The prune is the
    // one documented as able to reject, so a chain would drop the rollup in exactly the week the
    // slot is unhealthy — and an hourly table that stops being folded only for the bad weeks grows
    // fastest precisely when nobody is looking at it.
    harness.records.length = 0
    harness.prune.mockReset().mockRejectedValue(new Error('D1 unavailable'))
    harness.rollUp
      .mockReset()
      .mockResolvedValue({ folded: 1, batches: 1, drained: true })

    await expect(
      worker.scheduled(controller(RETENTION_CRON), env, executionContext()),
    ).rejects.toThrow('D1 unavailable')

    expect(harness.rollUp).toHaveBeenCalledTimes(1)
  })

  it('rethrows a rollup failure even when the prune succeeded', async () => {
    harness.records.length = 0
    harness.prune
      .mockReset()
      .mockResolvedValue({ deleted: 0, batches: 1, drained: true })
    harness.rollUp.mockReset().mockRejectedValue(new Error('rollup exploded'))

    await expect(
      worker.scheduled(controller(RETENTION_CRON), env, executionContext()),
    ).rejects.toThrow('rollup exploded')

    expect(harness.prune).toHaveBeenCalledTimes(1)
  })

  it('prunes dead letters from the files bucket, at the tick it was scheduled for', async () => {
    harness.records.length = 0
    harness.prune.mockReset().mockResolvedValue(undefined)
    harness.rollUp.mockReset().mockResolvedValue(undefined)
    harness.deadLetters
      .mockReset()
      .mockResolvedValue({ listed: 0, deleted: 0, drained: true })

    await worker.scheduled(controller(RETENTION_CRON), env, executionContext())

    expect(harness.deadLetters).toHaveBeenCalledTimes(1)
    const [store, logger, options] = harness.deadLetters.mock.calls[0]
    expect(store).toEqual({ binding: 'FILES' })
    expect(logger).toBeDefined()
    // `DEAD_LETTER_RETENTION_DAYS` is not set in this env, so the stated default applies.
    expect(options).toEqual({ now: new Date(SCHEDULED_AT), retentionDays: 14 })
  })

  it('reads the dead-letter period from the environment', async () => {
    harness.prune.mockReset().mockResolvedValue(undefined)
    harness.rollUp.mockReset().mockResolvedValue(undefined)
    harness.deadLetters
      .mockReset()
      .mockResolvedValue({ listed: 0, deleted: 0, drained: true })

    await worker.scheduled(
      controller(RETENTION_CRON),
      { ...env, DEAD_LETTER_RETENTION_DAYS: '30' } as unknown as Cloudflare.Env,
      executionContext(),
    )

    expect(harness.deadLetters.mock.calls[0]?.[2]).toMatchObject({
      retentionDays: 30,
    })
  })

  it('still prunes dead letters when the audit prune rejects, which is the week it matters', async () => {
    harness.prune.mockReset().mockRejectedValue(new Error('D1 unavailable'))
    harness.rollUp.mockReset().mockResolvedValue(undefined)
    harness.deadLetters
      .mockReset()
      .mockResolvedValue({ listed: 0, deleted: 0, drained: true })

    await expect(
      worker.scheduled(controller(RETENTION_CRON), env, executionContext()),
    ).rejects.toThrow('D1 unavailable')

    expect(harness.deadLetters).toHaveBeenCalledTimes(1)
  })

  it('rethrows a dead-letter failure even when the other jobs succeeded', async () => {
    harness.prune.mockReset().mockResolvedValue(undefined)
    harness.rollUp.mockReset().mockResolvedValue(undefined)
    harness.deadLetters
      .mockReset()
      .mockRejectedValue(new Error('R2 unavailable'))

    await expect(
      worker.scheduled(controller(RETENTION_CRON), env, executionContext()),
    ).rejects.toThrow('R2 unavailable')

    expect(harness.prune).toHaveBeenCalledTimes(1)
    expect(harness.rollUp).toHaveBeenCalledTimes(1)
  })

  it('logs every failed job, not only the one it rethrows', async () => {
    harness.records.length = 0
    harness.prune.mockReset().mockRejectedValue(new Error('prune exploded'))
    harness.rollUp.mockReset().mockResolvedValue(undefined)
    harness.deadLetters
      .mockReset()
      .mockRejectedValue(new Error('R2 unavailable'))

    await expect(
      worker.scheduled(controller(RETENTION_CRON), env, executionContext()),
    ).rejects.toThrow('prune exploded')

    const failures = harness.records.filter(
      (record) => record.msg === 'weekly retention job failed',
    )
    expect(failures).toHaveLength(2)
  })

  it('leaves the other expressions alone', async () => {
    harness.records.length = 0
    harness.prune.mockReset()
    harness.rollUp.mockReset()
    harness.sweep.mockReset().mockResolvedValue(undefined)
    harness.gallerySweep.mockReset().mockResolvedValue(undefined)

    await worker.scheduled(controller('*/15 * * * *'), env, executionContext())
    await worker.scheduled(controller('0 0 31 2 *'), env, executionContext())

    expect(harness.sweep).toHaveBeenCalledTimes(1)
    expect(harness.gallerySweep).toHaveBeenCalledExactlyOnceWith(
      { name: 'platform-db' },
      SCHEDULED_AT,
    )
    expect(harness.prune).not.toHaveBeenCalled()
    expect(harness.rollUp).not.toHaveBeenCalled()
    expect(pendingWarnings()).toEqual([])
    expect(harness.records.map((record) => record.msg)).toContain(
      'unrecognised cron expression',
    )
  })
})

describe('tenant audit weekly retention', () => {
  it('runs even when a sibling rejects and preserves the first rejection', async () => {
    const failure = new Error('platform prune failed')
    harness.prune.mockReset().mockRejectedValue(failure)
    harness.rollUp.mockReset().mockResolvedValue({ drained: true })
    harness.tenantPrune.mockClear()
    await expect(
      worker.scheduled(controller(RETENTION_CRON), env, executionContext()),
    ).rejects.toBe(failure)
    expect(harness.tenantPrune).toHaveBeenCalledTimes(1)
    expect(harness.tenantPrune).toHaveBeenCalledWith(
      { name: 'platform-db' },
      PLATFORM_SYSTEM_ACTOR,
      expect.anything(),
      { now: new Date(SCHEDULED_AT), maxBatches: 200 },
    )
    expect(harness.rollUp).toHaveBeenCalledTimes(1)
  })

  it('keeps a fully backlogged weekly invocation below the paid D1 query ceiling', async () => {
    const { createHarness } = await import('../repos/__tests__/harness')
    const { auditLog, platformAuditLog, providerUsage } =
      await import('../db/schema')
    const { createTrip, deleteTrip } = await import('../repos/trips')
    const { recordFile } = await import('../repos/files')
    const { fakeBucket } = await import('../storage/__tests__/fake-bucket')
    const audit = await vi.importActual<typeof CatalogAudit>('../catalog/audit')
    const usage = await vi.importActual<typeof CatalogProviderUsage>(
      '../catalog/provider-usage',
    )
    const tenantAudit =
      await vi.importActual<typeof TenantAuditRetention>('../audit/retention')
    const objects = await vi.importActual<typeof WeeklyRetention>(
      '../storage/weekly-retention',
    )
    const deletion = await vi.importActual<typeof WorkspaceDeletionLedger>(
      '../workspace-deletion/ledger',
    )
    const database = await createHarness()
    try {
      const tenant = await database.seedTenant('weekly-budget')
      const old = new Date(SCHEDULED_AT - 401 * 86_400_000)
      // More rows than every scheduled cap: each job must exhaust its budget.
      for (let start = 0; start < 50_005; start += 5) {
        await database.db.insert(platformAuditLog).values(
          Array.from({ length: 5 }, () => ({
            actorKind: 'system' as const,
            action: 'platform.user.unbanned' as const,
            entityType: 'user' as const,
            createdAt: old,
          })),
        )
        await database.db.insert(auditLog).values(
          Array.from({ length: 5 }, () => ({
            organizationId: tenant.organizationId,
            action: 'trip.created',
            createdAt: old,
          })),
        )
      }
      for (let index = 0; index < 51; index++) {
        await database.db.insert(providerUsage).values({
          provider: 'resend',
          operation: `weekly-${index}`,
          grain: 'hour',
          bucket: '2020-01-01T00',
          calls: 1,
        })
      }
      const bucket = fakeBucket()
      for (let index = 0; index < 11; index++) {
        const trip = await createTrip(tenant.scope, { title: `Trip ${index}` })
        const key = `trips/${tenant.organizationId}/${trip.id}/old.jpg`
        await recordFile(tenant.scope, {
          tripId: trip.id,
          storageKey: key,
          filename: 'old.jpg',
          contentType: 'image/jpeg',
          sizeBytes: 4,
        })
        await deleteTrip(tenant.scope, trip.id)
        bucket.objects.set(key, { body: 'data', uploaded: old })
        bucket.objects.set(
          `exports/${tenant.organizationId}/${trip.id}/old.pdf`,
          { body: 'pdf', uploaded: old },
        )
      }
      harness.database = database.db
      harness.prune.mockReset().mockImplementation(audit.prunePlatformAuditLog)
      harness.rollUp.mockReset().mockImplementation(usage.rollUpProviderUsage)
      harness.tenantPrune
        .mockReset()
        .mockImplementation(tenantAudit.pruneTenantAuditLog)
      harness.objectPrune
        .mockReset()
        .mockImplementation(objects.pruneWeeklyObjects)
      harness.deletionPrune
        .mockReset()
        .mockImplementation(deletion.pruneCompletedWorkspaceDeletions)
      harness.deadLetters.mockReset().mockResolvedValue({ drained: true })
      database.statements.length = 0
      await worker.scheduled(
        controller(RETENTION_CRON),
        {
          ...env,
          FILES: bucket,
          KV: {
            get: async () => null,
            put: async () => undefined,
            delete: async () => undefined,
          },
        } as unknown as Cloudflare.Env,
        executionContext(),
      )

      expect(database.statements.length).toBeGreaterThan(500)
      expect(database.statements.length).toBeLessThan(1_000)
      expect(
        await database.db.select().from(platformAuditLog),
      ).not.toHaveLength(0)
      expect(await database.db.select().from(auditLog)).not.toHaveLength(0)
      expect(bucket.listCalls).toHaveLength(2)
      expect(bucket.calls.flat()).toHaveLength(20)
    } finally {
      harness.database = undefined
      harness.prune.mockReset().mockResolvedValue(undefined)
      harness.rollUp.mockReset().mockResolvedValue(undefined)
      harness.tenantPrune.mockReset().mockResolvedValue({
        deleted: 0,
        batches: 0,
        organizations: 0,
        drained: true,
      })
      harness.objectPrune.mockReset().mockResolvedValue(undefined)
      harness.deletionPrune.mockReset().mockResolvedValue(0)
      database.close()
    }
  }, 60_000)
  it('rethrows tenant pruning failure after starting every sibling', async () => {
    const failure = new Error('tenant prune failed')
    harness.prune.mockReset().mockResolvedValue({ drained: true })
    harness.rollUp.mockReset().mockResolvedValue({ drained: true })
    harness.deadLetters.mockReset().mockResolvedValue({ drained: true })
    harness.tenantPrune.mockReset().mockRejectedValueOnce(failure)
    await expect(
      worker.scheduled(controller(RETENTION_CRON), env, executionContext()),
    ).rejects.toBe(failure)
    expect(harness.prune).toHaveBeenCalledTimes(1)
    expect(harness.rollUp).toHaveBeenCalledTimes(1)
    expect(harness.deadLetters).toHaveBeenCalledTimes(1)
  })
})

it('runs deletion recovery in the quarter-hour slot even when reminders fail', async () => {
  const failure = new Error('reminders unavailable')
  harness.sweep.mockReset().mockRejectedValue(failure)
  harness.securitySweep.mockReset().mockResolvedValue(undefined)
  harness.deletionRecover.mockReset().mockResolvedValue([])
  await expect(
    worker.scheduled(controller('*/15 * * * *'), env, executionContext()),
  ).rejects.toThrow(failure)
  expect(harness.deletionRecover).toHaveBeenCalledTimes(1)
  expect(harness.securitySweep).toHaveBeenCalledTimes(1)
})

it('keeps gallery preview cleanup retryable when its scheduled deletion fails', async () => {
  const failure = new Error('preview cleanup failed')
  harness.gallerySweep.mockReset().mockRejectedValueOnce(failure)
  harness.sweep.mockReset().mockResolvedValue(undefined)
  harness.securitySweep.mockReset().mockResolvedValue(undefined)
  await expect(
    worker.scheduled(controller('*/15 * * * *'), env, executionContext()),
  ).rejects.toBe(failure)
  expect(harness.sweep).toHaveBeenCalledTimes(1)
  expect(harness.securitySweep).toHaveBeenCalledTimes(1)
})
