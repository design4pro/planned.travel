import { useEffect, useRef, useState } from 'react'

import { focusRing } from '#/components/ui'
import { cn } from '#/lib/cn'
import { useTranslate } from '#/lib/i18n'
import { JourneyActions } from './journey-actions'
import type { ReactNode } from 'react'
import type { SetJourneyStatus } from './journey-actions'

interface ShelvedJourney {
  readonly id: string
  readonly title: string
  readonly status: string
  readonly canManage: boolean
}

const GRID = 'grid gap-4 sm:grid-cols-2 xl:grid-cols-3'

/**
 * The covers: journals in the grid, the archived ones tucked into a closed disclosure after it.
 * Changing a status moves a tile from one to the other, which unmounts the menu that was used, so
 * the shelf is what knows where focus goes next.
 */
export function JourneyShelf<TJourney extends ShelvedJourney>({
  journeys,
  setStatus,
  renderTile,
  tail,
}: {
  journeys: ReadonlyArray<TJourney>
  setStatus: SetJourneyStatus
  /** The card itself. The menu is its sibling, so the card stays one link. */
  renderTile: (journey: TJourney) => ReactNode
  /** The last cell of the grid. */
  tail: ReactNode
}) {
  const t = useTranslate()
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
            setStatus={setStatus}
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
