/**
 * Road times and lines for the segments of the one day a member has open.
 *
 * A `POST`, like the connection search: a miss spends money, so it is not a cacheable read. It is
 * asked for on demand and never folded into the board's loader, and nothing here warms another day
 * (ADR 0019). The day is read the way the board reads it, so the pairs routed are the pairs drawn.
 *
 * A segment that cannot be routed - no allowance, provider down or blocked, a mode that is not
 * routed, an end in Japan - is simply absent from the answer, and the map keeps its great-circle
 * distance. Only an unreadable trip or day throws.
 */

import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

import { dayStopStretches } from '#/lib/geo/handoff'
import { createTranslator } from '#/lib/i18n'
import {
  daySegments,
  routingModeFor,
  segmentsSignature,
} from '#/lib/map/segments'
import { resolveLimitsFromRow } from '#/server/billing/limits'
import { ProviderBlockedError } from '#/server/metering/errors'
import { RateCeilingError } from '#/server/metering/rate'
import {
  getSubscription,
  listDayAssignments,
  requireTrip,
  requireTripDay,
} from '#/server/repos'
import { routingRuntime } from '#/server/routing/bindings'
import { RoutingProviderError, routeBetween } from '#/server/routing/route'
import { appScope } from '../../../-server/context'
import { planBoard } from '../-ui/plan-board'
import { readDayNotes } from './day-notes'
import { readPlanBoard } from './plan'
import { readPlanTransports } from './plan-transports'

import type { DayRouting, RoutedSegment } from '#/lib/map/segments'
import type { TenantScope } from '#/server/repos'
import type { RoutingRuntimeOptions } from '#/server/routing/bindings'
import type { RoutingRuntime } from '#/server/routing/route'
import type { PlannerRow } from '#/components/planner'

/** A day nobody walks has this many legs; past it the rest keep their great-circle distance. */
export const DAY_ROUTING_MAX_SEGMENTS = 25

const id = z.string().trim().min(1).max(64)

export const dayRoutingInputSchema = z.strictObject(
  { tripId: id, dayId: id },
  { error: 'A trip and a day are required.' },
)

export type DayRoutingInput = z.infer<typeof dayRoutingInputSchema>

export interface DayRoutingPorts {
  readonly routing: (options: RoutingRuntimeOptions) => RoutingRuntime
}

/** @throws {NotFoundError} for a trip the caller cannot see, or a day that is not on it. */
export async function loadDayRouting(
  scope: TenantScope,
  input: DayRoutingInput,
  ports: DayRoutingPorts,
): Promise<DayRouting> {
  const trip = await requireTrip(scope, input.tripId)
  const day = await requireTripDay(scope, trip.id, input.dayId)
  const ceiling = resolveLimitsFromRow(await getSubscription(scope)).rates
    .routing_requests_per_month
  // No allowance, nothing to read the day for.
  if (ceiling <= 0) return { dayId: day.id, signature: '', segments: [] }

  const [payload, notes, transports, assignments] = await Promise.all([
    readPlanBoard(scope, trip.id),
    readDayNotes(scope, trip.id),
    readPlanTransports(scope, trip.id),
    listDayAssignments(scope, day.id),
  ])
  const board = planBoard(payload, notes, transports)
  const items =
    board
      .model(board.serverOrder, createTranslator('en', {}))
      .days.find((entry) => entry.dayId === day.id)?.items ?? []
  // The stretches hold the planner's own rows; the hand-off types them by the fields it reads.
  const segments = daySegments(
    dayStopStretches(items) as ReadonlyArray<ReadonlyArray<PlannerRow>>,
  )
  const modeOf = new Map(
    assignments.map((row) => [row.id, row.transportMode] as const),
  )

  const runtime = ports.routing({
    organizationId: scope.ctx.organizationId,
    userId: scope.ctx.userId,
    ceiling,
  })
  const routed: Array<RoutedSegment> = []
  // One at a time: the allowance is a read-modify-write tally, which parallel spends would undercount.
  for (const segment of segments.slice(0, DAY_ROUTING_MAX_SEGMENTS)) {
    const mode = routingModeFor(modeOf.get(segment.arrival.assignmentId ?? ''))
    if (mode === null) continue
    try {
      const route = await routeBetween(runtime, {
        mode,
        from: segment.from,
        to: segment.to,
      })
      routed.push({ key: segment.key, mode, ...route })
    } catch (cause) {
      // These say something about this segment alone, so the next one may still be routed.
      if (
        cause instanceof RoutingProviderError &&
        (cause.reason === 'excluded-region' || cause.reason === 'unroutable')
      ) {
        continue
      }
      // A cached segment further along is still free, but a provider that is down would cost ten
      // seconds a segment, and a spent or blocked allowance refuses every one: stop here.
      if (
        cause instanceof RoutingProviderError ||
        cause instanceof RateCeilingError ||
        cause instanceof ProviderBlockedError
      ) {
        break
      }
      throw cause
    }
  }

  return {
    dayId: day.id,
    signature: segmentsSignature(segments),
    segments: routed,
  }
}

export const loadDayRoutingFn = createServerFn({ method: 'POST' })
  .validator(dayRoutingInputSchema)
  .handler(async ({ data }): Promise<DayRouting> =>
    loadDayRouting(await appScope(), data, { routing: routingRuntime }),
  )
