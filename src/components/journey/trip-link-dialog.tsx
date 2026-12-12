import { useEffect, useRef, useState } from 'react'

import {
  Alert,
  Button,
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Field,
  SimpleSelect,
  Skeleton,
  toast,
} from '#/components/ui'
import { useTranslate } from '#/lib/i18n'
import { reopenNoticeFor } from '#/lib/workspace-claim-store'

export interface TripOffer {
  /** Who will read the copies. */
  readonly audience: 'workspace' | 'trip' | 'owner'
  readonly audienceTripTitle: string | null
  /** Only the trips whose places those readers may see. */
  readonly linkable: ReadonlyArray<{
    readonly tripId: string
    readonly title: string
    readonly toAdd: number
  }>
}

export type TripImport = (input: {
  journeyId: string
  tripId: string
}) => Promise<{
  readonly added: number
  readonly skipped: number
  readonly remaining: number
}>

/** The reads and writes behind the dialog, supplied by the route that owns the server functions. */
export interface TripLinkWrites {
  readonly load: (input: { journeyId: string }) => Promise<TripOffer>
  readonly importPlaces: TripImport
}

type Outcome =
  | { readonly kind: 'none' }
  | { readonly kind: 'failed' }
  | {
      readonly kind: 'partial'
      readonly added: number
      readonly total: number
    }

/**
 * Picks a trip and copies its places in. One press imports them all: each call adds a bounded
 * number, so it repeats while places remain and the last call added something. Mounted only while
 * open.
 */
