import '#/components/ui/__tests__/test-env'

import * as React from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'

import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Journal from '#/lib/i18n/messages/en/journal'
import { EntryOrder } from '../entry-order'

afterEach(cleanup)

/** The story as the server leaves it: a move changes the position it hands back. */
function Story({
  start,
  onMove,
}: {
  start: number
  onMove?: () => Promise<never>
}) {
  const [position, setPosition] = React.useState(start)
  return (
    <EntryOrder
      name="Tram 28"
      position={position}
      count={3}
      onMove={
        onMove ??
        (async (direction) => {
          const next = position + (direction === 'up' ? -1 : 1)
          // The list is redrawn around the button, which costs it focus.
          ;(document.activeElement as HTMLElement).blur()
          setPosition(next)
          return { position: next, count: 3 }
        })
      }
    />
  )
}

const show = (props: React.ComponentProps<typeof Story>) =>
  render(
    <I18nProvider locale="en" messages={namespaceCatalogue('journal', Journal)}>
      <Story {...props} />
    </I18nProvider>,
  )

const up = () => screen.getByRole('button', { name: 'Move Tram 28 up' })
const down = () => screen.getByRole('button', { name: 'Move Tram 28 down' })

describe('EntryOrder', () => {
  it('announces where the entry landed and keeps focus on the control', async () => {
    show({ start: 3 })
    up().focus()

    fireEvent.click(up())

    await vi.waitFor(() =>
      expect(screen.getByRole('status').textContent).toBe(
        'Tram 28 is now number 2 of 3 on this day.',
      ),
    )
    expect(document.activeElement).toBe(up())
  })

  it('keeps the control at an end focusable but inert', () => {
    const onMove = vi.fn()
    show({ start: 1, onMove })

    expect(up().getAttribute('aria-disabled')).toBe('true')
    expect(up().hasAttribute('disabled')).toBe(false)
    expect(down().getAttribute('aria-disabled')).toBeNull()
    fireEvent.click(up())
    expect(onMove).not.toHaveBeenCalled()
  })

  it('sends one move at a time', () => {
    const onMove = vi.fn(() => new Promise<never>(() => {}))
    show({ start: 2, onMove })

    fireEvent.click(down())
    fireEvent.click(down())

    expect(onMove).toHaveBeenCalledTimes(1)
  })

  it('says when a move failed', async () => {
    show({ start: 2, onMove: () => Promise.reject(new Error('offline')) })

    fireEvent.click(up())

    await vi.waitFor(() =>
      expect(screen.getByRole('alert').textContent).toBe(
        'Tram 28 was not moved. Try again.',
      ),
    )
  })
})
