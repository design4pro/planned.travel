/**
 * The lists screen's working surface.
 *
 * Three things make this a tool rather than a rendering of a table:
 *
 * - **Ticking is instant and honest.** A checkbox paints its new state before the
 *   request leaves, through the claim/settle overlay in `../shared/optimistic.ts`,
 *   and the progress bar above it is recomputed from the *rendered* state, so the
 *   two never disagree. A failed write withdraws only its own claim.
 * - **Order is the traveller's.** Rows are draggable with `@dnd-kit`, keyboard
 *   included, and the new order is persisted as `sort_order` on every row.
 * - **Everything has a way in from the keyboard.** The add-item field sits in the
 *   panel foot, every row action is a real menu item, and the drag handle is a
 *   focusable button registered as dnd-kit's activator.
 */

import { useState } from 'react'
import { Backpack, Plus, UserRound, Users } from 'lucide-react'
import { Alert, Button, Chip, EmptyState } from '#/components/ui'
import { useTranslate } from '#/lib/i18n'
import { MAX_ITEMS_PER_LIST } from '#/lib/lists/limits'
import {
  deleteListFn,
  deleteListItemFn,
  reorderListItemsFn,
  resetListFn,
  setListItemsDoneFn,
  updateListItemFn,
} from '#/server/fns/lists'
import { ConfirmDialog, FilterRow, useAction, useOptimistic } from '../shared'
import { ItemDialog, ListDialog, TemplateDialog } from './list-dialogs'
import { isItemPriority, matchesOwner } from './list-utils'
import { ListPanel } from './list-panel'

import type { LucideIcon } from 'lucide-react'
import type { MessageKey } from '#/lib/i18n'
import type { ConfirmRequest } from '../shared'
import type { ListFilter, OwnerFilter } from './list-utils'
import type { ListData, ListItemData, PersonOption } from './types'

/* ------------------------------------------------------------------- board */

export interface ListsBoardProps {
  readonly tripId: string
  readonly lists: ReadonlyArray<ListData>
  readonly people: ReadonlyArray<PersonOption>
  readonly viewerUserId: string
  /**
   * Whether the reader may change the lists (`canWritePlan`, off the lists payload). Required
   * rather than defaulted: a flag that can be forgotten at a call site draws write controls on a
   * trip that refuses them.
   */
  readonly canWrite: boolean
  /** The reason a writer is refused, for the notice: an archived trip says to restore it. */
  readonly archived: boolean
  /**
   * Whether the "new list" dialog is open. Owned by the screen rather than the
   * board, so the module header can hold the primary action where a primary
   * action belongs while the board keeps the form.
   */
  readonly newListOpen: boolean
  readonly onNewListOpenChange: (open: boolean) => void
}

