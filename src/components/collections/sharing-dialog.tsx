import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { isPublicFailureEnvelope } from '#/lib/errors'
import { SHARING_CHOICES } from '#/lib/collections/sharing'
import type { CollectionSharing } from '#/lib/collections/sharing'
import { useTranslate } from '#/lib/i18n'
import {
  Alert,
  Button,
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  RadioGroup,
  RadioGroupItem,
  Skeleton,
} from '#/components/ui'

export interface SharingSettings {
  readonly visibility: CollectionSharing
  /** Places in the collection saved by somebody other than its owner. */
  readonly othersPlaces: number
}

export interface SharingDialogProps {
  load: () => Promise<SharingSettings>
  save: (visibility: CollectionSharing) => Promise<unknown>
  /** The write landed: refresh the screen and announce it. */
  onSaved: () => Promise<void>
  /** The write may or may not have landed: refresh the screen. */
  onUnconfirmed: () => Promise<void>
  onClose: () => void
  returnFocus: () => void
}

const CHOICE_COPY = {
  private: {
    label: 'modules.collections.sharing.onlyYou',
    body: 'modules.collections.sharing.onlyYou.body',
  },
  organization: {
    label: 'modules.collections.sharing.everyone',
    body: 'modules.collections.sharing.everyone.body',
  },
} as const

export function SharingDialog({
  load,
  save,
  onSaved,
  onUnconfirmed,
  onClose,
  returnFocus,
}: SharingDialogProps) {
  const t = useTranslate()
  const warningId = useId()
  const [settings, setSettings] = useState<SharingSettings | null>(null)
  const [choice, setChoice] = useState<CollectionSharing>('organization')
  const [loadFailed, setLoadFailed] = useState(false)
  const [failure, setFailure] = useState<'failed' | 'unconfirmed' | null>(null)
  const [busy, setBusy] = useState(false)
  const lock = useRef(false)
  const alive = useRef(true)
  const loader = useRef(load)
  loader.current = load

  const read = useCallback(async () => {
    const current = await loader.current()
    if (!alive.current) return
    setSettings(current)
    setChoice(current.visibility)
  }, [])
  const open = useCallback(() => {
    setLoadFailed(false)
    read().catch(() => {
      if (alive.current) setLoadFailed(true)
    })
  }, [read])
  useEffect(() => {
    alive.current = true
    open()
    return () => {
      alive.current = false
    }
  }, [open])

  const hides =
    choice === 'private' &&
    settings?.visibility === 'organization' &&
    settings.othersPlaces > 0

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (lock.current || !settings) return
    lock.current = true
    setBusy(true)
    setFailure(null)
    try {
      await save(choice)
    } catch (cause) {
      // An envelope means the server answered, so nothing was written. Without one the write may
      // have landed: read again before saying anything.
      if (isPublicFailureEnvelope(cause)) {
        if (alive.current) {
          setChoice(settings.visibility)
          setFailure('failed')
        }
      } else {
        await Promise.allSettled([read(), onUnconfirmed()])
        if (alive.current) setFailure('unconfirmed')
      }
      lock.current = false
      if (alive.current) setBusy(false)
      return
    }
    // Saved: a failed refresh must not report the write as failed.
    await onSaved().catch(() => undefined)
    if (alive.current) onClose()
  }

  return (
    <Dialog
      open
      onOpenChange={(next) => {
        if (!next && !lock.current) onClose()
      }}
    >
      <DialogContent
        aria-describedby={undefined}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          returnFocus()
        }}
        hideClose={busy}
      >
        <form onSubmit={submit} className="flex min-h-0 flex-col">
          <DialogHeader>
            <DialogTitle>{t('modules.collections.sharing.title')}</DialogTitle>
          </DialogHeader>
          <DialogBody className="space-y-4">
            {loadFailed ? (
              <Alert
                tone="danger"
                title={t('modules.collections.sharing.loadFailed')}
              >
                <Button type="button" size="sm" onClick={open}>
                  {t('modules.collections.delete.retry')}
                </Button>
              </Alert>
            ) : settings === null ? (
              <div aria-busy className="space-y-3">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : (
              <>
                <RadioGroup
                  aria-label={t('modules.collections.sharing.title')}
                  value={choice}
                  onValueChange={(value) => {
                    if (!lock.current) setChoice(value as CollectionSharing)
                  }}
                >
                  {SHARING_CHOICES.map((value) => (
                    <RadioGroupItem
                      key={value}
                      value={value}
                      label={t(CHOICE_COPY[value].label)}
                      description={t(CHOICE_COPY[value].body)}
                    />
                  ))}
                </RadioGroup>
                <p className="text-caption text-ink-3">
                  {t('modules.collections.sharing.removers')}
                </p>
                {hides ? (
                  <Alert tone="warning" id={warningId}>
                    {t('modules.collections.sharing.warning', {
                      count: settings.othersPlaces,
                    })}
                  </Alert>
                ) : null}
              </>
            )}
            {failure ? (
              <Alert tone="danger">
                {t(
                  failure === 'failed'
                    ? 'modules.collections.sharing.failed'
                    : 'modules.collections.sharing.unconfirmed',
                )}
              </Alert>
            ) : null}
          </DialogBody>
          <DialogFooter>
            <Button
              type="submit"
              loading={busy}
              disabled={settings === null}
              aria-describedby={hides ? warningId : undefined}
            >
              {t('modules.collections.sharing.save')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
