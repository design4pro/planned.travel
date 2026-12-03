import { Progress } from '#/components/ui'
import { cn } from '#/lib/cn'
import { useLocale, useTranslate } from '#/lib/i18n'
import { weightSummary } from './list-utils'

import type { ListData } from './types'
import type { ListProgress } from './list-utils'

export interface ListToolbarProps {
  readonly list: ListData
  readonly progress: ListProgress
}

/** Progress bar and weight line shown above a list's items. */
export function ListToolbar({ list, progress }: ListToolbarProps) {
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
    </div>
  )
}
