import { useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ChevronDown, MapPin } from 'lucide-react'

import { cn } from '#/lib/cn'
import { useTranslate } from '#/lib/i18n'
import {
  FitBounds,
  MapAttribution,
  MapCanvas,
  MapControls,
  MapMarker,
  PlacePin,
} from '#/components/map'
import { Button } from '#/components/ui'
import { STATUS_KEYS } from './status-copy'
import type { PlaceStatus } from './status-copy'

export interface MapPinData {
  readonly id: string
  readonly name: string
  readonly lat: number
  readonly lng: number
  readonly status: string
}

export interface CollectionMapProps {
  /** The pins of the matches that have a position, in list order, at most 1000. */
  readonly pins: ReadonlyArray<MapPinData>
  /** Every match, mapped or not. */
  readonly total: number
  /** Matches that have no position. */
  readonly unmapped: number
  /** The first match, for the line that says there is nothing to map. */
  readonly first: { readonly id: string; readonly name: string } | null
  /** The pin of the place the traveller is on: set from a card or a pin. */
  readonly highlightedId: string | null
  readonly onSelectPin: (id: string) => void
  /** Opens a place in edit mode: the way to give an unmapped place a position. */
  readonly onFixPosition: (id: string, opener: HTMLElement | null) => void
}

function isPlaceStatus(value: string): value is PlaceStatus {
  return value in STATUS_KEYS
}

/**
 * The pins of the collection's matches and what is true about them.
 *
 * Pins are not tab stops: each card's open button does what its pin does, so the list is the
 * keyboard and the single-pointer path. The name of a pin carries its status, and so does its glyph.
 */
export function CollectionMap({
  pins,
  total,
  unmapped,
  first,
  highlightedId,
  onSelectPin,
  onFixPosition,
}: CollectionMapProps) {
  const t = useTranslate()
  const [expanded, setExpanded] = useState(false)
  const panelId = useId()

  if (total === 0) return null

  const mapped = total - unmapped
  const truncated = pins.length < mapped

  if (pins.length === 0) {
    return (
      <p
        data-part="collection-map-empty"
        className="flex flex-wrap items-center gap-x-2 text-caption text-ink-3"
      >
        <MapPin aria-hidden className="size-3.5 shrink-0 text-ink-4" />
        <span className="tabular-nums">
          {t('modules.collections.map.empty', { count: unmapped })}
        </span>
        {first === null ? null : (
          <Button
            variant="ghost"
            size="sm"
            shape="pill"
            data-part="collection-map-fix-first"
            onClick={(event) => onFixPosition(first.id, event.currentTarget)}
          >
            {t('modules.collections.map.fixFirst', { name: first.name })}
          </Button>
        )}
      </p>
    )
  }

  return (
    <section
      data-part="collection-map"
      className="grid min-w-0 gap-2"
      aria-label={t('modules.collections.map.label')}
    >
      <div className="xl:hidden">
        <Button
          type="button"
          size="sm"
          shape="pill"
          data-part="collection-map-toggle"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => setExpanded((open) => !open)}
        >
          {t('modules.collections.map.toggle')}
          <ChevronDown
            aria-hidden
            className={cn('transition-transform', expanded && 'rotate-180')}
          />
        </Button>
      </div>
      <div
        id={panelId}
        className={cn(
          // A fixed height, settled before the map draws: nothing below it moves afterwards.
          'h-80 min-w-0 overflow-hidden rounded-xl border border-edge xl:block xl:h-[32rem]',
          expanded ? 'block' : 'hidden',
        )}
      >
        <MapCanvas
          label={t('modules.collections.map.label')}
          className="size-full"
          cooperativeGestures
        >
          <FitBounds
            points={pins.map((pin) => [pin.lng, pin.lat] as const)}
            maxZoom={14}
          />
          <MapControls />
          {pins.map((pin) => (
            <CollectionPin
              key={pin.id}
              pin={pin}
              selected={pin.id === highlightedId}
              onSelect={onSelectPin}
            />
          ))}
          <MapAttribution />
        </MapCanvas>
      </div>
      <Notes>
        {truncated ? (
          <span data-part="collection-map-truncated" className="tabular-nums">
            {t('modules.collections.map.truncated', { count: pins.length })}
          </span>
        ) : null}
        {unmapped > 0 ? (
          <span data-part="collection-map-partial" className="tabular-nums">
            {t('modules.collections.map.partial', { count: unmapped })}
          </span>
        ) : null}
      </Notes>
    </section>
  )
}

function Notes({ children }: { readonly children: ReactNode }) {
  const items = Array.isArray(children) ? children.filter(Boolean) : [children]
  if (items.every((item) => item === null || item === undefined)) return null
  return (
    <p className="flex flex-wrap gap-x-3 text-caption text-ink-3">{children}</p>
  )
}

function CollectionPin({
  pin,
  selected,
  onSelect,
}: {
  readonly pin: MapPinData
  readonly selected: boolean
  readonly onSelect: (id: string) => void
}) {
  const t = useTranslate()
  const status = isPlaceStatus(pin.status) ? pin.status : null
  const ref = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    // A card the traveller picked: its pin is the one to look at, not a focus target.
  }, [selected])
  return (
    <MapMarker lng={pin.lng} lat={pin.lat} elevated={selected}>
      <PlacePin
        ref={ref}
        name={pin.name}
        label={t('modules.collections.map.pin', {
          name: pin.name,
          status: status === null ? pin.status : t(STATUS_KEYS[status]),
        })}
        statusGlyph={status}
        selected={selected}
        size="sm"
        // Not a tab stop: the card's open button does what this does.
        tabIndex={-1}
        onClick={() => onSelect(pin.id)}
      />
    </MapMarker>
  )
}
