import { Tag } from 'lucide-react'
import { useId, useRef, useState } from 'react'

import {
  Alert,
  Button,
  CheckboxField,
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTrigger,
} from '#/components/ui'
import { MAX_LABELS_PER_PLACE } from '#/lib/collections/labels'
import { useTranslate } from '#/lib/i18n'
import type { CollectionLabelView } from './label-types'

export function PlaceLabelsPicker({
  place,
  labels,
  setLabels,
  onSaved,
  onFailed,
  onManage,
}: {
  place: {
    readonly id: string
    readonly name: string
    readonly labelIds: ReadonlyArray<string>
  }
  labels: ReadonlyArray<CollectionLabelView>
  setLabels: (input: {
    collectionPlaceId: string
    labelIds: Array<string>
  }) => Promise<{ readonly labelIds: ReadonlyArray<string> }>
  onSaved: (labelIds: ReadonlyArray<string>) => Promise<void>
  onFailed: () => void
  /** Opens the label manager; the picker's trigger gets focus back when it closes. */
  onManage: (returnTo: HTMLElement | null) => void
}) {
  const t = useTranslate()
  const headerId = useId()
  const fullId = useId()
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState<Array<string> | null>(null)
  // What was just sent, shown until the screen's own data moves on from `base`.
  const [draft, setDraft] = useState<{
    readonly ids: ReadonlyArray<string>
    readonly base: ReadonlyArray<string>
  } | null>(null)
  const lock = useRef(false)
  const trigger = useRef<HTMLButtonElement>(null)

  const shown = draft?.base === place.labelIds ? draft.ids : place.labelIds
  const checked = labels
    .map((label) => label.id)
    .filter((id) => shown.includes(id))
  const full = checked.length >= MAX_LABELS_PER_PLACE

  async function save(ids: Array<string>) {
    if (lock.current) return
    lock.current = true
    setBusy(true)
    setFailed(null)
    setDraft({ ids, base: place.labelIds })
    try {
      const kept = await setLabels({
        collectionPlaceId: place.id,
        labelIds: ids,
      })
      setDraft({ ids: kept.labelIds, base: place.labelIds })
      await onSaved(kept.labelIds)
    } catch {
      setDraft(null)
      setFailed(ids)
      onFailed()
    } finally {
      lock.current = false
      setBusy(false)
    }
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          ref={trigger}
          variant="ghost"
          size="sm"
          shape="pill"
          data-part="place-labels"
          aria-label={t('modules.collections.placeLabels.trigger', {
            place: place.name,
          })}
        >
          <Tag aria-hidden />
          {t('modules.collections.placeLabels.button')}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        padding="sm"
        aria-labelledby={headerId}
        aria-busy={busy}
      >
        <PopoverHeader id={headerId} className="wrap-anywhere">
          {t('modules.collections.placeLabels.trigger', { place: place.name })}
        </PopoverHeader>
        {failed ? (
          <Alert
            tone="danger"
            className="mb-3"
            actions={
              <Button
                size="sm"
                aria-disabled={busy}
                onClick={() => void save(failed)}
              >
                {t('modules.collections.placeLabels.retry')}
              </Button>
            }
          >
            {t('modules.collections.placeLabels.error', { place: place.name })}
          </Alert>
        ) : null}
        {labels.length === 0 ? (
          <div className="space-y-2">
            <p className="text-caption text-ink-3">
              {t('modules.collections.placeLabels.none')}
            </p>
            <Button
              variant="link"
              size="sm"
              onClick={() => {
                setOpen(false)
                onManage(trigger.current)
              }}
            >
              {t('modules.collections.labels.manage')}
            </Button>
          </div>
        ) : (
          <>
            {full ? (
              <p id={fullId} className="mb-2 text-caption text-ink-3">
                {t('modules.collections.placeLabels.full', {
                  count: MAX_LABELS_PER_PLACE,
                })}
              </p>
            ) : null}
            <div role="group" aria-labelledby={headerId}>
              {labels.map((label) => {
                const on = checked.includes(label.id)
                const blocked = full && !on
                return (
                  <CheckboxField
                    key={label.id}
                    wrapperClassName="min-h-8 items-center rounded-md px-1 py-1 hover:bg-surface-2"
                    className="aria-disabled:opacity-60"
                    checked={on}
                    aria-disabled={busy || blocked}
                    aria-describedby={blocked ? fullId : undefined}
                    onCheckedChange={(next) => {
                      if (lock.current || blocked) return
                      void save(
                        next === true
                          ? [...checked, label.id]
                          : checked.filter((id) => id !== label.id),
                      )
                    }}
                    label={
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          aria-hidden
                          className="size-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: label.colour }}
                        />
                        <span className="min-w-0 wrap-anywhere">
                          {label.name}
                        </span>
                      </span>
                    }
                  />
                )
              })}
            </div>
          </>
        )}
      </PopoverContent>
    </Popover>
  )
}
