import { useEffect, useRef, useState } from 'react'
import { useRouter } from '@tanstack/react-router'

import { focusRing } from '#/components/ui'
import { cn } from '#/lib/cn'
import { useTranslate } from '#/lib/i18n'
import { focusPageHeading } from './focus'
import { JourneyActions } from './journey-actions'
import type { ReactNode } from 'react'
import type { JourneyWrites } from './journey-actions'

interface ShelvedJourney {
  readonly id: string
  readonly title: string
  readonly status: string
  readonly subtitle: string | null
  readonly startedOn: string | null
  readonly endedOn: string | null
  readonly canManage: boolean
}

const GRID = 'grid gap-4 sm:grid-cols-2 xl:grid-cols-3'

/**
 * The covers: journals in the grid, the archived ones tucked into a closed disclosure after it.
 * Changing a status moves a tile from one to the other, and deleting removes it; either unmounts
 * the menu that was used, so the shelf is what knows where focus goes next.
 */
export function JourneyShelf<TJourney extends ShelvedJourney>({
  journeys,
  writes,
  renderTile,
  tail,
}: {
  journeys: ReadonlyArray<TJourney>
  writes: JourneyWrites
  /** The card itself. The menu is its sibling, so the card stays one link. */
  renderTile: (journey: TJourney) => ReactNode
  /** The last cell of the grid. */
  tail: ReactNode
}) {
  const t = useTranslate()
  const router = useRouter()
  const root = useRef<HTMLDivElement>(null)
  const [moved, setMoved] = useState<{
    id: string
    status: 'archived' | 'draft'
  } | null>(null)

  const archived = journeys.filter((row) => row.status === 'archived')
  const shelved = journeys.filter((row) => row.status !== 'archived')

  useEffect(() => {
    if (moved === null) return
    const journey = journeys.find((row) => row.id === moved.id)
    // Wait for the loader's answer to reach the list.
    if ((journey?.status === 'archived') !== (moved.status === 'archived')) {
      return
    }
    const details = root.current?.querySelector('details')
    const target =
      moved.status === 'archived' && !details?.open
        ? details?.querySelector('summary')
        : root.current?.querySelector<HTMLElement>(
            `[data-journey="${moved.id}"] [data-part="journey-actions"]`,
          )
    target?.focus()
    setMoved(null)
  }, [moved, journeys])

  /** The next tile's link, else the previous one, else the page heading. */
  function afterDeleting(journey: TJourney) {
    const row = archived.includes(journey) ? archived : shelved
    const at = row.indexOf(journey)
    const neighbour = row.at(at + 1) ?? (at > 0 ? row.at(at - 1) : undefined)
    return async () => {
      await router.invalidate()
      // After the closing dialog has made its own attempt at restoring focus.
      window.setTimeout(() => {
        const link =
          neighbour === undefined
            ? null
            : document.querySelector<HTMLElement>(
                `[data-journey="${neighbour.id}"] > a`,
              )
        if (link === null) focusPageHeading()
        else link.focus()
      }, 0)
    }
  }

  function cell(journey: TJourney): ReactNode {
    return (
      <li
        key={journey.id}
        data-journey={journey.id}
        className="relative min-w-0"
      >
        {renderTile(journey)}
        {journey.canManage ? (
          <JourneyActions
            journey={journey}
            writes={writes}
            whenDeleted={() => afterDeleting(journey)}
            onChanged={(status) => setMoved({ id: journey.id, status })}
            className="absolute end-3 top-3 z-10"
          />
        ) : null}
      </li>
    )
  }

  return (
    <div ref={root} className="flex min-w-0 flex-col gap-4">
      <ul className={GRID}>
        {shelved.map(cell)}
        {tail}
      </ul>
      {archived.length === 0 ? null : (
        <details>
          <summary
            className={cn(
              'flex min-h-11 cursor-pointer items-center rounded-md px-2 text-label font-semibold text-ink-2',
              focusRing,
            )}
          >
            {t('journal.index.archived', { count: archived.length })}
          </summary>
          <ul className={cn(GRID, 'pt-4')}>{archived.map(cell)}</ul>
        </details>
      )}
    </div>
  )
}
