import { hasVisibleCharacter } from '#/lib/workspace-name'
import { useEffect, useId, useRef, useState } from 'react'
import { Plus } from 'lucide-react'
import { Button, FieldError, IconButton, Input, Tooltip } from '#/components/ui'
import { useTranslate } from '#/lib/i18n'
import { MAX_ITEMS_PER_LIST } from '#/lib/lists/limits'
import { createListItemFn } from '#/server/fns/lists'
import { useAction } from '../shared'

import type { GroupComposer } from './use-group-composer'

/* -------------------------------------------------------------- composer */

/**
 * The fastest way to fill a list: one field in the panel foot, Enter to add,
 * focus kept so the next item can be typed straight away. The full dialog is one
 * click away for the things that need a weight, a group or an owner.
 */
export function InlineItemComposer({
  tripId,
  listId,
  full,
  onOpenFullForm,
}: {
  tripId: string
  listId: string
  /** The list holds as many items as it may. The field stays, and says why it refuses. */
  full: boolean
  onOpenFullForm: () => void
}) {
  const t = useTranslate()
  const [value, setValue] = useState('')
  const add = useAction(createListItemFn, {
    failure: t('modules.lists.item.toast.addFailed'),
  })

  const trimmed = value.trim()
  const canAdd = hasVisibleCharacter(trimmed) && !add.pending
  const ceilingId = useId()
  const nameErrorId = useId()
  const invalidName = value !== '' && !hasVisibleCharacter(value)

  async function submit(): Promise<void> {
    if (!canAdd || full) {
      return
    }
    const result = await add.run({
      data: {
        tripId,
        listId,
        name: trimmed,
        quantity: 1,
        weightGrams: 0,
        assignedTo: '',
        priority: 'normal',
      },
    })
    if (result !== null) {
      setValue('')
    }
  }

  return (
    <form
      className="flex min-w-0 flex-wrap items-center gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        void submit()
      }}
    >
      <Input
        size="sm"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder={t('modules.lists.quickAdd.placeholder')}
        aria-label={t('modules.lists.quickAdd.aria')}
        aria-invalid={invalidName || undefined}
        aria-describedby={
          [invalidName ? nameErrorId : null, full ? ceilingId : null]
            .filter(Boolean)
            .join(' ') || undefined
        }
        maxLength={120}
        autoComplete="off"
        className="min-w-0 flex-1"
        loading={add.pending}
      />
      <Button
        type="submit"
        variant="subtle"
        size="sm"
        shape="pill"
        disabled={!full && !canAdd}
        aria-disabled={full || undefined}
        aria-describedby={full ? ceilingId : undefined}
      >
        {t('modules.lists.action.add')}
      </Button>
      <Tooltip content={t('modules.lists.quickAdd.detailsHint')}>
        <IconButton
          type="button"
          variant="ghost"
          size="sm"
          label={t('modules.lists.quickAdd.detailsAria')}
          icon={<Plus aria-hidden />}
          onClick={onOpenFullForm}
        />
      </Tooltip>
      {full ? (
        <p id={ceilingId} className="w-full text-caption text-ink-3">
          {t('modules.lists.item.error.ceiling', { max: MAX_ITEMS_PER_LIST })}
        </p>
      ) : null}
      {invalidName ? (
        <FieldError id={nameErrorId} className="w-full">
          {t('shell.validation.visibleName')}
        </FieldError>
      ) : null}
    </form>
  )
}

/**
 * The composer inside one group, opened by its "+". Enter adds and keeps the field for the next
 * item; Escape closes it and hands focus back to the "+".
 */
export function GroupItemComposer({
  id,
  tripId,
  listId,
  categoryId,
  groupName,
  full,
  leaves,
  composer,
}: {
  id: string
  tripId: string
  listId: string
  categoryId: string
  groupName: string
  full: boolean
  /** A filter hides every row of the group, so closing the composer takes the section with it. */
  leaves: boolean
  composer: GroupComposer
}) {
  const t = useTranslate()
  const form = useRef<HTMLFormElement>(null)
  const sent = useRef('')
  const value = composer.draft(categoryId)
  const add = useAction(createListItemFn, {
    success: () =>
      t('modules.lists.group.toast.itemAdded', { name: sent.current }),
    failure: t('modules.lists.item.toast.addFailed'),
    fallback: t('modules.lists.group.toast.addFailedBody'),
  })

  const trimmed = value.trim()
  const canAdd = hasVisibleCharacter(trimmed) && !add.pending
  const ceilingId = useId()
  const nameErrorId = useId()
  const invalidName = value !== '' && !hasVisibleCharacter(value)

  const { input, takeFocus } = composer
  useEffect(() => {
    if (takeFocus(categoryId)) {
      input.current?.focus()
    }
  }, [categoryId, input, takeFocus])

  async function submit(): Promise<void> {
    if (!canAdd || full) {
      return
    }
    sent.current = trimmed
    // The button that submitted is disabled while this runs, so the field takes the focus.
    input.current?.focus()
    const result = await add.run({
      data: {
        tripId,
        listId,
        categoryId,
        name: trimmed,
        quantity: 1,
        weightGrams: 0,
        assignedTo: '',
        priority: 'normal',
      },
    })
    if (result !== null) {
      composer.clear(categoryId, value)
    }
  }

  function close(): void {
    const section = form.current?.closest('section')
    let opener = section?.querySelector<HTMLElement>('[data-group-add]')
    // The "+" is about to go too: the list's "Add a group" is the nearest control that stays.
    for (let up = section?.parentElement; leaves && up; up = up.parentElement) {
      const fallback = up.querySelector<HTMLElement>('[data-add-group]')
      if (fallback) {
        opener = fallback
        break
      }
    }
    composer.close(categoryId)
    opener?.focus()
  }

  return (
    <form
      ref={form}
      id={id}
      className="flex min-w-0 flex-wrap items-center gap-2 border-t border-edge-faint px-3 py-2 sm:px-5"
      onSubmit={(event) => {
        event.preventDefault()
        void submit()
      }}
      onKeyDown={(event) => {
        // An input method uses Escape to drop a half-composed word.
        if (event.key === 'Escape' && !event.nativeEvent.isComposing) {
          event.preventDefault()
          close()
        }
      }}
    >
      <Input
        ref={input}
        size="sm"
        value={value}
        onChange={(event) => composer.setDraft(categoryId, event.target.value)}
        placeholder={t('modules.lists.quickAdd.placeholder')}
        aria-label={t('modules.lists.group.addItem', { name: groupName })}
        aria-invalid={invalidName || undefined}
        aria-describedby={
          [invalidName ? nameErrorId : null, full ? ceilingId : null]
            .filter(Boolean)
            .join(' ') || undefined
        }
        maxLength={120}
        autoComplete="off"
        className="min-w-0 flex-1"
        loading={add.pending}
      />
      <Button
        type="submit"
        variant="subtle"
        size="sm"
        shape="pill"
        disabled={!full && !canAdd}
        aria-disabled={full || undefined}
        aria-describedby={full ? ceilingId : undefined}
      >
        {t('modules.lists.action.add')}
      </Button>
      {full ? (
        <p id={ceilingId} className="w-full text-caption text-ink-3">
          {t('modules.lists.item.error.ceiling', { max: MAX_ITEMS_PER_LIST })}
        </p>
      ) : null}
      {invalidName ? (
        <FieldError id={nameErrorId} className="w-full">
          {t('shell.validation.visibleName')}
        </FieldError>
      ) : null}
    </form>
  )
}
