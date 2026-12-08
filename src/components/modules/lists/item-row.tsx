import {
  Check,
  Circle,
  FolderInput,
  Pencil,
  Trash2,
  UserRound,
} from 'lucide-react'
import {
  Avatar,
  Badge,
  Checkbox,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '#/components/ui'
import { cn } from '#/lib/cn'
import { formatWeight } from '#/lib/format'
import { useLocale, useTranslate } from '#/lib/i18n'
import {
  NOT_SET,
  RowContextMenu,
  RowMenu,
  fromSelectValue,
  toSelectValue,
} from '../shared'

import type { ReactNode } from 'react'
import type { ListItemData, PersonOption, RenderedItem } from './types'

/* ---------------------------------------------------------------- item row */

export const ROW_DIVIDER = 'not-last:border-b not-last:border-edge-faint'

export function ItemRow({
  item,
  people,
  canWrite,
  dragging = false,
  handle,
  onTick,
  onEdit,
  onMove,
  onDelete,
  onAssign,
}: {
  item: RenderedItem
  people: ReadonlyArray<PersonOption>
  canWrite: boolean
  dragging?: boolean
  handle?: ReactNode
  onTick: (next: boolean) => void
  onEdit: () => void
  onMove: () => void
  onDelete: () => void
  onAssign: (userId: string) => void
}) {
  const t = useTranslate()
  const locale = useLocale()
  const actions = [
    {
      label: t('modules.lists.menu.editItem'),
      icon: <Pencil aria-hidden />,
      onSelect: onEdit,
    },
    {
      label: t('modules.lists.item.menu.moveTo'),
      icon: <FolderInput aria-hidden />,
      onSelect: onMove,
    },
    {
      label: t('modules.lists.remove.item'),
      icon: <Trash2 aria-hidden />,
      tone: 'danger' as const,
      separated: true,
      onSelect: onDelete,
    },
  ]

  const row = (
    <div
      className={cn(
        'group/row flex min-w-0 items-center gap-2.5 px-3 py-2 sm:px-5',
        'transition-colors duration-fast ease-out-quint hover:bg-hover',
        dragging && 'bg-surface-2',
      )}
    >
      {handle ? (
        // Holding the handle starts a drag, so the row's long-press menu must not see it.
        <span
          className="contents"
          onPointerDown={(event) => event.stopPropagation()}
          onContextMenu={(event) => {
            event.preventDefault()
            event.stopPropagation()
          }}
        >
          {handle}
        </span>
      ) : (
        <span aria-hidden className="hidden size-6 shrink-0 sm:block" />
      )}

      {canWrite ? (
        <Checkbox
          size="sm"
          checked={item.isDone}
          onCheckedChange={(next) => onTick(next === true)}
          aria-label={t(
            item.isDone
              ? 'modules.lists.action.untickItem'
              : 'modules.lists.action.tickOffItem',
            { name: item.name },
          )}
          className="shrink-0"
        />
      ) : (
        // A read-out, not a disabled control: the reader may not tick, but still sees what is done.
        <span className="grid size-4 shrink-0 place-items-center text-ink-4">
          {item.isDone ? (
            <Check aria-hidden className="size-4" />
          ) : (
            <Circle aria-hidden className="size-3" />
          )}
          <span className="sr-only">
            {t(
              item.isDone
                ? 'modules.lists.filter.done'
                : 'modules.lists.filter.todo',
            )}
          </span>
        </span>
      )}

      <span className="flex min-w-0 flex-1 items-baseline gap-2">
        <span
          className={cn(
            // A reader has no Edit dialog to read a long name in full, so it wraps for them.
            canWrite
              ? 'min-w-0 truncate text-label'
              : 'min-w-0 break-words text-label',
            item.isDone ? 'text-ink-4 line-through' : 'text-ink',
          )}
        >
          {item.name}
        </span>
        {item.quantity > 1 ? (
          <span className="shrink-0 text-caption tabular-nums text-ink-3">
            ×{item.quantity}
          </span>
        ) : null}
      </span>

      {item.weightGrams === null || item.weightGrams === 0 ? null : (
        <span className="hidden shrink-0 text-caption tabular-nums text-ink-4 sm:inline">
          {formatWeight(item.weightGrams * Math.max(item.quantity, 1), locale)}
        </span>
      )}

      {item.priority === 'high' ? (
        <Badge tone="warning" size="sm" className="shrink-0">
          {t('modules.lists.priority.high')}
        </Badge>
      ) : null}

      <AssigneeMenu
        item={item}
        people={people}
        canWrite={canWrite}
        onAssign={onAssign}
      />

      {canWrite ? (
        <span data-item-menu={item.id} className="shrink-0">
          <RowMenu
            label={t('modules.actionsFor', { name: item.name })}
            size="sm"
            items={actions}
          />
        </span>
      ) : null}
    </div>
  )

  return canWrite ? <RowContextMenu items={actions}>{row}</RowContextMenu> : row
}

/** Assignment, as a control rather than a read-out. */
function AssigneeMenu({
  item,
  people,
  canWrite,
  onAssign,
}: {
  item: ListItemData
  people: ReadonlyArray<PersonOption>
  canWrite: boolean
  onAssign: (userId: string) => void
}) {
  const t = useTranslate()

  if (people.length === 0) {
    return null
  }
  const assignee = people.find((person) => person.userId === item.assignedTo)
  // A reader who may not write still sees who the item is for, as a read-out.
  if (!canWrite) {
    return assignee === undefined ? null : (
      <Avatar name={assignee.name} src={assignee.image} size="sm" />
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={
            assignee === undefined
              ? t('modules.lists.item.assignAria', { name: item.name })
              : t('modules.lists.item.reassignAria', {
                  item: item.name,
                  owner: assignee.name,
                })
          }
          className={cn(
            'inline-flex shrink-0 items-center rounded-full p-0.5 focus-ring',
            'transition-colors duration-fast ease-out-quint hover:bg-active',
          )}
        >
          {assignee === undefined ? (
            <span className="grid size-6 place-items-center rounded-full border border-dashed border-edge-strong text-ink-4">
              <UserRound aria-hidden className="size-3" />
            </span>
          ) : (
            <Avatar name={assignee.name} src={assignee.image} size="sm" />
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-48">
        <DropdownMenuLabel>
          {t('modules.lists.item.field.owner')}
        </DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={toSelectValue(item.assignedTo)}
          onValueChange={(next) => onAssign(fromSelectValue(next))}
        >
          <DropdownMenuRadioItem value={NOT_SET}>
            {t('modules.lists.item.owner.nobody')}
          </DropdownMenuRadioItem>
          {people.map((person) => (
            <DropdownMenuRadioItem key={person.userId} value={person.userId}>
              {person.name}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
