/**
 * Renaming a template from the library.
 *
 * Both refusals the server can give (`conflict`, `forbidden`) are results, so each has its own
 * words here; only a thrown error is `failed`. The dialog stays mounted and is driven by `open`, so
 * `onClosed` can run from `onCloseAutoFocus`, once the content has unmounted: only then does the
 * library move focus and announce anything.
 */
import { useEffect, useId, useRef, useState } from 'react'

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
} from '#/components/ui'
import { useTranslate } from '#/lib/i18n'
import { renameListTemplateFn } from '#/server/fns/list-templates'
import { useAction } from '../shared'

/** The longest template name, as the server function accepts it. */
const NAME_MAX = 120

export function RenameTemplateDialog({
  template,
  open,
  onOpenChange,
  onRenamed,
  onClosed,
}: {
  /** The row being renamed. It outlives `open`, so the closing dialog keeps its content. */
  template: { readonly id: string; readonly name: string } | null
  open: boolean
  onOpenChange: (open: boolean) => void
  /** The rename was stored; the dialog is about to close. */
  onRenamed: (name: string) => void
  /** The dialog has fully closed, renamed or not. */
  onClosed: () => void
}) {
  const t = useTranslate()
  const formId = useId()
  const alertId = useId()
  const input = useRef<HTMLInputElement>(null)
  const [name, setName] = useState('')
  const [refusal, setRefusal] = useState<
    | { readonly status: 'conflict'; readonly name: string }
    | { readonly status: 'forbidden' }
    | null
  >(null)

  const rename = useAction(renameListTemplateFn, {
    invalidate: false,
    failure: t('modules.lists.template.rename.toastFailed'),
    fallback: t('modules.lists.template.rename.failed'),
  })
  const renaming = rename.pending

  // Seeded afresh each time the dialog opens, so it never shows the last attempt.
  useEffect(() => {
    if (!open) {
      return
    }
    setName(template?.name ?? '')
    setRefusal(null)
    rename.reset()
  }, [open])

  const trimmed = name.trim()
  const canSubmit =
    trimmed.length > 0 && trimmed.length <= NAME_MAX && !renaming

  async function submit(): Promise<void> {
    if (template === null || !canSubmit) {
      return
    }
    setRefusal(null)
    const result = await rename.run({
      data: { templateId: template.id, name: trimmed },
    })
    if (result?.status === 'renamed') {
      onRenamed(result.name)
      onOpenChange(false)
      return
    }
    if (result !== null) {
      setRefusal(result)
    }
    input.current?.focus()
  }

  let alert = null
  if (refusal?.status === 'conflict') {
    alert = (
      <Alert
        id={alertId}
        tone="warning"
        role="alert"
        aria-live="assertive"
        className="[&_*]:[overflow-wrap:anywhere]"
      >
        {t('modules.lists.template.rename.conflict', { name: refusal.name })}
      </Alert>
    )
  } else if (refusal !== null || rename.error !== null) {
    alert = (
      <Alert id={alertId} tone="danger" role="alert">
        {refusal === null
          ? t('modules.lists.template.rename.failed')
          : t('modules.lists.template.rename.forbidden')}
      </Alert>
    )
  }

  const block = (event: Event): void => {
    if (renaming) {
      event.preventDefault()
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        // A result still in flight is never lost to a stray Escape or tap outside.
        if (!next && renaming) {
          return
        }
        onOpenChange(next)
      }}
    >
      <DialogContent
        size="sm"
        onEscapeKeyDown={block}
        onPointerDownOutside={block}
        onInteractOutside={block}
        onOpenAutoFocus={(event) => {
          event.preventDefault()
          input.current?.focus()
          input.current?.select()
        }}
        onCloseAutoFocus={(event) => {
          // Focus is placed by hand in `onClosed`: a renamed row may have moved.
          event.preventDefault()
          onClosed()
        }}
      >
        <DialogHeader>
          <DialogTitle>{t('modules.lists.template.rename.title')}</DialogTitle>
          <DialogDescription>
            {t('modules.lists.template.rename.body')}
          </DialogDescription>
        </DialogHeader>
        <DialogBody className="flex flex-col gap-4">
          <form
            id={formId}
            noValidate
            onSubmit={(event) => {
              event.preventDefault()
              void submit()
            }}
          >
            <Field label={t('modules.lists.template.save.nameLabel')} required>
              <Input
                ref={input}
                data-part="template-rename-name"
                value={name}
                maxLength={NAME_MAX}
                readOnly={renaming}
                autoComplete="off"
                aria-invalid={refusal?.status === 'conflict' ? true : undefined}
                aria-describedby={alert === null ? undefined : alertId}
                onChange={(event) => {
                  setName(event.target.value)
                  // Typing is the way out of every refusal: the next press asks again.
                  setRefusal(null)
                  rename.reset()
                }}
              />
            </Field>
          </form>
          {alert}
        </DialogBody>
        <DialogFooter>
          <Button
            type="button"
            variant="ghost"
            shape="pill"
            disabled={renaming}
            onClick={() => onOpenChange(false)}
          >
            {t('modules.action.cancel')}
          </Button>
          <Button
            type="submit"
            form={formId}
            variant="primary"
            shape="pill"
            data-part="template-rename-submit"
            disabled={!canSubmit}
            loading={renaming}
            loadingLabel={t('modules.lists.template.rename.saving')}
          >
            {t('modules.lists.template.rename.submit')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
