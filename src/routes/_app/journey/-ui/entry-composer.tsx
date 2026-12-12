/**
 * Writing, changing and removing one journal entry (#2142).
 *
 * The composer is mounted only while it is open, so its draft starts from what it was opened on and
 * a failed save leaves every field exactly as typed. Anything typed and not saved is asked about
 * before it is dropped: on closing the panel, on navigating away and on leaving the page.
 */
import * as React from 'react'
import { useBlocker } from '@tanstack/react-router'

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
  RadioGroup,
  RadioGroupItem,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
} from '#/components/ui'
import { useTranslate } from '#/lib/i18n'
import { Markdown } from '#/lib/markdown/render'
import { reopenNoticeFor } from '#/lib/workspace-claim-store'

import { moodName } from '../-lib/entry'

/** What the composer holds. Blank means absent. */
export interface EntryDraft {
  readonly entryDate: string
  readonly entryTime: string
  readonly title: string
  readonly body: string
  readonly moodId: string
}

export interface ComposerMood {
  readonly id: string
  readonly key: string
  readonly label: string
  readonly emoji: string
}

/** The radio value for "no mood"; no mood id can be it. */
const NO_MOOD = 'none'

function messageOf(error: unknown, fallback: string): string {
  if (reopenNoticeFor(error)) return fallback
  if (error instanceof Error && error.message.length > 0) return error.message
  return fallback
}

