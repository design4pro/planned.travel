import { MapMarker } from './map-marker'

import type { LngLat } from '#/lib/map/bounds'

export interface RoutePillProps {
  /** Where on the map the segment's pill sits. */
  readonly at: LngLat
  /** The great-circle distance, already worded. */
  readonly direct: string
  /** The routed time and road distance, already worded; `null` when the segment was not routed. */
  readonly road: string | null
}

/**
 * What lies between two stops, on the line that joins them.
 *
 * The straight-line distance is always there, because it is the one figure that is always true. A
 * routed time and road distance join it, never replace it. They are left off paper: a routed answer
 * may not be printed (ADR 0019).
 */
export function RoutePill({ at, direct, road }: RoutePillProps) {
  return (
    <MapMarker lng={at[0]} lat={at[1]} className="pointer-events-none">
      <div
        data-testid="route-pill"
        data-routed={road === null ? undefined : 'true'}
        className="flex flex-col items-center rounded-full bg-glass px-2 py-0.5 text-caption whitespace-nowrap text-ink-2 ring-1 ring-glass-edge ring-inset backdrop-glass"
      >
        {road === null ? null : (
          <span className="font-medium text-ink print:hidden">{road}</span>
        )}
        <span>{direct}</span>
      </div>
    </MapMarker>
  )
}
