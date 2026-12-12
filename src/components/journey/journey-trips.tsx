import { useRef, useState } from 'react'
import { Route as RouteIcon } from 'lucide-react'

import { Badge, Button } from '#/components/ui'
import { useTranslate } from '#/lib/i18n'
import { TripLinkDialog } from './trip-link-dialog'
import type { TripLinkWrites } from './trip-link-dialog'

/**
 * The trips a journal draws on, and the owner's way to add another. The list holds only trips the
 * reader can read, so somebody who can read none of them is shown nothing at all.
 */
export function JourneyTrips({
  journeyId,
  trips,
  canManage,
  writes,
  onImported,
}: {
  journeyId: string
  trips: ReadonlyArray<{ readonly tripId: string; readonly title: string }>
  canManage: boolean
  writes: TripLinkWrites
  onImported: () => Promise<unknown>
}) {
  const t = useTranslate()
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)

  if (trips.length === 0 && !canManage) return null

  return (
    <div className="flex flex-col items-start gap-3">
      {trips.length === 0 ? (
        <div className="w-full rounded-lg bg-surface-2 p-4">
          <p className="text-label font-semibold text-ink">
            {t('journal.trips.empty.title')}
          </p>
          <p className="mt-1 text-caption text-ink-3">
            {t('journal.trips.empty.body')}
          </p>
        </div>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {trips.map((trip) => (
            <li key={trip.tripId} className="min-w-0 max-w-full">
              <Badge tone="outline" size="sm" className="max-w-full">
                <span className="truncate">{trip.title}</span>
              </Badge>
            </li>
          ))}
        </ul>
      )}
      {canManage ? (
        <Button
          ref={trigger}
          type="button"
          variant="secondary"
          size="sm"
          shape="pill"
          icon={<RouteIcon aria-hidden />}
          data-part="journey-trip-link"
          onClick={() => setOpen(true)}
        >
          {t('journal.trips.import')}
        </Button>
      ) : null}
      {open ? (
        <TripLinkDialog
          journeyId={journeyId}
          writes={writes}
          onImported={onImported}
          onClose={() => setOpen(false)}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            trigger.current?.focus()
          }}
        />
      ) : null}
    </div>
  )
}
