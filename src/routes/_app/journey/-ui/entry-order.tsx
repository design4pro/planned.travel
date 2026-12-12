import * as React from 'react'
import { ArrowDown, ArrowUp } from 'lucide-react'

import { IconButton } from '#/components/ui'
import { useLocale, useTranslate } from '#/lib/i18n'
import { formatNumber } from '../../-lib/format'

import type { EntryPosition } from '#/server/repos/journey'

type Direction = 'up' | 'down'

/**
 * The up and down controls of an entry that shares its day. A control with nowhere to go stays
 * focusable, so a keyboard user who reaches an end is not dropped out of the list.
 */
export function EntryOrder({
  name,
  position,
  count,
  onMove,
}: {
  name: string
  position: number
  count: number
  onMove: (direction: Direction) => Promise<EntryPosition>
}) {
  const t = useTranslate()
  const locale = useLocale()
  const [announcement, setAnnouncement] = React.useState('')
  const [failed, setFailed] = React.useState(false)
  const busy = React.useRef(false)
  const pressed = React.useRef<Direction | null>(null)
  const buttons = React.useRef<Record<Direction, HTMLButtonElement | null>>({
    up: null,
    down: null,
  })

  // Reordering moves this card in the list, and a moved element loses focus.
  React.useLayoutEffect(() => {
    const direction = pressed.current
    if (direction === null) return
    pressed.current = null
    const focused = document.activeElement
    if (focused === null || focused === document.body) {
      buttons.current[direction]?.focus()
    }
  }, [position])

  async function move(direction: Direction) {
    if (busy.current) return
    busy.current = true
    pressed.current = direction
    setFailed(false)
    try {
      const landed = await onMove(direction)
      setAnnouncement(
        t('journal.entry.move.done', {
          name,
          position: formatNumber(landed.position, locale),
          total: formatNumber(landed.count, locale),
        }),
      )
    } catch {
      pressed.current = null
      setFailed(true)
    } finally {
      busy.current = false
    }
  }

  const control = (direction: Direction, atEnd: boolean) => (
    <IconButton
      ref={(node) => {
        buttons.current[direction] = node
      }}
      size="sm"
      icon={direction === 'up' ? <ArrowUp /> : <ArrowDown />}
      label={t(`journal.entry.move.${direction}`, { name })}
      aria-disabled={atEnd || undefined}
      className="aria-disabled:opacity-45"
      onClick={() => {
        if (!atEnd) void move(direction)
      }}
    />
  )

  return (
    <>
      {control('up', position <= 1)}
      {control('down', position >= count)}
      <span role="status" className="sr-only">
        {announcement}
      </span>
      {failed ? (
        <span role="alert" className="self-center text-caption text-danger">
          {t('journal.entry.move.failed', { name })}
        </span>
      ) : null}
    </>
  )
}
