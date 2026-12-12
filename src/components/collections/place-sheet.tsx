import { useEffect, useRef, useState } from 'react'
import { ExternalLink, MapPin, Phone } from 'lucide-react'
import { useLocale, useTranslate } from '#/lib/i18n'
import { useCountryNames } from '#/lib/atlas/country-names-context'
import { formatMonthYear } from '#/lib/format'
import {
  Button,
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Sheet,
  SheetBody,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  useSheetDirection,
} from '#/components/ui'
import { countryFlag, formatMoneyMinor } from '#/routes/_app/-lib/format'
import { draftOf, isDirty, validateDraft } from '#/lib/collections/place-draft'
import type {
  DraftErrors,
  PlaceDraft,
  PlaceValues,
} from '#/lib/collections/place-draft'
import { PlaceForm } from './place-form'
import { StatusPicker } from './status-picker'
import type { PlaceStatus } from './status-copy'
import {
  DiscardDialog,
  PlaceWriteAlert,
  placeWriteFailure,
} from './place-write'
import type { PlaceWriteFailure } from './place-write'
import { SaveToCollectionPanel } from './save-to-collection'
import type { PlaceListChoice, SaveOutcome } from './save-to-collection'

export interface SheetPlace {
  readonly id: string
  readonly name: string
  readonly notes: string | null
  readonly city: string | null
  readonly address: string | null
  readonly countryCode: string | null
  readonly lat: number | null
  readonly lng: number | null
  readonly status: PlaceStatus
  readonly priceMinor: number | null
  readonly currency: string | null
  readonly website: string | null
  readonly phone: string | null
  readonly imageUrl: string | null
  readonly labelIds: ReadonlyArray<string>
  readonly provenance: {
    readonly tripName: string | null
    readonly tripStartDate: string | null
  } | null
}

/**
 * A saved place read closely, with its edit view and its removal. The edit view and a removal
 * keep the reader's entries on failure; a dirty edit view asks before it closes.
 */
