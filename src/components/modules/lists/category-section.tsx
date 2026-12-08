/**
 * One heading of a list and the rows under it: a stored group, an old string heading no writer has
 * converted yet (drawn read-only, `data-part="category-legacy"`), or the rows under neither.
 */
import { useId } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { Button } from '#/components/ui'
import { cn } from '#/lib/cn'
import { useTranslate } from '#/lib/i18n'
import { MAX_CATEGORIES_PER_LIST } from '#/lib/lists/limits'
import { RowMenu } from '../shared'
import { ItemRow, ROW_DIVIDER } from './item-row'

import type { ItemGroup } from './list-utils'
import type { ListItemData, PersonOption, RenderedItem } from './types'

export function CategorySection({
  group,
  rows,
  people,
  canWrite,
  onAddItem,
  onTick,
  onEditItem,
  onDeleteItem,
  onAssign,
  onRename,
  onDelete,
}: {
  group: ItemGroup<RenderedItem>
  /** The group's rows that survive the filter. The counts are of every row. */
  rows: ReadonlyArray<RenderedItem>
  people: ReadonlyArray<PersonOption>
  canWrite: boolean
  onAddItem: (categoryId?: string) => void
  onTick: (itemIds: ReadonlyArray<string>, isDone: boolean) => Promise<void>
  onEditItem: (item: ListItemData) => void
  onDeleteItem: (item: ListItemData) => void
  onAssign: (item: ListItemData, userId: string) => void
  /** Offered on a stored group only, to a reader who may write. */
  onRename: (categoryId: string) => void
  onDelete: (categoryId: string, count: number) => void
}) {
  const t = useTranslate()
  const menuId = canWrite && group.kind === 'record' ? group.id : null

  return (
    <section className="min-w-0">
      <div
        data-part={group.kind === 'legacy' ? 'category-legacy' : undefined}
        className={cn(
          'flex items-center gap-2 border-b border-edge-faint bg-surface-2/50 px-5',
          menuId === null ? 'py-1.5' : 'py-0.5',
        )}
      >
        <h3
          // Focused after a group is converted or the one before it is deleted.
          tabIndex={group.kind === 'record' ? -1 : undefined}
          data-group-heading={group.id ?? undefined}
          className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2 rounded-sm text-micro font-semibold tracking-label text-ink-3 uppercase focus-ring"
        >
          <span className="min-w-0 wrap-anywhere">
            {group.name ?? t('modules.lists.category.other')}
          </span>
          <span className="shrink-0 tabular-nums text-ink-4">
            {group.items.filter((item) => item.isDone).length}/
            {group.items.length}
          </span>
        </h3>
        {menuId === null ? null : (
          <span data-group-menu={menuId} className="shrink-0">
            <RowMenu
              label={t('modules.actionsFor', { name: group.name ?? '' })}
              items={[
                {
                  label: t('modules.lists.group.menu.rename'),
                  icon: <Pencil aria-hidden />,
                  onSelect: () => onRename(menuId),
                },
                {
                  label: t('modules.lists.group.menu.delete'),
                  icon: <Trash2 aria-hidden />,
                  tone: 'danger',
                  onSelect: () => onDelete(menuId, group.items.length),
                },
              ]}
            />
          </span>
        )}
      </div>
      {group.items.length === 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-2">
          <p className="text-caption text-ink-3">
            {t('modules.lists.group.empty')}
          </p>
          {canWrite ? (
            <Button
              variant="ghost"
              size="sm"
              shape="pill"
              // A group name is up to 200 characters, so the label wraps.
              className="h-auto min-h-8 min-w-0 text-start whitespace-normal wrap-anywhere"
              onClick={() => onAddItem(group.id ?? undefined)}
            >
              {t('modules.lists.group.addItem', { name: group.name ?? '' })}
            </Button>
          ) : null}
        </div>
      ) : (
        <ul>
          {rows.map((item) => (
            <li key={item.id} className={ROW_DIVIDER}>
              <ItemRow
                item={item}
                people={people}
                canWrite={canWrite}
                onTick={(next) => void onTick([item.id], next)}
                onEdit={() => onEditItem(item)}
                onDelete={() => onDeleteItem(item)}
                onAssign={(userId) => onAssign(item, userId)}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

/**
 * The one notice of a list that still has old headings, above the first of them. At the ceiling the
 * button stays, with the reason beside it.
 */
export function LegacyBlock({
  listName,
  full,
  pending,
  onAdopt,
}: {
  listName: string
  full: boolean
  pending: boolean
  onAdopt: () => void
}) {
  const t = useTranslate()
  const reasonId = useId()

  return (
    <div className="flex flex-col items-start gap-2 border-b border-edge-faint px-5 py-3">
      <p className="text-caption text-ink-3">
        {t('modules.lists.group.legacy.body')}
      </p>
      <Button
        variant="subtle"
        size="sm"
        shape="pill"
        loading={pending}
        aria-label={t('modules.lists.group.legacy.actionAria', {
          list: listName,
        })}
        aria-disabled={full || undefined}
        aria-describedby={full ? reasonId : undefined}
        onClick={full ? undefined : onAdopt}
      >
        {t('modules.lists.group.legacy.action')}
      </Button>
      {full ? (
        <p id={reasonId} className="text-caption text-ink-3">
          {t('modules.lists.group.legacy.ceiling', {
            max: MAX_CATEGORIES_PER_LIST,
          })}
        </p>
      ) : null}
    </div>
  )
}
