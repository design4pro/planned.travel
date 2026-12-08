/**
 * The board's one in-group composer. Only one is open at a time, and a composer holding typed text
 * is never closed by another group's "+": focus goes to its field and the text stays. The group
 * that takes the focus is unfolded first.
 */
import { useCallback, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

import { foldedGroups } from './use-group-fold'

import type { RefObject } from 'react'

export interface GroupComposer {
  /** The group whose composer is open. */
  readonly openId: string | null
  /** The open composer's field, while it is drawn. */
  readonly input: RefObject<HTMLInputElement | null>
  readonly open: (categoryId: string) => void
  readonly close: (categoryId: string) => void
  /** True once after `open`, so a composer drawn again for another reason takes no focus. */
  readonly takeFocus: (categoryId: string) => boolean
  readonly draft: (categoryId: string) => string
  readonly setDraft: (categoryId: string, value: string) => void
  /** Empties the field after an add, unless more was typed while it ran. */
  readonly clear: (categoryId: string, added: string) => void
}

export function useGroupComposer(): GroupComposer {
  const [openId, setOpenId] = useState<string | null>(null)
  // Kept here, not in the composer: a view that stops drawing the group must not lose the text.
  const [drafts, setDrafts] = useState<Readonly<Record<string, string>>>({})
  const input = useRef<HTMLInputElement>(null)
  const focusing = useRef<string | null>(null)

  const takeFocus = useCallback((categoryId: string) => {
    const wanted = focusing.current === categoryId
    if (wanted) {
      focusing.current = null
    }
    return wanted
  }, [])

  const setDraft = (categoryId: string, value: string) =>
    setDrafts((current) => ({ ...current, [categoryId]: value }))

  return {
    openId,
    input,
    open: (categoryId) => {
      const field = input.current
      if (
        field !== null &&
        openId !== null &&
        (openId === categoryId || field.value.trim())
      ) {
        // A folded group's field cannot take focus until it is drawn open.
        flushSync(() => foldedGroups.write(openId, false))
        field.focus()
        return
      }
      focusing.current = categoryId
      flushSync(() => foldedGroups.write(categoryId, false))
      setOpenId(categoryId)
    },
    close: (categoryId) => {
      setDraft(categoryId, '')
      setOpenId(null)
    },
    takeFocus,
    draft: (categoryId) => drafts[categoryId] ?? '',
    setDraft,
    clear: (categoryId, added) =>
      setDrafts((current) =>
        current[categoryId] === added
          ? { ...current, [categoryId]: '' }
          : current,
      ),
  }
}
