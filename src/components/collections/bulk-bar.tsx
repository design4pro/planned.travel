import { useEffect, useRef, useState } from 'react'
import { Copy, Tag, Trash2 } from 'lucide-react'
import { useTranslate } from '#/lib/i18n'
import { isPublicFailureEnvelope } from '#/lib/errors'
import { BOTTOM_CLEARANCE_CSS } from '#/lib/atlas/layout'
import {
  Alert,
  Button,
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '#/components/ui'
import { SaveToCollectionPanel } from './save-to-collection'
import { COLLECTION_PLACE_STATUSES, STATUS_KEYS } from './status-copy'
import type { PlaceListChoice, SaveOutcome } from './save-to-collection'
import type { PlaceStatus } from './status-copy'

export interface BulkLabel {
  readonly id: string
  readonly name: string
  readonly colour: string
}

/** What a label write answered: done, or refused because some place has no room for another label. */
export type BulkLabelResult =
  { readonly ok: true } | { readonly ok: false; readonly places: number }

type Action = 'status' | 'label' | 'remove'

type Failure =
  | { readonly kind: 'failed'; readonly action: Action; retry: () => void }
  | { readonly kind: 'unconfirmed'; readonly action: Action; retry: () => void }
  | { readonly kind: 'labelFull'; readonly places: number }

const FAILED_KEYS = {
  status: 'modules.collections.bulk.statusFailed',
  label: 'modules.collections.bulk.labelFailed',
  remove: 'modules.collections.bulk.removeFailed',
} as const

/**
 * The bar a selection of saved places acts through: set a status, add a label, copy to other
 * collections, and (for whoever may) remove. Every action is all-or-nothing, so a failure says
 * nothing was changed when the server said so, and says it could not confirm when no answer came.
 * It knows nothing about the screen: the caller supplies what each action writes and what follows.
 */
export function BulkBar({
  count,
  canManage,
  labels,
  setStatus,
  addLabel,
  remove,
  copy,
  onStatusSet,
  onLabelAdded,
  onRemoved,
  onClear,
  onAnnounce,
  reread,
}: {
  count: number
  canManage: boolean
  labels: ReadonlyArray<BulkLabel>
  setStatus: (status: PlaceStatus) => Promise<unknown>
  addLabel: (labelId: string) => Promise<BulkLabelResult>
  remove: () => Promise<unknown>
  copy: {
    load: () => Promise<{ collections: ReadonlyArray<PlaceListChoice> }>
    save: (collectionIds: Array<string>) => Promise<SaveOutcome>
    onSaved: (outcome: SaveOutcome) => void
  }
  onStatusSet: (status: PlaceStatus) => void
  onLabelAdded: (label: BulkLabel) => void
  onRemoved: () => void
  onClear: () => void
  onAnnounce: (text: string) => void
  reread: () => Promise<unknown>
}) {
  const t = useTranslate()
  const [busy, setBusy] = useState<Action | null>(null)
  const [failure, setFailure] = useState<Failure | null>(null)
  const [confirming, setConfirming] = useState(false)
  const [statusOpen, setStatusOpen] = useState(false)
  const [labelOpen, setLabelOpen] = useState(false)
  const [copyOpen, setCopyOpen] = useState(false)
  const lock = useRef(false)
  const alive = useRef(true)
  const region = useRef<HTMLDivElement>(null)
  const alert = useRef<HTMLDivElement>(null)
  const overlayOpen = statusOpen || labelOpen || copyOpen || confirming

  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])
  useEffect(() => {
    if (failure !== null) alert.current?.focus()
  }, [failure])

  // The bar's height joins the document's scroll padding, so a focused card is never scrolled under it.
  useEffect(() => {
    const node = region.current
    if (node === null) return
    const root = document.documentElement
    const apply = () => {
      const wide =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(min-width: 64rem)').matches
      root.style.scrollPaddingBottom = `calc(${wide ? '0px' : BOTTOM_CLEARANCE_CSS} + ${node.offsetHeight}px)`
    }
    apply()
    const observer =
      typeof ResizeObserver === 'function' ? new ResizeObserver(apply) : null
    observer?.observe(node)
    window.addEventListener('resize', apply)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', apply)
      root.style.removeProperty('scroll-padding-bottom')
    }
  }, [])

  async function run(action: Action, write: () => Promise<void>) {
    if (lock.current) return
    lock.current = true
    setBusy(action)
    setFailure(null)
    try {
      await write()
    } catch (cause) {
      if (!alive.current) return
      const retry = () => void run(action, write)
      if (isPublicFailureEnvelope(cause)) {
        setFailure({ kind: 'failed', action, retry })
      } else {
        // No envelope came back: the write may have landed. Read first, then say so.
        setFailure({ kind: 'unconfirmed', action, retry })
        void reread().catch(() => undefined)
      }
    } finally {
      lock.current = false
      if (alive.current) setBusy(null)
    }
  }

  const doSetStatus = (status: PlaceStatus) =>
    run('status', async () => {
      await setStatus(status)
      onAnnounce(
        t('modules.collections.bulk.statusSet', {
          count,
          status: t(STATUS_KEYS[status]),
        }),
      )
      onStatusSet(status)
    })
  const doAddLabel = (label: BulkLabel) =>
    run('label', async () => {
      const result = await addLabel(label.id)
      if (!result.ok) {
        setFailure({ kind: 'labelFull', places: result.places })
        return
      }
      onAnnounce(
        t('modules.collections.bulk.labelAdded', {
          count,
          label: label.name,
        }),
      )
      onLabelAdded(label)
    })
  const doRemove = () =>
    run('remove', async () => {
      await remove()
      setConfirming(false)
      onAnnounce(t('modules.collections.bulk.removed', { count }))
      onRemoved()
    })

  const writing = busy !== null

  return (
    <div
      ref={region}
      role="region"
      aria-label={t('modules.collections.bulk.region')}
      data-part="collection-bulk-bar"
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || event.defaultPrevented || overlayOpen) {
          return
        }
        event.preventDefault()
        onClear()
      }}
      className="sticky bottom-[calc(1px_+_4rem_+_var(--safe-bottom)_+_0.5rem)] z-20 animate-rise rounded-lg border border-edge bg-surface p-3 shadow-popover motion-reduce:animate-none lg:bottom-4"
    >
      {failure === null ? null : (
        <Alert
          ref={alert}
          tone="danger"
          tabIndex={-1}
          className="mb-3"
          actions={
            failure.kind === 'labelFull' ? undefined : (
              <Button size="sm" onClick={failure.retry}>
                {t('modules.collections.list.retry')}
              </Button>
            )
          }
        >
          {failure.kind === 'labelFull'
            ? t('modules.collections.bulk.labelFull', {
                count: failure.places,
              })
            : failure.kind === 'failed'
              ? t(FAILED_KEYS[failure.action])
              : t('modules.collections.bulk.unconfirmed')}
        </Alert>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <p
          className="me-auto text-label font-semibold tabular-nums text-ink"
          data-part="collection-bulk-count"
        >
          {t('modules.collections.bulk.selected', { count })}
        </p>

        <DropdownMenu open={statusOpen} onOpenChange={setStatusOpen}>
          <DropdownMenuTrigger asChild>
            <Button
              variant="secondary"
              size="sm"
              loading={busy === 'status'}
              aria-disabled={writing}
              data-part="collection-bulk-status"
            >
              {t('modules.collections.bulk.status')}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {COLLECTION_PLACE_STATUSES.map((status) => (
              <DropdownMenuItem
                key={status}
                onSelect={() => void doSetStatus(status)}
              >
                {t(STATUS_KEYS[status])}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu open={labelOpen} onOpenChange={setLabelOpen}>
          <DropdownMenuTrigger asChild>
            <Button
              variant="secondary"
              size="sm"
              icon={<Tag />}
              loading={busy === 'label'}
              aria-disabled={writing}
              data-part="collection-bulk-label"
            >
              {t('modules.collections.bulk.label')}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {labels.length === 0 ? (
              <DropdownMenuItem disabled>
                {t('modules.collections.bulk.noLabels')}
              </DropdownMenuItem>
            ) : (
              labels.map((label) => (
                <DropdownMenuItem
                  key={label.id}
                  onSelect={() => void doAddLabel(label)}
                >
                  <span
                    aria-hidden
                    className="size-2 shrink-0 rounded-full"
                    style={{ backgroundColor: label.colour }}
                  />
                  <span className="min-w-0 wrap-anywhere">{label.name}</span>
                </DropdownMenuItem>
              ))
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        <Popover open={copyOpen} onOpenChange={setCopyOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="secondary"
              size="sm"
              icon={<Copy />}
              aria-disabled={writing}
              data-part="collection-bulk-copy"
            >
              {t('modules.collections.bulk.copy')}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80">
            <SaveToCollectionPanel
              load={copy.load}
              onSave={copy.save}
              onSaved={(outcome) => {
                setCopyOpen(false)
                copy.onSaved(outcome)
              }}
              onAnnounce={onAnnounce}
              reread={reread}
              placeCount={count}
            />
          </PopoverContent>
        </Popover>

        {canManage ? (
          <Button
            variant="danger"
            size="sm"
            icon={<Trash2 />}
            loading={busy === 'remove'}
            aria-disabled={writing}
            data-part="collection-bulk-remove"
            onClick={() => {
              if (!writing) setConfirming(true)
            }}
          >
            {t('modules.collections.bulk.remove')}
          </Button>
        ) : null}

        <Button
          variant="ghost"
          size="sm"
          aria-disabled={writing}
          data-part="collection-bulk-clear"
          onClick={() => {
            if (!writing) onClear()
          }}
        >
          {t('modules.collections.bulk.clear')}
        </Button>
      </div>

      {confirming ? (
        <Dialog
          open
          onOpenChange={(open) => {
            if (!open && !writing) setConfirming(false)
          }}
        >
          <DialogContent aria-describedby={undefined}>
            <DialogHeader>
              <DialogTitle>
                {t('modules.collections.bulk.removeConfirm', { count })}
              </DialogTitle>
            </DialogHeader>
            <DialogBody />
            <DialogFooter>
              <Button
                variant="secondary"
                aria-disabled={writing}
                onClick={() => {
                  if (!writing) setConfirming(false)
                }}
              >
                {t('modules.collections.delete.cancel')}
              </Button>
              <Button
                variant="danger"
                loading={busy === 'remove'}
                aria-disabled={writing}
                data-part="collection-bulk-remove-confirm"
                onClick={() => void doRemove()}
              >
                {t('modules.collections.bulk.removeConfirmButton')}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ) : null}
    </div>
  )
}
