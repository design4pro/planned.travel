import { hasVisibleCharacter } from '#/lib/workspace-name'
import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { Button, FieldError, IconButton, Input, Tooltip } from '#/components/ui'
import { useTranslate } from '#/lib/i18n'
import { createListItemFn } from '#/server/fns/lists'
import { useAction } from '../shared'

/* -------------------------------------------------------------- composer */

/**
 * The fastest way to fill a list: one field in the panel foot, Enter to add,
 * focus kept so the next item can be typed straight away. The full dialog is one
 * click away for the things that need a weight, a category or an owner.
 */
export function InlineItemComposer({
  tripId,
  listId,
  onOpenFullForm,
}: {
  tripId: string
  listId: string
  onOpenFullForm: () => void
}) {
  const t = useTranslate()
  const [value, setValue] = useState('')
  const add = useAction(createListItemFn, {
    failure: t('modules.lists.item.toast.addFailed'),
  })

  const trimmed = value.trim()
  const canAdd = hasVisibleCharacter(trimmed) && !add.pending
  const nameErrorId = useId()
  const invalidName = value !== '' && !hasVisibleCharacter(value)

  async function submit(): Promise<void> {
    if (!canAdd) {
      return
    }
    const result = await add.run({
      data: {
        tripId,
        listId,
        name: trimmed,
        category: '',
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
        aria-describedby={invalidName ? nameErrorId : undefined}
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
        disabled={!canAdd}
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
      {invalidName ? (
        <FieldError id={nameErrorId} className="w-full">
          {t('shell.validation.visibleName')}
        </FieldError>
      ) : null}
    </form>
  )
}