export function PlaceSheet({
  place,
  labels,
  savedByName,
  canManage,
  ownerName,
  update,
  remove,
  setStatus,
  readStatus,
  onStatusSaved,
  onSaved,
  onRemoved,
  onClose,
  onAnnounce,
  onBusyChange,
  onDirtyChange,
  reread,
  returnFocus,
  startInEdit = false,
  saveTo,
}: {
  place: SheetPlace
  labels: ReadonlyArray<{ id: string; name: string; colour: string }>
  savedByName: string | null
  canManage: boolean
  ownerName: string | null
  update: (values: PlaceValues) => Promise<unknown>
  remove: () => Promise<unknown>
  setStatus: (input: {
    collectionPlaceId: string
    status: PlaceStatus
  }) => Promise<unknown>
  readStatus: () => Promise<PlaceStatus>
  onStatusSaved: (status: PlaceStatus) => Promise<void>
  onSaved: () => Promise<unknown>
  onRemoved: () => void
  onClose: () => void
  onAnnounce: (text: string) => void
  onBusyChange?: (busy: boolean) => void
  onDirtyChange?: (dirty: boolean) => void
  reread: () => Promise<unknown>
  returnFocus: () => void
  /** Opens on the edit view: the way to give an unmapped place a position. */
  startInEdit?: boolean
  /** Saving this place to other collections; left out, the sheet does not offer it. */
  saveTo?: {
    load: () => Promise<{ collections: ReadonlyArray<PlaceListChoice> }>
    save: (collectionIds: Array<string>) => Promise<SaveOutcome>
    onSaved: (outcome: SaveOutcome) => unknown
  }
}) {
  const t = useTranslate()
  const locale = useLocale()
  const names = useCountryNames()
  const direction = useSheetDirection('end')
  const [editing, setEditing] = useState(startInEdit)
  const [draft, setDraft] = useState<PlaceDraft>(() => draftOf(place))
  const baseline = useRef<PlaceDraft>(draft)
  const [errors, setErrors] = useState<DraftErrors>({})
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState<PlaceWriteFailure | null>(null)
  const [asking, setAsking] = useState<'close' | 'cancel' | null>(null)
  const [removing, setRemoving] = useState(false)
  const [savingTo, setSavingTo] = useState(false)
  const saveToButton = useRef<HTMLButtonElement>(null)
  const lock = useRef(false)
  const alive = useRef(true)
  const nameField = useRef<HTMLInputElement>(null)
  const editButton = useRef<HTMLButtonElement>(null)
  const alert = useRef<HTMLDivElement>(null)
  const refocusEdit = useRef(false)
  const dirty = editing && isDirty(draft, baseline.current)

  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])
  useEffect(() => onDirtyChange?.(dirty), [dirty, onDirtyChange])
  useEffect(() => {
    if (editing) nameField.current?.focus()
    else if (refocusEdit.current) {
      refocusEdit.current = false
      editButton.current?.focus()
    }
  }, [editing])
  useEffect(() => {
    if (failure !== null) alert.current?.focus()
  }, [failure])

  function startEditing() {
    const next = draftOf(place)
    baseline.current = next
    setDraft(next)
    setErrors({})
    setFailure(null)
    setEditing(true)
  }
  function stopEditing() {
    refocusEdit.current = true
    setErrors({})
    setFailure(null)
    setEditing(false)
  }
  function cancelEditing() {
    if (lock.current) return
    if (dirty) setAsking('cancel')
    else stopEditing()
  }
  function requestClose() {
    if (lock.current) return
    if (dirty) setAsking('close')
    else onClose()
  }

  async function save(event: React.FormEvent) {
    event.preventDefault()
    if (lock.current) return
    const checked = validateDraft(draft, locale)
    if (checked.values === null) {
      setErrors(checked.errors)
      setFailure(null)
      queueMicrotask(() =>
        document
          .querySelector<HTMLElement>(
            '[data-part="place-form"] [aria-invalid="true"]',
          )
          ?.focus(),
      )
      return
    }
    lock.current = true
    setBusy(true)
    onBusyChange?.(true)
    setErrors({})
    setFailure(null)
    try {
      await update(checked.values)
      if (!alive.current) return
      await onSaved()
      if (!alive.current) return
      onAnnounce(t('modules.collections.sheet.saved'))
      stopEditing()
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

  const where = [
    place.city,
    place.countryCode === null ? null : names.name(place.countryCode),
  ]
    .filter((part) => part !== null && part !== '')
    .join(', ')
  const placeLabels = place.labelIds.flatMap((id) => {
    const label = labels.find((row) => row.id === id)
    return label === undefined ? [] : [label]
  })
  let provenance: string | null = null
  if (place.provenance !== null) {
    const { tripName, tripStartDate } = place.provenance
    const month = formatMonthYear(tripStartDate, locale)
    if (tripName === null) {
      provenance = t('modules.collections.sheet.provenance.unknown')
    } else if (month === null) {
      provenance = t('modules.collections.sheet.provenance.noDate', {
        trip: tripName,
      })
    } else {
      provenance = t('modules.collections.sheet.provenance', {
        trip: tripName,
        month,
      })
    }
  }

  return (
    <>
      <Sheet
        open
        direction={direction}
        dismissible={!dirty}
        onOpenChange={(open) => {
          if (!open) requestClose()
        }}
      >
        <SheetContent
          side="end"
          className="w-full sm:max-w-md"
          data-part="place-sheet"
          closeLabel={t('modules.collections.sheet.close')}
          hideClose={busy}
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            returnFocus()
          }}
          onEscapeKeyDown={(event) => {
            if (dirty || busy) {
              event.preventDefault()
              requestClose()
            }
          }}
        >
          <SheetHeader>
            <SheetTitle className="wrap-anywhere">{place.name}</SheetTitle>
          </SheetHeader>
          {editing ? (
            <form
              id={`place-edit-${place.id}`}
              onSubmit={save}
              noValidate
              aria-busy={busy}
              className="flex min-h-0 flex-1 flex-col"
            >
              <SheetBody className="space-y-4">
                {failure === null ? null : (
                  <PlaceWriteAlert
                    alertRef={alert}
                    failure={failure}
                    failed={t('modules.collections.sheet.failed')}
                    unconfirmed={t('modules.collections.sheet.unconfirmed')}
                  />
                )}
                <PlaceForm
                  draft={draft}
                  errors={errors}
                  disabled={busy}
                  onChange={setDraft}
                  nameRef={nameField}
                />
              </SheetBody>
              <SheetFooter>
                <Button
                  type="button"
                  variant="ghost"
                  aria-disabled={busy}
                  onClick={cancelEditing}
                >
                  {t('modules.collections.sheet.cancelEdit')}
                </Button>
                <Button type="submit" aria-disabled={busy} aria-busy={busy}>
                  {busy
                    ? t('modules.collections.edit.saving')
                    : t('modules.collections.sheet.save')}
                </Button>
              </SheetFooter>
            </form>
          ) : (
            <>
              <SheetBody className="space-y-5">
                {place.imageUrl === null ? null : (
                  <img
                    src={place.imageUrl}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-40 w-full rounded-md object-cover"
                  />
                )}
                <div className="flex items-start justify-between gap-3">
                  <p className="inline-flex min-w-0 items-center gap-1.5 text-caption text-ink-3">
                    {place.countryCode === null ? (
                      <MapPin aria-hidden className="size-3.5 shrink-0" />
                    ) : (
                      <span aria-hidden>{countryFlag(place.countryCode)}</span>
                    )}
                    <span className="min-w-0 wrap-anywhere">
                      {where || t('modules.collections.card.noLocation')}
                    </span>
                  </p>
                  <StatusPicker
                    place={place}
                    setStatus={setStatus}
                    readCurrent={readStatus}
                    onSaved={onStatusSaved}
                  />
                </div>
                {place.address === null ? null : (
                  <p className="text-caption text-ink-2 wrap-anywhere">
                    {place.address}
                  </p>
                )}
                {place.priceMinor === null ? null : (
                  <p className="text-label font-semibold tabular-nums text-ink">
                    {formatMoneyMinor(
                      place.priceMinor,
                      place.currency ?? 'EUR',
                      locale,
                    )}
                  </p>
                )}
                <ul className="space-y-2">
                  {place.website === null ? null : (
                    <li>
                      <a
                        href={place.website}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex min-h-6 items-center gap-1.5 text-caption font-semibold text-brand underline wrap-anywhere"
                      >
                        {t('modules.collections.sheet.website')}
                        <ExternalLink aria-hidden className="size-3.5" />
                      </a>
                    </li>
                  )}
                  {place.phone === null ? null : (
                    <li>
                      <a
                        href={`tel:${place.phone}`}
                        className="inline-flex min-h-6 items-center gap-1.5 text-caption font-semibold text-brand underline"
                      >
                        <Phone aria-hidden className="size-3.5" />
                        <span className="sr-only">
                          {t('modules.collections.sheet.phone')}
                        </span>
                        {place.phone}
                      </a>
                    </li>
                  )}
                </ul>
                <section className="space-y-1">
                  <h3 className="text-micro font-semibold tracking-label uppercase text-ink-3">
                    {t('modules.collections.sheet.notes')}
                  </h3>
                  <p className="text-caption leading-relaxed whitespace-pre-wrap text-ink-2 wrap-anywhere">
                    {place.notes ?? t('modules.collections.sheet.noNotes')}
                  </p>
                </section>
                {placeLabels.length === 0 ? null : (
                  <ul className="flex flex-wrap gap-1.5">
                    {placeLabels.map((label) => (
                      <li
                        key={label.id}
                        className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-2 py-0.5 text-caption text-ink-2"
                      >
                        <span
                          aria-hidden
                          className="size-2 rounded-full"
                          style={{ backgroundColor: label.colour }}
                        />
                        {label.name}
                      </li>
                    ))}
                  </ul>
                )}
                {saveTo === undefined || !savingTo ? null : (
                  <SaveToCollectionPanel
                    load={saveTo.load}
                    onSave={saveTo.save}
                    onSaved={(outcome) => {
                      setSavingTo(false)
                      queueMicrotask(() => saveToButton.current?.focus())
                      void Promise.resolve(saveTo.onSaved(outcome)).catch(
                        () => undefined,
                      )
                    }}
                    onAnnounce={onAnnounce}
                    reread={reread}
                  />
                )}
                <div className="space-y-1 text-caption text-ink-3">
                  {savedByName === null ? null : (
                    <p>
                      {t('modules.collections.sheet.savedBy', {
                        name: savedByName,
                      })}
                    </p>
                  )}
                  {provenance === null ? null : (
                    <p data-part="place-provenance" className="wrap-anywhere">
                      {provenance}
                    </p>
                  )}
                </div>
              </SheetBody>
              <SheetFooter className="flex-wrap">
                {canManage ? (
                  <Button
                    type="button"
                    variant="danger"
                    onClick={() => setRemoving(true)}
                  >
                    {t('modules.collections.sheet.remove')}
                  </Button>
                ) : (
                  <p className="me-auto text-caption text-ink-3">
                    {ownerName === null
                      ? t('modules.collections.sheet.removeHintAdminOnly')
                      : t('modules.collections.sheet.removeHint', {
                          owner: ownerName,
                        })}
                  </p>
                )}
                {saveTo === undefined ? null : (
                  <Button
                    ref={saveToButton}
                    type="button"
                    variant="secondary"
                    aria-expanded={savingTo}
                    data-part="place-save-to"
                    onClick={() => setSavingTo((open) => !open)}
                  >
                    {t('modules.collections.saveTo.button')}
                  </Button>
                )}
                <Button
                  ref={editButton}
                  type="button"
                  variant="secondary"
                  onClick={startEditing}
                >
                  {t('modules.collections.sheet.edit')}
                </Button>
              </SheetFooter>
            </>
          )}
        </SheetContent>
      </Sheet>
      {asking === null ? null : (
        <DiscardDialog
          onKeep={() => setAsking(null)}
          onDiscard={() => {
            const closing = asking === 'close'
            setAsking(null)
            onDirtyChange?.(false)
            if (closing) onClose()
            else {
              setDraft(baseline.current)
              stopEditing()
            }
          }}
        />
      )}
      {removing ? (
        <RemoveDialog
          name={place.name}
          remove={remove}
          reread={reread}
          onRemoved={() => {
            setRemoving(false)
            onAnnounce(
              t('modules.collections.sheet.removed', { name: place.name }),
            )
            onRemoved()
          }}
          onCancel={() => setRemoving(false)}
        />
      ) : null}
    </>
  )
}

