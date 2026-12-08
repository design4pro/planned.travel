/**
 * What a list does to its groups: rename and move (both painted at once), delete, and turning old string headings
 * into groups. It owns where focus lands after each, since the control that started the action is
 * often gone by the time it settles.
 */
import { useEffect, useRef, useState } from 'react'
import { useRouter } from '@tanstack/react-router'

import { toast } from '#/components/ui'
import { useTranslate } from '#/lib/i18n'
import { HEADING_NAME_MAX } from '#/lib/lists/limits'
import {
  adoptListCategoriesFn,
  deleteListCategoryFn,
  renameListCategoryFn,
  reorderListCategoriesFn,
} from '#/server/fns/lists'
import { ConfirmDialog, moveItem, useAction, useOptimistic } from '../shared'
import { GroupNameDialog } from './group-dialog'

import type { ReactNode, RefObject } from 'react'
import type { ListCategoryData, ListData } from './types'

/** The group a dialog is about, and where focus goes if that group is no longer there. */
interface Target {
  readonly categoryId: string
  readonly name: string
  readonly count: number
  /** The other groups, the following ones first. */
  readonly neighbours: ReadonlyArray<string>
}

/** Focus that has to wait for the list to reload. */
type Awaited =
  | { readonly kind: 'removed'; readonly target: Target }
  /** A refused rename: the reload may show that the group was deleted elsewhere. */
  | { readonly kind: 'refused'; readonly target: Target }
  | { readonly kind: 'adopted'; readonly name: string }
  /** A settled move. `order` is what the reload has to show; a refused one names none. */
  | {
      readonly kind: 'moved'
      readonly target: Target
      readonly order: ReadonlyArray<string> | null
    }

export interface GroupManagement {
  /** The list's groups, with a rename or a move that is still in flight already applied. */
  readonly categories: ReadonlyArray<ListCategoryData>
  readonly rename: (categoryId: string) => void
  /** One place up (-1) or down (1). */
  readonly move: (categoryId: string, step: -1 | 1) => void
  readonly remove: (categoryId: string, count: number) => void
  /** Converts every old heading; `first` is the one whose group takes the focus. */
  readonly adopt: (first: string) => void
  readonly adopting: boolean
  readonly dialogs: ReactNode
}

/** The groups in a claimed order; one the claim does not name keeps its place at the end. */
function inOrder(
  categories: ReadonlyArray<ListCategoryData>,
  order: ReadonlyArray<string> | undefined,
): ReadonlyArray<ListCategoryData> {
  if (order === undefined) {
    return categories
  }
  const rank = new Map(order.map((id, index) => [id, index]))
  const at = (id: string) => rank.get(id) ?? order.length
  return [...categories].sort((a, b) => at(a.id) - at(b.id))
}

