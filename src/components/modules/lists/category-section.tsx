/**
 * One heading of a list and the rows under it: a stored group, an old string heading no writer has
 * converted yet (drawn read-only, `data-part="category-legacy"`), or the rows under neither.
 */
import { Button } from '#/components/ui'
import { useTranslate } from '#/lib/i18n'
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
}) {
  const t = useTranslate()

  return (
    <section className="min-w-0">
      <h3
        data-part={group.kind === 'legacy' ? 'category-legacy' : undefined}
        className="flex items-baseline gap-2 border-b border-edge-faint bg-surface-2/50 px-5 py-1.5 text-micro font-semibold tracking-label text-ink-3 uppercase"
      >
        <span className="min-w-0 wrap-anywhere">
          {group.name ?? t('modules.lists.category.other')}
        </span>
        <span className="shrink-0 tabular-nums text-ink-4">
          {group.items.filter((item) => item.isDone).length}/
          {group.items.length}
        </span>
      </h3>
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
