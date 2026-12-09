import { useTranslate } from '#/lib/i18n'
import { isPublicFailureEnvelope } from '#/lib/errors'
import {
  Alert,
  Button,
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '#/components/ui'
import { reportPlaceWriteFailure } from '#/routes/_app/trips/$tripId/-ui/planner-add-place'

/** What a failed write of a place left the reader with. */
export type PlaceWriteFailure =
  | {
      readonly kind: 'quota'
      readonly message: string
      readonly href: string
      readonly label: string
    }
  | { readonly kind: 'failed' }
  | { readonly kind: 'unconfirmed' }

/**
 * A failure the server reported came back as an envelope and says nothing was changed. One that
 * did not (a dropped connection) cannot say so: the surface re-reads and says it is unconfirmed.
 */
export function placeWriteFailure(
  cause: unknown,
  copy: { quota: string; seePlans: string },
): PlaceWriteFailure {
  if (!isPublicFailureEnvelope(cause)) return { kind: 'unconfirmed' }
  const report = reportPlaceWriteFailure(cause, { fallback: '', ...copy })
  if (report.action === null) return { kind: 'failed' }
  return {
    kind: 'quota',
    message: report.message,
    href: report.action.href,
    label: report.action.label,
  }
}

/** The alert a failed write shows in its dialog or sheet. */
export function PlaceWriteAlert({
  failure,
  failed,
  unconfirmed,
  alertRef,
}: {
  failure: PlaceWriteFailure
  failed: string
  unconfirmed: string
  alertRef?: React.Ref<HTMLDivElement>
}) {
  if (failure.kind === 'quota') {
    return (
      <Alert
        ref={alertRef}
        tone="danger"
        role="alert"
        aria-live="assertive"
        tabIndex={-1}
        data-part="place-quota"
        actions={
          <a
            href={failure.href}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex min-h-6 items-center font-semibold underline"
          >
            {failure.label}
          </a>
        }
      >
        {failure.message}
      </Alert>
    )
  }
  return (
    <Alert ref={alertRef} tone="danger" tabIndex={-1}>
      {failure.kind === 'failed' ? failed : unconfirmed}
    </Alert>
  )
}

/** "Discard your changes?", asked before a dirty form or edit view closes. */
export function DiscardDialog({
  onKeep,
  onDiscard,
}: {
  onKeep: () => void
  onDiscard: () => void
}) {
  const t = useTranslate()
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onKeep()
      }}
    >
      <DialogContent aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>{t('modules.collections.discard.title')}</DialogTitle>
        </DialogHeader>
        <DialogBody />
        <DialogFooter>
          <Button variant="secondary" onClick={onKeep}>
            {t('modules.collections.discard.keep')}
          </Button>
          <Button variant="danger" onClick={onDiscard}>
            {t('modules.collections.discard.confirm')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
