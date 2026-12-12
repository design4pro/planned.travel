import { useEffect, useId, useRef, useState } from 'react'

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
  Input,
  Skeleton,
  toast,
} from '#/components/ui'
import { useTranslate } from '#/lib/i18n'
import { reopenNoticeFor } from '#/lib/workspace-claim-store'

export interface JournalDeleteSummary {
  readonly title: string
  readonly entries: number
  readonly places: number
  readonly photos: number
  readonly requiresTitle: boolean
}

export type ReadDeleteSummary = (input: {
  journeyId: string
}) => Promise<JournalDeleteSummary>

export type DeleteJourney = (input: {
  journeyId: string
  confirmTitle?: string
}) => Promise<unknown>

/**
 * The confirmation. How hard it asks is the server's answer, which the delete re-derives, so this
 * only draws it. Mounted only while open.
 */
export function JourneyDeleteDialog({
  journeyId,
  title,
  summary,
  remove,
  whenDeleted,
  onClose,
  onCloseAutoFocus,
}: {
  journeyId: string
  title: string
  summary: ReadDeleteSummary
  remove: DeleteJourney
  /** Called while the journal is still on screen; what it returns runs once it is gone. */
  whenDeleted?: () => () => void | Promise<void>
  onClose: (deleted: boolean) => void
  onCloseAutoFocus: (event: Event) => void
}) {
  const t = useTranslate()
  const formId = useId()
  const [held, setHeld] = useState<JournalDeleteSummary | null>(null)
  const [unreadable, setUnreadable] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [typed, setTyped] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [failed, setFailed] = useState(false)
  const alert = useRef<HTMLDivElement>(null)
  // Read through a ref: a new function identity on a re-render is not a reason to read again.
  const read = useRef(summary)
  read.current = summary

  useEffect(() => {
    let live = true
    setHeld(null)
    setUnreadable(false)
    read.current({ journeyId }).then(
      (answer) => {
        if (live) setHeld(answer)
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

  useEffect(() => {
    if (failed) alert.current?.focus()
  }, [failed])

  const armed = held !== null && (!held.requiresTitle || typed === held.title)

  async function submit(): Promise<void> {
    if (!armed || deleting) return
    setDeleting(true)
    setFailed(false)
    const after = whenDeleted?.()
    try {
      await remove({
        journeyId,
        ...(held.requiresTitle ? { confirmTitle: typed } : {}),
      })
    } catch (cause) {
      reopenNoticeFor(cause)
      setFailed(true)
      setDeleting(false)
      // The refusal may be that something was written since the counts were read.
      setAttempt((current) => current + 1)
      return
    }
    toast.success(t('journal.journalDelete.deleted'))
    onClose(true)
    await after?.()
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        // A delete in flight owns the dialog: it is terminal.
        if (!open && !deleting) onClose(false)
      }}
    >
      <DialogContent
        size="sm"
        data-part="journey-delete-dialog"
        onCloseAutoFocus={onCloseAutoFocus}
      >
        <DialogHeader>
          <DialogTitle>
            {t('journal.journalDelete.title', { title })}
          </DialogTitle>
          <DialogDescription>
            {t('journal.journalDelete.irreversible')}
          </DialogDescription>
        </DialogHeader>

        <DialogBody>
          <form
            id={formId}
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              void submit()
            }}
          >
            {failed ? (
              <div ref={alert} tabIndex={-1} className="outline-none">
                <Alert tone="danger">{t('journal.journalDelete.error')}</Alert>
              </div>
            ) : null}

            {unreadable ? (
              <Alert
                tone="danger"
                title={t('journal.journalDelete.loadErrorTitle')}
                actions={
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    shape="pill"
                    onClick={() => setAttempt((current) => current + 1)}
                  >
                    {t('journal.journalDelete.retry')}
                  </Button>
                }
              >
                {t('journal.journalDelete.loadError')}
              </Alert>
            ) : held === null ? (
              <div
                role="status"
                aria-label={t('journal.journalDelete.loading')}
                className="flex flex-col gap-3"
              >
                {Array.from({ length: 4 }, (_, row) => (
                  <Skeleton key={row} className="h-4" radius="sm" />
                ))}
              </div>
            ) : (
              <>
                <p className="text-label text-ink-2 [overflow-wrap:anywhere]">
                  {t('journal.journalDelete.summary', {
                    entries: t('journal.journalDelete.entries', {
                      count: held.entries,
                    }),
                    places: t('journal.journalDelete.places', {
                      count: held.places,
                    }),
                    photos: t('journal.journalDelete.photos', {
                      count: held.photos,
                    }),
                  })}
                </p>
                {held.requiresTitle ? (
                  <Field
                    label={t('journal.journalDelete.titleLabel')}
                    hint={t('journal.journalDelete.typeTitle', {
                      title: held.title,
                    })}
                    required
                  >
                    <Input
                      value={typed}
                      onChange={(event) => setTyped(event.target.value)}
                      autoComplete="off"
                      maxLength={200}
                      disabled={deleting}
                    />
                  </Field>
                ) : null}
              </>
            )}
          </form>
        </DialogBody>

        <DialogFooter>
          <Button
            type="button"
            variant="ghost"
            shape="pill"
            disabled={deleting}
            onClick={() => onClose(false)}
          >
            {t('journal.journalDelete.cancel')}
          </Button>
          {unreadable ? null : (
            <Button
              type="submit"
              form={formId}
              variant="danger"
              shape="pill"
              disabled={!armed}
              loading={deleting}
              loadingLabel={t('journal.journalDelete.deleting')}
            >
              {t('journal.journalDelete.confirm')}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
