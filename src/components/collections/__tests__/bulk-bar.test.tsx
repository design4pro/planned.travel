import '#/components/ui/__tests__/test-env'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactNode } from 'react'
import { encodePublicFailure } from '#/lib/errors'
import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Modules from '#/lib/i18n/messages/en/modules'
import Trips from '#/lib/i18n/messages/en/trips'
import Ui from '#/lib/i18n/messages/en/ui'
import { BulkBar } from '../bulk-bar'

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

const envelope = () => new Error(encodePublicFailure({ kind: 'unexpected' }))

function mount(overrides: Partial<React.ComponentProps<typeof BulkBar>> = {}) {
  const props: React.ComponentProps<typeof BulkBar> = {
    count: 3,
    canManage: true,
    labels: [{ id: 'l1', name: 'Brunch', colour: '#112233' }],
    setStatus: vi.fn(async () => ({})),
    addLabel: vi.fn(async () => ({ ok: true as const })),
    remove: vi.fn(async () => ({})),
    copy: {
      load: async () => ({ collections: [] }),
      save: async () => ({ added: 0, skipped: 0 }),
      onSaved: vi.fn(),
    },
    onStatusSet: vi.fn(),
    onLabelAdded: vi.fn(),
    onRemoved: vi.fn(),
    onClear: vi.fn(),
    onAnnounce: vi.fn(),
    reread: vi.fn(async () => undefined),
    ...overrides,
  }
  render(wrap(<BulkBar {...props} />))
  return { user: userEvent.setup(), props }
}

describe('BulkBar', () => {
  it('is a named region that states the count', () => {
    mount()
    expect(screen.getByRole('region', { name: 'Selected places' })).toBeTruthy()
    expect(screen.getByText('3 selected')).toBeTruthy()
  })

  it('shows Remove only to someone who may remove', () => {
    mount({ canManage: false })
    expect(screen.queryByRole('button', { name: 'Remove' })).toBeNull()
  })

  it('sets a status and announces it', async () => {
    const { user, props } = mount()
    await user.click(screen.getByRole('button', { name: 'Set status' }))
    await user.click(await screen.findByRole('menuitem', { name: 'Visited' }))
    await waitFor(() =>
      expect(props.onStatusSet).toHaveBeenCalledWith('visited'),
    )
    expect(props.setStatus).toHaveBeenCalledWith('visited')
    expect(props.onAnnounce).toHaveBeenCalledWith('3 places set to Visited.')
  })

  it('offers "No labels yet" when the collection has none', async () => {
    const { user } = mount({ labels: [] })
    await user.click(screen.getByRole('button', { name: 'Add label' }))
    expect(await screen.findByText('No labels yet')).toBeTruthy()
  })

  it('refuses a label for the whole call and says nothing was changed', async () => {
    const { user, props } = mount({
      addLabel: vi.fn(async () => ({ ok: false as const, places: 2 })),
    })
    await user.click(screen.getByRole('button', { name: 'Add label' }))
    await user.click(await screen.findByRole('menuitem', { name: /Brunch/ }))
    expect(
      await screen.findByText(
        '2 places already have the most labels. Nothing was changed.',
      ),
    ).toBeTruthy()
    expect(props.onLabelAdded).not.toHaveBeenCalled()
  })

  it('confirms before removing, naming the count', async () => {
    const { user, props } = mount()
    await user.click(screen.getByRole('button', { name: 'Remove' }))
    expect(props.remove).not.toHaveBeenCalled()
    expect(
      await screen.findByText(
        'Remove 3 places from this collection? This cannot be undone.',
      ),
    ).toBeTruthy()
    await user.click(
      screen.getByRole('button', { name: 'Remove', hidden: false }),
    )
  })

  it('removes after the confirmation and announces it', async () => {
    const { user, props } = mount()
    await user.click(screen.getByRole('button', { name: 'Remove' }))
    const dialog = await screen.findByRole('dialog')
    const confirm = dialog.querySelector<HTMLElement>(
      '[data-part="collection-bulk-remove-confirm"]',
    )!
    await user.click(confirm)
    await waitFor(() => expect(props.onRemoved).toHaveBeenCalled())
    expect(props.onAnnounce).toHaveBeenCalledWith('3 places removed.')
  })

  it('says nothing was changed after a failure the server reported, and retries the whole action', async () => {
    const setStatus = vi
      .fn()
      .mockRejectedValueOnce(envelope())
      .mockResolvedValueOnce({})
    const { user, props } = mount({ setStatus })
    await user.click(screen.getByRole('button', { name: 'Set status' }))
    await user.click(await screen.findByRole('menuitem', { name: 'Planned' }))
    expect(
      await screen.findByText(
        'We could not change the status. Nothing was changed. You can try again.',
      ),
    ).toBeTruthy()
    expect(props.onStatusSet).not.toHaveBeenCalled()
    await user.click(screen.getByRole('button', { name: 'Try again' }))
    await waitFor(() =>
      expect(props.onStatusSet).toHaveBeenCalledWith('planned'),
    )
  })

  it('re-reads and says it could not confirm after a dropped connection', async () => {
    const { user, props } = mount({
      setStatus: vi.fn().mockRejectedValue(new TypeError('Failed to fetch')),
    })
    await user.click(screen.getByRole('button', { name: 'Set status' }))
    await user.click(await screen.findByRole('menuitem', { name: 'Idea' }))
    expect(
      await screen.findByText(
        'We could not confirm the result. Check the collection before trying again.',
      ),
    ).toBeTruthy()
    expect(props.reread).toHaveBeenCalled()
    expect(screen.queryByText(/Nothing was changed/)).toBeNull()
  })

  it('clears the selection on Escape from inside the bar', async () => {
    const { user, props } = mount()
    screen.getByRole('button', { name: 'Clear selection' }).focus()
    await user.keyboard('{Escape}')
    expect(props.onClear).toHaveBeenCalled()
  })

  it('does not clear on Escape while a menu is open', async () => {
    const { user, props } = mount()
    await user.click(screen.getByRole('button', { name: 'Set status' }))
    await screen.findByRole('menuitem', { name: 'Idea' })
    await user.keyboard('{Escape}')
    expect(props.onClear).not.toHaveBeenCalled()
  })
})
