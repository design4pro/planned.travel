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
import { Layers, Sparkles, Trash2 } from 'lucide-react'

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
import { useTranslate } from '#/lib/i18n'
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

/** What the delete confirmation produced, held until it has fully closed. */
type DeleteOutcome =
  | {
      readonly kind: 'deleted'
      readonly id: string
      readonly name: string
      readonly index: number
    }
  | { readonly kind: 'refused' | 'failed'; readonly id: string }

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
  // The delete's own state. The confirmation is closed by the time any of it shows: `outcome` is
  // what the confirmation produced, held until its `onClosed` fires, and only then does the status
  // line get text, the alert render or focus move (WCAG 4.1.3).
  const [confirming, setConfirming] = useState<ListTemplateOption | null>(null)
  const [deleteAlert, setDeleteAlert] = useState<string | null>(null)
  const [status, setStatus] = useState('')
  const contentRef = useRef<HTMLDivElement>(null)
  const templatesRef = useRef<ReadonlyArray<ListTemplateOption> | null>(null)
  const outcome = useRef<DeleteOutcome | null>(null)
  const openedFor = useRef<string | null>(null)
  const generation = useRef(0)
  templatesRef.current = templates

  // Loaded when the dialog opens rather than with the screen: a template
  // catalogue nobody opens is a query nobody needed.
  useEffect(() => {
    if (!open) {
      return
    }
    let cancelled = false
    generation.current += 1
    setTemplates(null)
    setLoadError(null)
    setSelected(null)
    setConfirming(null)
    setDeleteAlert(null)
    setStatus('')
    outcome.current = null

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

  const remove = useAction(deleteListTemplateFn, {
    failure: t('modules.lists.template.delete.toastFailed'),
    fallback: t('modules.lists.template.delete.failed'),
    invalidate: false,
  })

  function clearNotices(): void {
    setDeleteAlert(null)
    setStatus('')
    apply.reset()
  }

  function focusIn(selector: string, id?: string): void {
    const nodes = contentRef.current?.querySelectorAll<HTMLElement>(selector)
    const target = Array.from(nodes ?? []).find(
      (node) => id === undefined || node.dataset.templateId === id,
    )
    target?.focus()
  }

  async function confirmDelete(template: ListTemplateOption): Promise<void> {
    clearNotices()
    const result = await remove.run({ data: { templateId: template.id } })
    const rows = templatesRef.current ?? []
    if (result === null) {
      outcome.current = { kind: 'failed', id: template.id }
    } else if (result.status === 'forbidden') {
      outcome.current = { kind: 'refused', id: template.id }
    } else {
      const index = rows.findIndex((row) => row.id === template.id)
      const next = rows.filter((row) => row.id !== template.id)
      outcome.current = {
        kind: 'deleted',
        id: template.id,
        name: template.name,
        index,
      }
      // The row leaves at once: a slow re-read must never leave a deleted template on screen with
      // Apply available. Selection moves to the row that took its place, or to the empty state.
      setTemplates(next)
      setSelected((current) =>
        current === template.id || current === null
          ? ((next[index] ?? next[index - 1] ?? null)?.id ?? null)
          : current,
      )
      const token = generation.current
      loadListTemplatesFn({ data: { tripId } })
        .then((fresh) => {
          if (token !== generation.current) {
            return
          }
          // In place, never the skeleton; a failed re-read is silent because the delete succeeded.
          setTemplates(fresh)
          setSelected((current) =>
            fresh.some((row) => row.id === current)
              ? current
              : (fresh[0]?.id ?? null),
          )
        })
        .catch(() => undefined)
    }
    // Closing is what lets the outcome show: the confirmation closes on success, refusal and failure.
    setConfirming(null)
  }

  /**
   * The confirmation has fully closed: the page behind is exposed again, so now announce and focus.
   * Focus is placed here rather than left to the primitive, which restores whatever was active when
   * the confirmation opened and that is `body` where a pointer press does not focus a button.
   */
  function confirmationClosed(event: Event): void {
    const done = outcome.current
    outcome.current = null
    event.preventDefault()
    if (done?.kind === 'deleted') {
      setStatus(t('modules.lists.template.delete.done', { name: done.name }))
      const rows = templatesRef.current ?? []
      const target = rows[done.index] ?? rows[done.index - 1]
      if (target === undefined) {
        focusIn('[data-part="template-cancel"]')
      } else {
        focusIn('[data-part="template-select"]', target.id)
      }
      return
    }
    // Cancel, Escape, a refusal or a failure: back to the row's Delete button, then the alert.
    if (openedFor.current !== null) {
      focusIn('[data-part="template-delete"]', openedFor.current)
    }
    if (done !== null) {
      setDeleteAlert(
        done.kind === 'refused'
          ? t('modules.lists.template.delete.forbidden')
          : t('modules.lists.template.delete.failed'),
      )
    }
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
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="md" ref={contentRef}>
        <DialogHeader>
          <DialogTitle>{t('modules.lists.template.dialogTitle')}</DialogTitle>
          <DialogDescription>
            {t('modules.lists.template.dialogBody')}
          </DialogDescription>
        </DialogHeader>

        <DialogBody>
          <p
            role="status"
            aria-live="polite"
            className={
              status === '' ? 'sr-only' : 'mb-4 text-caption text-ink-3'
            }
          >
            {status}
          </p>
          {deleteAlert !== null ? (
            <Alert tone="danger" className="mb-4">
              {deleteAlert}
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

          {loadError !== null ? (
            <Alert tone="danger" title={t('modules.lists.template.error.load')}>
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
                <li key={template.id} className="flex items-start gap-1.5">
                  <button
                    type="button"
                    data-part="template-select"
                    data-template-id={template.id}
                    aria-pressed={selected === template.id}
                    onClick={() => {
                      setSelected(template.id)
                      clearNotices()
                    }}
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
                  {template.canDelete ? (
                    <IconButton
                      data-part="template-delete"
                      data-template-id={template.id}
                      icon={<Trash2 aria-hidden />}
                      label={t('modules.lists.template.delete.label', {
                        name: template.name,
                      })}
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        openedFor.current = template.id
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
            type="button"
            variant="ghost"
            shape="pill"
            data-part="template-cancel"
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
                }),
                confirmLabel: t('modules.lists.template.delete.confirm'),
                onConfirm: () => confirmDelete(confirming),
              }
        }
        onOpenChange={(next) => {
          if (!next && !remove.pending) {
            setConfirming(null)
          }
        }}
        pending={remove.pending}
        cancelLabel={t('modules.action.cancel')}
        titleClassName="[overflow-wrap:anywhere]"
        onClosed={confirmationClosed}
      />
    </Dialog>
  )
}
