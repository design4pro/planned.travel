import { beforeEach, describe, expect, it, vi } from 'vitest'
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Modules from '#/lib/i18n/messages/en/modules'
import Ui from '#/lib/i18n/messages/en/ui'
import { CalendarLive } from '../calendar-live'
import { ConfirmDialog } from '../../shared/controls'

const stubs = vi.hoisted(() => ({
  load: vi.fn(),
  enable: vi.fn(),
  revoke: vi.fn(),
  rotate: vi.fn(),
}))
vi.mock('#/server/fns/calendar', () => ({
  loadCalendarFeedsFn: stubs.load,
  enableCalendarFeedFn: stubs.enable,
  revokeCalendarFeedFn: stubs.revoke,
  rotateCalendarFeedFn: stubs.rotate,
}))
const url = `https://app.example/api/feed/${'A'.repeat(32)}.ics`
const feed = { id: 'feed-1', tripId: 'trip-1', on: true, lastServedAt: null }
function mount() {
  return render(
    <I18nProvider
      locale="en"
      messages={{
        ...namespaceCatalogue('modules', Modules),
        ...namespaceCatalogue('ui', Ui),
      }}
    >
      <CalendarLive tripId="trip-1" />
    </I18nProvider>,
  )
}
beforeEach(() => {
  vi.resetAllMocks()
  stubs.load.mockResolvedValue(null)
  stubs.enable.mockResolvedValue({
    feedId: 'feed-1',
    url,
    webcalUrl: url.replace('https:', 'webcal:'),
    tripTitle: 'Lisbon',
  })
  stubs.revoke.mockResolvedValue({ revoked: true })
})
async function reveal() {
  await userEvent.click(
    screen.getByRole('button', { name: 'Live calendar link' }),
  )
  await userEvent.click(
    await screen.findByRole('button', { name: 'Create a link' }),
  )
  return screen.findByRole('region', { name: 'Link address' })
}
describe('live calendar link', () => {
  it.each([null, new Date()])(
    'confirms rotation only for a fetched secret (%s) and guards the new reveal',
    async (lastServedAt) => {
      stubs.load.mockResolvedValue({ ...feed, lastServedAt })
      stubs.rotate.mockResolvedValue({
        feedId: 'feed-1',
        tripTitle: 'Lisbon',
        url,
        webcalUrl: url.replace('https:', 'webcal:'),
      })
      mount()
      await userEvent.click(
        screen.getByRole('button', { name: 'Live calendar link' }),
      )
      const action = await screen.findByRole('button', {
        name: 'Make a new link',
      })
      await userEvent.click(action)
      if (lastServedAt) {
        const confirm = await screen.findByRole('dialog', {
          name: 'Make a new link?',
        })
        expect(stubs.rotate).not.toHaveBeenCalled()
        await userEvent.click(
          within(confirm).getByRole('button', { name: 'Keep it' }),
        )
        await waitFor(() => expect(document.activeElement).toBe(action))
        await userEvent.click(action)
        await userEvent.click(
          within(
            await screen.findByRole('dialog', { name: 'Make a new link?' }),
          ).getByRole('button', { name: 'Make a new link' }),
        )
      }
      expect(stubs.rotate).toHaveBeenCalledWith({ data: { feedId: 'feed-1' } })
      const region = await screen.findByRole('region', { name: 'Link address' })
      await waitFor(() => expect(document.activeElement).toBe(region))
      await userEvent.click(screen.getByRole('button', { name: 'Done' }))
      expect(
        await screen.findByRole('dialog', {
          name: 'Close without copying the link?',
        }),
      ).toBeTruthy()
    },
  )
  it('reloads the actual state and drops the old reveal after a lost rotation response', async () => {
    stubs.load.mockResolvedValueOnce(null).mockResolvedValue(feed)
    stubs.rotate.mockRejectedValue(new Error('lost response'))
    mount()
    await reveal()
    await userEvent.click(
      screen.getByRole('button', { name: 'Make a new link' }),
    )
    const error = await screen.findByRole('alert')
    expect(stubs.load).toHaveBeenCalledTimes(3)
    expect(screen.queryByText(url)).toBeNull()
    expect(screen.getByRole('button', { name: 'Turn off' })).toBeTruthy()
    await waitFor(() => expect(document.activeElement).toBe(error))
  })
  it('announces a direct rotation while its response is pending', async () => {
    stubs.load.mockResolvedValue(feed)
    let finish: (value: typeof url) => void = () => {}
    stubs.rotate.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = () =>
            resolve({
              feedId: feed.id,
              tripTitle: 'Lisbon',
              url,
              webcalUrl: url.replace('https:', 'webcal:'),
            })
        }),
    )
    mount()
    await userEvent.click(
      screen.getByRole('button', { name: 'Live calendar link' }),
    )
    await userEvent.click(
      await screen.findByRole('button', { name: 'Make a new link' }),
    )
    expect(await screen.findByText('Making a new link…')).toBeTruthy()
    await act(async () => {
      finish(url)
    })
    expect(
      await screen.findByRole('region', { name: 'Link address' }),
    ).toBeTruthy()
  })
  it('keeps a load error when rotation and its recovery reload both fail', async () => {
    stubs.load
      .mockResolvedValueOnce(feed)
      .mockRejectedValue(new Error('offline'))
    stubs.rotate.mockRejectedValue(new Error('lost response'))
    mount()
    await userEvent.click(
      screen.getByRole('button', { name: 'Live calendar link' }),
    )
    await userEvent.click(
      await screen.findByRole('button', { name: 'Make a new link' }),
    )
    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toContain(
      'We couldn’t check this trip’s calendar link. Try again.',
    )
    expect(alert.textContent).not.toContain('The current state is shown below')
  })
  it('warns before enabling, reveals once without secret-bearing anchors, and guards Done until copied', async () => {
    const user = userEvent.setup()
    mount()
    const region = await reveal()
    await waitFor(() => expect(document.activeElement).toBe(region))
    expect(screen.getByText(/Anyone with this link/)).toBeTruthy()
    expect(document.querySelector('a[href*="AAAA"]')).toBeNull()
    expect(region.closest('.sentry-block')).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Done' }))
    expect(
      await screen.findByRole('heading', {
        name: 'Close without copying the link?',
      }),
    ).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Keep open' }))
    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByRole('button', { name: 'Done' }),
      ),
    )
    await user.click(screen.getByRole('button', { name: 'Copy link' }))
    expect(await screen.findByText('Link copied')).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Done' }))
    stubs.load.mockResolvedValue(feed)
    await user.click(screen.getByRole('button', { name: 'Live calendar link' }))
    expect(await screen.findByText('Calendar link is on')).toBeTruthy()
    expect(screen.queryByText(url)).toBeNull()
  })
  it('selects the address after copy failure and preserves the revealed link on window focus', async () => {
    const user = userEvent.setup()
    mount()
    const region = await reveal()
    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValueOnce(
      new Error('refused'),
    )
    await user.click(screen.getByRole('button', { name: 'Copy link' }))
    expect(await screen.findByText(/We couldn’t copy it/)).toBeTruthy()
    await waitFor(() => expect(document.activeElement).toBe(region))
    expect(window.getSelection()?.toString()).toBe(url)
    window.dispatchEvent(new Event('focus'))
    await waitFor(() => expect(stubs.load).toHaveBeenCalledTimes(3))
    expect(screen.getByText(url)).toBeTruthy()
  })
  it('reloads the actual state after a failed enable and keeps revoke available', async () => {
    stubs.enable.mockRejectedValueOnce(new Error('lost response'))
    stubs.load.mockResolvedValueOnce(null).mockResolvedValue(feed)
    mount()
    await userEvent.click(
      screen.getByRole('button', { name: 'Live calendar link' }),
    )
    await userEvent.click(
      await screen.findByRole('button', { name: 'Create a link' }),
    )
    expect(await screen.findByRole('alert')).toBeTruthy()
    expect(await screen.findByRole('button', { name: 'Turn off' })).toBeTruthy()
    expect(document.activeElement).toBe(screen.getByRole('alert'))
  })
  it('ignores a pre-mutation background read that finishes after enabling', async () => {
    let finish: (value: typeof feed | null) => void = () => {
      throw new Error('Read was not started')
    }
    const earlier = new Promise<typeof feed | null>((resolve) => {
      finish = resolve
    })
    stubs.load
      .mockResolvedValueOnce(null)
      .mockImplementationOnce(() => earlier)
      .mockResolvedValue(feed)
    mount()
    await userEvent.click(
      screen.getByRole('button', { name: 'Live calendar link' }),
    )
    await screen.findByRole('button', { name: 'Create a link' })
    act(() => {
      window.dispatchEvent(new Event('focus'))
    })
    await userEvent.click(screen.getByRole('button', { name: 'Create a link' }))
    await screen.findByRole('region', { name: 'Link address' })
    await act(async () => {
      finish(null)
      await earlier
    })
    await userEvent.click(screen.getByRole('button', { name: 'Turn off' }))
    await userEvent.click(
      within(
        screen.getByRole('dialog', { name: 'Turn off this calendar link?' }),
      ).getByRole('button', { name: 'Turn off' }),
    )
    await waitFor(() =>
      expect(stubs.revoke).toHaveBeenCalledWith({ data: { feedId: 'feed-1' } }),
    )
  })

  it('shows the real off state after a revoke succeeds but its response is lost', async () => {
    stubs.load
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce(feed)
      .mockResolvedValue(null)
    stubs.revoke.mockRejectedValueOnce(new Error('lost response'))
    mount()
    await reveal()
    await userEvent.click(screen.getByRole('button', { name: 'Turn off' }))
    await userEvent.click(
      within(
        screen.getByRole('dialog', { name: 'Turn off this calendar link?' }),
      ).getByRole('button', { name: 'Turn off' }),
    )
    await screen.findByRole('alert')
    expect(
      await screen.findByRole('button', { name: 'Create a link' }),
    ).toBeTruthy()
    expect(screen.queryByText(url)).toBeNull()
    await waitFor(() =>
      expect(document.activeElement).toBe(screen.getByRole('alert')),
    )
  })

  it('focuses the error after revocation succeeds but reloading fails', async () => {
    stubs.load
      .mockResolvedValueOnce(feed)
      .mockRejectedValue(new Error('offline'))
    mount()
    await userEvent.click(
      screen.getByRole('button', { name: 'Live calendar link' }),
    )
    await userEvent.click(
      await screen.findByRole('button', { name: 'Turn off' }),
    )
    await userEvent.click(
      within(
        screen.getByRole('dialog', { name: 'Turn off this calendar link?' }),
      ).getByRole('button', { name: 'Turn off' }),
    )
    const error = await screen.findByRole('alert')
    await waitFor(() => expect(document.activeElement).toBe(error))
  })

  it('keeps focus where the user moved it while the close guard is closing', async () => {
    stubs.load.mockResolvedValueOnce(null).mockResolvedValue(feed)
    stubs.rotate.mockResolvedValue({
      feedId: 'feed-1',
      tripTitle: 'Lisbon',
      url,
      webcalUrl: url.replace('https:', 'webcal:'),
    })
    mount()
    await reveal()
    await userEvent.click(
      await screen.findByRole('button', { name: 'Make a new link' }),
    )
    const region = await screen.findByRole('region', { name: 'Link address' })
    await waitFor(() => expect(document.activeElement).toBe(region))
    const turnOff = await screen.findByRole('button', { name: 'Turn off' })
    // Escape asks the close guard while the address holds focus.
    await userEvent.keyboard('{Escape}')
    const guard = await screen.findByRole('dialog', {
      name: 'Close without copying the link?',
    })
    fireEvent.click(within(guard).getByRole('button', { name: 'Keep open' }))
    // The user (or a keyboard driver) moves on before the guard's focus return.
    turnOff.focus()
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 50))
    })
    expect(
      screen.queryByRole('dialog', { name: 'Close without copying the link?' }),
    ).toBeNull()
    expect(document.activeElement).toBe(turnOff)
  })

  it('restores create focus after confirmed revocation', async () => {
    stubs.load.mockResolvedValueOnce(feed).mockResolvedValue(null)
    mount()
    await userEvent.click(
      screen.getByRole('button', { name: 'Live calendar link' }),
    )
    await userEvent.click(
      await screen.findByRole('button', { name: 'Turn off' }),
    )
    const confirm = screen.getAllByRole('button', { name: 'Turn off' }).at(-1)
    if (!confirm) throw new Error('missing confirmation')
    await userEvent.click(confirm)
    await waitFor(() =>
      expect(stubs.revoke).toHaveBeenCalledWith({ data: { feedId: 'feed-1' } }),
    )
    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByRole('button', { name: 'Create a link' }),
      ),
    )
  })
})
it('gives shared confirmations optional action-specific busy, cancel and focus props', async () => {
  const focus = vi.fn()
  render(
    <I18nProvider locale="en" messages={namespaceCatalogue('ui', Ui)}>
      <ConfirmDialog
        request={{
          title: 'Turn off?',
          description: 'Test',
          confirmLabel: 'Turn off',
          onConfirm: vi.fn(),
        }}
        onOpenChange={vi.fn()}
        pending
        busyLabel="Turning off…"
        cancelLabel="Keep open"
        onCloseAutoFocus={focus}
      />
    </I18nProvider>,
  )
  expect(screen.getByRole('button', { name: 'Keep open' })).toBeTruthy()
  expect(screen.getByText('Turning off…')).toBeTruthy()
})

