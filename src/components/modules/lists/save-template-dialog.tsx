/**
 * Saving a list as a workspace template.
 *
 * Every refusal the server can give (`conflict`, `limit`, `forbidden`) is a result, so each has its
 * own state here; only a thrown error is `failed`. The dialog stays mounted and is driven by `open`,
 * because the success toast and the focus return both run from `onCloseAutoFocus`, which Radix fires
 * once the content has unmounted: a conditionally mounted dialog would be gone before it could.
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
  toast,
} from '#/components/ui'
import { useLocale, useTranslate } from '#/lib/i18n'
import { saveListAsTemplateFn } from '#/server/fns/list-templates'
import { ConfirmDialog, useAction } from '../shared'

import type { SaveTemplateResult } from '#/server/fns/list-templates'
import type { RefObject } from 'react'

/** The longest template name, as the server function accepts it. */
const NAME_MAX = 120

type Refusal =
  | { readonly kind: 'none' }
  | {
      readonly kind: 'conflict'
      readonly name: string
      readonly suggestedName: string
      /** The clashing template this reader may replace, or `null` when they may not. */
      readonly replaceTemplateId: string | null
    }
  | {
      readonly kind: 'limit'
      readonly limit: 'templates' | 'items'
      readonly max: number
    }
  | { readonly kind: 'forbidden' }

const NONE: Refusal = { kind: 'none' }