export function useGroupManagement({
  tripId,
  list,
  otherNames,
  root,
}: {
  tripId: string
  list: ListData
  /** Names on the list that are not groups: its old headings. */
  otherNames: ReadonlyArray<string>
  /** The panel, which holds every heading, menu and "Add a group" this focuses. */
  root: RefObject<HTMLElement | null>
}): GroupManagement {
  const t = useTranslate()
  const router = useRouter()
  const renames = useOptimistic<string>()
  const orders = useOptimistic<ReadonlyArray<string>>()
  const categories = inOrder(list.categories, orders.get(list.id)).map(
    (category) => ({
      ...category,
      name: renames.get(category.id) ?? category.name,
    }),
  )

  const [renaming, setRenaming] = useState<Target | null>(null)
  const [deleting, setDeleting] = useState<Target | null>(null)
  const [awaited, setAwaited] = useState<Awaited | null>(null)
  const handled = useRef<Awaited | null>(null)
  /** Read when a dialog closes, after the state that opened it is already gone. */
  const closing = useRef<{ target: Target; removed: boolean } | null>(null)

  /** A refusal can mean the list changed elsewhere, so it is read again. */
  const revalidate = () => void router.invalidate()
  const renameAction = useAction(renameListCategoryFn, {
    success: t('modules.lists.group.toast.renamed'),
    failure: t('modules.lists.group.toast.renameFailed'),
    fallback: t('modules.lists.group.toast.renameFailedBody'),
    onError: revalidate,
  })
  const removeAction = useAction(deleteListCategoryFn, {
    success: t('modules.lists.group.toast.removed'),
    failure: t('modules.lists.group.toast.removeFailed'),
    fallback: t('modules.lists.group.toast.removeFailedBody'),
    onError: revalidate,
  })
  const reorderAction = useAction(reorderListCategoriesFn, {
    failure: t('modules.lists.group.toast.reorderFailed'),
    fallback: t('modules.lists.group.toast.reorderFailedBody'),
    onError: revalidate,
  })
  const adoptAction = useAction(adoptListCategoriesFn, {
    success: t('modules.lists.group.legacy.done'),
    failure: t('modules.lists.group.legacy.failed'),
    fallback: t('modules.lists.group.legacy.failedBody'),
    onError: revalidate,
  })

  function find(selector: string, id?: string): HTMLElement | undefined {
    return [
      ...(root.current?.querySelectorAll<HTMLElement>(`[${selector}]`) ?? []),
    ].find(
      (element) => id === undefined || element.getAttribute(selector) === id,
    )
  }
  /** The first of these groups still drawn, else the list's "Add a group". */
  function focusHeading(ids: ReadonlyArray<string>): void {
    const heading = ids
      .map((id) => find('data-group-heading', id))
      .find((element) => element !== undefined)
    ;(heading ?? find('data-add-group'))?.focus()
  }
  function focusMenu(target: Target): void {
    const trigger = find('data-group-menu', target.categoryId)?.querySelector(
      'button',
    )
    if (trigger) {
      trigger.focus()
    } else {
      focusHeading(target.neighbours)
    }
  }

  useEffect(() => {
    if (awaited === null || handled.current === awaited) {
      return
    }
    if (awaited.kind === 'moved') {
      const { order, target } = awaited
      if (
        orders.get(list.id) !== undefined ||
        (order !== null &&
          list.categories.map((category) => category.id).join() !==
            order.join())
      ) {
        return
      }
      handled.current = awaited
      // Only focus the redraw dropped: the reader may already be elsewhere.
      if (document.activeElement === document.body) {
        focusMenu(target)
      }
      return
    }
    if (awaited.kind !== 'adopted') {
      const { categoryId, neighbours } = awaited.target
      if (list.categories.some((category) => category.id === categoryId)) {
        return
      }
      handled.current = awaited
      // After a refusal the reader may already be elsewhere; only lost focus is placed.
      if (
        awaited.kind === 'removed' ||
        document.activeElement === document.body
      ) {
        focusHeading(neighbours)
      }
      return
    }
    const group = list.categories.find(
      (category) => category.name === awaited.name,
    )
    if (group === undefined) {
      return
    }
    handled.current = awaited
    // A filter can hide the group, so the others stand in for it.
    focusHeading([group.id, ...list.categories.map((category) => category.id)])
  })

  function targetOf(categoryId: string, count: number): Target | null {
    const index = categories.findIndex((category) => category.id === categoryId)
    const group = categories[index]
    if (group === undefined) {
      return null
    }
    return {
      categoryId,
      name: group.name,
      count,
      neighbours: [
        ...categories.slice(index + 1),
        ...categories.slice(0, index).reverse(),
      ].map((category) => category.id),
    }
  }

  async function confirmDelete(target: Target): Promise<void> {
    const result = await removeAction.run({
      data: { tripId, categoryId: target.categoryId },
    })
    if (result !== null) {
      closing.current = { target, removed: true }
      setAwaited({ kind: 'removed', target })
      setDeleting(null)
    }
  }

  function closeDialog(event: Event): void {
    event.preventDefault()
    const closed = closing.current
    // A deleted group's focus waits for the reload, above.
    if (closed !== null && !closed.removed) {
      focusMenu(closed.target)
    }
  }

  const dialogs = (
    <>
      {renaming === null ? null : (
        <GroupNameDialog
          title={t('modules.lists.group.dialog.renameTitle')}
          submitLabel={t('modules.lists.group.dialog.save')}
          initialName={renaming.name}
          takenNames={[
            ...categories
              .filter((category) => category.id !== renaming.categoryId)
              .map((category) => category.name),
            ...otherNames,
          ]}
          onOpenChange={(open) => {
            if (!open) {
              setRenaming(null)
            }
          }}
          onCloseAutoFocus={closeDialog}
          onSubmit={(name) => {
            const target = renaming
            const { categoryId } = target
            setRenaming(null)
            void renames.claim([[categoryId, name]], async () => {
              const result = await renameAction.run({
                data: { tripId, categoryId, name },
              })
              if (result === null) {
                setAwaited({ kind: 'refused', target })
              }
              return result
            })
          }}
        />
      )}
      <ConfirmDialog
        request={
          deleting === null
            ? null
            : {
                title: t('modules.lists.group.remove.title', {
                  name: deleting.name,
                }),
                description:
                  deleting.count === 0
                    ? t('modules.lists.group.remove.bodyEmpty')
                    : t('modules.lists.group.remove.body', {
                        count: deleting.count,
                      }),
                confirmLabel: t('modules.lists.group.remove.confirm'),
                onConfirm: () => confirmDelete(deleting),
              }
        }
        pending={removeAction.pending}
        onCloseAutoFocus={closeDialog}
        onOpenChange={(open) => {
          if (!open) {
            setDeleting(null)
          }
        }}
      />
    </>
  )

  return {
    categories,
    move: (categoryId, step) => {
      const target = targetOf(categoryId, 0)
      const ids = categories.map((category) => category.id)
      const from = ids.indexOf(categoryId)
      const to = from + step
      if (target === null || to < 0 || to >= ids.length) {
        return
      }
      const order = moveItem(ids, from, to)
      void orders.claim([[list.id, order]], async () => {
        const result = await reorderAction.run({
          data: { tripId, listId: list.id, categoryIds: order },
        })
        if (result !== null) {
          toast.success(
            t('modules.lists.group.toast.moved', {
              name: target.name,
              position: to + 1,
              total: order.length,
            }),
          )
        }
        setAwaited({
          kind: 'moved',
          target,
          order: result === null ? null : order,
        })
      })
    },
    rename: (categoryId) => {
      const target = targetOf(categoryId, 0)
      if (target !== null) {
        closing.current = { target, removed: false }
        setRenaming(target)
      }
    },
    remove: (categoryId, count) => {
      const target = targetOf(categoryId, count)
      if (target !== null) {
        closing.current = { target, removed: false }
        setDeleting(target)
      }
    },
    adopt: (first) => {
      if (adoptAction.pending) {
        return
      }
      void adoptAction
        .run({ data: { tripId, listId: list.id } })
        .then((result) => {
          if (result !== null) {
            setAwaited({
              kind: 'adopted',
              name: first.slice(0, HEADING_NAME_MAX),
            })
          }
        })
    },
    adopting: adoptAction.pending,
    dialogs,
  }
}
