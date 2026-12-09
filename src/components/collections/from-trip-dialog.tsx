import { useEffect, useId, useRef, useState } from 'react'
import { ChevronLeft } from 'lucide-react'
import { useTranslate } from '#/lib/i18n'
import {
  Alert,
  Button,
  Checkbox,
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Skeleton,
} from '#/components/ui'
import { MAX_BULK_PLACES } from '#/lib/collections/bulk'
import type { CollectionSharing } from '#/lib/collections/sharing'
import {
  DiscardDialog,
  PlaceWriteAlert,
  placeWriteFailure,
} from './place-write'
import type { PlaceWriteFailure } from './place-write'

export interface TripChoice {
  readonly id: string
  readonly title: string
  readonly placeCount: number
  readonly visibleToWorkspace: boolean
}

export interface TripPlaceChoice {
  readonly id: string
  readonly name: string
  readonly city: string | null
  readonly address: string | null
  readonly alreadySaved: boolean
}

export interface TripPlacesView {
  readonly tripTitle: string
  readonly visibleToWorkspace: boolean
  readonly places: ReadonlyArray<TripPlaceChoice>
}

export interface CopyOutcome {
  readonly added: number
  readonly skipped: number
}

type Load<Value> =
  | { readonly status: 'loading' }
  | { readonly status: 'failed' }
  | { readonly status: 'ready'; readonly value: Value }

/**
 * Adds places from one of the traveller's trips to this collection, in two steps: the trip, then
 * its places. Nothing is written into the trip. The ticks of each trip are kept until the dialog
 * closes, so Back and forward lose nothing; the count on the button is the count the server adds
 * (places already here are shown, unticked and unselectable).
 */