export function SaveTemplateDialog({
  tripId,
  listId,
  listName,
  open,
  onOpenChange,
  triggerRef,
}: {
  tripId: string
  listId: string
  listName: string
  open: boolean
  onOpenChange: (open: boolean) => void
  /** The list menu's button: where focus goes when the dialog closes. */
  triggerRef: RefObject<HTMLElement | null>
}) {
  const t = useTranslate()
  const locale = useLocale()
  const formId = useId()
  const alertId = useId()
  const input = useRef<HTMLInputElement>(null)
  const savedName = useRef<string | null>(null)
  const replaceButton = useRef<HTMLButtonElement>(null)
  const [confirming, setConfirming] = useState(false)
  // What the replace ended in, read by `onClosed` once the confirmation has fully closed.
  const replaced = useRef<Refusal | { readonly kind: 'saved' } | null>(null)
  const [name, setName] = useState(() => listName.slice(0, NAME_MAX))
  const [refusal, setRefusal] = useState<Refusal>(NONE)

  const save = useAction(saveListAsTemplateFn, {
    invalidate: false,
    failure: t('modules.lists.template.save.toastFailed'),
    fallback: t('modules.lists.template.save.failed'),
  })
  const saving = save.pending

  // Seeded afresh each time the dialog opens, so it never shows the last attempt.
  useEffect(() => {
    if (!open) {
      return
    }
    setName(listName.slice(0, NAME_MAX))
    setRefusal(NONE)
    setConfirming(false)
    replaced.current = null
    save.reset()
    savedName.current = null
  }, [open])

  const trimmed = name.trim()
  const conflict = refusal.kind === 'conflict' ? refusal : null
  const canSave = trimmed.length > 0 && !saving

  /** Applies a result that is a refusal: shown in the dialog, focus back on the field. */
  function refuse(result: SaveTemplateResult): Refusal | null {
    switch (result.status) {
      case 'conflict':
        return {
          kind: 'conflict',
          name: result.name,
          suggestedName: result.suggestedName,
          replaceTemplateId: result.replaceTemplateId,
        }
      case 'limit':
        return { kind: 'limit', limit: result.limit, max: result.max }
      case 'forbidden':
        return { kind: 'forbidden' }
      default:
        return null
    }
  }

  async function confirmReplace(): Promise<void> {
    if (conflict === null || conflict.replaceTemplateId === null || saving) {
      return
    }
    const result = await save.run({
      data: {
        tripId,
        listId,
        name: trimmed,
        mode: 'replace',
        replaceTemplateId: conflict.replaceTemplateId,
      },
    })
    if (result === null) {
      replaced.current = NONE
    } else if (result.status === 'saved') {
      savedName.current = result.name
      replaced.current = { kind: 'saved' }
    } else {
      replaced.current = refuse(result) ?? NONE
    }
    setConfirming(false)
  }

  // The confirmation has fully closed: only now is a refusal shown, focus moved or the dialog closed.
  function onConfirmClosed(): void {
    const result = replaced.current
    replaced.current = null
    if (result === null) {
      // Cancelled: nothing changes. Focus is placed here as well as by the primitive, which
      // restores nothing when pointer activation left the page root active.
      replaceButton.current?.focus()
      return
    }
    if (result.kind === 'saved') {
      onOpenChange(false)
      return
    }
    setRefusal(result)
    input.current?.focus()
  }

  async function submit(): Promise<void> {
    if (!canSave) {
      return
    }
    const result = await save.run({
      data: {
        tripId,
        listId,
        name: trimmed,
        mode: conflict === null ? 'new' : 'copy',
      },
    })
    if (result === null) {
      input.current?.focus()
      return
    }
    if (result.status === 'saved') {
      savedName.current = result.name
      onOpenChange(false)
      return
    }
    setRefusal(refuse(result) ?? NONE)
    input.current?.focus()
  }

  const number = new Intl.NumberFormat(locale)
  const described = refusal.kind !== 'none' || save.error !== null
  let alert = null
  if (conflict !== null) {
    alert = (
      <Alert
        id={alertId}
        tone="warning"
        role="alert"
        aria-live="assertive"
        className="[&_*]:[overflow-wrap:anywhere]"
        title={t('modules.lists.template.save.conflict.title', {
          name: conflict.name,
        })}
      >
        {t('modules.lists.template.save.conflict.body', {
          suggested: conflict.suggestedName,
        })}
      </Alert>
    )
  } else if (refusal.kind === 'limit') {
    alert = (
      <Alert id={alertId} tone="danger">
        {t(
          refusal.limit === 'templates'
            ? 'modules.lists.template.save.limit.templates'
            : 'modules.lists.template.save.limit.items',
          { max: number.format(refusal.max) },
        )}
      </Alert>
    )
  } else if (refusal.kind === 'forbidden') {
    alert = (
      <Alert id={alertId} tone="danger">
        {t('modules.lists.template.save.forbidden')}
      </Alert>
    )
  } else if (save.error !== null) {
    alert = (
      <Alert id={alertId} tone="danger">
        {t('modules.lists.template.save.failed')}
      </Alert>
    )
  }

  const block = (event: Event): void => {
    if (saving) {
      event.preventDefault()
    }
  }

  return (
    <>
      <Dialog
        open={open}
        onOpenChange={(next) => {
          // A result still in flight is never lost to a stray Escape or tap outside.
          if (!next && saving) {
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
            // The menu item that opened the dialog is gone; the menu's own button takes focus.
            event.preventDefault()
            triggerRef.current?.focus({ preventScroll: true })
            const saved = savedName.current
            if (saved !== null) {
              savedName.current = null
              toast.success(t('modules.lists.template.save.toast'), {
                description: t('modules.lists.template.save.toastBody', {
                  name: saved,
                  from: t('modules.lists.template.from'),
                }),
              })
            }
          }}
        >
          <DialogHeader>
            <DialogTitle>{t('modules.lists.template.save.title')}</DialogTitle>
            <DialogDescription>
              {t('modules.lists.template.save.disclosure')}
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
              <Field
                label={t('modules.lists.template.save.nameLabel')}
                required
              >
                <Input
                  ref={input}
                  data-part="template-save-name"
                  value={name}
                  maxLength={NAME_MAX}
                  readOnly={saving}
                  autoComplete="off"
                  aria-invalid={conflict !== null ? true : undefined}
                  aria-describedby={described ? alertId : undefined}
                  onChange={(event) => {
                    setName(event.target.value)
                    // Typing is the way out of every refusal: the next press asks again.
                    setRefusal(NONE)
                    save.reset()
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
              disabled={saving}
              onClick={() => onOpenChange(false)}
            >
              {t('modules.action.cancel')}
            </Button>
            {conflict !== null && conflict.replaceTemplateId !== null ? (
              <Button
                ref={replaceButton}
                type="button"
                variant="ghost"
                shape="pill"
                data-part="template-save-replace"
                disabled={saving}
                onClick={() => setConfirming(true)}
              >
                {t('modules.lists.template.save.replace.action')}
              </Button>
            ) : null}
            <Button
              type="submit"
              form={formId}
              variant="primary"
              shape="pill"
              data-part="template-save-submit"
              disabled={!canSave}
              loading={saving}
              loadingLabel={t('modules.lists.template.save.saving')}
              className={
                conflict === null
                  ? undefined
                  : 'h-auto min-h-10 whitespace-normal py-2 [overflow-wrap:anywhere]'
              }
            >
              {conflict === null
                ? t('modules.lists.template.save.submit')
                : t('modules.lists.template.save.conflict.copy', {
                    suggested: conflict.suggestedName,
                  })}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <ConfirmDialog
        request={
          confirming && conflict !== null
            ? {
                title: t('modules.lists.template.save.replace.title', {
                  name: conflict.name,
                }),
                description: t('modules.lists.template.save.replace.body'),
                confirmLabel: t('modules.lists.template.save.replace.confirm'),
                onConfirm: confirmReplace,
              }
            : null
        }
        pending={saving}
        busyLabel={t('modules.lists.template.save.replace.busy')}
        cancelLabel={t('modules.action.cancel')}
        onOpenChange={(next) => {
          // A close while the replace is in flight is ignored: the request settles it.
          if (!next && !saving) {
            replaced.current = null
            setConfirming(false)
          }
        }}
        onCloseAutoFocus={(event) => {
          // Focus is placed by hand in `onClosed`.
          event.preventDefault()
        }}
        onClosed={onConfirmClosed}
      />
    </>
  )
}
