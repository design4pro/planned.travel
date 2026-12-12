import { useId, useRef } from 'react'
import { MoreHorizontal } from 'lucide-react'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  IconButton,
} from '#/components/ui'
import { useAction } from '#/components/modules/shared'
import { useTranslate } from '#/lib/i18n'

export type SetJourneyStatus = (input: {
  journeyId: string
  status: 'archived' | 'draft'
}) => Promise<unknown>

/**
 * What the owner of a journal may do to it. The caller renders it only when the server said the
 * reader can manage this journal; the repository is what actually refuses everyone else.
 */
export function JourneyActions({
  journey,
  setStatus,
  onChanged,
  variant = 'glass',
  className,
}: {
  journey: {
    readonly id: string
    readonly title: string
    readonly status: string
  }
  setStatus: SetJourneyStatus
  /** Runs once the new status is on screen. */
  onChanged?: (status: 'archived' | 'draft') => void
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

  const change = useAction(setStatus, {
    success: archived
      ? t('journal.status.restored')
      : t('journal.status.archived'),
    description: archived ? undefined : t('journal.status.archivedBody'),
    failure: t('journal.status.error'),
    fallback: '',
    onSuccess: () => onChanged?.(next),
  })

  return (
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
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
