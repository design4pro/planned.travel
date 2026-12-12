import { useMemo, useRef, useState } from 'react'
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import {
  ArrowDownUp,
  Backpack,
  CircleSlash,
  GripVertical,
  ListChecks,
  ListTree,
  Layers,
  Pencil,
  RotateCcw,
  ShoppingBag,
  SquareCheck,
  Trash2,
} from 'lucide-react'
import { Badge, Button, EmptyState, IconButton, Tooltip } from '#/components/ui'
import { cn } from '#/lib/cn'
import { paintFor } from '#/lib/swatches'
import { useTranslate } from '#/lib/i18n'
import {
  MAX_ITEMS_PER_LIST,
  canAddGroup,
  canAdoptHeadings,
} from '#/lib/lists/limits'
import { useKeyboardCodeFallback } from '#/lib/dnd-keyboard'
import { ModulePanel, RowMenu, moveItem } from '../shared'
import {
  groupItems,
  isUngrouped,
  legacyHeadings,
  listKindLabel,
  matchesFilter,
  progressOf,
  selectAllState,
} from './list-utils'
import { AddGroupDialog } from './group-dialog'
import { CategorySection, LegacyBlock } from './category-section'
import { useGroupManagement } from './use-group-management'
import { useItemMoves } from './use-item-moves'
import { ItemRow, ROW_DIVIDER } from './item-row'
import { ListToolbar } from './list-toolbar'
import { InlineItemComposer } from './item-composer'
import { StarterSetAction } from './starter-set-action'
import { SaveTemplateDialog } from './save-template-dialog'

import type { DragEndEvent } from '@dnd-kit/core'
import type { LucideIcon } from 'lucide-react'
import type { Translate } from '#/lib/i18n'
import type { RowMenuItem } from '../shared'
import type { ListFilter } from './list-utils'
import type { GroupComposer } from './use-group-composer'
import type {
  ListData,
  ListItemData,
  PersonOption,
  RenderedItem,
} from './types'

const KIND_ICON: Record<string, LucideIcon> = {
  packing: Backpack,
  todo: ListChecks,
  shopping: ShoppingBag,
  documents: SquareCheck,
}

function iconFor(kind: string): LucideIcon {
  return KIND_ICON[kind] ?? ListChecks
}

function nameFor(
  people: ReadonlyArray<PersonOption>,
  userId: string | null,
  t: Translate,
): string {
  if (userId === null) {
    return t('modules.lists.unassigned')
  }
  return (
    people.find((person) => person.userId === userId)?.name ??
    t('costs.person.removed')
  )
}

/* -------------------------------------------------------------------- panel */

interface ListPanelProps {
  readonly tripId: string
  readonly list: ListData
  readonly people: ReadonlyArray<PersonOption>
  readonly canWrite: boolean
  readonly filter: ListFilter
  readonly orderOverride: ReadonlyArray<string> | undefined
  readonly tickOverride: (itemId: string) => boolean | undefined
  readonly onTick: (
    itemIds: ReadonlyArray<string>,
    isDone: boolean,
  ) => Promise<void>
  readonly onReorder: (
    listId: string,
    itemIds: ReadonlyArray<string>,
  ) => Promise<void>
  readonly onEditList: () => void
  readonly onEditItem: (item: ListItemData) => void
  /** Opens the item dialog for a new item. */
  readonly onAddItem: () => void
  /** The board's one in-group composer. */
  readonly composer: GroupComposer
  readonly onAssign: (item: ListItemData, userId: string) => void
  readonly onResetList: () => void
  readonly onDeleteList: () => void
  readonly onDeleteItem: (item: ListItemData) => void
}

