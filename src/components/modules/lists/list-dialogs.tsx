/**
 * The three dialogs behind the lists screen: a list, an item, and a template.
 *
 * All three follow the same contract as every other form in the product —
 * validate on the client so the traveller is told before the round trip, validate
 * again on the server because the client is never trusted, invalidate the router
 * on success so the loader becomes the truth again, and keep the failure where the
 * form can show it inline as well as in a toast.
 */
import { hasVisibleCharacter } from '#/lib/workspace-name'
import { useEffect, useId, useRef, useState } from 'react'
import { Layers, Pencil, Sparkles, Trash2 } from 'lucide-react'

import {
  Alert,
  Badge,
  Button,
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  EmptyState,
  Field,
  IconButton,
  Input,
  SimpleSelect,
  Skeleton,
} from '#/components/ui'
import { cn } from '#/lib/cn'
import { useLocale, useTranslate } from '#/lib/i18n'
import { MAX_ITEMS_PER_LIST } from '#/lib/lists/limits'
import {
  applyListTemplateFn,
  createListFn,
  createListItemFn,
  loadListTemplatesFn,
  updateListFn,
  updateListItemFn,
} from '#/server/fns/lists'
import { deleteListTemplateFn } from '#/server/fns/list-templates'
import { SwatchPicker } from '../shared/swatch-picker'
import { RenameTemplateDialog } from './rename-template-dialog'
import {
  ConfirmDialog,
  NOT_SET,
  fromSelectValue,
  messageOf,
  toSelectValue,
  useAction,
} from '../shared'
import {
  ITEM_PRIORITIES,
  LIST_KINDS,
  LIST_KIND_LABELS,
  isItemPriority,
  isListKind,
  legacyHeadingOf,
} from './list-utils'

import type { ListTemplateOption } from '#/server/fns/lists'
import type {
  ListCategoryData,
  ListData,
  ListItemData,
  PersonOption,
} from './types'

/* --------------------------------------------------------------- list dialog */