export function ListsBoard({
  tripId,
  lists,
  people,
  viewerUserId,
  canWrite,
  archived,
  newListOpen,
  onNewListOpenChange,
}: ListsBoardProps) {
  const t = useTranslate()

  const [filter, setFilter] = useState<ListFilter>('all')
  const [owner, setOwner] = useState<OwnerFilter>('everyone')
  const [editingList, setEditingList] = useState<ListData | null>(null)
  const [itemDialog, setItemDialog] = useState<{
    readonly listId: string
    readonly item?: ListItemData
    /** Preselected when the dialog is opened from a group. */
    readonly categoryId?: string
  } | null>(null)
  const [templateOpen, setTemplateOpen] = useState(false)
  const [confirm, setConfirm] = useState<ConfirmRequest | null>(null)

  const ticks = useOptimistic<boolean>()
  const orders = useOptimistic<ReadonlyArray<string>>()

  const dialogList = lists.find((list) => list.id === itemDialog?.listId)

  const visibleLists = lists.filter((list) =>
    matchesOwner(list.ownerUserId, viewerUserId, owner),
  )

  const removeList = useAction(deleteListFn, {
    success: t('modules.lists.toast.listRemoved'),
    failure: t('modules.lists.toast.listRemoveFailed'),
    onSuccess: () => setConfirm(null),
  })
  const removeItem = useAction(deleteListItemFn, {
    success: t('modules.lists.toast.itemRemoved'),
    failure: t('modules.lists.toast.itemRemoveFailed'),
    onSuccess: () => setConfirm(null),
  })
  const reset = useAction(resetListFn, {
    success: t('modules.lists.toast.reset'),
    description: t('modules.lists.toast.resetBody'),
    failure: t('modules.lists.toast.resetFailed'),
  })
  const setDone = useAction(setListItemsDoneFn, {
    failure: t('modules.lists.toast.tickFailed'),
    fallback: t('modules.lists.toast.tickFailedBody'),
  })
  const assign = useAction(updateListItemFn, {
    failure: t('modules.lists.toast.assignFailed'),
  })
  const reorder = useAction(reorderListItemsFn, {
    failure: t('modules.lists.toast.orderFailed'),
    fallback: t('modules.lists.toast.orderFailedBody'),
  })

  /** Ticks one row or a whole list, painting the change before it lands. */
  async function tick(
    itemIds: ReadonlyArray<string>,
    isDone: boolean,
  ): Promise<void> {
    if (itemIds.length === 0) {
      return
    }
    await ticks.claim(
      itemIds.map((id) => [id, isDone] as const),
      () => setDone.run({ data: { tripId, itemIds: [...itemIds], isDone } }),
    )
  }

  async function persistOrder(
    listId: string,
    itemIds: ReadonlyArray<string>,
  ): Promise<void> {
    await orders.claim([[listId, itemIds]], () =>
      reorder.run({ data: { tripId, listId, itemIds: [...itemIds] } }),
    )
  }

  function reassign(item: ListItemData, userId: string): void {
    void assign.run({
      data: {
        tripId,
        itemId: item.id,
        name: item.name,
        quantity: item.quantity,
        weightGrams: item.weightGrams ?? 0,
        assignedTo: userId,
        priority: isItemPriority(item.priority) ? item.priority : 'normal',
      },
    })
  }

  return (
    <div className="flex min-w-0 flex-col gap-5">
      {canWrite ? null : (
        <Alert tone="info" size="sm">
          {t(
            archived
              ? 'modules.lists.readOnly.archived'
              : 'modules.lists.readOnly.role',
          )}
        </Alert>
      )}

      <FilterRow>
        <span className="me-1 shrink-0 text-micro font-semibold tracking-label text-ink-4 uppercase">
          {t('modules.lists.show')}
        </span>
        {(
          [
            ['all', 'modules.filter.all'],
            ['open', 'modules.lists.filter.todo'],
            ['done', 'modules.lists.filter.done'],
          ] as ReadonlyArray<readonly [ListFilter, MessageKey]>
        ).map(([value, label]) => (
          <Chip
            key={value}
            selected={filter === value}
            onClick={() => setFilter(value)}
          >
            {t(label)}
          </Chip>
        ))}
        <span aria-hidden className="mx-1 h-5 w-px shrink-0 bg-edge" />
        {(
          [
            ['everyone', 'modules.lists.scope.all', Users],
            ['shared', 'modules.lists.scope.shared', Users],
            ['mine', 'modules.lists.scope.mine', UserRound],
          ] as ReadonlyArray<readonly [OwnerFilter, MessageKey, LucideIcon]>
        ).map(([value, label, Icon]) => (
          <Chip
            key={value}
            selected={owner === value}
            icon={<Icon aria-hidden />}
            onClick={() => setOwner(value)}
          >
            {t(label)}
          </Chip>
        ))}
        {canWrite ? (
          <Button
            variant="secondary"
            size="sm"
            shape="pill"
            className="ms-auto"
            onClick={() => setTemplateOpen(true)}
          >
            <Plus aria-hidden />
            {t('modules.lists.template.from')}
          </Button>
        ) : null}
      </FilterRow>

      {visibleLists.length === 0 ? (
        <EmptyState
          variant="dashed"
          size="lg"
          tone="brand"
          icon={<Backpack />}
          title={
            owner === 'mine'
              ? t('modules.lists.empty.mine.title')
              : t('modules.lists.empty.shared.title')
          }
          description={
            owner === 'mine'
              ? t('modules.lists.empty.mine.body')
              : t('modules.lists.empty.shared.body')
          }
          action={
            canWrite ? (
              <Button
                variant="primary"
                shape="pill"
                onClick={() => onNewListOpenChange(true)}
              >
                <Plus aria-hidden strokeWidth={2.5} />
                {t('modules.lists.action.new')}
              </Button>
            ) : undefined
          }
        />
      ) : (
        <ul className="grid min-w-0 gap-4 xl:grid-cols-2">
          {visibleLists.map((list) => (
            <li
              key={list.id}
              className="min-w-0 only:xl:col-span-2 only:xl:mx-auto only:xl:w-full only:xl:max-w-4xl"
            >
              <ListPanel
                tripId={tripId}
                list={list}
                people={people}
                canWrite={canWrite}
                filter={filter}
                orderOverride={orders.get(list.id)}
                tickOverride={ticks.get}
                onTick={tick}
                onReorder={persistOrder}
                onEditList={() => setEditingList(list)}
                onEditItem={(item) => setItemDialog({ listId: list.id, item })}
                onAddItem={(categoryId) =>
                  setItemDialog({ listId: list.id, categoryId })
                }
                onAssign={reassign}
                onResetList={() => {
                  void reset.run({ data: { tripId, listId: list.id } })
                }}
                onDeleteList={() =>
                  setConfirm({
                    title: t('modules.remove.confirmTitle', {
                      name: list.name,
                    }),
                    description: t('modules.lists.remove.listBody', {
                      count: list.items.length,
                    }),
                    confirmLabel: t('modules.lists.remove.list'),
                    onConfirm: () =>
                      removeList.run({ data: { tripId, listId: list.id } }),
                  })
                }
                onDeleteItem={(item) =>
                  setConfirm({
                    title: t('modules.remove.confirmTitle', {
                      name: item.name,
                    }),
                    description: t('modules.lists.remove.itemBody'),
                    confirmLabel: t('modules.lists.remove.item'),
                    onConfirm: () =>
                      removeItem.run({ data: { tripId, itemId: item.id } }),
                  })
                }
              />
            </li>
          ))}
        </ul>
      )}

      {canWrite ? (
        <ListDialog
          tripId={tripId}
          list={editingList ?? undefined}
          people={people}
          open={newListOpen || editingList !== null}
          onOpenChange={(next) => {
            if (!next) {
              setEditingList(null)
              onNewListOpenChange(false)
            }
          }}
        />
      ) : null}

      {itemDialog === null || dialogList === undefined || !canWrite ? null : (
        <ItemDialog
          tripId={tripId}
          listId={itemDialog.listId}
          item={itemDialog.item}
          people={people}
          groups={dialogList.categories}
          initialGroupId={itemDialog.categoryId}
          full={dialogList.items.length >= MAX_ITEMS_PER_LIST}
          open
          onOpenChange={(next) => {
            if (!next) {
              setItemDialog(null)
            }
          }}
        />
      )}

      {canWrite ? (
        <TemplateDialog
          tripId={tripId}
          open={templateOpen}
          onOpenChange={setTemplateOpen}
        />
      ) : null}

      <ConfirmDialog
        request={confirm}
        pending={removeList.pending || removeItem.pending}
        onOpenChange={(next) => {
          if (!next) {
            setConfirm(null)
          }
        }}
      />
    </div>
  )
}

/**
 * The button that opens the "new list" dialog, for the module header. Exported so
 * the route can put the screen's primary action where a primary action belongs.
 */
export function NewListAction({ onClick }: { onClick: () => void }) {
  const t = useTranslate()

  return (
    <Button
      variant="primary"
      size="sm"
      shape="pill"
      icon={<Plus aria-hidden strokeWidth={2.5} />}
      onClick={onClick}
    >
      {t('modules.lists.action.new')}
    </Button>
  )
}