it('uses manual tabs and retains each once-revealed link with its own exposure warning', async () => {
  mount()
  await reveal()
  const tripTab = screen.getByRole('tab', { name: 'This trip' })
  const workspaceTab = screen.getByRole('tab', { name: 'My trips' })
  tripTab.focus()
  await userEvent.keyboard('{ArrowRight}')
  expect(workspaceTab).toBe(document.activeElement)
  expect(tripTab.getAttribute('aria-selected')).toBe('true')
  expect(screen.getByRole('region', { name: 'Link address' }).textContent).toBe(
    url,
  )
  await userEvent.keyboard('{Enter}')
  const enable = await screen.findByRole('button', { name: 'Create a link' })
  const warning = document.getElementById(
    enable.getAttribute('aria-describedby') ?? '',
  )
  expect(warning?.textContent).toContain('50 with the latest start dates')
  expect(screen.getByText(/Rename it if you have more than one/)).toBeTruthy()
  await userEvent.click(enable)
  expect(stubs.enable).toHaveBeenLastCalledWith({
    data: { tripId: 'trip-1', scope: 'workspace' },
  })
  await userEvent.click(tripTab)
  expect(
    await screen.findByRole('region', { name: 'Link address' }),
  ).toHaveProperty('textContent', url)
  await userEvent.click(workspaceTab)
  expect(
    await screen.findByRole('region', { name: 'Link address' }),
  ).toHaveProperty('textContent', url)
  await userEvent.click(screen.getByRole('button', { name: 'Done' }))
  expect(
    await screen.findByRole('dialog', {
      name: 'Close without copying the link?',
    }),
  ).toBeTruthy()
})