export function FromTripDialog({
  sharing,
  loadTrips,
  loadPlaces,
  add,
  onAdded,
  onAnnounce,
  onClose,
  onBusyChange,
  onDirtyChange,
  reread,
  returnFocus,
}: {
  /** The audience of the collection the places are added to. */
  sharing: CollectionSharing
  loadTrips: () => Promise<{ trips: ReadonlyArray<TripChoice> }>
  loadPlaces: (input: { tripId: string }) => Promise<TripPlacesView>
  add: (input: {
    tripId: string
    placeIds: Array<string>
  }) => Promise<CopyOutcome>
  onAdded: (outcome: CopyOutcome) => unknown
  onAnnounce: (text: string) => void
  onClose: () => void
  onBusyChange?: (busy: boolean) => void
  onDirtyChange?: (dirty: boolean) => void
  reread: () => Promise<unknown>
  returnFocus: () => void
}) {
  const t = useTranslate()
  const ids = useId()
  const [trips, setTrips] = useState<Load<ReadonlyArray<TripChoice>>>({
    status: 'loading',
  })
  const [chosen, setChosen] = useState<TripChoice | null>(null)
  const [views, setViews] = useState<Record<string, Load<TripPlacesView>>>({})
  const [ticks, setTicks] = useState<Record<string, ReadonlyArray<string>>>({})
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState<PlaceWriteFailure | null>(null)
  const [asking, setAsking] = useState(false)
  const lock = useRef(false)
  const alive = useRef(true)
  const heading = useRef<HTMLHeadingElement>(null)
  const alert = useRef<HTMLDivElement>(null)
  const rows = useRef(new Map<string, HTMLButtonElement>())
  const refocusTrip = useRef<string | null>(null)

  const dirty = Object.values(ticks).some((list) => list.length > 0)

  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])
  useEffect(() => onDirtyChange?.(dirty), [dirty, onDirtyChange])
  useEffect(() => {
    if (failure !== null) alert.current?.focus()
  }, [failure])
  useEffect(() => {
    if (chosen !== null) heading.current?.focus()
  }, [chosen])
  useEffect(() => {
    if (chosen === null && refocusTrip.current !== null) {
      rows.current.get(refocusTrip.current)?.focus()
      refocusTrip.current = null
    }
  }, [chosen, trips])

  function readTrips() {
    setTrips({ status: 'loading' })
    loadTrips().then(
      (result) => {
        if (alive.current) {
          setTrips({ status: 'ready', value: result.trips })
        }
      },
      () => {
        if (alive.current) setTrips({ status: 'failed' })
      },
    )
  }
  useEffect(readTrips, [])

  function readPlaces(trip: TripChoice) {
    setViews((current) => ({ ...current, [trip.id]: { status: 'loading' } }))
    loadPlaces({ tripId: trip.id }).then(
      (view) => {
        if (alive.current) {
          setViews((current) => ({
            ...current,
            [trip.id]: { status: 'ready', value: view },
          }))
        }
      },
      () => {
        if (alive.current) {
          setViews((current) => ({
            ...current,
            [trip.id]: { status: 'failed' },
          }))
        }
      },
    )
  }

  function choose(trip: TripChoice) {
    if (trip.placeCount === 0 || lock.current) return
    setFailure(null)
    setChosen(trip)
    if (views[trip.id]?.status !== 'ready') readPlaces(trip)
  }
  function back() {
    if (lock.current || chosen === null) return
    refocusTrip.current = chosen.id
    setFailure(null)
    setChosen(null)
  }
  function requestClose() {
    if (lock.current) return
    if (dirty) setAsking(true)
    else onClose()
  }

  const view = chosen === null ? undefined : views[chosen.id]
  const ticked = chosen === null ? [] : (ticks[chosen.id] ?? [])
  const count = ticked.length
  const capped = count >= MAX_BULK_PLACES

  function toggle(placeId: string, on: boolean) {
    if (chosen === null || lock.current) return
    const tripId = chosen.id
    setTicks((current) => {
      const list = current[tripId] ?? []
      if (on) {
        if (list.includes(placeId) || list.length >= MAX_BULK_PLACES) {
          return current
        }
        return { ...current, [tripId]: [...list, placeId] }
      }
      return { ...current, [tripId]: list.filter((id) => id !== placeId) }
    })
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (lock.current || chosen === null || count === 0) return
    lock.current = true
    setBusy(true)
    onBusyChange?.(true)
    setFailure(null)
    try {
      const outcome = await add({ tripId: chosen.id, placeIds: [...ticked] })
      if (!alive.current) return
      const sentences = [
        outcome.added === 0
          ? t('modules.collections.fromTrip.addedNone')
          : t('modules.collections.fromTrip.added', { count: outcome.added }),
      ]
      if (outcome.skipped > 0) {
        sentences.push(
          t('modules.collections.fromTrip.alreadyThere', {
            count: outcome.skipped,
          }),
        )
      }
      onAnnounce(sentences.join(' '))
      onDirtyChange?.(false)
      void Promise.resolve(onAdded(outcome)).catch(() => undefined)
      onClose()
    } catch (cause) {
      if (!alive.current) return
      const next = placeWriteFailure(cause, {
        quota: t('trips.plan.addPlace.quota'),
        seePlans: t('trips.plan.addPlace.quotaAction'),
      })
      setFailure(next)
      if (next.kind === 'unconfirmed') void reread().catch(() => undefined)
    } finally {
      lock.current = false
      if (alive.current) {
        setBusy(false)
        onBusyChange?.(false)
      }
    }
  }

  const hintId = `${ids}-hint`
  const privateNote =
    view?.status === 'ready' &&
    sharing === 'organization' &&
    !view.value.visibleToWorkspace

  return (
    <>
      <Dialog
        open
        onOpenChange={(open) => {
          if (!open) requestClose()
        }}
      >
        <DialogContent
          aria-describedby={undefined}
          className="max-sm:h-dvh max-sm:max-h-dvh max-sm:rounded-none"
          hideClose={busy}
          data-part="from-trip-dialog"
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            returnFocus()
          }}
        >
          <form
            onSubmit={submit}
            noValidate
            aria-busy={busy}
            className="flex min-h-0 flex-1 flex-col"
          >
            <DialogHeader>
              <DialogTitle>
                {t('modules.collections.fromTrip.title')}
              </DialogTitle>
            </DialogHeader>
            <DialogBody className="space-y-4">
              {failure === null ? null : (
                <PlaceWriteAlert
                  alertRef={alert}
                  failure={failure}
                  failed={t('modules.collections.fromTrip.failed')}
                  unconfirmed={t('modules.collections.fromTrip.unconfirmed')}
                />
              )}
              {chosen === null ? (
                <TripStep
                  trips={trips}
                  rows={rows.current}
                  idPrefix={ids}
                  ticks={ticks}
                  onChoose={choose}
                  onRetry={readTrips}
                />
              ) : (
                <section className="space-y-3" data-part="from-trip-places">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-disabled={busy}
                    onClick={back}
                  >
                    <ChevronLeft
                      aria-hidden
                      data-mirror-rtl
                      className="size-4"
                    />
                    {t('modules.collections.fromTrip.back')}
                  </Button>
                  <h3
                    ref={heading}
                    tabIndex={-1}
                    className="text-label font-semibold text-ink wrap-anywhere outline-none"
                  >
                    {t('modules.collections.fromTrip.placesTitle', {
                      trip: chosen.title,
                    })}
                  </h3>
                  {view === undefined || view.status === 'loading' ? (
                    <PlacesSkeleton />
                  ) : view.status === 'failed' ? (
                    <Alert
                      tone="danger"
                      actions={
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          onClick={() => readPlaces(chosen)}
                        >
                          {t('modules.collections.list.retry')}
                        </Button>
                      }
                    >
                      {t('modules.collections.fromTrip.placesLoadFailed')}
                    </Alert>
                  ) : (
                    <>
                      {privateNote ? (
                        <Alert tone="info" data-part="from-trip-private-note">
                          {t('modules.collections.fromTrip.privateNote')}
                        </Alert>
                      ) : null}
                      <ul className="space-y-1">
                        {view.value.places.map((place) => {
                          const on = ticked.includes(place.id)
                          const blocked = place.alreadySaved || (capped && !on)
                          const reasonId = `${ids}-${place.id}`
                          const where = [place.city, place.address]
                            .filter((part) => part !== null && part !== '')
                            .join(', ')
                          return (
                            <li key={place.id}>
                              <label
                                className="flex min-h-6 items-start gap-3 rounded-md px-2 py-2 hover:bg-surface-2"
                                data-part="from-trip-place"
                              >
                                <Checkbox
                                  checked={on}
                                  aria-disabled={blocked || busy}
                                  aria-describedby={
                                    blocked ? reasonId : undefined
                                  }
                                  onCheckedChange={(next) => {
                                    if (blocked || busy) return
                                    toggle(place.id, next === true)
                                  }}
                                />
                                <span className="min-w-0 flex-1">
                                  <span className="block text-label text-ink wrap-anywhere">
                                    {place.name}
                                  </span>
                                  {where === '' ? null : (
                                    <span className="block text-caption text-ink-3 wrap-anywhere">
                                      {where}
                                    </span>
                                  )}
                                  {blocked ? (
                                    <span
                                      id={reasonId}
                                      className="block text-caption text-ink-3"
                                    >
                                      {place.alreadySaved
                                        ? t(
                                            'modules.collections.fromTrip.alreadyIn',
                                          )
                                        : t(
                                            'modules.collections.fromTrip.capped',
                                            { count },
                                          )}
                                    </span>
                                  ) : null}
                                </span>
                              </label>
                            </li>
                          )
                        })}
                      </ul>
                    </>
                  )}
                </section>
              )}
            </DialogBody>
            <DialogFooter className="items-center">
              {chosen === null ? (
                <Button
                  type="button"
                  variant="ghost"
                  aria-disabled={busy}
                  onClick={requestClose}
                >
                  {t('modules.collections.edit.cancel')}
                </Button>
              ) : (
                <>
                  <p
                    id={hintId}
                    className="me-auto text-caption text-ink-3 tabular-nums"
                  >
                    {count === 0
                      ? t('modules.collections.fromTrip.noneTicked')
                      : t('modules.collections.fromTrip.footer', { count })}
                  </p>
                  <Button
                    type="button"
                    variant="ghost"
                    aria-disabled={busy}
                    onClick={requestClose}
                  >
                    {t('modules.collections.edit.cancel')}
                  </Button>
                  <Button
                    type="submit"
                    aria-disabled={busy || count === 0}
                    aria-busy={busy}
                    aria-describedby={count === 0 ? hintId : undefined}
                    className="tabular-nums"
                    data-part="from-trip-add"
                  >
                    {busy
                      ? t('modules.collections.edit.saving')
                      : count === 0
                        ? t('modules.collections.fromTrip.addNone')
                        : t('modules.collections.fromTrip.add', { count })}
                  </Button>
                </>
              )}
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      {asking ? (
        <DiscardDialog
          onKeep={() => setAsking(false)}
          onDiscard={() => {
            setAsking(false)
            onDirtyChange?.(false)
            onClose()
          }}
        />
      ) : null}
    </>
  )
}

