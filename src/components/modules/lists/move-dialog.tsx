/**
 * "Move to…": the list's groups and "No group" as buttons. One activation commits and closes. The
 * row's current group is marked and takes the initial focus; a row under an old heading has none.
 */
import { useRef } from 'react'
import { Check } from 'lucide-react'

import {
  Button,
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '#/components/ui'
import { useTranslate } from '#/lib/i18n'
import { legacyHeadingOf } from './list-utils'

import type { ListCategoryData, ListItemData } from './types'

export function MoveDialog({
  item,
  groups,
  onChoose,
  onOpenChange,
  onCloseAutoFocus,
}: {
  item: ListItemData
  groups: ReadonlyArray<ListCategoryData>
  /** `''` is "No group". Not called for the group the row is already in. */
  onChoose: (categoryId: string) => void
  onOpenChange: (open: boolean) => void
  onCloseAutoFocus: React.ComponentProps<
    typeof DialogContent
  >['onCloseAutoFocus']
}) {
  const t = useTranslate()
  const marked = useRef<HTMLButtonElement>(null)
  const current =
    item.categoryId ?? (legacyHeadingOf(item) === null ? '' : null)

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent
        size="sm"
        aria-describedby={undefined}
        onOpenAutoFocus={(event) => {
          if (marked.current !== null) {
            event.preventDefault()
            marked.current.focus()
          }
        }}
        onCloseAutoFocus={onCloseAutoFocus}
      >
        <DialogHeader>
          <DialogTitle className="wrap-anywhere">
            {t('modules.lists.item.moveTo.title', { name: item.name })}
          </DialogTitle>
        </DialogHeader>
        <DialogBody>
          <ul className="flex flex-col gap-1">
            {[
              ...groups,
              { id: '', name: t('modules.lists.item.field.groupNone') },
            ].map((group) => (
              <li key={group.id}>
                <Button
                  ref={group.id === current ? marked : undefined}
                  type="button"
                  variant="ghost"
                  aria-current={group.id === current ? 'true' : undefined}
                  className="h-auto min-h-11 w-full justify-between py-2 text-start whitespace-normal"
                  onClick={() => {
                    if (group.id !== current) {
                      onChoose(group.id)
                    }
                    onOpenChange(false)
                  }}
                >
                  <span className="min-w-0 flex-1 wrap-anywhere">
                    {group.name}
                  </span>
                  {group.id === current ? (
                    <Check aria-hidden className="size-4 shrink-0" />
                  ) : null}
                </Button>
              </li>
            ))}
          </ul>
        </DialogBody>
      </DialogContent>
    </Dialog>
  )
}
