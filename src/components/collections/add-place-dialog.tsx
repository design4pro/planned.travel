import { useEffect, useRef, useState } from 'react'
import { useLocale, useTranslate } from '#/lib/i18n'
import {
  Button,
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '#/components/ui'
import {
  blankDraft,
  isDirty,
  validateDraft,
} from '#/lib/collections/place-draft'
import type {
  DraftErrors,
  PlaceDraft,
  PlaceValues,
} from '#/lib/collections/place-draft'
import { PlaceForm } from './place-form'
import {
  DiscardDialog,
  PlaceWriteAlert,
  placeWriteFailure,
} from './place-write'
import type { PlaceWriteFailure } from './place-write'

/**
 * Adds a place by hand. A failed or unconfirmed save keeps the entries; a clean dialog closes at
 * once and a dirty one asks first. A save in flight keeps focus on its button and ignores a
 * second activation.
 */
export function AddPlaceDialog<Row>({
  add,
  onAdded,
  onClose,
  onBusyChange,
  onDirtyChange,
  reread,
  returnFocus,
}: {
  add: (values: PlaceValues) => Promise<Row>
  onAdded: (row: Row) => void
  onClose: () => void
  onBusyChange?: (busy: boolean) => void
  onDirtyChange?: (dirty: boolean) => void
  reread: () => Promise<unknown>
  returnFocus: () => void
}) {
  const t = useTranslate()
  const locale = useLocale()
  const baseline = useRef(blankDraft())
  const [draft, setDraft] = useState<PlaceDraft>(baseline.current)
  const [errors, setErrors] = useState<DraftErrors>({})
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState<PlaceWriteFailure | null>(null)
  const [asking, setAsking] = useState(false)
  const lock = useRef(false)
  const alive = useRef(true)
  const nameField = useRef<HTMLInputElement>(null)
  const alert = useRef<HTMLDivElement>(null)
  const dirty = isDirty(draft, baseline.current)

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

  function requestClose() {
    if (lock.current) return
    if (dirty) setAsking(true)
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
      const row = await add(checked.values)
      if (!alive.current) return
      onAdded(row)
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
          onOpenAutoFocus={(event) => {
            event.preventDefault()
            nameField.current?.focus()
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            returnFocus()
          }}
        >
          <form
            onSubmit={save}
            className="flex min-h-0 flex-1 flex-col"
            aria-busy={busy}
            noValidate
          >
            <DialogHeader>
              <DialogTitle>{t('modules.collections.add.title')}</DialogTitle>
            </DialogHeader>
            <DialogBody className="space-y-4">
              {failure === null ? null : (
                <PlaceWriteAlert
                  alertRef={alert}
                  failure={failure}
                  failed={t('modules.collections.add.failed')}
                  unconfirmed={t('modules.collections.add.unconfirmed')}
                />
              )}
              <PlaceForm
                draft={draft}
                errors={errors}
                disabled={busy}
                onChange={setDraft}
                nameRef={nameField}
              />
            </DialogBody>
            <DialogFooter>
              <Button
                type="button"
                variant="ghost"
                aria-disabled={busy}
                onClick={requestClose}
              >
                {t('modules.collections.edit.cancel')}
              </Button>
              <Button type="submit" aria-disabled={busy} aria-busy={busy}>
                {busy
                  ? t('modules.collections.edit.saving')
                  : t('modules.collections.add.save')}
              </Button>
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