export function ListPanel(props: ListPanelProps) {
  const { list, people, canWrite, filter, tickOverride } = props
  const Icon = iconFor(list.kind)

  const [mode, setMode] = useState<'grouped' | 'order'>('grouped')
  const [addingGroup, setAddingGroup] = useState(false)
  const [savingTemplate, setSavingTemplate] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  const root = useRef<HTMLDivElement>(null)
  const moves = useItemMoves({ tripId: props.tripId, list, root })
  const moved = moves.moved

  /** Every item with its rendered tick and group, in the order actually being shown. */
  const rendered = useMemo<Array<RenderedItem>>(() => {
    const byId = new Map(list.items.map((item) => [item.id, item]))
    const ids =
      props.orderOverride === undefined
        ? list.items.map((item) => item.id)
        : props.orderOverride.filter((id) => byId.has(id))
    return ids.flatMap((id) => {
      const item = byId.get(id)
      return item === undefined
        ? []
        : [{ ...moved(item), isDone: tickOverride(id) ?? item.isDone }]
    })
  }, [list.items, props.orderOverride, tickOverride, moved])

  const progress = progressOf(rendered)
  const headings = legacyHeadings(rendered)
  const management = useGroupManagement({
    tripId: props.tripId,
    list,
    otherNames: headings,
    root,
  })
  const groups = groupItems(management.categories, rendered)
  const t = useTranslate()
  const hasCategories = !isUngrouped(groups)
  // The body asks for a tick, which a reader who may not write cannot give.
  const doneEmptyBody = canWrite
    ? t('modules.lists.items.doneEmpty.body')
    : undefined
  // With no rows there is nothing to drag, and the groups are all there is to draw.
  const showGroups =
    hasCategories && (mode === 'grouped' || rendered.length === 0)
  const listEmpty = rendered.length === 0 && list.categories.length === 0
  const groupsFull = !canAddGroup(list.categories.length, headings.length)
  // A heading a group already has by that name joins it, so it takes no new place.
  const adoptFull = !canAdoptHeadings(
    list.categories.length,
    headings.filter(
      (heading) => !list.categories.some((group) => group.name === heading),
    ).length,
  )
  /** A new group is only visible in grouped mode. */
  function openAddGroup(): void {
    setMode('grouped')
    setAddingGroup(true)
  }

  const visible = rendered.filter((item) => matchesFilter(item.isDone, filter))
  // Said even when empty groups are still drawn, or the filtered rows vanish without a reason.
  const nothingMatches = rendered.length > 0 && visible.length === 0
  const allState = selectAllState(rendered)
  // A group with no rows at all is drawn under every filter: it has nothing for one to hide.
  const sections = showGroups
    ? groups.flatMap((group) => {
        const rows = group.items.filter((item) =>
          matchesFilter(item.isDone, filter),
        )
        // An open composer keeps its group drawn, or a filter would take its field away.
        return rows.length > 0 ||
          group.items.length === 0 ||
          (group.id !== null && group.id === props.composer.openId)
          ? [{ group, rows }]
          : []
      })
    : []
  function renderSection({ group, rows }: (typeof sections)[number]) {
    return (
      <CategorySection
        key={group.key}
        group={group}
        rows={rows}
        people={people}
        assigneeIds={
          management.categories.find((category) => category.id === group.id)
            ?.assigneeUserIds ?? []
        }
        canWrite={canWrite}
        tripId={props.tripId}
        listId={list.id}
        full={rendered.length >= MAX_ITEMS_PER_LIST}
        composer={props.composer}
        onMoveItem={moves.open}
        onTick={props.onTick}
        onEditItem={props.onEditItem}
        onDeleteItem={props.onDeleteItem}
        onAssign={props.onAssign}
        onRename={management.rename}
        onDelete={management.remove}
        place={{
          index: management.categories.findIndex(
            (category) => category.id === group.id,
          ),
          total: management.categories.length,
        }}
        onReorder={management.move}
      />
    )
  }

  const menuItems: ReadonlyArray<RowMenuItem> = [
    {
      label: t('modules.lists.menu.editList'),
      icon: <Pencil aria-hidden />,
      onSelect: props.onEditList,
    },
    {
      label: t('modules.lists.menu.tickAll'),
      icon: <SquareCheck aria-hidden />,
      disabled: rendered.length === 0 || allState === true,
      separated: true,
      onSelect: () => {
        void props.onTick(
          rendered.filter((item) => !item.isDone).map((item) => item.id),
          true,
        )
      },
    },
    {
      label: t('modules.lists.menu.untickAll'),
      icon: <CircleSlash aria-hidden />,
      disabled: rendered.length === 0 || allState === false,
      onSelect: () => {
        void props.onTick(
          rendered.filter((item) => item.isDone).map((item) => item.id),
          false,
        )
      },
    },
    {
      label: t('modules.lists.template.save.menu'),
      icon: <Layers aria-hidden />,
      disabled: rendered.length === 0,
      part: 'template-save',
      onSelect: () => setSavingTemplate(true),
    },
    {
      label: t('modules.lists.menu.reset'),
      icon: <RotateCcw aria-hidden />,
      disabled: progress.done === 0,
      onSelect: props.onResetList,
    },
    {
      label: t('modules.lists.remove.list'),
      icon: <Trash2 aria-hidden />,
      tone: 'danger',
      separated: true,
      onSelect: props.onDeleteList,
    },
  ]

  return (
    <div ref={root} className="h-full min-w-0">
      <ModulePanel
        className="h-full"
        label={
          <span className="inline-flex min-w-0 items-center gap-2">
            {list.colour === null ? null : (
              <span
                aria-hidden
                className="size-2 shrink-0 rounded-full"
                // Through the palette, so the dot is the swatch that was picked
                // and not a hex frozen in the light theme.
                style={{ backgroundColor: paintFor(list.colour) }}
              />
            )}
            <span className="truncate">{list.name}</span>
          </span>
        }
        count={`${progress.done}/${progress.total}`}
        action={
          <>
            <Badge
              tone={progress.complete ? 'success' : 'neutral'}
              size="sm"
              icon={<Icon aria-hidden className="size-3" />}
              className="hidden sm:inline-flex"
            >
              {t(listKindLabel(list.kind))}
            </Badge>
            {list.ownerUserId === null ? null : (
              <Badge tone="outline" size="sm">
                {nameFor(people, list.ownerUserId, t).split(' ')[0]}
              </Badge>
            )}
            {hasCategories && canWrite && rendered.length > 0 ? (
              <Tooltip
                content={
                  showGroups
                    ? t('modules.lists.menu.dragOrderLong')
                    : t('modules.lists.menu.groupAgain')
                }
              >
                <IconButton
                  variant="ghost"
                  size="sm"
                  label={
                    showGroups
                      ? t('modules.lists.menu.dragOrder')
                      : t('modules.lists.menu.groupByCategory')
                  }
                  icon={
                    showGroups ? (
                      <ArrowDownUp aria-hidden />
                    ) : (
                      <ListTree aria-hidden />
                    )
                  }
                  onClick={() => setMode(showGroups ? 'order' : 'grouped')}
                />
              </Tooltip>
            ) : null}
            {canWrite ? (
              <RowMenu
                label={t('modules.actionsFor', { name: list.name })}
                items={menuItems}
                triggerRef={menuButton}
              />
            ) : null}
          </>
        }
        toolbar={
          <ListToolbar
            list={list}
            progress={progress}
            onAddGroup={canWrite && !listEmpty ? openAddGroup : undefined}
            groupsFull={groupsFull}
          />
        }
        flush
        footer={
          canWrite ? (
            <InlineItemComposer
              tripId={props.tripId}
              listId={list.id}
              full={rendered.length >= MAX_ITEMS_PER_LIST}
              onOpenFullForm={() => props.onAddItem()}
            />
          ) : undefined
        }
      >
        {listEmpty ? (
          <div className="m-3 rounded-md bg-surface-2 px-5 py-8">
            <EmptyState
              size="sm"
              icon={<Icon />}
              title={t('modules.lists.items.empty.title')}
              // The writer's body points at the composer below, which a reader is not given.
              description={
                canWrite
                  ? t('modules.lists.items.empty.body')
                  : t('modules.lists.items.empty.viewerBody')
              }
              action={
                canWrite ? (
                  <div className="flex flex-col items-center gap-4">
                    <Button
                      data-add-group=""
                      variant="subtle"
                      size="sm"
                      shape="pill"
                      aria-label={t('modules.lists.group.addAria', {
                        list: list.name,
                      })}
                      onClick={openAddGroup}
                    >
                      {t('modules.lists.group.add')}
                    </Button>
                    {list.kind === 'packing' ? (
                      <StarterSetAction
                        tripId={props.tripId}
                        listId={list.id}
                      />
                    ) : null}
                  </div>
                ) : undefined
              }
            />
          </div>
        ) : (
          <>
            {nothingMatches ? (
              <div className="px-5 py-8">
                <EmptyState
                  size="sm"
                  icon={<Icon />}
                  title={
                    filter === 'done'
                      ? t('modules.lists.items.doneEmpty.title')
                      : t('modules.lists.items.todoEmpty.title')
                  }
                  description={
                    filter === 'done'
                      ? doneEmptyBody
                      : t('modules.lists.items.todoEmpty.body', {
                          label: t('modules.filter.all'),
                        })
                  }
                />
              </div>
            ) : null}
            {showGroups ? (
              <div className="flex flex-col">
                {sections
                  .filter(({ group }) => group.kind === 'record')
                  .map(renderSection)}
                {canWrite && headings.length > 0 ? (
                  <LegacyBlock
                    listName={list.name}
                    full={adoptFull}
                    pending={management.adopting}
                    onAdopt={() => management.adopt(headings[0])}
                  />
                ) : null}
                {sections
                  .filter(({ group }) => group.kind !== 'record')
                  .map(renderSection)}
              </div>
            ) : null}
            {!showGroups && visible.length > 0 ? (
              <SortableItems
                listId={list.id}
                items={visible}
                allIds={rendered.map((item) => item.id)}
                people={people}
                canWrite={canWrite}
                onTick={props.onTick}
                onReorder={props.onReorder}
                onEditItem={props.onEditItem}
                onMoveItem={moves.open}
                onDeleteItem={props.onDeleteItem}
                onAssign={props.onAssign}
              />
            ) : null}
          </>
        )}
        {addingGroup && canWrite ? (
          <AddGroupDialog
            tripId={props.tripId}
            listId={list.id}
            takenNames={[
              ...management.categories.map((category) => category.name),
              ...headings,
            ]}
            onOpenChange={setAddingGroup}
          />
        ) : null}
        {canWrite ? (
          <SaveTemplateDialog
            tripId={props.tripId}
            listId={list.id}
            listName={list.name}
            open={savingTemplate}
            onOpenChange={setSavingTemplate}
            triggerRef={menuButton}
          />
        ) : null}
        {canWrite ? management.dialogs : null}
        {canWrite ? moves.dialog : null}
      </ModulePanel>
    </div>
  )
}

