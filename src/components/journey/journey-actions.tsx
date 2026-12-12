import { useId, useRef, useState } from 'react'
import { MoreHorizontal } from 'lucide-react'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  IconButton,
} from '#/components/ui'
import { useAction } from '#/components/modules/shared'
import { useTranslate } from '#/lib/i18n'
import { JourneyDeleteDialog } from './journey-delete-dialog'
import { JourneyEditSheet } from './journey-edit-sheet'
import type { DeleteJourney, ReadDeleteSummary } from './journey-delete-dialog'
import type { UpdateJourney } from './journey-edit-sheet'

export type { JournalDeleteSummary } from './journey-delete-dialog'

export type SetJourneyStatus = (input: {
  journeyId: string
  status: 'archived' | 'draft'
}) => Promise<unknown>

/** The writes behind the menu, supplied by the route that owns the server functions. */
export interface JourneyWrites {
  readonly setStatus: SetJourneyStatus
  readonly update: UpdateJourney
  readonly summary: ReadDeleteSummary
  readonly remove: DeleteJourney
}

/**
 * What the owner of a journal may do to it. The caller renders it only when the server said the
 * reader can manage this journal; the repository is what actually refuses everyone else.
 */
export function JourneyActions({
  journey,
  writes,
  onChanged,
  whenDeleted,
  variant = 'glass',
  className,
}: {
  journey: {
    readonly id: string
    readonly title: string
    readonly status: string
    readonly subtitle: string | null
    readonly startedOn: string | null
    readonly endedOn: string | null
  }
  writes: JourneyWrites
  /** Runs once the new status is on screen. */
  onChanged?: (status: 'archived' | 'draft') => void
  /**
   * Called while the journal is still on screen; what it returns runs once it is deleted, and is
   * where the caller refreshes and says where focus goes.
   */
  whenDeleted?: () => () => void | Promise<void>
  /** `glass` floats over a cover, `inverse` sits on the dark story header. */
  variant?: 'glass' | 'inverse'
  className?: string
}) {
  const t = useTranslate()
  const hintId = useId()
  const labelId = useId()
  const trigger = useRef<HTMLButtonElement>(null)
  const archived = journey.status === 'archived'
  const next = archived ? 'draft' : 'archived'
  const [open, setOpen] = useState<'edit' | 'delete' | null>(null)
  const deleted = useRef(false)

  // The menu item that opened a panel is gone by the time it closes, so focus is named here.
  function restoreFocus(event: Event): void {
    event.preventDefault()
    if (!deleted.current) trigger.current?.focus()
  }

  const change = useAction(writes.setStatus, {
    success: archived
      ? t('journal.status.restored')
      : t('journal.status.archived'),
    description: archived ? undefined : t('journal.status.archivedBody'),
    failure: t('journal.status.error'),
    fallback: '',
    onSuccess: () => onChanged?.(next),
  })

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <IconButton
            ref={trigger}
            data-part="journey-actions"
            size="lg"
            variant={variant}
            className={className}
            label={t('journal.actions.trigger', { title: journey.title })}
            icon={<MoreHorizontal aria-hidden />}
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="max-w-72">
          <DropdownMenuItem onSelect={() => setOpen('edit')}>
            {t('journal.actions.edit')}
          </DropdownMenuItem>
          <DropdownMenuItem
            aria-labelledby={labelId}
            aria-describedby={archived ? undefined : hintId}
            disabled={change.pending}
            onSelect={() => {
              void change.run({ journeyId: journey.id, status: next })
            }}
          >
            <span id={labelId} className="block">
              {archived
                ? t('journal.actions.restore')
                : t('journal.actions.archive')}
            </span>
            {archived ? null : (
              <span
                id={hintId}
                className="block text-caption whitespace-normal text-ink-3"
              >
                {t('journal.actions.archiveHint')}
              </span>
            )}
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem destructive onSelect={() => setOpen('delete')}>
            {t('journal.actions.delete')}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {open === 'edit' ? (
        <JourneyEditSheet
          journeyId={journey.id}
          initial={{
            title: journey.title,
            subtitle: journey.subtitle ?? '',
            startedOn: journey.startedOn ?? '',
            endedOn: journey.endedOn ?? '',
          }}
          update={writes.update}
          onClose={() => setOpen(null)}
          onCloseAutoFocus={restoreFocus}
        />
      ) : null}
      {open === 'delete' ? (
        <JourneyDeleteDialog
          journeyId={journey.id}
          title={journey.title}
          summary={writes.summary}
          remove={writes.remove}
          whenDeleted={whenDeleted}
          onClose={(gone) => {
            deleted.current = gone
            setOpen(null)
          }}
          onCloseAutoFocus={restoreFocus}
        />
      ) : null}
    </>
  )
}
