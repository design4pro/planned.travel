/**
 * Archive retention (issue #813) against a migrated in-memory database, real repositories and the
 * real notification dispatch. Only the queue and the trip room are doubles.
 */
import { eq } from 'drizzle-orm'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { member } from '#/server/db/auth-schema'
import { notifications, trips } from '#/server/db/schema'
import {
  tripArchiveCutoff,
  tripDeletionCutoff,
} from '#/server/db/trip-retention'
import { createLogger, createMemorySink } from '#/server/observability'
import { createHarness } from '#/server/repos/__tests__/harness'
import { archiveTrip, createTrip, restoreTrip } from '#/server/repos/trips'
import { sweepArchivedTrips } from '../trip-retention'
import type { Harness, SeededTenant } from '#/server/repos/__tests__/harness'
import type { TaskBindings } from '../types'

const NOW = Date.UTC(2027, 5, 14, 4, 17)
const DAY = 86_400_000
const LONG_AGO = new Date(tripArchiveCutoff(new Date(NOW)).getTime() - DAY)
const NOTICE_OVER = new Date(tripDeletionCutoff(new Date(NOW)).getTime() - DAY)

let harness: Harness
let alpha: SeededTenant
let beta: SeededTenant
const settle = vi.fn(async () => undefined)

beforeEach(async () => {
  harness = await createHarness()
  alpha = await harness.seedTenant('alpha')
  beta = await harness.seedTenant('beta')
  settle.mockClear()
})
afterEach(() => harness.close())

function bindings() {
  const sent: Array<{ kind: string; orgId: string }> = []
  const queue = {
    async send(body: unknown) {
      sent.push(body as { kind: string; orgId: string })
    },
    async sendBatch(messages: Array<{ body: unknown }>) {
      for (const message of messages) {
        sent.push(message.body as { kind: string; orgId: string })
      }
    },
  }
  return {
    sent,
    env: {
      TASKS: queue,
      APP_URL: 'https://planned.test',
    } as unknown as TaskBindings,
  }
}

async function run(env: TaskBindings = bindings().env) {
  return sweepArchivedTrips(
    harness.db,
    env,
    createLogger({ sink: createMemorySink() }),
    NOW,
    { settle },
  )
}

async function archived(
  tenant: SeededTenant,
  title: string,
  columns: { archivedAt: Date | null; deletedAt?: Date },
): Promise<string> {
  const trip = await createTrip(tenant.scope, { title })
  await archiveTrip(tenant.scope, trip.id)
  await harness.db.update(trips).set(columns).where(eq(trips.id, trip.id))
  return trip.id
}

async function row(tripId: string) {
  const [found] = await harness.db
    .select()
    .from(trips)
    .where(eq(trips.id, tripId))
  return found
}

async function notices() {
  return harness.db
    .select()
    .from(notifications)
    .where(eq(notifications.titleKey, 'trip.deletion_due'))
}

describe('the notice', () => {
  it('tells the members of a trip archived over a year ago and starts the 30 days', async () => {
    const id = await archived(alpha, 'Lisbon', { archivedAt: LONG_AGO })

    expect(await run()).toEqual({ notified: 1, deleted: 0, failed: 0 })

    expect((await row(id))?.deletedAt?.getTime()).toBe(NOW)
    const sent = await notices()
    expect(sent.map((notice) => notice.recipientUserId)).toEqual([
      alpha.ownerUserId,
    ])
    expect(sent[0]?.titleParams).toEqual({ tripTitle: 'Lisbon', days: 30 })
  })

  it('tells nobody twice', async () => {
    await archived(alpha, 'Lisbon', { archivedAt: LONG_AGO })
    await run()

    expect(await run()).toEqual({ notified: 0, deleted: 0, failed: 0 })
    expect(await notices()).toHaveLength(1)
  })

  it('leaves a recent archive, an active trip and an undated archive alone', async () => {
    const recent = await archived(alpha, 'Recent', {
      archivedAt: new Date(NOW - 30 * DAY),
    })
    // Archived before the column existed: no date to count from.
    const undated = await archived(alpha, 'Undated', { archivedAt: null })
    const active = await createTrip(beta.scope, { title: 'Active' })

    expect(await run()).toEqual({ notified: 0, deleted: 0, failed: 0 })
    for (const id of [recent, undated, active.id]) {
      expect((await row(id))?.deletedAt).toBeNull()
    }
  })

  it('does not schedule a trip with nobody left in the workspace to tell', async () => {
    const id = await archived(alpha, 'Stranded', { archivedAt: LONG_AGO })
    await harness.db
      .delete(member)
      .where(eq(member.organizationId, alpha.organizationId))

    expect(await run()).toEqual({ notified: 0, deleted: 0, failed: 0 })
    expect((await row(id))?.deletedAt).toBeNull()
  })
})

describe('the delete', () => {
  it('removes a trip whose notice period is over, in every workspace', async () => {
    const first = await archived(alpha, 'First', {
      archivedAt: LONG_AGO,
      deletedAt: NOTICE_OVER,
    })
    const second = await archived(beta, 'Second', {
      archivedAt: LONG_AGO,
      deletedAt: NOTICE_OVER,
    })

    expect(await run()).toEqual({ notified: 0, deleted: 2, failed: 0 })
    expect(await row(first)).toBeUndefined()
    expect(await row(second)).toBeUndefined()
    expect(settle).toHaveBeenCalledTimes(2)
  })

  it('waits out the full 30 days', async () => {
    const id = await archived(alpha, 'Waiting', {
      archivedAt: LONG_AGO,
      deletedAt: new Date(NOW - 29 * DAY),
    })

    expect(await run()).toEqual({ notified: 0, deleted: 0, failed: 0 })
    expect(await row(id)).toBeDefined()
  })

  it('keeps a trip that was restored during the notice period', async () => {
    const id = await archived(alpha, 'Restored', {
      archivedAt: LONG_AGO,
      deletedAt: NOTICE_OVER,
    })
    await restoreTrip(alpha.scope, id)

    expect(await run()).toEqual({ notified: 0, deleted: 0, failed: 0 })
    expect(await row(id)).toBeDefined()
  })

  it('hands the cover image to the purge queue', async () => {
    const id = await archived(alpha, 'Covered', {
      archivedAt: LONG_AGO,
      deletedAt: NOTICE_OVER,
    })
    const key = `trips/${alpha.organizationId}/${id}/cover`
    await harness.db
      .update(trips)
      .set({ coverImageKey: key })
      .where(eq(trips.id, id))
    const { env, sent } = bindings()

    await run(env)

    expect(sent.filter((task) => task.kind === 'trip-purge')).toEqual([
      expect.objectContaining({
        orgId: alpha.organizationId,
        payload: { keys: [key] },
      }),
    ])
  })
})
