/**
 * Naming a group, new or existing. The name is checked here, against the list's groups and the old
 * headings the server converts first, so the traveller is told in the field before anything is
 * written.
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

export function AddGroupDialog({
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
  const create = useAction(createListCategoryFn, {
    success: t('modules.lists.group.toast.added'),
    failure: t('modules.lists.group.toast.addFailed'),
    fallback: t('modules.lists.group.toast.addFailedBody'),
  })

  return (
    <GroupNameDialog
      title={t('modules.lists.group.dialog.addTitle')}
      submitLabel={t('modules.lists.group.add')}
      takenNames={takenNames}
      pending={create.pending}
      onOpenChange={onOpenChange}
      onSubmit={async (name) => {
        const result = await create.run({ data: { tripId, listId, name } })
        if (result !== null) {
          onOpenChange(false)
        }
      }}
    />
  )
}

export function GroupNameDialog({
  title,
  submitLabel,
  initialName = '',
  takenNames,
  pending = false,
  onSubmit,
  onOpenChange,
  onCloseAutoFocus,
}: {
  title: string
  submitLabel: string
  /** The group's present name. Submitting it unchanged writes nothing. */
  initialName?: string
  /** The other names on the list, not this group's own. */
  takenNames: ReadonlyArray<string>
  pending?: boolean
  /** Called with a trimmed name that passed every check. */
  onSubmit: (name: string) => void | Promise<void>
  onOpenChange: (open: boolean) => void
  onCloseAutoFocus?: React.ComponentProps<
    typeof DialogContent
  >['onCloseAutoFocus']
}) {
  const t = useTranslate()
  const formId = useId()
  const input = useRef<HTMLInputElement>(null)
  const [name, setName] = useState(initialName)
  const [submitted, setSubmitted] = useState(false)

  const trimmed = name.trim()
  const unchanged = initialName !== '' && trimmed === initialName.trim()
  const invalid =
    !hasVisibleCharacter(trimmed) || trimmed.length > GROUP_NAME_MAX
  const duplicate = takenNames.some(
    (taken) => foldGroupName(taken) === foldGroupName(trimmed),
  )
  // An untouched or half-typed field is not an error yet; a name too long or taken already is.
  let error: string | undefined
  if (!unchanged) {
    if (invalid && (submitted || trimmed.length > GROUP_NAME_MAX)) {
      error = t('modules.lists.group.error.name')
    } else if (duplicate) {
      error = t('modules.lists.group.error.duplicate')
    }
  }

  function submit(): void {
    setSubmitted(true)
    if (unchanged) {
      onOpenChange(false)
      return
    }
    if (invalid || duplicate) {
      input.current?.focus()
      return
    }
    if (!pending) {
      void onSubmit(trimmed)
    }
  }

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent size="sm" onCloseAutoFocus={onCloseAutoFocus}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <form
            id={formId}
            noValidate
            onSubmit={(event) => {
              event.preventDefault()
              submit()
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
            loading={pending}
          >
            {submitLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