function RemoveDialog({
  name,
  remove,
  reread,
  onRemoved,
  onCancel,
}: {
  name: string
  remove: () => Promise<unknown>
  reread: () => Promise<unknown>
  onRemoved: () => void
  onCancel: () => void
}) {
  const t = useTranslate()
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState<PlaceWriteFailure | null>(null)
  const lock = useRef(false)
  const alive = useRef(true)
  const alert = useRef<HTMLDivElement>(null)
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])
  useEffect(() => {
    if (failure !== null) alert.current?.focus()
  }, [failure])

  async function confirm() {
    if (lock.current) return
    lock.current = true
    setBusy(true)
    setFailure(null)
    try {
      await remove()
      if (alive.current) onRemoved()
    } catch (cause) {
      if (!alive.current) return
      const next = placeWriteFailure(cause, { quota: '', seePlans: '' })
      setFailure(next.kind === 'quota' ? { kind: 'failed' } : next)
      if (next.kind === 'unconfirmed') void reread().catch(() => undefined)
    } finally {
      lock.current = false
      if (alive.current) setBusy(false)
    }
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !lock.current) onCancel()
      }}
    >
      <DialogContent aria-describedby={undefined} hideClose={busy}>
        <DialogHeader>
          <DialogTitle>
            {t('modules.collections.sheet.removeConfirm', { name })}
          </DialogTitle>
        </DialogHeader>
        <DialogBody>
          {failure === null ? null : (
            <PlaceWriteAlert
              alertRef={alert}
              failure={failure}
              failed={t('modules.collections.sheet.removeFailed')}
              unconfirmed={t('modules.collections.sheet.removeUnconfirmed')}
            />
          )}
        </DialogBody>
        <DialogFooter>
          <Button
            type="button"
            variant="ghost"
            aria-disabled={busy}
            onClick={() => {
              if (!lock.current) onCancel()
            }}
          >
            {t('modules.collections.edit.cancel')}
          </Button>
          <Button
            type="button"
            variant="danger"
            aria-disabled={busy}
            aria-busy={busy}
            onClick={() => void confirm()}
          >
            {busy
              ? t('modules.collections.edit.saving')
              : t('modules.collections.sheet.removeConfirmButton')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
