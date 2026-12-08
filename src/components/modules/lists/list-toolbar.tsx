import { useId } from 'react'
import { FolderPlus } from 'lucide-react'
import { Button, Progress } from '#/components/ui'
import { cn } from '#/lib/cn'
import { useLocale, useTranslate } from '#/lib/i18n'
import { MAX_CATEGORIES_PER_LIST } from '#/lib/lists/limits'
import { weightSummary } from './list-utils'

import type { ListData } from './types'
import type { ListProgress } from './list-utils'

export interface ListToolbarProps {
  readonly list: ListData
  readonly progress: ListProgress
  /** Absent when the reader may not write, or the empty list offers the action itself. */
  readonly onAddGroup?: () => void
  /** The list's headings are at the ceiling: the control stays, with the reason beside it. */
  readonly groupsFull?: boolean
}

/** Progress bar, weight line and "add a group", above a list's items. */
export function ListToolbar({
  list,
  progress,
  onAddGroup,
  groupsFull = false,
}: ListToolbarProps) {
  const locale = useLocale()
  const t = useTranslate()
  const summary = weightSummary(
    progress.weightGrams,
    list.weightLimitGrams,
    locale,
  )
  const overLimit =
    list.weightLimitGrams !== null &&
    progress.weightGrams > list.weightLimitGrams

  const ceilingId = useId()

  return (
    <div className="flex flex-col gap-2">
      <Progress
        value={progress.done}
        max={Math.max(progress.total, 1)}
        size="xs"
        tone={progress.complete ? 'success' : 'brand'}
        aria-label={t('modules.lists.progress.ticked', {
          done: progress.done,
          total: progress.total,
        })}
      />
      {summary ? (
        <p
          className={cn(
            'text-caption tabular-nums',
            overLimit ? 'text-danger' : 'text-ink-4',
          )}
        >
          {t(summary.key, summary.params)}
        </p>
      ) : null}
      {onAddGroup === undefined ? null : (
        <div className="flex flex-wrap items-center gap-2">
          <Button
            data-add-group=""
            variant="subtle"
            size="sm"
            shape="pill"
            icon={<FolderPlus aria-hidden />}
            aria-label={t('modules.lists.group.addAria', { list: list.name })}
            aria-disabled={groupsFull || undefined}
            aria-describedby={groupsFull ? ceilingId : undefined}
            onClick={groupsFull ? undefined : onAddGroup}
          >
            {t('modules.lists.group.add')}
          </Button>
          {groupsFull ? (
            <p id={ceilingId} className="text-caption text-ink-3">
              {t('modules.lists.group.error.ceiling', {
                max: MAX_CATEGORIES_PER_LIST,
              })}
            </p>
          ) : null}
        </div>
      )}
    </div>
  )
}
