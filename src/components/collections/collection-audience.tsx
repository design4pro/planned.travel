import { useEffect, useId, useRef, useState } from 'react'
import { Lock, Users } from 'lucide-react'
import type { CollectionSharing } from '#/lib/collections/sharing'
import { useTranslate } from '#/lib/i18n'
import { useWorkspaceClaim } from '#/lib/workspace-claim-store'
import { Button } from '#/components/ui'
import { SharingDialog } from './sharing-dialog'
import type { SharingDialogProps } from './sharing-dialog'

/** Who owns the collection and who can see it. Only the owner is offered a way to change it. */
export function CollectionAudience({
  sharing,
  isOwner,
  ownerName,
  load,
  save,
  onSaved,
  onUnconfirmed,
}: {
  sharing: CollectionSharing
  isOwner: boolean
  /** `null` once the owner has left the workspace. */
  ownerName: string | null
  load: SharingDialogProps['load']
  save: SharingDialogProps['save']
  onSaved: SharingDialogProps['onSaved']
  onUnconfirmed: SharingDialogProps['onUnconfirmed']
}) {
  const t = useTranslate()
  const hintId = useId()
  const trigger = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const { stale } = useWorkspaceClaim()
  useEffect(() => {
    if (stale || !isOwner) setOpen(false)
  }, [stale, isOwner])

  const Icon = sharing === 'private' ? Lock : Users
  const audience = t(
    sharing === 'private'
      ? 'modules.collections.sharing.onlyYou'
      : 'modules.collections.sharing.everyone',
  )

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2 text-caption text-ink-3">
      <p className="min-w-0 wrap-anywhere">
        {ownerName === null
          ? t('modules.collections.page.ownerLeft')
          : t('modules.collections.page.owner', { name: ownerName })}
      </p>
      {isOwner && !stale ? (
        <>
          <Button
            ref={trigger}
            type="button"
            size="sm"
            shape="pill"
            aria-describedby={hintId}
            onClick={() => setOpen(true)}
          >
            <Icon aria-hidden />
            {audience}
          </Button>
          <span id={hintId} className="sr-only">
            {t('modules.collections.sharing.button')}
          </span>
        </>
      ) : (
        <p className="inline-flex items-center gap-1.5">
          <Icon aria-hidden className="size-3.5" />
          {audience}
        </p>
      )}
      {open ? (
        <SharingDialog
          load={load}
          save={save}
          onSaved={onSaved}
          onUnconfirmed={onUnconfirmed}
          onClose={() => setOpen(false)}
          returnFocus={() => trigger.current?.focus()}
        />
      ) : null}
    </div>
  )
}
