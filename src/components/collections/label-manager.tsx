import { Pencil, Trash2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { SwatchPicker } from '#/components/modules/shared/swatch-picker'
import {
  Alert,
  Button,
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Field,
  IconButton,
  Input,
} from '#/components/ui'
import {
  MAX_LABELS_PER_COLLECTION,
  MAX_LABELS_PER_PLACE,
  MAX_LABEL_NAME_LENGTH,
  foldLabelName,
} from '#/lib/collections/labels'
import { useTranslate } from '#/lib/i18n'
import { REQUIRED_DEFAULT, REQUIRED_SWATCHES } from '#/lib/swatches'
import { hasVisibleCharacter } from '#/lib/workspace-name'
import { previewLabels } from './label-preview'
import type { LabelChange, LabelPreview } from './label-preview'
import type { CollectionLabelView, LabelResult } from './label-types'

export interface LabelManagerProps {
  collectionId: string
  labels: ReadonlyArray<CollectionLabelView>
  /** How many saved places carry each label, from the payload the screen already has. */
  placeCounts: ReadonlyMap<string, number>
  create: (input: {
    collectionId: string
    name: string
    colour: string
  }) => Promise<LabelResult>
  update: (input: {
    collectionId: string
    labelId: string
    name?: string
    colour?: string
  }) => Promise<LabelResult>
  remove: (input: { collectionId: string; labelId: string }) => Promise<unknown>
  onChanged: () => Promise<void>
  /** The change being written, for whatever else on the screen lists the labels. */
  onPreview?: (preview: LabelPreview | null) => void
  onClose: () => void
  returnFocus: () => void
}

type Pending =
  | { readonly kind: 'create' }
  | { readonly kind: 'rename'; readonly id: string }
  | { readonly kind: 'recolour'; readonly id: string; readonly colour: string }
  | { readonly kind: 'delete'; readonly id: string }

export function LabelManager({
  collectionId,
  labels,
  placeCounts,
  create,
  update,
  remove,
  onChanged,
  onPreview,
  onClose,
  returnFocus,
}: LabelManagerProps) {
  const t = useTranslate()
  const [name, setName] = useState('')
  const [colour, setColour] = useState(REQUIRED_DEFAULT)
  const [nameError, setNameError] = useState<string>()
  const [renaming, setRenaming] = useState<{ id: string; name: string } | null>(
    null,
  )
  const [renameError, setRenameError] = useState<string>()
  const [confirming, setConfirming] = useState<string | null>(null)
  const [failed, setFailed] = useState<Pending | null>(null)
  const [busy, setBusy] = useState(false)
  const [full, setFull] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const [drawn, setDrawn] = useState<LabelPreview | null>(null)
  const lock = useRef(false)
  const addInput = useRef<HTMLInputElement>(null)
  const renameInput = useRef<HTMLInputElement>(null)
  const controls = useRef(new Map<string, HTMLElement>())
  // Applied once the render that holds the target has happened.
  const [focusNext, setFocusNext] = useState<{
    readonly key: string
    readonly gone?: string
    readonly present?: string
  } | null>(null)

  const shown = previewLabels(labels, drawn)
  const renamingAhead = drawn?.base === labels && drawn.change.kind === 'rename'
  const atLimit = full || shown.length >= MAX_LABELS_PER_COLLECTION

  function draw(change: LabelChange | null) {
    const next = change === null ? null : { change, base: labels }
    setDrawn(next)
    onPreview?.(next)
  }

  /** A name another label already has will be refused, so there is nothing to draw ahead. */
  function nameTaken(value: string, ownId?: string) {
    const folded = foldLabelName(value)
    return labels.some(
      (label) => label.id !== ownId && foldLabelName(label.name) === folded,
    )
  }

  function control(key: string) {
    return (node: HTMLElement | null) => {
      if (node) controls.current.set(key, node)
      else controls.current.delete(key)
    }
  }

  useEffect(() => {
    if (!focusNext) return
    if (focusNext.gone && labels.some((label) => label.id === focusNext.gone))
      return
    const { present } = focusNext
    if (present && !labels.some((label) => label.id === present)) return
    const target = controls.current.get(focusNext.key) ?? addInput.current
    target?.focus()
    setFocusNext(null)
  }, [focusNext, labels, confirming, renaming, drawn])

  function validate(value: string): string | undefined {
    if (!hasVisibleCharacter(value))
      return t('modules.collections.manager.nameRequired')
    if (value.length > MAX_LABEL_NAME_LENGTH)
      return t('modules.collections.manager.nameTooLong', {
        count: MAX_LABEL_NAME_LENGTH,
      })
    return undefined
  }

  /** One write at a time. A failure keeps what was typed and offers the same write again. */
  async function run(
    pending: Pending,
    write: () => Promise<void>,
    change: LabelChange | null = null,
  ) {
    if (lock.current) return
    lock.current = true
    setBusy(true)
    draw(change)
    setFailed(null)
    setAnnouncement('')
    try {
      await write()
    } catch {
      draw(null)
      setFailed(pending)
      // The write may have landed, or the label may be gone: show what is stored.
      await onChanged().catch(() => undefined)
    } finally {
      lock.current = false
      setBusy(false)
    }
  }

  async function saved() {
    await onChanged()
    setAnnouncement(t('modules.collections.manager.saved'))
  }

  function add() {
    const trimmed = name.trim()
    const invalid = validate(trimmed)
    setNameError(invalid)
    if (invalid) {
      addInput.current?.focus()
      return
    }
    const ahead: LabelChange | null = nameTaken(trimmed)
      ? null
      : { kind: 'create', name: trimmed, colour }
    const write = async () => {
      const result = await create({ collectionId, name: trimmed, colour })
      if (!result.ok) {
        draw(null)
        if (result.reason === 'duplicate') {
          setNameError(t('modules.collections.manager.duplicate'))
          addInput.current?.focus()
        } else {
          // The add form is about to go: leave focus on something that stays.
          setFull(true)
          await onChanged()
          setFocusNext({ key: `rename:${labels[0]?.id}` })
        }
        return
      }
      setName('')
      await saved()
      if (labels.length + 1 < MAX_LABELS_PER_COLLECTION)
        addInput.current?.focus()
      else {
        const { id } = result.label
        setFocusNext({ key: `rename:${id}`, present: id })
      }
    }
    void run({ kind: 'create' }, write, ahead)
  }

  /** A failed rename belongs to its open field: it goes when the field does. */
  function dropRenameFailure() {
    setFailed((pending) => (pending?.kind === 'rename' ? null : pending))
  }

  function stopRenaming(id: string) {
    dropRenameFailure()
    setRenaming(null)
    setRenameError(undefined)
    setFocusNext({ key: `rename:${id}` })
  }

  function rename() {
    if (!renaming) return
    const { id } = renaming
    const trimmed = renaming.name.trim()
    if (labels.some((label) => label.id === id && label.name === trimmed)) {
      stopRenaming(id)
      return
    }
    const invalid = validate(trimmed)
    setRenameError(invalid)
    if (invalid) {
      renameInput.current?.focus()
      return
    }
    if (lock.current) return
    const ahead: LabelChange | null = nameTaken(trimmed, id)
      ? null
      : { kind: 'rename', id, name: trimmed }
    // The field closes now; a refusal brings it back with what was typed.
    if (ahead) setFocusNext({ key: `rename:${id}` })
    const write = async () => {
      const result = await update({ collectionId, labelId: id, name: trimmed })
      if (!result.ok) {
        draw(null)
        setRenameError(t('modules.collections.manager.duplicate'))
        renameInput.current?.focus()
        return
      }
      await saved()
      stopRenaming(id)
    }
    void run({ kind: 'rename', id }, write, ahead)
  }

  function recolour(id: string, next: string) {
    if (labels.some((label) => label.id === id && label.colour === next)) return
    void run({ kind: 'recolour', id, colour: next }, async () => {
      await update({ collectionId, labelId: id, colour: next })
      await saved()
    })
  }

  function destroy(id: string) {
    const index = labels.findIndex((label) => label.id === id)
    // A retry for a label that is already gone has nothing left to do.
    if (index === -1) {
      setFailed(null)
      setConfirming(null)
      setAnnouncement(t('modules.collections.manager.deleted'))
      setFocusNext({ key: 'add' })
      return
    }
    if (lock.current) return
    const next = labels[index + 1]
    const after = next ? `delete:${next.id}` : 'add'
    const asked = confirming === id
    // The row goes now, so focus has to leave it now.
    setFocusNext({ key: after })
    const write = async () => {
      try {
        await remove({ collectionId, labelId: id })
      } catch (error) {
        // The row is back: so is the focus, on what was pressed.
        setFocusNext({ key: asked ? `confirm:${id}` : `delete:${id}` })
        throw error
      }
      setFull(false)
      await onChanged()
      setConfirming(null)
      setAnnouncement(t('modules.collections.manager.deleted'))
      setFocusNext({ key: after, gone: id })
    }
    void run({ kind: 'delete', id }, write, { kind: 'delete', id })
  }

  function askToDelete(id: string) {
    if (lock.current) return
    if ((placeCounts.get(id) ?? 0) === 0) {
      destroy(id)
      return
    }
    setConfirming(id)
    setFocusNext({ key: `confirm:${id}` })
  }

  function retry() {
    if (!failed) return
    if (failed.kind === 'create') add()
    else if (failed.kind === 'rename') {
      // Deleted elsewhere: there is nothing left to rename.
      if (labels.some((label) => label.id === failed.id)) rename()
      else stopRenaming(failed.id)
    } else if (failed.kind === 'recolour') recolour(failed.id, failed.colour)
    else destroy(failed.id)
  }

  function keep(id: string) {
    if (lock.current) return
    // Keeping the label also withdraws the retry of a delete that failed.
    setFailed((pending) => (pending?.kind === 'delete' ? null : pending))
    setConfirming(null)
    setFocusNext({ key: `delete:${id}` })
  }

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !lock.current) onClose()
      }}
    >
      <DialogContent
        onOpenAutoFocus={(event) => {
          if (labels.length > 0) return
          event.preventDefault()
          addInput.current?.focus()
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          returnFocus()
        }}
        // Escape leaves an inline rename or confirmation first, and the dialog only after that.
        onEscapeKeyDown={(event) => {
          const target = event.target
          if (!(target instanceof Element)) return
          const row = target.closest<HTMLElement>('[data-label-edit]')
          const id = row?.dataset.labelEdit
          if (!id) return
          event.preventDefault()
          if (lock.current) return
          if (confirming === id) keep(id)
          else stopRenaming(id)
        }}
      >
        <DialogHeader>
          <DialogTitle>{t('modules.collections.manager.title')}</DialogTitle>
          <DialogDescription>
            {t('modules.collections.manager.description', {
              count: MAX_LABELS_PER_PLACE,
            })}
          </DialogDescription>
        </DialogHeader>
        <DialogBody className="space-y-4" aria-busy={busy}>
          <div role="status" aria-live="polite" className="sr-only">
            {announcement}
          </div>
          {failed ? (
            <Alert
              tone="danger"
              actions={
                <Button size="sm" aria-disabled={busy} onClick={retry}>
                  {t('modules.collections.manager.retry')}
                </Button>
              }
            >
              {t('modules.collections.manager.error')}
            </Alert>
          ) : null}

          {shown.length === 0 ? (
            <div className="rounded-lg bg-surface-2 p-4 text-center">
              <p className="text-label font-semibold text-ink">
                {t('modules.collections.manager.empty.title')}
              </p>
              <p className="mt-1 text-caption text-ink-3">
                {t('modules.collections.manager.empty.body')}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-edge-faint">
              {shown.map((label) => (
                <li key={label.id} className="space-y-3 py-3">
                  {renaming?.id === label.id && !renamingAhead ? (
                    <form
                      data-label-edit={label.id}
                      noValidate
                      className="space-y-2"
                      onSubmit={(event) => {
                        event.preventDefault()
                        rename()
                      }}
                    >
                      <Field
                        label={t('modules.collections.manager.name')}
                        error={renameError}
                      >
                        <Input
                          ref={renameInput}
                          autoFocus
                          readOnly={busy}
                          value={renaming.name}
                          onChange={(event) => {
                            setRenaming({
                              id: label.id,
                              name: event.target.value,
                            })
                            setRenameError(undefined)
                          }}
                        />
                      </Field>
                      <div className="flex justify-end gap-2">
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          aria-disabled={busy}
                          onClick={() => {
                            if (!lock.current) stopRenaming(label.id)
                          }}
                        >
                          {t('modules.collections.manager.cancel')}
                        </Button>
                        <Button type="submit" size="sm" aria-disabled={busy}>
                          {t('modules.collections.manager.save')}
                        </Button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden
                        className="size-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: label.colour }}
                      />
                      <span className="min-w-0 flex-1 text-label font-medium wrap-anywhere text-ink">
                        {label.name}
                      </span>
                      <IconButton
                        ref={control(`rename:${label.id}`)}
                        size="sm"
                        variant="ghost"
                        icon={<Pencil />}
                        label={t('modules.collections.manager.rename', {
                          name: label.name,
                        })}
                        aria-disabled={busy}
                        onClick={() => {
                          if (lock.current) return
                          setConfirming(null)
                          setRenameError(undefined)
                          dropRenameFailure()
                          setRenaming({ id: label.id, name: label.name })
                        }}
                      />
                      <IconButton
                        ref={control(`delete:${label.id}`)}
                        size="sm"
                        variant="ghost"
                        icon={<Trash2 />}
                        label={t('modules.collections.manager.deleteLabel', {
                          name: label.name,
                        })}
                        aria-disabled={busy}
                        onClick={() => askToDelete(label.id)}
                      />
                    </div>
                  )}
                  <SwatchPicker
                    value={label.colour}
                    onChange={(next) => recolour(label.id, next)}
                    legend={t('modules.collections.manager.colourOf', {
                      name: label.name,
                    })}
                    swatches={REQUIRED_SWATCHES}
                  />
                  {confirming === label.id ? (
                    <div data-label-edit={label.id}>
                      <Alert
                        tone="danger"
                        actions={
                          <>
                            <Button
                              ref={control(`confirm:${label.id}`)}
                              size="sm"
                              variant="danger"
                              aria-disabled={busy}
                              onClick={() => destroy(label.id)}
                            >
                              {t('modules.collections.manager.deleteConfirm')}
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              aria-disabled={busy}
                              onClick={() => keep(label.id)}
                            >
                              {t('modules.collections.manager.deleteCancel')}
                            </Button>
                          </>
                        }
                      >
                        {t('modules.collections.manager.deleteBody', {
                          name: label.name,
                          count: placeCounts.get(label.id) ?? 0,
                        })}
                      </Alert>
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          )}

          {atLimit ? (
            <p className="text-caption text-ink-3">
              {t('modules.collections.manager.limit', {
                count: MAX_LABELS_PER_COLLECTION,
              })}
            </p>
          ) : (
            <form
              noValidate
              className="space-y-3"
              onSubmit={(event) => {
                event.preventDefault()
                add()
              }}
            >
              <Field
                label={t('modules.collections.manager.name')}
                error={nameError}
              >
                <Input
                  ref={addInput}
                  readOnly={busy}
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value)
                    setNameError(undefined)
                  }}
                />
              </Field>
              <SwatchPicker
                value={colour}
                onChange={setColour}
                legend={t('modules.collections.manager.colour')}
                swatches={REQUIRED_SWATCHES}
              />
              <Button type="submit" aria-disabled={busy}>
                {t('modules.collections.manager.add')}
              </Button>
            </form>
          )}
        </DialogBody>
      </DialogContent>
    </Dialog>
  )
}
