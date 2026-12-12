import { useEffect, useRef, useState } from 'react'
import { useRouter } from '@tanstack/react-router'

import {
  Alert,
  Button,
  Field,
  Input,
  Sheet,
  SheetBody,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  toast,
  useSheetDirection,
} from '#/components/ui'
import { useTranslate } from '#/lib/i18n'
import { hasVisibleCharacter } from '#/lib/workspace-name'
import { reopenNoticeFor } from '#/lib/workspace-claim-store'

export interface JournalDetails {
  readonly title: string
  readonly subtitle: string
  readonly startedOn: string
  readonly endedOn: string
}

export type UpdateJourney = (
  input: JournalDetails & { journeyId: string },
) => Promise<unknown>

/**
 * A journal's details, in a sheet. Mounted only while open, so a failed save leaves every field as
 * it was typed. Every field is sent, which is what lets a blank one clear.
 */
export function JourneyEditSheet({
  journeyId,
  initial,
  update,
  onClose,
  onCloseAutoFocus,
}: {
  journeyId: string
  initial: JournalDetails
  update: UpdateJourney
  onClose: () => void
  onCloseAutoFocus: (event: Event) => void
}) {
  const t = useTranslate()
  const router = useRouter()
  const direction = useSheetDirection('end')
  const [details, setDetails] = useState(initial)
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)
  const alert = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (failed) alert.current?.focus()
  }, [failed])

  const { title, subtitle, startedOn, endedOn } = details
  const outOfOrder = startedOn !== '' && endedOn !== '' && endedOn < startedOn
  const canSave = hasVisibleCharacter(title) && !outOfOrder && !saving
  const set = (patch: Partial<JournalDetails>) =>
    setDetails((current) => ({ ...current, ...patch }))

  async function submit(): Promise<void> {
    if (!canSave) return
    setSaving(true)
    setFailed(false)
    try {
      await update({ journeyId, ...details })
    } catch (cause) {
      reopenNoticeFor(cause)
      setFailed(true)
      setSaving(false)
      return
    }
    // Stored: a failing refresh must not offer to save it again.
    await router.invalidate().catch(() => {})
    toast.success(t('journal.edit.saved'))
    onClose()
  }

  return (
    <Sheet
      direction={direction}
      open
      onOpenChange={(open) => {
        // A save in flight owns the sheet.
        if (!open && !saving) onClose()
      }}
    >
      <SheetContent
        side="end"
        className="w-full sm:max-w-md"
        data-part="journey-edit-sheet"
        aria-describedby={undefined}
        onCloseAutoFocus={onCloseAutoFocus}
      >
        <SheetHeader>
          <SheetTitle>{t('journal.edit.title')}</SheetTitle>
        </SheetHeader>

        <SheetBody>
          <form
            id={`journey-edit-${journeyId}`}
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              void submit()
            }}
          >
            {failed ? (
              <div ref={alert} tabIndex={-1} className="outline-none">
                <Alert
                  tone="danger"
                  title={t('journal.edit.errorTitle')}
                  actions={
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      shape="pill"
                      disabled={!canSave}
                      onClick={() => void submit()}
                    >
                      {t('journal.edit.retry')}
                    </Button>
                  }
                >
                  {t('journal.edit.error')}
                </Alert>
              </div>
            ) : null}

            <Field
              label={t('journal.field.title')}
              required
              error={
                hasVisibleCharacter(title)
                  ? undefined
                  : t('shell.validation.visibleName')
              }
            >
              <Input
                value={title}
                onChange={(event) => set({ title: event.target.value })}
                maxLength={200}
                autoComplete="off"
                required
              />
            </Field>
            <Field label={t('shell.newJourney.subtitle')}>
              <Input
                value={subtitle}
                onChange={(event) => set({ subtitle: event.target.value })}
                maxLength={200}
                autoComplete="off"
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t('journal.side.started')}>
                <Input
                  type="date"
                  value={startedOn}
                  onChange={(event) => set({ startedOn: event.target.value })}
                  className="tabular-nums"
                />
              </Field>
              <Field
                label={t('journal.side.ended')}
                error={
                  outOfOrder ? t('shell.newJourney.datesError') : undefined
                }
              >
                <Input
                  type="date"
                  value={endedOn}
                  min={startedOn === '' ? undefined : startedOn}
                  onChange={(event) => set({ endedOn: event.target.value })}
                  className="tabular-nums"
                />
              </Field>
            </div>
          </form>
        </SheetBody>

        <SheetFooter>
          <Button
            type="button"
            variant="ghost"
            shape="pill"
            disabled={saving}
            onClick={onClose}
          >
            {t('journal.edit.cancel')}
          </Button>
          <Button
            type="submit"
            form={`journey-edit-${journeyId}`}
            variant="primary"
            shape="pill"
            disabled={!canSave}
            loading={saving}
            loadingLabel={t('journal.edit.saving')}
          >
            {t('journal.edit.submit')}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
