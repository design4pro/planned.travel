/**
 * Moving a row between a list's groups: painted at once, withdrawn if the write fails. Focus follows
 * the row, which is drawn anew under its group, to its menu trigger. A row that lands in a folded
 * group cannot take it, so the row now in its old place does.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from '@tanstack/react-router'

import { useTranslate } from '#/lib/i18n'
import { moveItemToCategoryFn } from '#/server/fns/lists'
import { useAction, useOptimistic } from '../shared'
import { MoveDialog } from './move-dialog'

import type { ReactNode, RefObject } from 'react'
import type { ListData, ListItemData } from './types'

export function useItemMoves({
  tripId,
  list,
  root,
}: {
  tripId: string
  list: ListData
  /** The panel that holds the rows' menus. */
  root: RefObject<HTMLElement | null>
}): {
  /** The item with a move that is still in flight applied to it. */
  readonly moved: (item: ListItemData) => ListItemData
  readonly open: (item: ListItemData) => void
  readonly dialog: ReactNode
} {
  const t = useTranslate()
  const router = useRouter()
  /** Item id to group id, `''` for no group. */
  const moves = useOptimistic<string>()
  const [moving, setMoving] = useState<ListItemData | null>(null)
  /** The row being moved, and where it sat among the rows of its group. */
  const opened = useRef<{
    itemId: string
    categoryId: string | null
    siblings: ReadonlyArray<string>
    index: number
  }>({ itemId: '', categoryId: null, siblings: [], index: 0 })
  /** What stood in for a row that was folded away. */
  const standIn = useRef<Element | null>(null)
  /**
   * A settled move whose row may still be redrawn. `categoryId` is where the reload has to show it;
   * a refused move names none, since the row only has to be back.
   */
  const [settled, setSettled] = useState<{
    readonly itemId: string
    readonly categoryId?: string | null
  } | null>(null)
  const restored = useRef<object | null>(null)

  const move = useAction(moveItemToCategoryFn, {
    success: ({ itemId, categoryId }) => {
      const item = list.items.find((row) => row.id === itemId)?.name ?? ''
      const group = list.categories.find((row) => row.id === categoryId)?.name
      return group === undefined
        ? t('modules.lists.item.toast.movedOut', { item })
        : t('modules.lists.item.toast.moved', { item, group })
    },
    failure: t('modules.lists.item.toast.moveFailed'),
    fallback: t('modules.lists.item.toast.moveFailedBody'),
    // The group may have been deleted elsewhere, so the list is read again.
    onError: () => void router.invalidate(),
  })

  function find(selector: string, id: string): HTMLElement | undefined {
    return [
      ...(root.current?.querySelectorAll<HTMLElement>(`[${selector}]`) ?? []),
    ].find((element) => element.getAttribute(selector) === id)
  }
  /** The row's menu trigger, unless the row is gone or folded away. */
  function triggerOf(itemId: string): HTMLButtonElement | null {
    const menu = find('data-item-menu', itemId)
    return menu === undefined || menu.closest('[inert]') !== null
      ? null
      : menu.querySelector('button')
  }

  function focusRow(itemId: string): void {
    const own = triggerOf(itemId)
    if (own !== null) {
      own.focus()
      return
    }
    const { categoryId, siblings, index } = opened.current
    const left = siblings.filter((id) => id !== itemId)
    const neighbour = left[Math.min(index, left.length - 1)]
    // A loose row alone in its place leaves no heading either: the fold that took it in does.
    const foldedInto = find('data-item-menu', itemId)?.closest('[inert]')
    const fallback =
      (neighbour === undefined ? null : triggerOf(neighbour)) ??
      (categoryId === null
        ? foldedInto && find('aria-controls', foldedInto.id)
        : find('data-group-heading', categoryId))
    fallback?.focus()
    standIn.current = fallback ?? null
  }

  useEffect(() => {
    if (
      settled === null ||
      restored.current === settled ||
      moves.get(settled.itemId) !== undefined ||
      (settled.categoryId !== undefined &&
        list.items.find((row) => row.id === settled.itemId)?.categoryId !==
          settled.categoryId)
    ) {
      return
    }
    restored.current = settled
    // Only focus the redraw dropped, or the stand-in of a row that is back where it was: the reader
    // may already be elsewhere.
    if (
      document.activeElement === document.body ||
      (settled.categoryId === undefined &&
        document.activeElement === standIn.current)
    ) {
      focusRow(settled.itemId)
    }
  })

  const { get } = moves
  const moved = useCallback(
    (item: ListItemData): ListItemData => {
      const target = get(item.id)
      if (target === undefined) {
        return item
      }
      const group = list.categories.find((row) => row.id === target)
      return {
        ...item,
        categoryId: group?.id ?? null,
        category: group?.name ?? null,
      }
    },
    [get, list.categories],
  )

  return {
    moved,
    open: (item) => {
      const rows = [
        ...(find('data-item-menu', item.id)
          ?.closest('ul')
          ?.querySelectorAll('[data-item-menu]') ?? []),
      ].map((element) => element.getAttribute('data-item-menu') ?? '')
      opened.current = {
        itemId: item.id,
        categoryId: item.categoryId,
        siblings: rows,
        index: rows.indexOf(item.id),
      }
      standIn.current = null
      setMoving(item)
    },
    dialog:
      moving === null ? null : (
        <MoveDialog
          item={moving}
          groups={list.categories}
          onOpenChange={(next) => {
            if (!next) {
              setMoving(null)
            }
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            focusRow(opened.current.itemId)
          }}
          onChoose={(categoryId) => {
            const itemId = moving.id
            void moves.claim([[itemId, categoryId]], async () => {
              const result = await move.run({
                data: { tripId, itemId, categoryId },
              })
              setSettled(
                result === null
                  ? { itemId }
                  : { itemId, categoryId: categoryId || null },
              )
            })
          }}
        />
      ),
  }
}
