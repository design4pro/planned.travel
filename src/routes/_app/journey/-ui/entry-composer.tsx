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

import { moodName, photoSrc } from '../-lib/entry'
import { isHeicPhoto, isSupportedPhoto } from '../-lib/photo'
import { ComposerPhotos } from './composer-photos'
import type { ComposerPhoto, PhotoTile, PickedPhoto } from './composer-photos'

/** `tiles` in the order the writer chose; any it does not name follow as they came. */
function inOrder(
  tiles: ReadonlyArray<PhotoTile>,
  order: ReadonlyArray<string> | null,
): ReadonlyArray<PhotoTile> {
  if (order === null) return tiles
  const place = (tile: PhotoTile) => {
    const index = order.indexOf(tile.key)
    return index === -1 ? order.length : index
  }
  return [...tiles].sort((left, right) => place(left) - place(right))
}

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
  entryId: openedEntryId,
  savedPhotos,
  onSave,
  onUploadPhoto,
  onRemovePhoto,
  onArrangePhotos,
  onStored,
  onClose,
}: {
  readonly mode: 'create' | 'edit'
  readonly initial: EntryDraft
  readonly moods: ReadonlyArray<ComposerMood>
  /** The entry being changed; `null` until a new one is first saved. */
  readonly entryId: string | null
  readonly savedPhotos: (entryId: string) => ReadonlyArray<ComposerPhoto>
  /** Rejects when nothing was stored; the composer then stays open. Resolves to the entry's id. */
  readonly onSave: (
    draft: EntryDraft,
    entryId: string | null,
  ) => Promise<string>
  /** Rejects when this photograph was not stored; its message says why. Resolves to its id. */
  readonly onUploadPhoto: (entryId: string, file: File) => Promise<string>
  readonly onRemovePhoto: (photoId: string) => Promise<void>
  /** Every stored photograph of the entry, first to last, each with its caption. */
  readonly onArrangePhotos: (
    entryId: string,
    photos: ReadonlyArray<{ readonly id: string; readonly caption: string }>,
  ) => Promise<void>
  /** Something was written; the page behind should read again. */
  readonly onStored: () => void
  readonly onClose: () => void
}) {
  const t = useTranslate()
  const [opened, setOpened] = React.useState(initial)
  const [draft, setDraft] = React.useState(initial)
  const [saving, setSaving] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [asking, setAsking] = React.useState(false)
  const [entryId, setEntryId] = React.useState(openedEntryId)
  const [picked, setPicked] = React.useState<ReadonlyArray<PickedPhoto>>([])
  const [removed, setRemoved] = React.useState<ReadonlySet<string>>(new Set())
  const [photoError, setPhotoError] = React.useState<{
    readonly title: string
    readonly detail: string
  } | null>(null)
  // What the writer typed and chose, until Save; untouched ones follow what is stored.
  const [captions, setCaptions] = React.useState<ReadonlyMap<string, string>>(
    new Map(),
  )
  const [order, setOrder] = React.useState<ReadonlyArray<string> | null>(null)
  const previews = React.useRef(new Set<string>())
  const nextKey = React.useRef(0)

  React.useEffect(() => {
    const urls = previews.current
    return () => {
      for (const url of urls) URL.revokeObjectURL(url)
    }
  }, [])

  const stored = (entryId === null ? [] : savedPhotos(entryId)).filter(
    (photo) => !removed.has(photo.id),
  )
  const unsorted: ReadonlyArray<PhotoTile> = [
    ...stored.map((photo) => ({
      key: photo.id,
      src: photoSrc(photo.id),
      fileName: null,
      caption: captions.get(photo.id) ?? photo.caption ?? '',
    })),
    ...picked.map((photo) => ({
      key: photo.key,
      src: photo.url,
      fileName: photo.file.name,
      caption: captions.get(photo.key) ?? '',
    })),
  ]
  const tiles = inOrder(unsorted, order)

  const dirty =
    picked.length > 0 ||
    stored.some(
      (photo) =>
        (captions.get(photo.id) ?? photo.caption ?? '') !==
        (photo.caption ?? ''),
    ) ||
    tiles.some((tile, index) => tile.key !== unsorted[index]?.key) ||
    (Object.keys(opened) as Array<keyof EntryDraft>).some(
      (field) => draft[field] !== opened[field],
    )

  // The message sits by the photographs, which the sheet may have scrolled past.
  const reveal = React.useCallback((node: HTMLDivElement | null) => {
    node?.scrollIntoView?.({ block: 'nearest' })
  }, [])

  function pick(files: ReadonlyArray<File>): void {
    const refused = files.filter((file) => !isSupportedPhoto(file))
    setPhotoError(
      refused.length === 0
        ? null
        : {
            title: t('journal.composer.photoUnsupported', {
              names: refused.map((file) => file.name).join(', '),
            }),
            detail: '',
          },
    )
    const accepted = files.filter(isSupportedPhoto).map((file) => {
      const url = isHeicPhoto(file)
        ? null
        : (URL.createObjectURL?.(file) ?? null)
      if (url !== null) previews.current.add(url)
      nextKey.current += 1
      return { key: `picked-${nextKey.current}`, file, url }
    })
    setPicked((current) => [...current, ...accepted])
  }

  async function removeSaved(photoId: string): Promise<void> {
    setPhotoError(null)
    try {
      await onRemovePhoto(photoId)
      setRemoved((current) => new Set(current).add(photoId))
      onStored()
    } catch (cause) {
      setPhotoError({
        title: t('journal.composer.photoRemoveError'),
        detail: messageOf(cause, ''),
      })
    }
  }

  function move(key: string, step: -1 | 1): void {
    const keys = tiles.map((tile) => tile.key)
    const from = keys.indexOf(key)
    ;[keys[from], keys[from + step]] = [keys[from + step]!, key]
    setOrder(keys)
  }

  /**
   * One at a time, so each failure names its file and the rest still arrive. A file that arrives is
   * known by its photograph's id from then on, which carries its caption and place with it.
   */
  async function uploadPicked(id: string): Promise<{
    readonly uploaded: ReadonlyMap<string, string>
    readonly failure: { title: string; detail: string } | null
  }> {
    const uploaded = new Map<string, string>()
    const failed: Array<string> = []
    let reason = ''
    for (const photo of picked) {
      try {
        const photoId = await onUploadPhoto(id, photo.file)
        uploaded.set(photo.key, photoId)
        setPicked((current) => current.filter((row) => row.key !== photo.key))
        setOrder(
          (current) =>
            current?.map((key) => (key === photo.key ? photoId : key)) ?? null,
        )
        setCaptions((current) => {
          const typed = current.get(photo.key)
          return typed === undefined
            ? current
            : new Map(current).set(photoId, typed)
        })
      } catch (cause) {
        failed.push(photo.file.name)
        reason = messageOf(cause, '')
      }
    }
    return {
      uploaded,
      failure:
        failed.length === 0
          ? null
          : {
              title: t('journal.composer.photosFailedTitle'),
              detail: [
                t('journal.composer.photosFailed', {
                  names: failed.join(', '),
                }),
                reason,
              ]
                .filter(Boolean)
                .join(' '),
            },
    }
  }

  /** Uploads what was picked, then stores captions and order where either was touched. */
  async function savePhotos(id: string): Promise<boolean> {
    const { uploaded, failure } = await uploadPicked(id)
    setPhotoError(failure)
    if (captions.size === 0 && order === null) return failure === null
    const arranged = tiles.flatMap((tile) => {
      const photoId = tile.fileName === null ? tile.key : uploaded.get(tile.key)
      return photoId === undefined
        ? []
        : [{ id: photoId, caption: tile.caption }]
    })
    if (arranged.length === 0) return failure === null
    try {
      await onArrangePhotos(id, arranged)
    } catch (cause) {
      setPhotoError({
        title: t('journal.composer.photosArrangeError'),
        detail: messageOf(cause, ''),
      })
      return false
    }
    return failure === null
  }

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
    setPhotoError(null)
    let id: string
    try {
      id = await onSave(draft, entryId)
    } catch (cause) {
      setError(messageOf(cause, t('journal.composer.saveError')))
      setSaving(false)
      return
    }
    setEntryId(id)
    setOpened(draft)
    const complete = await savePhotos(id)
    onStored()
    if (complete) onClose()
    else setSaving(false)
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

              <ComposerPhotos
                tiles={tiles}
                disabled={saving}
                onPick={pick}
                onCaption={(key, caption) =>
                  setCaptions((current) => new Map(current).set(key, caption))
                }
                onMove={move}
                onRemove={(key) => {
                  if (picked.some((photo) => photo.key === key)) {
                    setPicked((current) =>
                      current.filter((photo) => photo.key !== key),
                    )
                  } else {
                    void removeSaved(key)
                  }
                }}
              />
              {photoError === null ? null : (
                <div ref={reveal}>
                  <Alert tone="danger" title={photoError.title}>
                    {photoError.detail}
                  </Alert>
                </div>
              )}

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
  keepsPlace = false,
  onDelete,
  onClose,
}: {
  /** The entry is a written place, which stays in the journal. */
  readonly keepsPlace?: boolean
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
          <DialogDescription>
            {keepsPlace
              ? t('journal.delete.placeBody')
              : t('journal.delete.body')}
          </DialogDescription>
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
