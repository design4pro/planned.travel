import { hasVisibleCharacter } from '#/lib/workspace-name'
import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { Button, FieldError, IconButton, Input, Tooltip } from '#/components/ui'
import { useTranslate } from '#/lib/i18n'
import { MAX_ITEMS_PER_LIST } from '#/lib/lists/limits'
import { createListItemFn } from '#/server/fns/lists'
import { useAction } from '../shared'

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
