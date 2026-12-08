/**
 * Which groups this reader has folded. It is their own view of a list, so it lives in the browser
 * and is never sent to the server.
 *
 * The server renders every group open. The stored fold is applied in a layout effect, so hydration
 * agrees with the server and the page is not painted open first. Only a reader's own toggle
 * animates.
 */
import { useLayoutEffect, useState } from 'react'

import { defineKeyedPreference } from '#/lib/local-preference'

export const foldedGroups = defineKeyedPreference<boolean>({
  key: 'planned.lists.folded-groups',
  area: 'local',
  fallback: false,
  limit: 500,
  parse: (raw) => (raw === 'true' ? true : raw === 'false' ? false : undefined),
})

export interface GroupFold {
  readonly folded: boolean
  /** The animation a toggle started, until it ends. */
  readonly motion: 'in' | 'out' | null
  readonly toggle: () => void
  readonly settle: () => void
}

const OPEN = { folded: false, motion: null } as const

/** `groupId` is null for rows under no stored group, which cannot be folded. */
export function useGroupFold(groupId: string | null): GroupFold {
  const [state, setState] = useState<Pick<GroupFold, 'folded' | 'motion'>>(OPEN)

  useLayoutEffect(() => {
    if (groupId === null) {
      return
    }
    const apply = () => {
      const folded = foldedGroups.read(groupId)
      setState((current) =>
        current.folded === folded ? current : { folded, motion: null },
      )
    }
    apply()
    return foldedGroups.subscribe(apply)
  }, [groupId])

  return {
    ...state,
    toggle: () => {
      if (groupId === null) {
        return
      }
      const folded = !state.folded
      foldedGroups.write(groupId, folded)
      // After the write, whose notification would otherwise drop the animation.
      setState({ folded, motion: folded ? 'out' : 'in' })
    },
    settle: () => setState(({ folded }) => ({ folded, motion: null })),
  }
}