/* --------------------------------------------------------------- sortable */

function SortableItems({
  listId,
  items,
  allIds,
  people,
  canWrite,
  onTick,
  onReorder,
  onEditItem,
  onMoveItem,
  onDeleteItem,
  onAssign,
}: {
  listId: string
  items: ReadonlyArray<RenderedItem>
  /** Every id in the list, including the ones a filter is hiding. */
  allIds: ReadonlyArray<string>
  people: ReadonlyArray<PersonOption>
  canWrite: boolean
  onTick: (itemIds: ReadonlyArray<string>, isDone: boolean) => Promise<void>
  onReorder: (listId: string, itemIds: ReadonlyArray<string>) => Promise<void>
  onEditItem: (item: ListItemData) => void
  onMoveItem: (item: ListItemData) => void
  onDeleteItem: (item: ListItemData) => void
  onAssign: (item: ListItemData, userId: string) => void
}) {
  // Same reason as the planner board: `@dnd-kit` reads the physical key code, and a
  // synthesised keypress does not have to carry one.
  useKeyboardCodeFallback()

  const sensors = useSensors(
    // 6px of slack, so a tap on the checkbox inside a draggable row stays a tap.
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  const t = useTranslate()
  const ids = items.map((item) => item.id)
  const filtering = ids.length !== allIds.length
  const byId = new Map(items.map((item) => [item.id, item]))

  function nameOf(id: string | number): string {
    return byId.get(String(id))?.name ?? t('modules.lists.dnd.fallbackName')
  }

  function handleDragEnd(event: DragEndEvent): void {
    const { active, over } = event
    if (over === null || active.id === over.id) {
      return
    }
    const from = allIds.indexOf(String(active.id))
    const to = allIds.indexOf(String(over.id))
    if (from === -1 || to === -1) {
      return
    }
    void onReorder(listId, moveItem(allIds, from, to))
  }

  return (
    <DndContext
      // Stable across server and client: see the note in `plan-screen.tsx`.
      id="lists-board"
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      accessibility={{
        announcements: {
          onDragStart: ({ active }) =>
            t('modules.lists.dnd.picked', { name: nameOf(active.id) }),
          onDragOver: () => undefined,
          onDragEnd: ({ active }) =>
            t('modules.lists.dnd.dropped', { name: nameOf(active.id) }),
          onDragCancel: () => t('modules.lists.dnd.cancelled'),
        },
      }}
    >
      <SortableContext items={ids} strategy={verticalListSortingStrategy}>
        <ul>
          {items.map((item) => (
            <SortableItemRow
              key={item.id}
              item={item}
              people={people}
              canWrite={canWrite}
              // Dragging while a filter hides rows would reorder against a list
              // the traveller cannot see, so the handles step aside instead.
              draggable={canWrite && !filtering}
              onTick={(next) => void onTick([item.id], next)}
              onEdit={() => onEditItem(item)}
              onMove={() => onMoveItem(item)}
              onDelete={() => onDeleteItem(item)}
              onAssign={(userId) => onAssign(item, userId)}
            />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  )
}

function SortableItemRow({
  item,
  people,
  canWrite,
  draggable,
  onTick,
  onEdit,
  onMove,
  onDelete,
  onAssign,
}: {
  item: RenderedItem
  people: ReadonlyArray<PersonOption>
  canWrite: boolean
  draggable: boolean
  onTick: (next: boolean) => void
  onEdit: () => void
  onMove: () => void
  onDelete: () => void
  onAssign: (userId: string) => void
}) {
  const t = useTranslate()
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id, disabled: !draggable })

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        'relative bg-surface',
        ROW_DIVIDER,
        isDragging && 'z-dropdown shadow-elevated',
      )}
    >
      <ItemRow
        item={item}
        people={people}
        canWrite={canWrite}
        dragging={isDragging}
        handle={
          draggable ? (
            <button
              ref={setActivatorNodeRef}
              type="button"
              aria-label={t('modules.lists.dnd.reorder', { name: item.name })}
              // Always visible, quietly: a handle that only appears on hover
              // cannot be found on a touch screen, where there is no hover.
              className={cn(
                'grid size-6 shrink-0 cursor-grab touch-none place-items-center rounded-sm text-ink-4 focus-ring',
                'opacity-45 transition-opacity duration-fast ease-out-quint',
                'group-hover/row:opacity-100 hover:text-ink-2 focus-visible:opacity-100',
                isDragging && 'cursor-grabbing opacity-100',
              )}
              {...attributes}
              {...listeners}
            >
              <GripVertical aria-hidden className="size-4" />
            </button>
          ) : undefined
        }
        onTick={onTick}
        onEdit={onEdit}
        onMove={onMove}
        onDelete={onDelete}
        onAssign={onAssign}
      />
    </li>
  )
}
