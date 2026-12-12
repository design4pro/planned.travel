import { useQuery } from '@tanstack/react-query'

import { loadDayRoutingFn } from '../-server/routing'

import type { DayRouting } from '#/lib/map/segments'

/**
 * Road times for the day the reader has open, asked for when they open it.
 *
 * A routed answer costs money and is the asking member's own (ADR 0019), so the query asks exactly
 * twice over: when a day is opened, and again after the reader's own move lands (`ownMoves`). No
 * refetch on focus or reconnect, no retry, nothing kept once the day is closed, and nothing for a
 * day nobody opened. A failure is no answer: the map keeps its straight-line distances.
 */
export function useDayRouting(
  tripId: string,
  dayId: string | null,
  ownMoves: number,
): DayRouting | null {
  const query = useQuery({
    queryKey: ['day-routing', tripId, dayId, ownMoves],
    queryFn: () =>
      loadDayRoutingFn({ data: { tripId, dayId: dayId as string } }),
    enabled: dayId !== null,
    staleTime: Infinity,
    gcTime: 0,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: false,
  })
  return query.data ?? null
}