export function ListDialog({
  tripId,
  list,
  people,
  open,
  onOpenChange,
}: {
  tripId: string
  /** Absent for a new list. */
  list?: ListData
  people: ReadonlyArray<PersonOption>
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const t = useTranslate()
  const editing = list !== undefined
  const formId = useId()

  const [name, setName] = useState('')
  const [kind, setKind] = useState<string>('packing')
  const [colour, setColour] = useState('')
  const [owner, setOwner] = useState(NOT_SET)
  const [limit, setLimit] = useState('')

  // Re-seeded whenever the dialog opens, so "edit" never shows the last row's
  // values and "new" never shows the last thing that was typed.
  useEffect(() => {
    if (!open) {
      return
    }
    setName(list?.name ?? '')
    setKind(list?.kind ?? 'packing')
    setColour(list?.colour ?? '')
    setOwner(toSelectValue(list?.ownerUserId))
    setLimit(
      list?.weightLimitGrams === null || list?.weightLimitGrams === undefined
        ? ''
        : String(list.weightLimitGrams),
    )
  }, [open, list])

  const create = useAction(createListFn, {
    success: t('modules.lists.toast.created'),
    description: t('modules.lists.toast.createdBody'),
    failure: t('modules.lists.toast.createFailed'),
  })
  const update = useAction(updateListFn, {
    success: t('modules.lists.toast.updated'),
    failure: t('modules.lists.toast.updateFailed'),
  })
  const action = editing ? update : create

  const trimmed = name.trim()
  const limitError =
    limit !== '' && !/^\d{1,6}$/.test(limit.trim())
      ? t('modules.lists.error.weightLimit')
      : undefined
  const canSave =
    hasVisibleCharacter(trimmed) && limitError === undefined && !action.pending

  async function submit(): Promise<void> {
    const payload = {
      tripId,
      name: trimmed,
      kind: isListKind(kind) ? kind : 'packing',
      colour,
      ownerUserId: fromSelectValue(owner),
      weightLimitGrams: limit === '' ? 0 : Number.parseInt(limit, 10),
    }
    const result = editing
      ? await update.run({ data: { ...payload, listId: list.id } })
      : await create.run({ data: payload })
    if (result !== null) {
      onOpenChange(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>
            {editing
              ? t('modules.lists.dialog.editTitle')
              : t('modules.lists.action.new')}
          </DialogTitle>
          <DialogDescription>
            {editing
              ? t('modules.lists.dialog.editBody')
              : t('modules.lists.dialog.addBody')}
          </DialogDescription>
        </DialogHeader>

        <DialogBody>
          <form
            id={formId}
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              if (canSave) {
                void submit()
              }
            }}
          >
            {action.error === null ? null : (
              <Alert tone="danger" title={t('modules.form.saveError')}>
                {action.error}
              </Alert>
            )}

            <Field
              label={t('modules.field.name')}
              required
              error={
                name !== '' && !hasVisibleCharacter(name)
                  ? t('shell.validation.visibleName')
                  : undefined
              }
            >
              <Input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={t('modules.lists.field.namePlaceholder')}
                maxLength={120}
                autoComplete="off"
                required
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t('modules.lists.field.kind')}>
                <SimpleSelect
                  options={LIST_KINDS.map((value) => ({
                    value,
                    label: t(LIST_KIND_LABELS[value]),
                  }))}
                  value={kind}
                  onValueChange={setKind}
                  ariaLabel={t('modules.lists.field.kindAria')}
                />
              </Field>
              <Field
                label={t('modules.lists.field.owner')}
                hint={t('modules.lists.field.ownerHint')}
              >
                <SimpleSelect
                  options={[
                    {
                      value: NOT_SET,
                      label: t('modules.lists.field.everyone'),
                    },
                    ...people.map((person) => ({
                      value: person.userId,
                      label: person.name,
                    })),
                  ]}
                  value={owner}
                  onValueChange={setOwner}
                  ariaLabel={t('modules.lists.field.owner')}
                />
              </Field>
            </div>

            <Field
              label={t('modules.lists.field.weightLimit')}
              hint={t('modules.lists.field.weightLimitHint')}
              error={limitError}
            >
              <Input
                value={limit}
                onChange={(event) => setLimit(event.target.value)}
                inputMode="numeric"
                placeholder="7000"
                trailing={<span className="text-caption text-ink-4">g</span>}
              />
            </Field>

            <SwatchPicker
              value={colour}
              onChange={setColour}
              legend={t('modules.colour.legend')}
            />
          </form>
        </DialogBody>

        <DialogFooter>
          <Button
            type="button"
            variant="ghost"
            shape="pill"
            onClick={() => onOpenChange(false)}
          >
            {t('modules.action.cancel')}
          </Button>
          <Button
            type="submit"
            form={formId}
            variant="primary"
            shape="pill"
            disabled={!canSave}
            loading={action.pending}
            loadingLabel={t('modules.lists.action.saving')}
          >
            {editing
              ? t('modules.lists.action.save')
              : t('modules.lists.action.create')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/* --------------------------------------------------------------- item dialog */

export function ItemDialog({
  tripId,
  listId,
  item,
  people,
  groups,
  full,
  open,
  onOpenChange,
}: {
  tripId: string
  listId: string
  /** Absent for a new item. */
  item?: ListItemData
  people: ReadonlyArray<PersonOption>
  /** The groups of the item's own list. */
  groups: ReadonlyArray<ListCategoryData>
  /** The list holds as many items as it may, so a new one is refused with the reason. */
  full: boolean
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const t = useTranslate()
  const editing = item !== undefined
  const formId = useId()
  const legacyHeading = item === undefined ? null : legacyHeadingOf(item)
  const atCeiling = full && !editing

  const [name, setName] = useState('')
  /** `''` is "not picked", which only a row under a legacy heading starts as. */
  const [group, setGroup] = useState(NOT_SET)
  const [quantity, setQuantity] = useState('1')
  const [weight, setWeight] = useState('')
  const [assignedTo, setAssignedTo] = useState(NOT_SET)
  const [priority, setPriority] = useState<string>('normal')

  useEffect(() => {
    if (!open) {
      return
    }
    setName(item?.name ?? '')
    const onOldHeading = item !== undefined && legacyHeadingOf(item) !== null
    setGroup(onOldHeading ? '' : toSelectValue(item?.categoryId))
    setQuantity(String(item?.quantity ?? 1))
    setWeight(
      item?.weightGrams === null || item?.weightGrams === undefined
        ? ''
        : String(item.weightGrams),
    )
    setAssignedTo(toSelectValue(item?.assignedTo))
    setPriority(item?.priority ?? 'normal')
  }, [open, item])

  const create = useAction(createListItemFn, {
    success: t('modules.lists.item.toast.added'),
    failure: t('modules.lists.item.toast.addFailed'),
  })
  const update = useAction(updateListItemFn, {
    success: t('modules.lists.item.toast.updated'),
    failure: t('modules.lists.item.toast.updateFailed'),
  })
  const action = editing ? update : create

  const trimmed = name.trim()
  const quantityError = !/^\d{1,3}$/.test(quantity.trim())
    ? t('modules.lists.item.error.quantity')
    : Number.parseInt(quantity, 10) < 1
      ? t('modules.lists.item.error.quantity')
      : undefined
  const weightError =
    weight !== '' && !/^\d{1,6}$/.test(weight.trim())
      ? t('modules.lists.item.error.weight')
      : undefined
  const canSave =
    hasVisibleCharacter(trimmed) &&
    quantityError === undefined &&
    weightError === undefined &&
    !atCeiling &&
    !action.pending

  async function submit(): Promise<void> {
    const payload = {
      tripId,
      name: trimmed,
      // Left out, so saving without picking leaves a legacy row where it is.
      ...(group === '' ? {} : { categoryId: fromSelectValue(group) }),
      quantity: Number.parseInt(quantity, 10),
      weightGrams: weight === '' ? 0 : Number.parseInt(weight, 10),
      assignedTo: fromSelectValue(assignedTo),
      priority: isItemPriority(priority) ? priority : ('normal' as const),
    }
    const result = editing
      ? await update.run({ data: { ...payload, itemId: item.id } })
      : await create.run({ data: { ...payload, listId } })
    if (result !== null) {
      onOpenChange(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>
            {editing
              ? t('modules.lists.item.dialog.editTitle')
              : t('modules.lists.item.dialog.addTitle')}
          </DialogTitle>
          <DialogDescription>
            {t('modules.lists.item.dialog.body')}
          </DialogDescription>
        </DialogHeader>

        <DialogBody>
          <form
            id={formId}
            className="flex flex-col gap-4"
            onSubmit={(event) => {
              event.preventDefault()
              if (canSave) {
                void submit()
              }
            }}
          >
            {action.error === null ? null : (
              <Alert tone="danger" title={t('modules.form.saveError')}>
                {action.error}
              </Alert>
            )}

            {atCeiling ? (
              <Alert tone="warning" size="sm">
                {t('modules.lists.item.error.ceiling', {
                  max: MAX_ITEMS_PER_LIST,
                })}
              </Alert>
            ) : null}

            <Field
              label={t('modules.lists.item.field.label')}
              required
              error={
                name !== '' && !hasVisibleCharacter(name)
                  ? t('shell.validation.visibleName')
                  : undefined
              }
            >
              <Input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={t('modules.lists.item.field.placeholder')}
                maxLength={120}
                autoComplete="off"
                required
              />
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label={t('modules.lists.item.field.group')}
                hint={
                  legacyHeading === null
                    ? t('modules.lists.item.field.groupHint')
                    : t('modules.lists.item.field.groupLegacy', {
                        heading: legacyHeading,
                      })
                }
              >
                <SimpleSelect
                  options={[
                    {
                      value: NOT_SET,
                      label: t('modules.lists.item.field.groupNone'),
                    },
                    ...groups.map((value) => ({
                      value: value.id,
                      label: value.name,
                    })),
                  ]}
                  value={group}
                  onValueChange={setGroup}
                  ariaLabel={t('modules.lists.item.field.group')}
                />
              </Field>
              <Field label={t('modules.lists.item.field.priority')}>
                <SimpleSelect
                  options={ITEM_PRIORITIES.map((value) => ({
                    value,
                    label:
                      value === 'high'
                        ? t('modules.lists.priorityChoice.high')
                        : value === 'low'
                          ? t('modules.lists.priorityChoice.low')
                          : t('modules.lists.priorityChoice.normal'),
                  }))}
                  value={priority}
                  onValueChange={setPriority}
                  ariaLabel={t('modules.lists.item.field.priority')}
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label={t('modules.lists.item.field.quantity')}
                error={quantityError}
              >
                <Input
                  value={quantity}
                  onChange={(event) => setQuantity(event.target.value)}
                  inputMode="numeric"
                  leading={<span className="text-caption text-ink-4">×</span>}
                />
              </Field>
              <Field
                label={t('modules.lists.item.field.weight')}
                error={weightError}
                hint={t('modules.lists.item.field.weightHint')}
              >
                <Input
                  value={weight}
                  onChange={(event) => setWeight(event.target.value)}
                  inputMode="numeric"
                  placeholder="240"
                  trailing={<span className="text-caption text-ink-4">g</span>}
                />
              </Field>
            </div>

            <Field label={t('modules.lists.item.field.owner')}>
              <SimpleSelect
                options={[
                  {
                    value: NOT_SET,
                    label: t('modules.lists.item.owner.nobody'),
                  },
                  ...people.map((person) => ({
                    value: person.userId,
                    label: person.name,
                  })),
                ]}
                value={assignedTo}
                onValueChange={setAssignedTo}
                ariaLabel={t('modules.lists.item.field.owner')}
              />
            </Field>
          </form>
        </DialogBody>

        <DialogFooter>
          <Button
            type="button"
            variant="ghost"
            shape="pill"
            onClick={() => onOpenChange(false)}
          >
            {t('modules.action.cancel')}
          </Button>
          <Button
            type="submit"
            form={formId}
            variant="primary"
            shape="pill"
            disabled={!canSave}
            loading={action.pending}
            loadingLabel={t('modules.lists.item.action.saving')}
          >
            {editing
              ? t('modules.lists.item.action.save')
              : t('modules.lists.item.action.add')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/* ----------------------------------------------------------- template dialog */

export function TemplateDialog({
  tripId,
  open,
  onOpenChange,
}: {
  tripId: string
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const t = useTranslate()
  const [templates, setTemplates] =
    useState<ReadonlyArray<ListTemplateOption> | null>(null)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  // The delete's own words, in the slot the apply error already uses (never two alerts), and the
  // polite status line. Both stay empty until the confirmation has fully closed.
  const [deleteNotice, setDeleteNotice] = useState<
    'forbidden' | 'failed' | null
  >(null)
  const [status, setStatus] = useState('')
  const [confirming, setConfirming] = useState<ListTemplateOption | null>(null)
  // What the confirmation ended in, read by `onClosed`; `null` when it was cancelled.
  const outcome = useRef<{
    readonly kind: 'deleted' | 'forbidden' | 'failed'
    readonly id: string
    readonly name: string
    readonly focusId: string | null
  } | null>(null)
  // The row whose Delete opened the confirmation: where focus returns unless the row is gone.
  const deleteTrigger = useRef<string | null>(null)
  // The row being renamed; it stays set while the rename dialog closes.
  const [renaming, setRenaming] = useState<ListTemplateOption | null>(null)
  const [renameOpen, setRenameOpen] = useState(false)
  // The stored new name, read once the dialog has closed; `null` when it was cancelled.
  const renamedTo = useRef<string | null>(null)
  const renameButtons = useRef(new Map<string, HTMLButtonElement>())
  const templatesRef = useRef<ReadonlyArray<ListTemplateOption> | null>(null)
  const selectButtons = useRef(new Map<string, HTMLButtonElement>())
  const deleteButtons = useRef(new Map<string, HTMLButtonElement>())
  const cancelButton = useRef<HTMLButtonElement>(null)
  const numberFormat = new Intl.NumberFormat(useLocale())
  templatesRef.current = templates

  // Loaded when the dialog opens rather than with the screen: a template
  // catalogue nobody opens is a query nobody needed.
  useEffect(() => {
    if (!open) {
      return
    }
    let cancelled = false
    setTemplates(null)
    setLoadError(null)
    setSelected(null)
    setDeleteNotice(null)
    setStatus('')
    setConfirming(null)
    outcome.current = null
    setRenameOpen(false)
    setRenaming(null)
    renamedTo.current = null

    loadListTemplatesFn({ data: { tripId } })
      .then((rows) => {
        if (!cancelled) {
          setTemplates(rows)
          setSelected(rows[0]?.id ?? null)
        }
      })
      .catch((cause: unknown) => {
        if (!cancelled) {
          setLoadError(messageOf(cause, t('modules.lists.template.loadError')))
        }
      })

    return () => {
      cancelled = true
    }
  }, [open, tripId])

  const apply = useAction(applyListTemplateFn, {
    success: t('modules.lists.template.toast.added'),
    description: (result) =>
      t('modules.lists.template.copiedIn', { count: result.itemCount }),
    failure: t('modules.lists.template.toast.addFailed'),
  })

  // No success toast and no trip re-read: the toaster sits outside the modal and the trip's loader
  // shows no template. The failure toast carries the dedicated copy, never an English default.
  const remove = useAction(deleteListTemplateFn, {
    invalidate: false,
    failure: t('modules.lists.template.delete.toastFailed'),
    fallback: t('modules.lists.template.delete.failed'),
  })

  function clearNotices(): void {
    apply.reset()
    remove.reset()
    setDeleteNotice(null)
    setStatus('')
  }

  function select(id: string): void {
    clearNotices()
    setSelected(id)
  }

  async function confirmDelete(template: ListTemplateOption): Promise<void> {
    clearNotices()
    const result = await remove.run({ data: { templateId: template.id } })
    if (result === null || result.status === 'forbidden') {
      outcome.current = {
        kind: result === null ? 'failed' : 'forbidden',
        id: template.id,
        name: template.name,
        focusId: null,
      }
      setConfirming(null)
      return
    }

    // Gone: the row leaves at once, so a slow re-read never leaves a deleted template with Apply.
    const rows = templatesRef.current ?? []
    const index = rows.findIndex((row) => row.id === template.id)
    const remaining = rows.filter((row) => row.id !== template.id)
    const next = remaining[index] ?? remaining[index - 1] ?? null
    outcome.current = {
      kind: 'deleted',
      id: template.id,
      name: template.name,
      focusId: next?.id ?? null,
    }
    setTemplates(remaining)
    setSelected((current) =>
      current === template.id || current === null
        ? (next?.id ?? null)
        : current,
    )
    setConfirming(null)
    reread()
  }

  // Re-read in place: never the skeleton, and a failed re-read shows no load error.
  function reread(): void {
    loadListTemplatesFn({ data: { tripId } })
      .then((fresh) => {
        setTemplates(fresh)
        setSelected((current) =>
          current !== null && fresh.some((row) => row.id === current)
            ? current
            : (fresh[0]?.id ?? null),
        )
      })
      .catch(() => undefined)
  }

  // The row takes its new name at once, in the order the re-read will answer with, so nothing
  // moves under the focus afterwards.
  function renamed(id: string, name: string): void {
    renamedTo.current = name
    setTemplates((rows) =>
      rows === null
        ? null
        : rows
            .map((row) => (row.id === id ? { ...row, name } : row))
            .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0)),
    )
    reread()
  }

  // The rename dialog has fully closed: only now is focus moved and anything announced.
  function onRenameClosed(): void {
    const name = renamedTo.current
    renamedTo.current = null
    if (renaming !== null) {
      renameButtons.current.get(renaming.id)?.focus()
    }
    if (name !== null) {
      setStatus(t('modules.lists.template.rename.done', { name }))
    }
  }

  // The confirmation has fully closed: only now is anything announced and focus moved.
  function onConfirmClosed(): void {
    const result = outcome.current
    outcome.current = null
    if (result === null) {
      // Cancelled (the button or Escape): nothing changes, nothing is announced. Focus is placed
      // here as well as by the primitive, which restores nothing when pointer activation left the
      // page root active.
      if (deleteTrigger.current !== null) {
        deleteButtons.current.get(deleteTrigger.current)?.focus()
      }
      return
    }
    if (result.kind === 'deleted') {
      const target =
        result.focusId === null
          ? cancelButton.current
          : (selectButtons.current.get(result.focusId) ?? null)
      target?.focus()
      setStatus(t('modules.lists.template.delete.done', { name: result.name }))
      return
    }
    deleteButtons.current.get(result.id)?.focus()
    setDeleteNotice(result.kind)
  }

  async function submit(): Promise<void> {
    if (selected === null) {
      return
    }
    clearNotices()
    const result = await apply.run({
      data: { tripId, templateId: selected, name: '' },
    })
    if (result !== null) {
      onOpenChange(false)
    }
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>{t('modules.lists.template.dialogTitle')}</DialogTitle>
            <DialogDescription>
              {t('modules.lists.template.dialogBody')}
            </DialogDescription>
          </DialogHeader>

          <DialogBody>
            {deleteNotice !== null ? (
              <Alert tone="danger" className="mb-4">
                {deleteNotice === 'forbidden'
                  ? t('modules.lists.template.delete.forbidden')
                  : t('modules.lists.template.delete.failed')}
              </Alert>
            ) : apply.error === null ? null : (
              <Alert
                tone="danger"
                title={t('modules.lists.template.error.apply')}
                className="mb-4"
              >
                {apply.error}
              </Alert>
            )}
            {templates === null || loadError !== null ? null : (
              <p
                role="status"
                className="mb-3 text-caption text-ink-3 empty:mb-0"
              >
                {status}
              </p>
            )}

            {loadError !== null ? (
              <Alert
                tone="danger"
                title={t('modules.lists.template.error.load')}
              >
                {loadError}
              </Alert>
            ) : templates === null ? (
              <div aria-busy="true" className="flex flex-col gap-3">
                <span className="sr-only">
                  {t('modules.lists.template.loading')}
                </span>
                {[0, 1, 2].map((row) => (
                  <Skeleton key={row} className="h-20 w-full" radius="lg" />
                ))}
              </div>
            ) : templates.length === 0 ? (
              <EmptyState
                size="sm"
                icon={<Layers />}
                title={t('modules.lists.template.empty.title')}
                description={t('modules.lists.template.empty.body', {
                  menu: t('modules.lists.template.save.menu'),
                })}
              />
            ) : (
              <ul className="flex flex-col gap-2.5">
                {templates.map((template) => (
                  <li key={template.id} className="flex items-start gap-2">
                    <button
                      type="button"
                      aria-pressed={selected === template.id}
                      data-template-id={template.id}
                      ref={(node) => {
                        if (node === null) {
                          selectButtons.current.delete(template.id)
                        } else {
                          selectButtons.current.set(template.id, node)
                        }
                      }}
                      onClick={() => select(template.id)}
                      className={cn(
                        'flex min-w-0 flex-1 flex-col gap-1.5 rounded-lg border p-4 text-start focus-ring',
                        'transition-[border-color,background-color] duration-base ease-out-quint',
                        selected === template.id
                          ? 'border-brand bg-brand-subtle'
                          : 'border-edge-faint bg-surface-2/60 hover:border-edge-strong',
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="min-w-0 flex-1 truncate text-label font-semibold text-ink">
                          {template.name}
                        </span>
                        <Badge tone="neutral" size="sm">
                          {t('modules.lists.template.itemCount', {
                            count: template.itemCount,
                          })}
                        </Badge>
                      </span>
                      {template.description === null ? null : (
                        <span className="text-caption text-ink-3">
                          {template.description}
                        </span>
                      )}
                      {template.sample.length === 0 ? null : (
                        <span className="truncate text-caption text-ink-4">
                          {template.sample.join(' · ')}
                          {template.itemCount > template.sample.length
                            ? ' …'
                            : ''}
                        </span>
                      )}
                    </button>
                    {/* Rename and Delete follow one rule: the author, an admin or the owner. */}
                    {template.canDelete ? (
                      <IconButton
                        data-part="template-rename"
                        data-template-id={template.id}
                        variant="ghost"
                        size="sm"
                        label={t('modules.lists.template.rename.label', {
                          name: template.name,
                        })}
                        icon={<Pencil aria-hidden />}
                        ref={(node: HTMLButtonElement | null) => {
                          if (node === null) {
                            renameButtons.current.delete(template.id)
                          } else {
                            renameButtons.current.set(template.id, node)
                          }
                        }}
                        onClick={() => {
                          clearNotices()
                          setRenaming(template)
                          setRenameOpen(true)
                        }}
                      />
                    ) : null}
                    {template.canDelete ? (
                      <IconButton
                        data-part="template-delete"
                        data-template-id={template.id}
                        variant="ghost"
                        size="sm"
                        label={t('modules.lists.template.delete.label', {
                          name: template.name,
                        })}
                        icon={<Trash2 aria-hidden />}
                        ref={(node: HTMLButtonElement | null) => {
                          if (node === null) {
                            deleteButtons.current.delete(template.id)
                          } else {
                            deleteButtons.current.set(template.id, node)
                          }
                        }}
                        onClick={() => {
                          deleteTrigger.current = template.id
                          setConfirming(template)
                        }}
                      />
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </DialogBody>

          <DialogFooter>
            <Button
              ref={cancelButton}
              type="button"
              variant="ghost"
              shape="pill"
              onClick={() => onOpenChange(false)}
            >
              {t('modules.action.cancel')}
            </Button>
            <Button
              type="button"
              variant="primary"
              shape="pill"
              icon={<Sparkles aria-hidden />}
              disabled={selected === null || apply.pending}
              loading={apply.pending}
              loadingLabel={t('modules.lists.template.applying')}
              onClick={() => void submit()}
            >
              {t('modules.lists.template.apply')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <RenameTemplateDialog
        template={renaming}
        open={renameOpen}
        onOpenChange={setRenameOpen}
        onRenamed={(name) => {
          if (renaming !== null) {
            renamed(renaming.id, name)
          }
        }}
        onClosed={onRenameClosed}
      />

      <ConfirmDialog
        request={
          confirming === null
            ? null
            : {
                title: t('modules.lists.template.delete.title', {
                  name: confirming.name,
                }),
                description: t('modules.lists.template.delete.body', {
                  count: confirming.itemCount,
                  value: numberFormat.format(confirming.itemCount),
                }),
                confirmLabel: t('modules.lists.template.delete.confirm'),
                onConfirm: () => confirmDelete(confirming),
              }
        }
        pending={remove.pending}
        cancelLabel={t('modules.action.cancel')}
        onOpenChange={(next) => {
          // A close while the delete is in flight is ignored: the request settles it.
          if (!next && !remove.pending) {
            outcome.current = null
            setConfirming(null)
          }
        }}
        onCloseAutoFocus={(event) => {
          // Focus is placed by hand in `onClosed`: the primitive would return it to whatever held it
          // when the confirmation opened, and a deleted row's button is gone.
          event.preventDefault()
        }}
        onClosed={onConfirmClosed}
      />
    </>
  )
}
