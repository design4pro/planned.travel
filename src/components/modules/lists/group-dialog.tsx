/**
 * Adding a group to a list. The name is checked here, against the list's groups and the old headings
 * the server converts first, so the traveller is told in the field before anything is written.
 */
import { useId, useRef, useState } from 'react'

import {
  Button,
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Field,
  Input,
} from '#/components/ui'
import { useTranslate } from '#/lib/i18n'
import { GROUP_NAME_MAX, foldGroupName } from '#/lib/lists/limits'
import { hasVisibleCharacter } from '#/lib/workspace-name'
import { createListCategoryFn } from '#/server/fns/lists'
import { useAction } from '../shared'

export function GroupDialog({
  tripId,
  listId,
  takenNames,
  onOpenChange,
}: {
  tripId: string
  listId: string
  takenNames: ReadonlyArray<string>
  onOpenChange: (open: boolean) => void
}) {
  const t = useTranslate()
  const formId = useId()
  const input = useRef<HTMLInputElement>(null)
  const [name, setName] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const create = useAction(createListCategoryFn, {
    success: t('modules.lists.group.toast.added'),
    failure: t('modules.lists.group.toast.addFailed'),
    fallback: t('modules.lists.group.toast.addFailedBody'),
  })

  const trimmed = name.trim()
  const invalid =
    !hasVisibleCharacter(trimmed) || trimmed.length > GROUP_NAME_MAX
  const duplicate = takenNames.some(
    (taken) => foldGroupName(taken) === foldGroupName(trimmed),
  )
  // An untouched or half-typed field is not an error yet; a name too long or taken already is.
  let error: string | undefined
  if (invalid && (submitted || trimmed.length > GROUP_NAME_MAX)) {
    error = t('modules.lists.group.error.name')
  } else if (duplicate) {
    error = t('modules.lists.group.error.duplicate')
  }

  async function submit(): Promise<void> {
    setSubmitted(true)
    if (invalid || duplicate) {
      input.current?.focus()
      return
    }
    if (create.pending) {
      return
    }
    const result = await create.run({
      data: { tripId, listId, name: trimmed },
    })
    if (result !== null) {
      onOpenChange(false)
    }
  }

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>{t('modules.lists.group.dialog.addTitle')}</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <form
            id={formId}
            noValidate
            onSubmit={(event) => {
              event.preventDefault()
              void submit()
            }}
          >
            <Field
              label={t('modules.lists.group.field.name')}
              required
              error={error}
            >
              <Input
                ref={input}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={t('modules.lists.group.field.namePlaceholder')}
                autoComplete="off"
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
            loading={create.pending}
          >
            {t('modules.lists.group.add')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
