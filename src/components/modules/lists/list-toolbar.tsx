import { useId } from 'react'
import { FolderPlus, Plus, UserRound, Users } from 'lucide-react'
import { Button, Chip, Progress } from '#/components/ui'
import { cn } from '#/lib/cn'
import { useLocale, useTranslate } from '#/lib/i18n'
import { MAX_CATEGORIES_PER_LIST } from '#/lib/lists/limits'
import { FilterRow } from '../shared'
import { weightSummary } from './list-utils'

import type { LucideIcon } from 'lucide-react'
import type { MessageKey } from '#/lib/i18n'
import type { ListData } from './types'
import type { ListFilter, ListProgress, OwnerFilter } from './list-utils'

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

const DONE_FILTERS: ReadonlyArray<readonly [ListFilter, MessageKey]> = [
  ['all', 'modules.filter.all'],
  ['open', 'modules.lists.filter.todo'],
  ['done', 'modules.lists.filter.done'],
]

const OWNER_FILTERS: ReadonlyArray<
  readonly [OwnerFilter, MessageKey, LucideIcon]
> = [
  ['everyone', 'modules.lists.scope.all', Users],
  ['shared', 'modules.lists.scope.shared', Users],
  ['mine', 'modules.lists.scope.mine', UserRound],
]

export interface ListFilterRowProps {
  readonly filter: ListFilter
  readonly onFilterChange: (filter: ListFilter) => void
  readonly owner: OwnerFilter
  readonly onOwnerChange: (owner: OwnerFilter) => void
  /** Absent when the reader may not write. */
  readonly onFromTemplate?: () => void
}

/** The board's filter chips and "from a template", above the grid of lists. */
export function ListFilterRow({
  filter,
  onFilterChange,
  owner,
  onOwnerChange,
  onFromTemplate,
}: ListFilterRowProps) {
  const t = useTranslate()

  return (
    <FilterRow>
      <span className="me-1 shrink-0 text-micro font-semibold tracking-label text-ink-4 uppercase">
        {t('modules.lists.show')}
      </span>
      {DONE_FILTERS.map(([value, label]) => (
        <Chip
          key={value}
          selected={filter === value}
          onClick={() => onFilterChange(value)}
        >
          {t(label)}
        </Chip>
      ))}
      <span aria-hidden className="mx-1 h-5 w-px shrink-0 bg-edge" />
      {OWNER_FILTERS.map(([value, label, Icon]) => (
        <Chip
          key={value}
          selected={owner === value}
          icon={<Icon aria-hidden />}
          onClick={() => onOwnerChange(value)}
        >
          {t(label)}
        </Chip>
      ))}
      {onFromTemplate === undefined ? null : (
        <Button
          variant="secondary"
          size="sm"
          shape="pill"
          className="ms-auto"
          data-part="template-library"
          onClick={onFromTemplate}
        >
          <Plus aria-hidden />
          {t('modules.lists.template.from')}
        </Button>
      )}
    </FilterRow>
  )
}
