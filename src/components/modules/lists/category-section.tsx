/**
 * One heading of a list and the rows under it: a stored group, an old string heading no writer has
 * converted yet (drawn read-only, `data-part="category-legacy"`), or the rows under neither.
 */
import { useId } from 'react'
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronRight,
  CircleSlash,
  Pencil,
  Plus,
  SquareCheck,
  Trash2,
} from 'lucide-react'
import { Button, IconButton } from '#/components/ui'
import { cn } from '#/lib/cn'
import { useTranslate } from '#/lib/i18n'
import { MAX_CATEGORIES_PER_LIST } from '#/lib/lists/limits'
import { RowMenu } from '../shared'
import { CategoryPeople } from './category-people'
import { ItemRow, ROW_DIVIDER } from './item-row'
import { GroupItemComposer } from './item-composer'
import { selectAllState } from './list-utils'
import { useGroupFold } from './use-group-fold'

import type { ItemGroup } from './list-utils'
import type { GroupComposer } from './use-group-composer'
import type { ListItemData, PersonOption, RenderedItem } from './types'

export function CategorySection({
  group,
  rows,
  people,
  assigneeIds,
  canWrite,
  tripId,
  listId,
  full,
  composer,
  onTick,
  onEditItem,
  onMoveItem,
  onDeleteItem,
  onAssign,
  onRename,
  onDelete,
  place,
  onReorder,
}: {
  group: ItemGroup<RenderedItem>
  /** The group's rows that survive the filter. The counts are of every row. */
  rows: ReadonlyArray<RenderedItem>
  people: ReadonlyArray<PersonOption>
  /** Who the group is for; empty for a heading that is not a stored group. */
  assigneeIds: ReadonlyArray<string>
  canWrite: boolean
  tripId: string
  listId: string
  /** The list holds as many items as it may. */
  full: boolean
  composer: GroupComposer
  onMoveItem: (item: ListItemData) => void
  onTick: (itemIds: ReadonlyArray<string>, isDone: boolean) => Promise<void>
  onEditItem: (item: ListItemData) => void
  onDeleteItem: (item: ListItemData) => void
  onAssign: (item: ListItemData, userId: string) => void
  /** Offered on a stored group only, to a reader who may write. */
  onRename: (categoryId: string) => void
  onDelete: (categoryId: string, count: number) => void
  /** Where a stored group sits among the list's groups. */
  place: { readonly index: number; readonly total: number }
  onReorder: (categoryId: string, step: -1 | 1) => void
}) {
  const t = useTranslate()
  /** The stored group's id, for a reader who may write to it. */
  const menuId = canWrite && group.kind === 'record' ? group.id : null
  const composerId = useId()
  const adding = menuId !== null && composer.openId === menuId
  /** A reader folds any stored group, whether or not they may write to it. */
  const foldId = group.kind === 'record' ? group.id : null
  const fold = useGroupFold(foldId)
  const bodyId = useId()
  const allState = selectAllState(group.items)
  const tickGroup = (isDone: boolean) =>
    void onTick(
      group.items
        .filter((item) => item.isDone !== isDone)
        .map((item) => item.id),
      isDone,
    )

  return (
    <section className="min-w-0">
      <div
        data-part={group.kind === 'legacy' ? 'category-legacy' : undefined}
        className={cn(
          'flex items-center gap-2 border-b border-edge-faint bg-surface-2/50 pe-5',
          foldId === null ? 'py-1.5 ps-5' : 'py-0.5 ps-3',
        )}
      >
        {foldId === null ? null : (
          <IconButton
            data-part="category-collapse"
            data-group-toggle={foldId}
            variant="ghost"
            size="sm"
            shape="pill"
            // The name stays put: `aria-expanded` is what says which way it is.
            label={t('modules.lists.group.toggle', { name: group.name ?? '' })}
            icon={
              fold.folded ? (
                <ChevronRight aria-hidden data-mirror-rtl="" />
              ) : (
                <ChevronDown aria-hidden data-mirror-rtl="" />
              )
            }
            aria-expanded={!fold.folded}
            aria-controls={bodyId}
            className="shrink-0"
            onClick={fold.toggle}
          />
        )}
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
        {group.kind === 'record' && group.id !== null ? (
          <CategoryPeople
            tripId={tripId}
            categoryId={group.id}
            name={group.name ?? ''}
            members={people}
            assigneeIds={assigneeIds}
            canWrite={canWrite}
          />
        ) : null}
        {menuId === null ? null : (
          <IconButton
            data-group-add={menuId}
            variant="ghost"
            size="sm"
            shape="pill"
            label={t('modules.lists.group.addItem', { name: group.name ?? '' })}
            icon={<Plus aria-hidden />}
            aria-expanded={adding && !fold.folded}
            aria-controls={adding ? composerId : undefined}
            className="shrink-0"
            onClick={() => composer.open(menuId)}
          />
        )}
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
                  label: t('modules.lists.group.menu.up'),
                  icon: <ArrowUp aria-hidden />,
                  disabled: place.index === 0,
                  separated: true,
                  onSelect: () => onReorder(menuId, -1),
                },
                {
                  label: t('modules.lists.group.menu.down'),
                  icon: <ArrowDown aria-hidden />,
                  disabled: place.index === place.total - 1,
                  onSelect: () => onReorder(menuId, 1),
                },
                {
                  label: t('modules.lists.group.menu.tickAll'),
                  icon: <SquareCheck aria-hidden />,
                  disabled: group.items.length === 0 || allState === true,
                  separated: true,
                  onSelect: () => tickGroup(true),
                },
                {
                  label: t('modules.lists.group.menu.untickAll'),
                  icon: <CircleSlash aria-hidden />,
                  disabled: group.items.length === 0 || allState === false,
                  onSelect: () => tickGroup(false),
                },
                {
                  label: t('modules.lists.group.menu.delete'),
                  icon: <Trash2 aria-hidden />,
                  tone: 'danger',
                  separated: true,
                  onSelect: () => onDelete(menuId, group.items.length),
                },
              ]}
            />
          </span>
        )}
      </div>
      <div
        id={bodyId}
        data-motion-transform=""
        hidden={fold.folded && fold.motion !== 'out'}
        // Out of reach while it animates away, before `hidden` takes over.
        inert={fold.folded}
        className={cn(
          fold.motion === 'in' && 'animate-fold-in',
          fold.motion === 'out' && 'animate-fold-out',
        )}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) {
            fold.settle()
          }
        }}
      >
        {group.items.length === 0 ? (
          <p className="px-5 py-3 text-caption text-ink-3">
            {t('modules.lists.group.empty')}
          </p>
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
                  onMove={() => onMoveItem(item)}
                  onDelete={() => onDeleteItem(item)}
                  onAssign={(userId) => onAssign(item, userId)}
                />
              </li>
            ))}
          </ul>
        )}
        {adding ? (
          <GroupItemComposer
            id={composerId}
            tripId={tripId}
            listId={listId}
            categoryId={menuId}
            groupName={group.name ?? ''}
            full={full}
            leaves={rows.length === 0 && group.items.length > 0}
            composer={composer}
          />
        ) : null}
      </div>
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