export function EntryComposer({
  mode,
  initial,
  moods,
  onSave,
  onClose,
}: {
  readonly mode: 'create' | 'edit'
  readonly initial: EntryDraft
  readonly moods: ReadonlyArray<ComposerMood>
  /** Rejects when nothing was stored; the composer then stays open. */
  readonly onSave: (draft: EntryDraft) => Promise<void>
  readonly onClose: () => void
}) {
  const t = useTranslate()
  const [opened] = React.useState(initial)
  const [draft, setDraft] = React.useState(initial)
  const [saving, setSaving] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [asking, setAsking] = React.useState(false)

  const dirty = (Object.keys(opened) as Array<keyof EntryDraft>).some(
    (field) => draft[field] !== opened[field],
  )

  const blocker = useBlocker({
    shouldBlockFn: () => dirty,
    enableBeforeUnload: () => dirty,
    withResolver: true,
  })

  const set = (patch: Partial<EntryDraft>) =>
    setDraft((current) => ({ ...current, ...patch }))

  function requestClose(): void {
    if (saving) return
    if (dirty) setAsking(true)
    else onClose()
  }

  async function submit(): Promise<void> {
    if (saving || draft.entryDate === '') return
    setSaving(true)
    setError(null)
    try {
      await onSave(draft)
      onClose()
    } catch (cause) {
      setError(messageOf(cause, t('journal.composer.saveError')))
      setSaving(false)
    }
  }

  const leaving = blocker.status === 'blocked'

  return (
    <>
      <Dialog
        open
        onOpenChange={(open) => {
          if (!open) requestClose()
        }}
      >
        <DialogContent size="lg">
          <DialogHeader>
            <DialogTitle>
              {mode === 'create'
                ? t('journal.composer.createTitle')
                : t('journal.composer.editTitle')}
            </DialogTitle>
            <DialogDescription>
              {t('journal.composer.description')}
            </DialogDescription>
          </DialogHeader>

          <DialogBody>
            <form
              id="journal-entry-form"
              className="flex flex-col gap-4"
              onSubmit={(event) => {
                event.preventDefault()
                void submit()
              }}
            >
              {error === null ? null : (
                <Alert tone="danger" title={t('journal.composer.saveError')}>
                  {error}
                </Alert>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={t('journal.field.date')} required>
                  <Input
                    type="date"
                    value={draft.entryDate}
                    onChange={(event) => set({ entryDate: event.target.value })}
                    required
                    className="tabular-nums"
                  />
                </Field>
                <Field label={t('journal.field.time')}>
                  <Input
                    type="time"
                    value={draft.entryTime}
                    onChange={(event) => set({ entryTime: event.target.value })}
                    className="tabular-nums"
                  />
                </Field>
              </div>

              <Field label={t('journal.field.title')}>
                <Input
                  value={draft.title}
                  onChange={(event) => set({ title: event.target.value })}
                  maxLength={200}
                  autoComplete="off"
                />
              </Field>

              <Tabs defaultValue="write" variant="segmented" size="sm">
                <TabsList>
                  <TabsTrigger value="write">
                    {t('journal.composer.write')}
                  </TabsTrigger>
                  <TabsTrigger value="preview">
                    {t('journal.composer.preview')}
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="write">
                  <Field
                    label={t('journal.field.text')}
                    hint={t('journal.field.textHint')}
                  >
                    <Textarea
                      value={draft.body}
                      onChange={(event) => set({ body: event.target.value })}
                      rows={8}
                      maxLength={20_000}
                    />
                  </Field>
                </TabsContent>
                <TabsContent value="preview">
                  <div className="min-h-40 overflow-y-auto rounded-lg bg-surface-2 px-3.5 py-3">
                    {draft.body.trim() === '' ? (
                      <p className="text-caption text-ink-4">
                        {t('journal.composer.previewEmpty')}
                      </p>
                    ) : (
                      <Markdown text={draft.body} />
                    )}
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex flex-col gap-2">
                <span
                  id="journal-entry-mood"
                  className="text-label font-medium text-ink-2"
                >
                  {t('journal.field.mood')}
                </span>
                <RadioGroup
                  aria-labelledby="journal-entry-mood"
                  value={draft.moodId === '' ? NO_MOOD : draft.moodId}
                  onValueChange={(value) =>
                    set({ moodId: value === NO_MOOD ? '' : value })
                  }
                  className="flex flex-wrap gap-x-5 gap-y-3"
                >
                  <RadioGroupItem
                    value={NO_MOOD}
                    label={t('journal.mood.none')}
                  />
                  {moods.map((mood) => (
                    <RadioGroupItem
                      key={mood.id}
                      value={mood.id}
                      label={
                        <>
                          <span aria-hidden>{mood.emoji} </span>
                          {moodName(mood, t)}
                        </>
                      }
                    />
                  ))}
                </RadioGroup>
              </div>
            </form>
          </DialogBody>

          <DialogFooter>
            <Button
              type="button"
              variant="ghost"
              shape="pill"
              onClick={requestClose}
            >
              {t('journal.composer.cancel')}
            </Button>
            <Button
              type="submit"
              form="journal-entry-form"
              variant="primary"
              shape="pill"
              disabled={draft.entryDate === '' || saving}
              loading={saving}
              loadingLabel={t('journal.composer.save')}
            >
              {t('journal.composer.save')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={asking || leaving}
        onOpenChange={(open) => {
          if (open) return
          setAsking(false)
          blocker.reset?.()
        }}
      >
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>{t('journal.discard.title')}</DialogTitle>
            <DialogDescription>{t('journal.discard.body')}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="secondary"
              shape="pill"
              autoFocus
              onClick={() => {
                setAsking(false)
                blocker.reset?.()
              }}
            >
              {t('journal.discard.keep')}
            </Button>
            <Button
              type="button"
              variant="danger"
              shape="pill"
              onClick={() => {
                if (leaving) blocker.proceed?.()
                onClose()
              }}
            >
              {t('journal.discard.confirm')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export function EntryDeleteDialog({
  onDelete,
  onClose,
}: {
  readonly onDelete: () => Promise<void>
  readonly onClose: () => void
}) {
  const t = useTranslate()
  const [deleting, setDeleting] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  async function confirm(): Promise<void> {
    setDeleting(true)
    setError(null)
    try {
      await onDelete()
      onClose()
    } catch (cause) {
      setError(messageOf(cause, t('journal.delete.error')))
      setDeleting(false)
    }
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !deleting) onClose()
      }}
    >
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>{t('journal.delete.title')}</DialogTitle>
          <DialogDescription>{t('journal.delete.body')}</DialogDescription>
        </DialogHeader>

        {error === null ? null : (
          <DialogBody>
            <Alert tone="danger" title={t('journal.delete.error')}>
              {error}
            </Alert>
          </DialogBody>
        )}

        <DialogFooter>
          <Button
            type="button"
            variant="secondary"
            shape="pill"
            autoFocus
            onClick={onClose}
          >
            {t('journal.composer.cancel')}
          </Button>
          <Button
            type="button"
            variant="danger"
            shape="pill"
            loading={deleting}
            loadingLabel={t('journal.delete.confirm')}
            onClick={() => void confirm()}
          >
            {t('journal.delete.confirm')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
