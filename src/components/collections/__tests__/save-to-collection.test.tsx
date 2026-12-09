import '#/components/ui/__tests__/test-env'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactNode } from 'react'
import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Modules from '#/lib/i18n/messages/en/modules'
import Trips from '#/lib/i18n/messages/en/trips'
import Ui from '#/lib/i18n/messages/en/ui'
import { SaveToCollection, SaveToCollectionPanel } from '../save-to-collection'

const messages = {
  ...namespaceCatalogue('modules', Modules),
  ...namespaceCatalogue('trips', Trips),
  ...namespaceCatalogue('ui', Ui),
}
function wrap(children: ReactNode) {
  return (
    <I18nProvider locale="en" messages={messages}>
      {children}
    </I18nProvider>
  )
}
afterEach(cleanup)

const list = (id: string, alreadyIn = false) => ({
  id,
  name: `List ${id}`,
  colour: null,
  alreadyIn,
})

function mount(
  collections = [list('here', true), list('a'), list('b')],
  save: (
    ids: Array<string>,
  ) => Promise<{ added: number; skipped: number }> = vi.fn(async () => ({
    added: 2,
    skipped: 0,
  })),
) {
  const onAnnounce = vi.fn()
  const onSaved = vi.fn()
  render(
    wrap(
      <SaveToCollection
        collections={collections}
        onSave={save}
        onSaved={onSaved}
        onAnnounce={onAnnounce}
        reread={async () => undefined}
      />,
    ),
  )
  return { user: userEvent.setup(), save, onAnnounce, onSaved }
}

describe('SaveToCollection', () => {
  it('checks the collection that already holds the place and does not let it be changed', async () => {
    const { user } = mount()
    const here = screen.getByRole('checkbox', { name: /List here/ })
    expect(here.getAttribute('aria-checked')).toBe('true')
    expect(here.getAttribute('aria-disabled')).toBe('true')
    await user.click(here)
    expect(here.getAttribute('aria-checked')).toBe('true')
    expect(screen.getByText('Already saved')).toBeTruthy()
  })

  it('saves to the chosen collections and announces the count', async () => {
    const { user, save, onAnnounce, onSaved } = mount()
    const none = screen.getByRole('button', { name: 'Save' })
    expect(none.getAttribute('aria-disabled')).toBe('true')
    await user.click(screen.getByRole('checkbox', { name: /List a/ }))
    await user.click(screen.getByRole('checkbox', { name: /List b/ }))
    await user.click(
      screen.getByRole('button', { name: 'Save to 2 collections' }),
    )
    await waitFor(() => expect(onSaved).toHaveBeenCalled())
    expect(save).toHaveBeenCalledWith(['a', 'b'])
    expect(onAnnounce).toHaveBeenCalledWith('Saved to 2 collections.')
  })

  it('stops at ten and disables the rest with the reason', async () => {
    const lists = Array.from({ length: 12 }, (_, index) => list(`c${index}`))
    const { user } = mount(lists)
    const boxes = screen.getAllByRole('checkbox')
    for (const box of boxes.slice(0, 10)) await user.click(box)
    expect(boxes[10]!.getAttribute('aria-disabled')).toBe('true')
    await user.click(boxes[10]!)
    expect(boxes[10]!.getAttribute('aria-checked')).toBe('false')
    expect(
      screen.getAllByText(
        'A place can be saved to at most 10 collections at once.',
      ).length,
    ).toBeGreaterThan(0)
  })

  it('keeps the choice and says so when the save could not be confirmed', async () => {
    const { user, onSaved } = mount(undefined, async () => {
      throw new Error('dropped')
    })
    await user.click(screen.getByRole('checkbox', { name: /List a/ }))
    await user.click(
      screen.getByRole('button', { name: 'Save to 1 collection' }),
    )
    await screen.findByText(/could not confirm the place was saved/)
    expect(onSaved).not.toHaveBeenCalled()
    expect(
      screen
        .getByRole('checkbox', { name: /List a/ })
        .getAttribute('aria-checked'),
    ).toBe('true')
  })
})

describe('SaveToCollectionPanel', () => {
  it('shows an alert with a retry when the collections do not load', async () => {
    const load = vi
      .fn()
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValue({ collections: [list('a')] })
    render(
      wrap(
        <SaveToCollectionPanel
          load={load}
          onSave={vi.fn()}
          onSaved={vi.fn()}
          onAnnounce={vi.fn()}
          reread={async () => undefined}
        />,
      ),
    )
    await screen.findByText('We could not load your collections.')
    await userEvent
      .setup()
      .click(screen.getByRole('button', { name: 'Try again' }))
    expect(await screen.findByRole('checkbox', { name: /List a/ })).toBeTruthy()
  })
})
