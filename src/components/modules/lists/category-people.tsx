/**
 * Who a packing group is for: a chip of avatars on the group's header that opens a picker of the
 * trip's members. The selection commits once, when the picker closes (never per toggle), so one
 * save is one write, one notification dispatch and one toast. Escape discards the pending change.
 * Guests are not offered: they are a display name, never a recipient.
 */
import { useId, useRef, useState } from 'react'
import { UserPlus } from 'lucide-react'

import {
  AvatarStack,
  Button,
  Checkbox,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from '#/components/ui'
import { formatList } from '#/lib/format'
import { useLocale, useTranslate } from '#/lib/i18n'
import { setCategoryAssigneesFn } from '#/server/fns/lists'
import { useAction } from '../shared'

import type { PersonOption } from './types'

/** At 360px the chip is a short stack with an overflow count. */
const STACK_MAX = 3

export function CategoryPeople({
  tripId,
  categoryId,
  name,
  members,
  assigneeIds,
  canWrite,
}: {
  tripId: string
  categoryId: string
  name: string
  /** The trip's members: the only people a group can be for. */
  members: ReadonlyArray<PersonOption>
  assigneeIds: ReadonlyArray<string>
  canWrite: boolean
}) {
  const t = useTranslate()
  const locale = useLocale()
  const headingId = useId()
  const [open, setOpen] = useState(false)
  const [pending, setPending] = useState<ReadonlySet<string>>(new Set())
  /** Set by Escape, read by the close that follows it. */
  const discard = useRef(false)

  const save = useAction(setCategoryAssigneesFn, {
    success: t('modules.lists.group.toast.peopleSaved', { name }),
    failure: t('modules.lists.group.toast.peopleFailed'),
    fallback: t('modules.lists.group.toast.peopleFailedBody'),
  })

  // Current members only: a person who has left the trip is never shown.
  const current = members.filter((person) =>
    assigneeIds.includes(person.userId),
  )
  const summary =
    current.length === 0
      ? t('modules.lists.group.peopleNone')
      : formatList(
          current.map((person) => person.name),
          locale,
        )
  const stack = current.map((person) => ({
    id: person.userId,
    name: person.name,
    src: person.image,
  }))

  if (!canWrite) {
    return current.length === 0 ? null : (
      <AvatarStack
        data-part="category-people"
        people={stack}
        max={STACK_MAX}
        size="sm"
      />
    )
  }

  function onOpenChange(next: boolean): void {
    if (next) {
      discard.current = false
      setPending(new Set(current.map((person) => person.userId)))
      setOpen(true)
      return
    }
    setOpen(false)
    if (discard.current) {
      discard.current = false
      return
    }
    const before = new Set(current.map((person) => person.userId))
    const unchanged =
      before.size === pending.size && [...before].every((id) => pending.has(id))
    if (!unchanged) {
      void save.run({ data: { tripId, categoryId, userIds: [...pending] } })
    }
  }

  function toggle(userId: string, checked: boolean): void {
    setPending((now) => {
      const next = new Set(now)
      if (checked) {
        next.add(userId)
      } else {
        next.delete(userId)
      }
      return next
    })
  }

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        <button
          type="button"
          data-part="category-people"
          aria-label={t('modules.lists.group.peopleAria', {
            name,
            people: summary,
          })}
          className="inline-flex min-h-6 min-w-6 shrink-0 items-center justify-center rounded-pill p-0.5 focus-ring"
        >
          {current.length === 0 ? (
            <UserPlus aria-hidden className="size-4 text-ink-3" />
          ) : (
            <AvatarStack people={stack} max={STACK_MAX} size="sm" />
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        padding="sm"
        aria-labelledby={headingId}
        onEscapeKeyDown={() => {
          discard.current = true
        }}
      >
        <p
          id={headingId}
          className="px-1 pb-2 text-micro font-semibold tracking-label text-ink-3 uppercase"
        >
          {t('modules.lists.group.people.title')}
        </p>
        <ul className="flex flex-col">
          {members.map((person) => {
            const rowId = `${headingId}-${person.userId}`
            return (
              <li
                key={person.userId}
                className="flex items-center gap-2 py-1.5"
              >
                <Checkbox
                  id={rowId}
                  checked={pending.has(person.userId)}
                  onCheckedChange={(checked) =>
                    toggle(person.userId, checked === true)
                  }
                />
                <label htmlFor={rowId} className="min-w-0 flex-1 wrap-anywhere">
                  {person.name}
                </label>
              </li>
            )
          })}
        </ul>
        <div className="flex justify-end pt-2">
          <PopoverClose asChild>
            <Button size="sm" variant="subtle" shape="pill">
              {t('modules.lists.group.people.done')}
            </Button>
          </PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  )
}