function TripStep({
  trips,
  rows,
  idPrefix,
  ticks,
  onChoose,
  onRetry,
}: {
  trips: Load<ReadonlyArray<TripChoice>>
  rows: Map<string, HTMLButtonElement>
  idPrefix: string
  ticks: Record<string, ReadonlyArray<string>>
  onChoose: (trip: TripChoice) => void
  onRetry: () => void
}) {
  const t = useTranslate()
  if (trips.status === 'loading') {
    return <PlacesSkeleton />
  }
  if (trips.status === 'failed') {
    return (
      <Alert
        tone="danger"
        actions={
          <Button type="button" variant="secondary" size="sm" onClick={onRetry}>
            {t('modules.collections.list.retry')}
          </Button>
        }
      >
        {t('modules.collections.fromTrip.tripsLoadFailed')}
      </Alert>
    )
  }
  if (trips.value.length === 0) {
    return (
      <p className="text-caption text-ink-2">
        {t('modules.collections.fromTrip.noTrips')}
      </p>
    )
  }
  return (
    <ul className="space-y-1" data-part="from-trip-trips">
      {trips.value.map((trip) => {
        const empty = trip.placeCount === 0
        const reasonId = `${idPrefix}-trip-${trip.id}`
        const kept = ticks[trip.id]?.length ?? 0
        return (
          <li key={trip.id}>
            <button
              type="button"
              ref={(node) => {
                if (node === null) rows.delete(trip.id)
                else rows.set(trip.id, node)
              }}
              aria-disabled={empty}
              aria-describedby={empty ? reasonId : undefined}
              onClick={() => onChoose(trip)}
              className="flex min-h-6 w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-start hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-accent aria-disabled:cursor-not-allowed aria-disabled:opacity-60"
            >
              <span className="min-w-0 text-label text-ink wrap-anywhere">
                {trip.title}
              </span>
              <span className="shrink-0 text-caption text-ink-3 tabular-nums">
                {t('modules.collections.fromTrip.tripPlaces', {
                  count: trip.placeCount,
                })}
                {kept > 0 ? ` · ${kept}` : ''}
              </span>
            </button>
            {empty ? (
              <p id={reasonId} className="px-3 text-caption text-ink-3">
                {t('modules.collections.fromTrip.tripEmpty')}
              </p>
            ) : null}
          </li>
        )
      })}
    </ul>
  )
}

function PlacesSkeleton() {
  const t = useTranslate()
  return (
    <div aria-busy="true" className="space-y-2">
      <span className="sr-only">
        {t('modules.collections.fromTrip.loading')}
      </span>
      <Skeleton className="h-8 w-full" />
      <Skeleton className="h-8 w-full" />
      <Skeleton className="h-8 w-2/3" />
    </div>
  )
}