export function TripLinkDialog({
  journeyId,
  writes,
  onImported,
  onClose,
  onCloseAutoFocus,
}: {
  journeyId: string
  writes: TripLinkWrites
  /** Something was written; the page behind reads itself again. */
  onImported: () => Promise<unknown>
  onClose: () => void
  onCloseAutoFocus: (event: Event) => void
}) {
  const t = useTranslate()
  const [offer, setOffer] = useState<TripOffer | null>(null)
  const [unreadable, setUnreadable] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [tripId, setTripId] = useState('')
  const [importing, setImporting] = useState(false)
  const [progress, setProgress] = useState(0)
  const [outcome, setOutcome] = useState<Outcome | null>(null)
  const alert = useRef<HTMLDivElement>(null)
  const submitButton = useRef<HTMLButtonElement>(null)
  // Read through a ref: a new function identity on a re-render is not a reason to read again.
  const read = useRef(writes.load)
  read.current = writes.load

  useEffect(() => {
    let live = true
    setOffer(null)
    setUnreadable(false)
    read.current({ journeyId }).then(
      (answer) => {
        if (live) setOffer(answer)
      },
      (cause: unknown) => {
        reopenNoticeFor(cause)
        if (live) setUnreadable(true)
      },
    )
    return () => {
      live = false
    }
  }, [journeyId, attempt])

  const chosen = offer?.linkable.find((trip) => trip.tripId === tripId)

  async function submit(): Promise<void> {
    if (!chosen || importing) return
    setImporting(true)
    setOutcome(null)
    setProgress(0)
    let added = 0
    let remaining = 0
    let failed = false
    try {
      do {
        const result = await writes.importPlaces({ journeyId, tripId })
        added += result.added
        remaining = result.remaining
        setProgress(added)
        if (result.added === 0) break
      } while (remaining > 0)
    } catch (cause) {
      reopenNoticeFor(cause)
      failed = true
    }
    setImporting(false)
    setProgress(0)
    if (added > 0) {
      setOffer(
        (current) =>
          current && {
            ...current,
            linkable: current.linkable.map((trip) =>
              trip.tripId === tripId
                ? { ...trip, toAdd: Math.max(trip.toAdd - added, 0) }
                : trip,
            ),
          },
      )
    }
    if (!failed && remaining === 0 && added > 0) {
      toast.success(t('journal.trips.added', { count: added }))
      onClose()
      await onImported()
      return
    }
    if (failed && added === 0) setOutcome({ kind: 'failed' })
    else if (failed || remaining > 0) {
      setOutcome({
        kind: 'partial',
        added,
        total: Math.max(chosen.toAdd, added + remaining),
      })
    } else setOutcome({ kind: 'none' })
    // A button that was loading keeps focus; an error moves it to what went wrong.
    window.setTimeout(() => {
      if (failed) alert.current?.focus()
      else submitButton.current?.focus()
    }, 0)
    if (added > 0) await onImported()
  }

  const empty = offer !== null && offer.linkable.length === 0

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        // An import in flight owns the dialog.
        if (!open && !importing) onClose()
      }}
    >
      <DialogContent
        size="sm"
        data-part="journey-trip-dialog"
        onCloseAutoFocus={onCloseAutoFocus}
      >
        <DialogHeader>
          <DialogTitle>{t('journal.trips.dialog.title')}</DialogTitle>
          <DialogDescription>
            {t('journal.trips.dialog.description')}
          </DialogDescription>
        </DialogHeader>

        <DialogBody className="flex flex-col gap-4">
          {outcome === null ? null : (
            <div ref={alert} tabIndex={-1} className="outline-none">
              <Alert tone={outcome.kind === 'none' ? 'info' : 'warning'}>
                {outcome.kind === 'none'
                  ? t('journal.trips.none')
                  : outcome.kind === 'failed'
                    ? t('journal.trips.error')
                    : t('journal.trips.partial', {
                        added: outcome.added,
                        total: outcome.total,
                      })}
              </Alert>
            </div>
          )}

          {unreadable ? (
            <Alert
              tone="danger"
              title={t('journal.trips.loadErrorTitle')}
              actions={
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  shape="pill"
                  onClick={() => setAttempt((current) => current + 1)}
                >
                  {t('journal.trips.retry')}
                </Button>
              }
            >
              {t('journal.trips.loadError')}
            </Alert>
          ) : offer === null ? (
            <div
              role="status"
              aria-label={t('journal.trips.loading')}
              className="flex flex-col gap-3"
            >
              {Array.from({ length: 4 }, (_, row) => (
                <Skeleton key={row} className="h-4" radius="sm" />
              ))}
            </div>
          ) : empty ? (
            <div className="flex flex-col gap-1">
              <p className="text-label font-semibold text-ink">
                {t('journal.trips.noneToImport.title')}
              </p>
              <p className="text-label text-ink-3">
                {t('journal.trips.noneToImport.body')}
              </p>
            </div>
          ) : (
            <>
              <Field label={t('journal.trips.pick')}>
                <SimpleSelect
                  value={tripId}
                  onValueChange={(value) => {
                    setTripId(value)
                    setOutcome(null)
                  }}
                  disabled={importing}
                  placeholder={t('journal.trips.pickPlaceholder')}
                  options={offer.linkable.map((trip) => ({
                    value: trip.tripId,
                    label: trip.title,
                  }))}
                />
              </Field>
              {chosen ? (
                <div className="flex flex-col gap-2 text-label text-ink-2 [overflow-wrap:anywhere]">
                  <p className="tabular-nums">
                    {t('journal.trips.willAdd', { count: chosen.toAdd })}
                  </p>
                  <p>
                    {offer.audience === 'trip'
                      ? t('journal.trips.audience.trip', {
                          trip: offer.audienceTripTitle ?? '',
                        })
                      : t(`journal.trips.audience.${offer.audience}`)}{' '}
                    {t('journal.trips.audience.stays')}
                  </p>
                </div>
              ) : null}
            </>
          )}

          <p
            aria-live="polite"
            className="text-caption tabular-nums text-ink-3 empty:hidden"
          >
            {progress > 0
              ? t('journal.trips.progress', { count: progress })
              : null}
          </p>
        </DialogBody>

        <DialogFooter>
          <Button
            type="button"
            variant="ghost"
            shape="pill"
            disabled={importing}
            onClick={onClose}
          >
            {t('journal.trips.cancel')}
          </Button>
          {unreadable || empty ? null : (
            <Button
              ref={submitButton}
              type="button"
              variant="primary"
              shape="pill"
              disabled={!chosen}
              loading={importing}
              loadingLabel={t('journal.trips.importing')}
              onClick={() => void submit()}
            >
              {t('journal.trips.submit')}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
