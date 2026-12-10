import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { I18nProvider } from '#/lib/i18n'
import auth from '#/lib/i18n/messages/en/auth'
import ui from '#/lib/i18n/messages/en/ui'
import settings from '#/lib/i18n/messages/en/settings'
import shell from '#/lib/i18n/messages/en/shell'
import { MAX_PASSKEYS_PER_USER } from '#/lib/auth/passkey-limit'
import { PasskeyManager } from '../passkey-manager'

import type { Catalogue } from '#/lib/i18n'
import type { PasskeySummary } from '#/lib/auth/client'

const client = vi.hoisted(() => ({
  isPasskeyEnrolmentSupported: vi.fn<() => boolean>(),
  listPasskeys: vi.fn(),
  registerPasskey: vi.fn(),
  renamePasskey: vi.fn(),
  deletePasskey: vi.fn(),
}))

vi.mock('#/lib/auth/client', () => client)

/** The shipped catalogue, namespaced the way the provider expects. */
const EN: Catalogue = Object.fromEntries(
  Object.entries({ settings, auth, ui, shell }).flatMap(
    ([namespace, messages]) =>
      Object.entries(messages).map(([key, message]) => [
        `${namespace}.${key}`,
        message,
      ]),
  ),
)

function passkey(overrides: Partial<PasskeySummary> = {}): PasskeySummary {
  return {
    id: 'pk_1',
    name: null,
    deviceType: 'multiDevice',
    backedUp: false,
    aaguid: null,
    createdAt: '2026-10-12T09:00:00.000Z',
    lastUsedAt: null,
    ...overrides,
  }
}

function failure(status: number, code: string | null = null) {
  return { ok: false as const, failure: { code, status, message: 'English' } }
}

async function mount(): Promise<void> {
  render(
    <I18nProvider locale="en" messages={EN}>
      <PasskeyManager />
    </I18nProvider>,
  )
  await screen.findByRole('heading', { name: 'Your passkeys' })
}

/** The header's button; the empty state draws a second one with the same states. */
function addButton(): HTMLElement {
  return screen.getAllByRole('button', { name: /Add a passkey|Waiting for/ })[0]
}

function renameInput(): HTMLElement {
  return screen.getByRole('textbox', { name: 'Name this passkey' })
}

function renameButton(name: string): HTMLElement {
  return screen.getByRole('button', { name: `Rename ${name}` })
}

function expectDescription(button: HTMLElement, target: HTMLElement): void {
  const id = button.getAttribute('aria-describedby')
  expect(id).toBeTruthy()
  expect(document.getElementById(id ?? '')).toBe(target)
  expect(
    Array.from(document.querySelectorAll('[id]')).filter(
      (node) => node.id === id,
    ),
  ).toHaveLength(1)
}

const FALLBACK = /^Passkey · added /

beforeEach(() => {
  vi.resetAllMocks()
  client.isPasskeyEnrolmentSupported.mockReturnValue(true)
  client.listPasskeys.mockResolvedValue({ ok: true, passkeys: [] })
})

describe('the list', () => {
  it('draws a busy list of skeletons until the request settles', async () => {
    client.listPasskeys.mockReturnValue(new Promise(() => {}))
    await mount()

    expect(screen.getByRole('list').getAttribute('aria-busy')).toBe('true')
    expect(addButton()).toHaveProperty('disabled', true)
  })

  it('has one status region from the first render, empty', async () => {
    await mount()

    expect(screen.getByRole('status').textContent).toBe('')
  })

  it('shows the empty state under an h3 below the list heading', async () => {
    await mount()

    expect(
      await screen.findByRole('heading', { level: 3, name: 'No passkeys yet' }),
    ).toBeTruthy()
    expect(addButton()).toHaveProperty('disabled', false)
  })

  it('renders the fallback name, both badges and a never-used line', async () => {
    client.listPasskeys.mockResolvedValue({
      ok: true,
      passkeys: [passkey({ backedUp: true, deviceType: 'singleDevice' })],
    })
    await mount()

    const row = await screen.findByRole('listitem')
    expect(
      within(row)
        .getByText(/^Passkey · added /)
        .getAttribute('dir'),
    ).toBe('auto')
    expect(within(row).getByText('Synced')).toBeTruthy()
    expect(within(row).getByText('On one device only')).toBeTruthy()
    expect(within(row).getByText('Not used to sign in yet')).toBeTruthy()
  })

  it('shows a neither-badge row for a multi-device credential that is not backed up', async () => {
    client.listPasskeys.mockResolvedValue({
      ok: true,
      passkeys: [passkey({ name: 'Work phone', lastUsedAt: '2026-10-13' })],
    })
    await mount()

    const row = await screen.findByRole('listitem')
    expect(within(row).getByText('Work phone')).toBeTruthy()
    expect(within(row).queryByText('Synced')).toBeNull()
    expect(within(row).queryByText('On one device only')).toBeNull()
    expect(within(row).getByText(/^Last used /)).toBeTruthy()
  })
})

describe('a list that did not load', () => {
  it('names a rate limit and offers Try again, which reloads and moves focus to the heading', async () => {
    client.listPasskeys.mockResolvedValueOnce(failure(429))
    await mount()

    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toContain('Your passkeys did not load')
    expect(alert.textContent).toContain('Too many attempts')

    client.listPasskeys.mockResolvedValueOnce({ ok: true, passkeys: [] })
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }))

    await screen.findByText('No passkeys yet')
    expect(document.activeElement).toBe(
      screen.getByRole('heading', { name: 'Your passkeys' }),
    )
    expect(client.listPasskeys).toHaveBeenCalledTimes(2)
  })

  it('offers Sign in again, not Try again, when the session has ended', async () => {
    client.listPasskeys.mockResolvedValue(failure(401))
    await mount()

    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toContain('Your session has ended')
    expect(
      within(alert).getByRole('button', { name: 'Sign in again' }),
    ).toBeTruthy()
    expectDescription(
      within(alert).getByRole('button', { name: 'Sign in again' }),
      within(alert).getByText(
        'Your session has ended. Sign in again to continue managing your passkeys.',
      ),
    )
    expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull()
  })

  it('gives advice only for any other failure', async () => {
    client.listPasskeys.mockResolvedValue(failure(500))
    await mount()

    expect((await screen.findByRole('alert')).textContent).toContain(
      'Check your connection and try again.',
    )
  })
})

describe('adding a passkey', () => {
  it('prepends the new passkey, announces it and puts focus in its rename input', async () => {
    client.registerPasskey.mockResolvedValue({
      ok: true,
      passkey: passkey({ id: 'pk_new' }),
    })
    await mount()
    await screen.findByText('No passkeys yet')

    await userEvent.click(addButton())

    await waitFor(() =>
      expect(screen.getByRole('status').textContent).toContain('Passkey added'),
    )
    expect(await screen.findAllByRole('listitem')).toHaveLength(1)
    expect(screen.queryByText('No passkeys yet')).toBeNull()
    await waitFor(() => expect(document.activeElement).toBe(renameInput()))
  })

  it('keeps the button focusable but inert with a loading label for the whole ceremony', async () => {
    let finish: (value: unknown) => void = () => {}
    client.registerPasskey.mockReturnValue(
      new Promise((resolve) => {
        finish = resolve
      }),
    )
    await mount()
    await screen.findByText('No passkeys yet')

    await userEvent.click(addButton())

    expect(addButton()).toHaveProperty('disabled', false)
    expect(addButton().getAttribute('aria-disabled')).toBe('true')
    expect(addButton().getAttribute('aria-busy')).toBe('true')
    expect(document.activeElement).toBe(addButton())
    await userEvent.keyboard('{Enter} ')
    expect(addButton().textContent).toContain('Waiting for')
    expect(client.registerPasskey).toHaveBeenCalledTimes(1)

    finish({ ok: false, aborted: true })
    await waitFor(() =>
      expect(addButton().getAttribute('aria-busy')).toBeNull(),
    )
  })

  it('says it quietly when the sheet was dismissed', async () => {
    client.registerPasskey.mockResolvedValue({ ok: false, aborted: true })
    await mount()
    await screen.findByText('No passkeys yet')

    await userEvent.click(addButton())

    const status = screen.getByRole('status')
    await waitFor(() =>
      expect(status.textContent).toContain('No passkey was added'),
    )
    expect(status.classList.contains('text-danger')).toBe(false)
    expect(screen.queryByRole('alert')).toBeNull()
    await waitFor(() => expect(document.activeElement).toBe(addButton()))
  })

  it('gives an already-enrolled device its own sentence', async () => {
    client.registerPasskey.mockResolvedValue({
      ok: false,
      aborted: false,
      alreadyEnrolled: true,
    })
    await mount()
    await screen.findByText('No passkeys yet')

    await userEvent.click(addButton())

    await waitFor(() =>
      expect(screen.getByRole('status').textContent).toContain(
        'This device already has a passkey for your account',
      ),
    )
  })

  it('says it failed, in the danger tone, and never shows the server message', async () => {
    client.registerPasskey.mockResolvedValue({
      ok: false,
      aborted: false,
      alreadyEnrolled: false,
      failure: {
        code: 'PASSKEY_IMPERSONATED',
        status: 403,
        message: 'English',
      },
    })
    await mount()
    await screen.findByText('No passkeys yet')

    await userEvent.click(addButton())

    const status = screen.getByRole('status')
    await waitFor(() =>
      expect(status.textContent).toContain(
        'The passkey was not added. Try again.',
      ),
    )
    expect(status.classList.contains('text-danger')).toBe(true)
    expect(screen.queryByText('English')).toBeNull()
  })

  it('names a rate limit on the add path too', async () => {
    client.registerPasskey.mockResolvedValue({
      ok: false,
      aborted: false,
      alreadyEnrolled: false,
      failure: { code: null, status: 429, message: '' },
    })
    await mount()
    await screen.findByText('No passkeys yet')

    await userEvent.click(addButton())

    await waitFor(() =>
      expect(screen.getByRole('status').textContent).toContain(
        'Too many attempts',
      ),
    )
  })

  it('offers Sign in again, with focus on it, for a session that is not fresh', async () => {
    client.registerPasskey.mockResolvedValue({
      ok: false,
      aborted: false,
      alreadyEnrolled: false,
      failure: { code: 'PASSKEY_SESSION_NOT_FRESH', status: 400, message: '' },
    })
    await mount()
    await screen.findByText('No passkeys yet')

    await userEvent.click(addButton())

    await waitFor(() =>
      expect(screen.getByRole('status').textContent).toContain(
        'For your safety, managing passkeys requires a recent sign-in. Choosing ‘Sign in again’ will sign you out first, then take you to the sign-in page.',
      ),
    )
    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByRole('button', { name: 'Sign in again' }),
      ),
    )
    expectDescription(
      screen.getByRole('button', { name: 'Sign in again' }),
      screen.getByRole('status'),
    )
  })

  it('shows the session-ended sentence, not the stale one, for a 401', async () => {
    client.registerPasskey.mockResolvedValue({
      ok: false,
      aborted: false,
      alreadyEnrolled: false,
      failure: { code: null, status: 401, message: '' },
    })
    await mount()
    await screen.findByText('No passkeys yet')

    await userEvent.click(addButton())

    await waitFor(() =>
      expect(screen.getByRole('status').textContent).toContain(
        'Your session has ended',
      ),
    )
    expect(screen.getByRole('status').textContent).not.toContain(
      'recent sign-in',
    )
    expect(screen.getByRole('button', { name: 'Sign in again' })).toBeTruthy()
  })

  it('draws the same Add button in the empty state', async () => {
    await mount()
    await screen.findByText('No passkeys yet')

    expect(
      screen.getAllByRole('button', { name: 'Add a passkey' }),
    ).toHaveLength(2)
  })

  it('does not add a passkey twice when a reload already returned it', async () => {
    client.listPasskeys.mockResolvedValueOnce({
      ok: true,
      passkeys: [passkey({ id: 'pk_new' })],
    })
    client.registerPasskey.mockResolvedValue({
      ok: true,
      passkey: passkey({ id: 'pk_new' }),
    })
    await mount()
    await screen.findAllByRole('listitem')

    await userEvent.click(addButton())

    await waitFor(() =>
      expect(screen.getByRole('status').textContent).toContain('Passkey added'),
    )
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
  })

  it('reads a list that never loaded again once a passkey was added', async () => {
    client.listPasskeys.mockResolvedValueOnce(failure(500))
    client.registerPasskey.mockResolvedValue({
      ok: true,
      passkey: passkey({ id: 'pk_new' }),
    })
    await mount()
    await screen.findByRole('alert')
    client.listPasskeys.mockResolvedValue({
      ok: true,
      passkeys: [passkey({ id: 'pk_new' })],
    })

    await userEvent.click(addButton())

    expect(await screen.findAllByRole('listitem')).toHaveLength(1)
    expect(screen.queryByRole('alert')).toBeNull()
  })

  it('reads the list again after a failure that may have left a row behind', async () => {
    client.registerPasskey.mockResolvedValue({
      ok: false,
      aborted: false,
      alreadyEnrolled: false,
      failure: { code: null, status: 0, message: '' },
    })
    await mount()
    await screen.findByText('No passkeys yet')
    client.listPasskeys.mockResolvedValue({
      ok: true,
      passkeys: [passkey({ id: 'pk_written' })],
    })

    await userEvent.click(addButton())

    expect(await screen.findAllByRole('listitem')).toHaveLength(1)
    expect(client.listPasskeys).toHaveBeenCalledTimes(2)
  })

  it('does not read the list again when the sheet was only dismissed', async () => {
    client.registerPasskey.mockResolvedValue({ ok: false, aborted: true })
    await mount()
    await screen.findByText('No passkeys yet')

    await userEvent.click(addButton())

    await waitFor(() => expect(addButton()).toHaveProperty('disabled', false))
    expect(client.listPasskeys).toHaveBeenCalledTimes(1)
  })

  it('announces a limit refusal in the status region, which the standing line does not do', async () => {
    client.registerPasskey.mockResolvedValue({
      ok: false,
      aborted: false,
      alreadyEnrolled: false,
      failure: { code: 'PASSKEY_LIMIT_REACHED', status: 400, message: '' },
    })
    await mount()
    await screen.findByText('No passkeys yet')

    await userEvent.click(addButton())

    await waitFor(() =>
      expect(screen.getByRole('status').textContent).toContain(
        `You have reached the limit of ${MAX_PASSKEYS_PER_USER} passkeys`,
      ),
    )
  })

  it('waits for successful sign-out before navigating back to sign-in', async () => {
    client.listPasskeys.mockResolvedValue(failure(401))
    let finish: (response: Response) => void = () => {}
    const fetchMock = vi.fn().mockReturnValue(
      new Promise<Response>((resolve) => {
        finish = resolve
      }),
    )
    const assign = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    vi.stubGlobal('location', { ...window.location, assign })
    try {
      await mount()
      const button = await screen.findByRole('button', {
        name: 'Sign in again',
      })
      await userEvent.click(button)
      expect(fetchMock).toHaveBeenCalledExactlyOnceWith('/api/auth/sign-out', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: '{}',
      })
      expect(assign).not.toHaveBeenCalled()
      expect(button.getAttribute('aria-busy')).toBe('true')
      await userEvent.click(button)
      expect(fetchMock).toHaveBeenCalledTimes(1)
      await act(async () => {
        finish(new Response('{}', { status: 200 }))
      })
      await waitFor(() =>
        expect(assign).toHaveBeenCalledExactlyOnceWith(
          '/login?redirect=%2Fpasskeys',
        ),
      )
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it('keeps Sign in again on screen when signing out fails, and puts focus back on it', async () => {
    client.registerPasskey.mockResolvedValue({
      ok: false,
      aborted: false,
      alreadyEnrolled: false,
      failure: { code: 'PASSKEY_SESSION_NOT_FRESH', status: 400, message: '' },
    })
    const fetchMock = vi.fn().mockRejectedValue(new TypeError('offline'))
    vi.stubGlobal('fetch', fetchMock)
    await mount()
    await screen.findByText('No passkeys yet')
    await userEvent.click(addButton())
    await userEvent.click(
      await screen.findByRole('button', { name: 'Sign in again' }),
    )

    await waitFor(() =>
      expect(screen.getByRole('status').textContent).toContain(
        'Check your connection and try again.',
      ),
    )
    const retry = screen.getByRole('button', { name: 'Sign in again' })
    await waitFor(() => expect(document.activeElement).toBe(retry))
    vi.unstubAllGlobals()
  })

  it('announces a second failed sign-out too, by replacing the text node in the live region', async () => {
    client.registerPasskey.mockResolvedValue({
      ok: false,
      aborted: false,
      alreadyEnrolled: false,
      failure: { code: 'PASSKEY_SESSION_NOT_FRESH', status: 400, message: '' },
    })
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')))
    await mount()
    await screen.findByText('No passkeys yet')
    await userEvent.click(addButton())
    await userEvent.click(
      await screen.findByRole('button', { name: 'Sign in again' }),
    )
    await waitFor(() =>
      expect(screen.getByRole('status').textContent).toContain(
        'Check your connection',
      ),
    )
    const first = screen.getByRole('status').firstElementChild

    await userEvent.click(screen.getByRole('button', { name: 'Sign in again' }))

    await waitFor(() =>
      expect(screen.getByRole('status').firstElementChild).not.toBe(first),
    )
    vi.unstubAllGlobals()
  })

  it('shows one Sign in again when the list failed on an ended session and signing out fails', async () => {
    client.listPasskeys.mockResolvedValue(failure(401))
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')))
    await mount()
    const alert = await screen.findByRole('alert')

    await userEvent.click(
      within(alert).getByRole('button', { name: 'Sign in again' }),
    )

    await waitFor(() =>
      expect(screen.getByRole('status').textContent).toContain(
        'Check your connection',
      ),
    )
    const buttons = screen.getAllByRole('button', { name: 'Sign in again' })
    expect(buttons).toHaveLength(1)
    await waitFor(() => expect(document.activeElement).toBe(buttons[0]))
    vi.unstubAllGlobals()
  })

  it('returns focus to the empty-state button when that is the one pressed', async () => {
    client.registerPasskey.mockResolvedValue({ ok: false, aborted: true })
    await mount()
    await screen.findByText('No passkeys yet')
    const emptyAdd = screen.getAllByRole('button', { name: 'Add a passkey' })[1]

    await userEvent.click(emptyAdd)

    await waitFor(() => expect(document.activeElement).toBe(emptyAdd))
  })

  it('says the passkey was added when the reply was lost but the reloaded list holds the row', async () => {
    client.registerPasskey.mockResolvedValue({
      ok: false,
      aborted: false,
      alreadyEnrolled: false,
      failure: { code: null, status: 0, message: '' },
    })
    await mount()
    await screen.findByText('No passkeys yet')
    client.listPasskeys.mockResolvedValue({
      ok: true,
      passkeys: [passkey({ id: 'pk_written' })],
    })

    await userEvent.click(addButton())

    await waitFor(() =>
      expect(screen.getByRole('status').textContent).toBe('Passkey added'),
    )
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
  })

  describe('when the reply is lost', () => {
    const NOT_ADDED = 'The passkey was not added. Try again.'

    /** Every non-empty text the status region shows, in order, consecutive repeats dropped. */
    function recordStatus(): string[] {
      const spoken: string[] = []
      const region = screen.getByRole('status')
      new MutationObserver(() => {
        const text = region.textContent ?? ''
        if (text !== '' && spoken.at(-1) !== text) spoken.push(text)
      }).observe(region, {
        childList: true,
        characterData: true,
        subtree: true,
      })
      return spoken
    }

    /** Lets the registration answer with a lost reply and holds the reload on a promise. */
    async function mountWithHeldReload(initial: PasskeySummary[] = []) {
      client.registerPasskey.mockResolvedValue({
        ok: false,
        aborted: false,
        alreadyEnrolled: false,
        failure: { code: null, status: 0, message: '' },
      })
      client.listPasskeys.mockResolvedValueOnce({ ok: true, passkeys: initial })
      await mount()
      let settle: (value: unknown) => void = () => {}
      client.listPasskeys.mockReturnValueOnce(
        new Promise((resolve) => {
          settle = resolve
        }),
      )
      const spoken = recordStatus()
      await userEvent.click(addButton())
      return { settle, spoken }
    }

    it('says nothing, keeps the button busy and keeps focus put until the reload settles', async () => {
      const { settle, spoken } = await mountWithHeldReload()
      await waitFor(() => expect(client.listPasskeys).toHaveBeenCalledTimes(2))

      expect(screen.getByRole('status').textContent).toBe('')
      expect(addButton().getAttribute('aria-busy')).toBe('true')
      expect(addButton().getAttribute('aria-disabled')).toBe('true')
      expect(addButton()).toHaveProperty('disabled', false)
      expect(document.activeElement).toBe(addButton())
      await userEvent.keyboard('{Enter}')
      expect(client.registerPasskey).toHaveBeenCalledTimes(1)

      settle({ ok: true, passkeys: [] })
      await waitFor(() =>
        expect(addButton().getAttribute('aria-busy')).toBeNull(),
      )
      expect(spoken).toEqual([NOT_ADDED])
    })

    it('says the passkey was added once, and puts focus in the new row, when the reload holds it', async () => {
      const { settle, spoken } = await mountWithHeldReload()
      await waitFor(() => expect(client.listPasskeys).toHaveBeenCalledTimes(2))

      settle({ ok: true, passkeys: [passkey({ id: 'pk_written' })] })

      await waitFor(() => expect(document.activeElement).toBe(renameInput()))
      expect(screen.getByRole('status').textContent).toBe('Passkey added')
      expect(spoken).toEqual(['Passkey added'])
    })

    it('focuses the new editor when an Add recovery also removes the focused row action', async () => {
      const old = passkey({ id: 'pk_old', name: 'Old phone' })
      const { settle } = await mountWithHeldReload([old])
      await waitFor(() => expect(client.listPasskeys).toHaveBeenCalledTimes(2))
      renameButton('Old phone').focus()

      await act(async () =>
        settle({
          ok: true,
          passkeys: [
            passkey({ id: 'pk_written' }),
            passkey({ id: 'pk_other', name: 'Other phone' }),
          ],
        }),
      )

      expect(screen.getByRole('status').textContent).toBe('Passkey added')
      expect(document.activeElement).toBe(renameInput())
    })

    it('says it was not added once, with focus on Add, when the reload shows no new row', async () => {
      const { settle, spoken } = await mountWithHeldReload([
        passkey({ id: 'pk_old' }),
      ])
      await waitFor(() => expect(client.listPasskeys).toHaveBeenCalledTimes(2))

      settle({ ok: true, passkeys: [passkey({ id: 'pk_old' })] })

      await waitFor(() => expect(document.activeElement).toBe(addButton()))
      expect(addButton().getAttribute('aria-busy')).toBeNull()
      expect(screen.getByRole('status').textContent).toBe(NOT_ADDED)
      expect(spoken).toEqual([NOT_ADDED])
      expect(screen.queryByRole('textbox')).toBeNull()
    })

    it('says it was not added once, with focus on Add, when the reload fails', async () => {
      const { settle, spoken } = await mountWithHeldReload()
      await waitFor(() => expect(client.listPasskeys).toHaveBeenCalledTimes(2))

      settle(failure(500))

      await waitFor(() => expect(document.activeElement).toBe(addButton()))
      expect(screen.getByRole('status').textContent).toBe(NOT_ADDED)
      expect(spoken).toEqual([NOT_ADDED])
    })

    it('says it was not added once when the list never loaded, so the count before is unknown', async () => {
      client.registerPasskey.mockResolvedValue({
        ok: false,
        aborted: false,
        alreadyEnrolled: false,
        failure: { code: null, status: 0, message: '' },
      })
      client.listPasskeys.mockResolvedValueOnce(failure(500))
      await mount()
      const spoken = recordStatus()
      client.listPasskeys.mockResolvedValueOnce({
        ok: true,
        passkeys: [passkey({ id: 'pk_written' })],
      })

      await userEvent.click(
        screen.getByRole('button', { name: 'Add a passkey' }),
      )

      await waitFor(() => expect(spoken).toEqual([NOT_ADDED]))
      expect(document.activeElement).toBe(addButton())
      expect(addButton().getAttribute('aria-busy')).toBeNull()
      expect(screen.queryByRole('textbox')).toBeNull()
    })
  })

  it('keeps the ceiling on screen, tied to the disabled button, and puts focus on the heading', async () => {
    client.registerPasskey.mockResolvedValue({
      ok: false,
      aborted: false,
      alreadyEnrolled: false,
      failure: { code: 'PASSKEY_LIMIT_REACHED', status: 400, message: '' },
    })
    await mount()
    await screen.findByText('No passkeys yet')

    await userEvent.click(addButton())

    // The standing line, plus its announcement in the status region.
    await waitFor(() =>
      expect(document.getElementById('passkey-add-hint')?.textContent).toBe(
        `You have reached the limit of ${MAX_PASSKEYS_PER_USER} passkeys. Remove one to add another.`,
      ),
    )
    const hint = document.getElementById('passkey-add-hint') as HTMLElement
    expect(addButton()).toHaveProperty('disabled', true)
    expect(addButton().getAttribute('aria-describedby')).toBe(hint.id)
    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByRole('heading', { name: 'Your passkeys' }),
      ),
    )
  })

  it('draws the ceiling up front when the list already holds the maximum', async () => {
    client.listPasskeys.mockResolvedValue({
      ok: true,
      passkeys: Array.from({ length: MAX_PASSKEYS_PER_USER }, (_, index) =>
        passkey({ id: `pk_${index}` }),
      ),
    })
    await mount()

    await screen.findAllByRole('listitem')
    expect(addButton()).toHaveProperty('disabled', true)
    expect(screen.getByText(/You have reached the limit of/)).toBeTruthy()
  })
})

describe('a browser without passkeys', () => {
  it('disables the button and explains why, linked to it', async () => {
    client.isPasskeyEnrolmentSupported.mockReturnValue(false)
    await mount()

    const hint = await screen.findByText(
      'This browser cannot create passkeys. Try another browser or device.',
    )
    expect(addButton()).toHaveProperty('disabled', true)
    expect(addButton().getAttribute('aria-describedby')).toBe(hint.id)
  })
})

describe('naming a passkey', () => {
  async function mountWithRows(...rows: Array<PasskeySummary>): Promise<void> {
    client.listPasskeys.mockResolvedValue({ ok: true, passkeys: rows })
    await mount()
    await screen.findAllByRole('listitem')
  }

  function renamed(id: string, name: string) {
    return { ok: true, passkey: passkey({ id, name }) }
  }

  describe('right after adding', () => {
    it('opens the new row in rename mode with a visible label, an empty field and no request', async () => {
      client.registerPasskey.mockResolvedValue({
        ok: true,
        passkey: passkey({ id: 'pk_new' }),
      })
      await mount()
      await screen.findByText('No passkeys yet')

      await userEvent.click(addButton())

      const input = await screen.findByRole('textbox', {
        name: 'Name this passkey',
      })
      expect(screen.getByText('Name this passkey').tagName).toBe('LABEL')
      expect(input.getAttribute('placeholder')).toBe('Name it, like Work phone')
      expect(input.getAttribute('maxlength')).toBe('64')
      expect(input.getAttribute('dir')).toBe('auto')
      expect(input.getAttribute('enterkeyhint')).toBe('done')
      expect((input as HTMLInputElement).value).toBe('')
      await waitFor(() => expect(document.activeElement).toBe(input))
      expect(screen.getByRole('status').textContent).toBe('Passkey added')
      expect(client.renamePasskey).not.toHaveBeenCalled()
    })

    it('sends no name with the ceremony, and nothing when the name is left empty', async () => {
      client.registerPasskey.mockResolvedValue({
        ok: true,
        passkey: passkey({ id: 'pk_new' }),
      })
      await mount()
      await screen.findByText('No passkeys yet')
      await userEvent.click(addButton())
      await screen.findByRole('textbox', { name: 'Name this passkey' })

      await userEvent.keyboard('{Enter}')

      expect(client.registerPasskey).toHaveBeenCalledWith()
      expect(client.renamePasskey).not.toHaveBeenCalled()
      expect(screen.queryByRole('textbox')).toBeNull()
      expect(screen.getByText(FALLBACK)).toBeTruthy()
    })

    it('saves the typed name and shows it', async () => {
      client.registerPasskey.mockResolvedValue({
        ok: true,
        passkey: passkey({ id: 'pk_new' }),
      })
      client.renamePasskey.mockResolvedValue(renamed('pk_new', 'Work phone'))
      await mount()
      await screen.findByText('No passkeys yet')
      await userEvent.click(addButton())
      await screen.findByRole('textbox', { name: 'Name this passkey' })

      await userEvent.keyboard('Work phone{Enter}')

      await screen.findByText('Work phone')
      expect(client.renamePasskey).toHaveBeenCalledWith('pk_new', 'Work phone')
    })

    it('leaves rename mode on a blur with nothing typed, without a request', async () => {
      client.registerPasskey.mockResolvedValue({
        ok: true,
        passkey: passkey({ id: 'pk_new' }),
      })
      await mount()
      await screen.findByText('No passkeys yet')
      await userEvent.click(addButton())
      await screen.findByRole('textbox', { name: 'Name this passkey' })

      await userEvent.click(
        screen.getByRole('heading', { name: 'Your passkeys' }),
      )

      expect(screen.queryByRole('textbox')).toBeNull()
      expect(client.renamePasskey).not.toHaveBeenCalled()
    })
  })

  describe('the Rename control', () => {
    it('is named with the passkey on every row, the fallback included', async () => {
      await mountWithRows(
        passkey({ id: 'pk_1', name: 'Work phone' }),
        passkey({ id: 'pk_2' }),
      )

      expect(renameButton('Work phone')).toBeTruthy()
      expect(
        screen.getByRole('button', { name: /^Rename Passkey · added / }),
      ).toBeTruthy()
    })

    it('opens the field with the current name and moves focus into it', async () => {
      await mountWithRows(passkey({ id: 'pk_1', name: 'Work phone' }))

      await userEvent.click(renameButton('Work phone'))

      expect((renameInput() as HTMLInputElement).value).toBe('Work phone')
      expect(document.activeElement).toBe(renameInput())
    })

    it('opens an unnamed passkey with an empty field, not with the fallback', async () => {
      await mountWithRows(passkey({ id: 'pk_1' }))

      await userEvent.click(
        screen.getByRole('button', { name: /^Rename Passkey · added / }),
      )

      expect((renameInput() as HTMLInputElement).value).toBe('')
    })

    it('takes focus back into the field when pressed again', async () => {
      await mountWithRows(passkey({ id: 'pk_1', name: 'Work phone' }))
      await userEvent.click(renameButton('Work phone'))
      renameButton('Work phone').focus()

      await userEvent.click(renameButton('Work phone'))

      expect(document.activeElement).toBe(renameInput())
    })

    it('keeps one row in rename mode at a time', async () => {
      await mountWithRows(
        passkey({ id: 'pk_1', name: 'Work phone' }),
        passkey({ id: 'pk_2', name: 'Laptop' }),
      )

      await userEvent.click(renameButton('Work phone'))
      await userEvent.click(renameButton('Laptop'))

      expect(screen.getAllByRole('textbox')).toHaveLength(1)
      expect((renameInput() as HTMLInputElement).value).toBe('Laptop')
    })
  })

  describe('committing', () => {
    it('saves a trimmed, changed name on Enter and returns focus to the Rename control', async () => {
      await mountWithRows(passkey({ id: 'pk_1', name: 'Work phone' }))
      client.renamePasskey.mockResolvedValue(renamed('pk_1', 'Laptop'))
      await userEvent.click(renameButton('Work phone'))

      await userEvent.clear(renameInput())
      await userEvent.type(renameInput(), '  Laptop {Enter}')

      await screen.findByText('Laptop')
      expect(client.renamePasskey).toHaveBeenCalledWith('pk_1', 'Laptop')
      expect(screen.queryByRole('textbox')).toBeNull()
      expect(screen.getByRole('status').textContent).toBe('Name saved')
      await waitFor(() =>
        expect(document.activeElement).toBe(renameButton('Laptop')),
      )
    })

    it('keeps the draft when the window loses focus', async () => {
      await mountWithRows(passkey({ id: 'pk_1', name: 'Work phone' }))
      await userEvent.click(renameButton('Work phone'))
      await userEvent.type(renameInput(), '2')
      const focus = vi.spyOn(document, 'hasFocus').mockReturnValue(false)

      try {
        fireEvent.blur(renameInput(), { relatedTarget: null })
        expect(client.renamePasskey).not.toHaveBeenCalled()
        expect((renameInput() as HTMLInputElement).value).toBe('Work phone2')
      } finally {
        focus.mockRestore()
      }
    })

    it('cancels a changed draft when the Cancel button takes focus before activation', async () => {
      await mountWithRows(passkey({ id: 'pk_1', name: 'Work phone' }))
      await userEvent.click(renameButton('Work phone'))
      await userEvent.type(renameInput(), '2')

      const cancel = screen.getByRole('button', { name: 'Cancel' })
      cancel.focus()
      await userEvent.click(cancel)

      expect(client.renamePasskey).not.toHaveBeenCalled()
      expect(screen.queryByRole('textbox')).toBeNull()
      expect(document.activeElement).toBe(renameButton('Work phone'))
    })

    it('submits once from Save and disables both actions while saving', async () => {
      await mountWithRows(passkey({ id: 'pk_1', name: 'Work phone' }))
      let finish: (value: unknown) => void = () => {}
      client.renamePasskey.mockReturnValue(
        new Promise((resolve) => {
          finish = resolve
        }),
      )
      await userEvent.click(renameButton('Work phone'))
      await userEvent.type(renameInput(), '2')
      const save = screen.getByRole('button', { name: 'Save' })
      await userEvent.click(save)

      expect(save.hasAttribute('disabled')).toBe(true)
      expect(
        screen.getByRole('button', { name: 'Cancel' }).hasAttribute('disabled'),
      ).toBe(true)
      expect(client.renamePasskey).toHaveBeenCalledTimes(1)
      expect(client.renamePasskey).toHaveBeenCalledWith('pk_1', 'Work phone2')

      finish(renamed('pk_1', 'Work phone2'))
      await screen.findByText('Work phone2')
      // Focus returns after the row has rendered, not with it.
      await waitFor(() =>
        expect(document.activeElement).toBe(renameButton('Work phone2')),
      )
    })

    it('saves a changed name on a blur and leaves focus where the person moved it', async () => {
      await mountWithRows(passkey({ id: 'pk_1', name: 'Work phone' }))
      client.renamePasskey.mockResolvedValue(renamed('pk_1', 'Laptop'))
      await userEvent.click(renameButton('Work phone'))
      await userEvent.clear(renameInput())
      await userEvent.type(renameInput(), 'Laptop')

      const heading = screen.getByRole('heading', { name: 'Your passkeys' })
      await userEvent.click(heading)

      await screen.findByText('Laptop')
      expect(client.renamePasskey).toHaveBeenCalledWith('pk_1', 'Laptop')
      expect(document.activeElement).toBe(heading)
    })

    it('sends nothing for an unchanged name, on Enter or on a blur', async () => {
      await mountWithRows(passkey({ id: 'pk_1', name: 'Work phone' }))

      await userEvent.click(renameButton('Work phone'))
      await userEvent.keyboard('{Enter}')
      await waitFor(() =>
        expect(document.activeElement).toBe(renameButton('Work phone')),
      )

      await userEvent.click(renameButton('Work phone'))
      await userEvent.click(
        screen.getByRole('heading', { name: 'Your passkeys' }),
      )

      expect(client.renamePasskey).not.toHaveBeenCalled()
      expect(screen.queryByRole('textbox')).toBeNull()
    })

    it('sends nothing for a blank name and keeps an unnamed passkey unnamed', async () => {
      await mountWithRows(passkey({ id: 'pk_1' }))
      await userEvent.click(
        screen.getByRole('button', { name: /^Rename Passkey · added / }),
      )

      await userEvent.type(renameInput(), '   {Enter}')

      expect(client.renamePasskey).not.toHaveBeenCalled()
      expect(screen.getByText(FALLBACK)).toBeTruthy()
    })

    it('reverts on Escape, sends nothing and returns focus to the Rename control', async () => {
      await mountWithRows(passkey({ id: 'pk_1', name: 'Work phone' }))
      await userEvent.click(renameButton('Work phone'))
      await userEvent.type(renameInput(), ' and more')

      await userEvent.keyboard('{Escape}')

      expect(client.renamePasskey).not.toHaveBeenCalled()
      expect(screen.queryByRole('textbox')).toBeNull()
      expect(screen.getByText('Work phone')).toBeTruthy()
      await waitFor(() =>
        expect(document.activeElement).toBe(renameButton('Work phone')),
      )
    })

    it('holds the field read-only and announces the save while it runs, and sends it once', async () => {
      await mountWithRows(passkey({ id: 'pk_1', name: 'Work phone' }))
      let finish: (value: unknown) => void = () => {}
      client.renamePasskey.mockReturnValue(
        new Promise((resolve) => {
          finish = resolve
        }),
      )
      await userEvent.click(renameButton('Work phone'))
      await userEvent.type(renameInput(), '2{Enter}')

      expect(renameInput().getAttribute('readonly')).not.toBeNull()
      expect(renameInput().getAttribute('aria-busy')).toBe('true')
      expect(screen.getByRole('status').textContent).toBe('Saving the name')
      await userEvent.keyboard('{Enter}')
      expect(client.renamePasskey).toHaveBeenCalledTimes(1)

      finish(renamed('pk_1', 'Work phone2'))
      await screen.findByText('Work phone2')
    })
  })

  describe('a save that fails', () => {
    async function failWith(status: number, code: string | null = null) {
      await mountWithRows(passkey({ id: 'pk_1', name: 'Work phone' }))
      client.renamePasskey.mockResolvedValue(failure(status, code))
      await userEvent.click(renameButton('Work phone'))
      await userEvent.type(renameInput(), '2{Enter}')
    }

    it('keeps focus in the input, keeps the typed text and says so inline, never with the server message', async () => {
      await failWith(500)

      await screen.findByText('The name was not saved. Try again.', {
        selector: 'p',
      })
      expect((renameInput() as HTMLInputElement).value).toBe('Work phone2')
      await waitFor(() => expect(document.activeElement).toBe(renameInput()))
      expect(renameInput().getAttribute('aria-describedby') ?? '').toContain(
        '-error',
      )
      expect(screen.queryByText('English')).toBeNull()
      expect(screen.getByText('Work phone', { selector: 'span' })).toBeTruthy()
    })

    it.each([
      [403, 'PASSKEY_IMPERSONATED', 'The name was not saved. Try again.'],
      [
        404,
        'PASSKEY_NOT_FOUND',
        'The name was not saved. Reload the page and check your passkey list.',
      ],
      [
        0,
        null,
        'The save could not be confirmed. Reload the page and check your passkey list.',
      ],
    ] as const)(
      'shows recovery guidance for a %i (%s)',
      async (status, code, guidance) => {
        await failWith(status, code)

        await screen.findByText(guidance, {
          selector: 'p',
        })
      },
    )

    it('names a rate limit', async () => {
      await failWith(429)

      await screen.findByText(/Too many attempts/, { selector: 'p' })
      expect(
        screen.queryByText('The name was not saved. Try again.'),
      ).toBeNull()
    })

    it('offers Sign in again beside the row for an ended session', async () => {
      await failWith(401)

      await screen.findByText(/Your session has ended/, { selector: 'p' })
      const row = screen.getByRole('listitem')
      expect(
        within(row).getByRole('button', { name: 'Sign in again' }),
      ).toBeTruthy()
      expectDescription(
        within(row).getByRole('button', { name: 'Sign in again' }),
        within(row).getByText(/Your session has ended/, { selector: 'p' }),
      )
      expect(document.activeElement).toBe(renameInput())
    })

    it('can be tried again after a failure', async () => {
      await failWith(500)
      await screen.findByText('The name was not saved. Try again.', {
        selector: 'p',
      })
      client.renamePasskey.mockResolvedValue(renamed('pk_1', 'Work phone2'))

      await userEvent.keyboard('{Enter}')

      await screen.findByText('Work phone2')
      expect(client.renamePasskey).toHaveBeenCalledTimes(2)
      expect(client.renamePasskey).toHaveBeenLastCalledWith(
        'pk_1',
        'Work phone2',
      )
    })

    it('announces the failure in the status region, once, without a second Sign in again', async () => {
      await failWith(401)

      await screen.findByText(/Your session has ended/, { selector: 'p' })
      const status = document.querySelector('[data-part="passkey-status"]')
      expect(status?.textContent).toMatch(/Your session has ended/)
      expect(
        screen.getAllByRole('button', { name: 'Sign in again' }),
      ).toHaveLength(1)
    })

    it('keeps Sign in again reachable after the text was edited again, and a blur sends nothing', async () => {
      await failWith(401)
      await screen.findByText(/Your session has ended/, { selector: 'p' })
      await userEvent.type(renameInput(), '3')

      await userEvent.keyboard('{Tab}{Tab}{Tab}')

      expect(document.activeElement).toBe(
        screen.getByRole('button', { name: 'Sign in again' }),
      )
      expect(client.renamePasskey).toHaveBeenCalledTimes(1)
    })

    it('puts focus back on Sign in again when signing out fails', async () => {
      const fetchSpy = vi
        .spyOn(globalThis, 'fetch')
        .mockRejectedValue(new Error('offline'))
      await failWith(401)
      await screen.findByText(/Your session has ended/, { selector: 'p' })

      await userEvent.click(
        screen.getByRole('button', { name: 'Sign in again' }),
      )

      await waitFor(() =>
        expect(document.activeElement).toBe(
          screen.getByRole('button', { name: 'Sign in again' }),
        ),
      )
      fetchSpy.mockRestore()
    })

    it('keeps Sign in again reachable: tabbing to it does not close rename mode', async () => {
      await failWith(401)
      await screen.findByText(/Your session has ended/, { selector: 'p' })

      await userEvent.keyboard('{Tab}{Tab}{Tab}')

      const signIn = screen.getByRole('button', { name: 'Sign in again' })
      expect(document.activeElement).toBe(signIn)
      expect(renameInput()).toBeTruthy()
    })

    it('leaves focus where the person moved it when the save was started by a blur', async () => {
      await mountWithRows(passkey({ id: 'pk_1', name: 'Work phone' }))
      client.renamePasskey.mockResolvedValue(failure(500))
      await userEvent.click(renameButton('Work phone'))
      await userEvent.clear(renameInput())
      await userEvent.type(renameInput(), 'Laptop')
      const heading = screen.getByRole('heading', { name: 'Your passkeys' })

      await userEvent.click(heading)

      await screen.findByText('The name was not saved. Try again.', {
        selector: 'p',
      })
      expect(document.activeElement).toBe(heading)
      expect((renameInput() as HTMLInputElement).value).toBe('Laptop')
    })
  })

  it('does not make the field editable again when Rename is pressed during its save', async () => {
    await mountWithRows(passkey({ id: 'pk_1', name: 'Work phone' }))
    let finish: (value: unknown) => void = () => {}
    client.renamePasskey.mockReturnValue(
      new Promise((resolve) => {
        finish = resolve
      }),
    )
    await userEvent.click(renameButton('Work phone'))
    await userEvent.type(renameInput(), '2')

    await userEvent.click(renameButton('Work phone'))

    expect(renameInput().getAttribute('readonly')).not.toBeNull()
    expect(client.renamePasskey).toHaveBeenCalledTimes(1)

    finish(renamed('pk_1', 'Work phone2'))
    await screen.findByText('Work phone2')
  })

  it('does not commit on the Enter that ends an IME composition', async () => {
    await mountWithRows(passkey({ id: 'pk_1', name: 'Work phone' }))
    await userEvent.click(renameButton('Work phone'))
    await userEvent.type(renameInput(), '2')

    fireEvent.keyDown(renameInput(), { key: 'Enter', isComposing: true })

    expect(client.renamePasskey).not.toHaveBeenCalled()
    expect(renameInput()).toBeTruthy()
  })

  it('does not commit on the WebKit Enter that ends an IME composition (key code 229)', async () => {
    await mountWithRows(passkey({ id: 'pk_1', name: 'Work phone' }))
    await userEvent.click(renameButton('Work phone'))
    await userEvent.type(renameInput(), '2')

    fireEvent.keyDown(renameInput(), { key: 'Enter', keyCode: 229 })

    expect(client.renamePasskey).not.toHaveBeenCalled()
  })

  it('leaves focus where the person put it when a key-started save finishes', async () => {
    await mountWithRows(passkey({ id: 'pk_1', name: 'Work phone' }))
    let finish: (value: unknown) => void = () => {}
    client.renamePasskey.mockReturnValue(
      new Promise((resolve) => {
        finish = resolve
      }),
    )
    await userEvent.click(renameButton('Work phone'))
    await userEvent.type(renameInput(), '2{Enter}')
    const heading = screen.getByRole('heading', { name: 'Your passkeys' })
    heading.focus()

    finish(renamed('pk_1', 'Work phone2'))

    await screen.findByText('Work phone2')
    expect(document.activeElement).toBe(heading)
  })

  it('clears the previous error while a retry runs, so the next failure is announced again', async () => {
    await mountWithRows(passkey({ id: 'pk_1', name: 'Work phone' }))
    client.renamePasskey.mockResolvedValueOnce(failure(500))
    await userEvent.click(renameButton('Work phone'))
    await userEvent.type(renameInput(), '2{Enter}')
    await screen.findByText('The name was not saved. Try again.', {
      selector: 'p',
    })
    let finish: (value: unknown) => void = () => {}
    client.renamePasskey.mockReturnValueOnce(
      new Promise((resolve) => {
        finish = resolve
      }),
    )

    await userEvent.type(renameInput(), '3{Enter}')

    expect(screen.queryByText('The name was not saved. Try again.')).toBeNull()
    finish(failure(500))
    await screen.findByText('The name was not saved. Try again.', {
      selector: 'p',
    })
  })

  it('announces a late failure with the previous row name and keeps the current editor', async () => {
    await mountWithRows(
      passkey({ id: 'pk_1', name: 'Work phone' }),
      passkey({ id: 'pk_2', name: 'Laptop' }),
    )
    let finish: (value: unknown) => void = () => {}
    client.renamePasskey.mockReturnValueOnce(
      new Promise((resolve) => {
        finish = resolve
      }),
    )
    await userEvent.click(renameButton('Work phone'))
    await userEvent.type(renameInput(), '2{Enter}')
    await userEvent.click(renameButton('Laptop'))
    await userEvent.type(renameInput(), '3')

    finish(failure(500))
    await waitFor(() =>
      expect(
        document.querySelector('[data-part="passkey-status"]')?.textContent,
      ).toContain('Work phone: The name was not saved. Try again.'),
    )
    expect((renameInput() as HTMLInputElement).value).toBe('Laptop3')
    expect(document.activeElement).toBe(renameInput())
  })

  it('does not attach an old failure to a reopened editor for the same passkey', async () => {
    await mountWithRows(
      passkey({ id: 'pk_1', name: 'Work phone' }),
      passkey({ id: 'pk_2', name: 'Laptop' }),
    )
    let finish: (value: unknown) => void = () => {}
    client.renamePasskey.mockReturnValueOnce(
      new Promise((resolve) => {
        finish = resolve
      }),
    )
    await userEvent.click(renameButton('Work phone'))
    await userEvent.type(renameInput(), '2{Enter}')
    await userEvent.click(renameButton('Laptop'))
    await userEvent.click(renameButton('Work phone'))
    await userEvent.type(renameInput(), '3')

    finish(failure(0))
    await waitFor(() =>
      expect(
        document.querySelector('[data-part="passkey-status"]')?.textContent,
      ).toContain('Work phone: The save could not be confirmed.'),
    )
    expect(renameInput().getAttribute('aria-invalid')).not.toBe('true')
    expect((renameInput() as HTMLInputElement).value).toBe('Work phone3')
    expect(document.activeElement).toBe(renameInput())
  })

  it('keeps a blank Braille draft without sending it and supports Escape from Cancel', async () => {
    await mountWithRows(passkey({ id: 'pk_1', name: 'Work phone' }))
    await userEvent.click(renameButton('Work phone'))
    await userEvent.clear(renameInput())
    await userEvent.type(renameInput(), '\u2800{Enter}')
    expect(client.renamePasskey).not.toHaveBeenCalled()
    expect(
      screen.getByText('Enter at least one visible character.'),
    ).toBeDefined()
    await userEvent.tab()
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'Cancel' }),
    )
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('textbox')).toBeNull()
    expect(document.activeElement).toBe(renameButton('Work phone'))
  })

  it('does not hand focus to a row that finished saving after another row took rename mode', async () => {
    await mountWithRows(
      passkey({ id: 'pk_1', name: 'Work phone' }),
      passkey({ id: 'pk_2', name: 'Laptop' }),
    )
    let finish: (value: unknown) => void = () => {}
    client.renamePasskey.mockReturnValueOnce(
      new Promise((resolve) => {
        finish = resolve
      }),
    )
    await userEvent.click(renameButton('Work phone'))
    await userEvent.type(renameInput(), '2{Enter}')
    await userEvent.click(renameButton('Laptop'))

    finish(renamed('pk_1', 'Work phone2'))
    await screen.findByText('Work phone2')
    const heading = screen.getByRole('heading', { name: 'Your passkeys' })
    await userEvent.click(heading)

    expect(screen.queryByRole('textbox')).toBeNull()
    expect(document.activeElement).toBe(heading)
  })
})

describe('removing a passkey', () => {
  async function mountWithRows(
    requiresPassword: boolean,
    ...rows: Array<PasskeySummary>
  ): Promise<void> {
    client.listPasskeys.mockResolvedValue({
      ok: true,
      passkeys: rows,
      requiresPassword,
    })
    await mount()
    await screen.findAllByRole('listitem')
  }

  function removeButton(name: string): HTMLElement {
    return screen.getByRole('button', { name: `Remove ${name}` })
  }

  /** The rows behind the dialog: the dialog's own `bdi` repeats the name, so text queries clash. */
  function rowCount(): number {
    return document.querySelectorAll('[data-part="passkey-row"]').length
  }

  function dialog(): HTMLElement {
    return screen.getByRole('dialog')
  }

  function passwordInput(): HTMLElement {
    return within(dialog()).getByLabelText('Password')
  }

  function confirmButton(): HTMLElement {
    return within(dialog()).getByRole('button', {
      name: /Remove passkey|Removing/,
    })
  }

  const WORK = passkey({ id: 'pk_1', name: 'Work phone' })
  const LAPTOP = passkey({ id: 'pk_2', name: 'Laptop' })

  it('keeps removal inert until a concurrent registration settles', async () => {
    let finish: (value: unknown) => void = () => {}
    client.registerPasskey.mockReturnValue(
      new Promise((resolve) => {
        finish = resolve
      }),
    )
    await mountWithRows(false, WORK)

    await userEvent.click(addButton())
    expect(removeButton('Work phone').getAttribute('aria-disabled')).toBe(
      'true',
    )
    await userEvent.click(removeButton('Work phone'))
    expect(screen.queryByRole('dialog')).toBeNull()

    await act(async () =>
      finish({
        ok: true,
        passkey: passkey({ id: 'pk_new', name: 'New phone' }),
      }),
    )
    expect(removeButton('New phone')).toBeTruthy()
    expect(screen.getByRole('status').textContent).toBe('Passkey added')
    await userEvent.click(removeButton('Work phone'))
    expect(dialog()).toBeTruthy()
  })

  it('keeps a surviving rename draft and focus when a background list refresh resolves', async () => {
    let finish: (value: unknown) => void = () => {}
    client.registerPasskey.mockResolvedValue(failure(500))
    await mountWithRows(false, WORK)
    client.listPasskeys.mockReturnValueOnce(
      new Promise((resolve) => {
        finish = resolve
      }),
    )
    await userEvent.click(addButton())
    await userEvent.click(renameButton('Work phone'))
    const editor = renameInput()
    await userEvent.clear(editor)
    await userEvent.type(editor, 'Draft')

    await act(async () =>
      finish({ ok: true, passkeys: [WORK], requiresPassword: false }),
    )

    expect(renameInput()).toBe(editor)
    expect(editor).toHaveProperty('value', 'Draft')
    expect(document.activeElement).toBe(editor)
  })

  it.each(['Rename', 'Remove'])(
    'hands focus from a retired %s action to the heading',
    async (action) => {
      let finish: (value: unknown) => void = () => {}
      client.registerPasskey.mockResolvedValue(failure(500))
      await mountWithRows(false, WORK)
      client.listPasskeys.mockReturnValueOnce(
        new Promise((resolve) => {
          finish = resolve
        }),
      )

      await userEvent.click(addButton())
      screen.getByRole('button', { name: `${action} Work phone` }).focus()
      await act(async () =>
        finish({ ok: true, passkeys: [], requiresPassword: false }),
      )

      expect(document.activeElement).toBe(
        screen.getByRole('heading', { name: 'Your passkeys' }),
      )
    },
  )

  it('retires the saving announcement when a list replacement retires the save', async () => {
    let finishList: (value: unknown) => void = () => {}
    let finishName: (value: unknown) => void = () => {}
    client.registerPasskey.mockResolvedValue(failure(500))
    client.renamePasskey.mockReturnValue(
      new Promise((resolve) => {
        finishName = resolve
      }),
    )
    await mountWithRows(false, WORK)
    client.listPasskeys.mockReturnValueOnce(
      new Promise((resolve) => {
        finishList = resolve
      }),
    )

    await userEvent.click(addButton())
    await userEvent.click(renameButton('Work phone'))
    await userEvent.clear(renameInput())
    await userEvent.type(renameInput(), 'Draft{Enter}')
    expect(screen.getByRole('status').textContent).toBe('Saving the name')

    await act(async () =>
      finishList({ ok: true, passkeys: [WORK], requiresPassword: false }),
    )
    expect(screen.getByRole('status').textContent).toBe('')
    expect(renameInput()).toHaveProperty('value', 'Draft')
    await act(async () =>
      finishName({ ok: true, passkey: { ...WORK, name: 'Draft' } }),
    )
    expect(screen.getByRole('status').textContent).toBe('')
  })

  it.each(['before', 'during'])(
    'reconciles lost enrollment after a rename that settles %s the list read',
    async (when) => {
      let finishAdd: (value: unknown) => void = () => {}
      let finishStaleList: (value: unknown) => void = () => {}
      const renamed = { ...WORK, name: 'Renamed phone' }
      const added = passkey({ id: 'pk_new', name: 'New phone' })
      client.registerPasskey.mockReturnValue(
        new Promise((resolve) => {
          finishAdd = resolve
        }),
      )
      client.renamePasskey.mockResolvedValue({ ok: true, passkey: renamed })
      await mountWithRows(false, WORK)
      if (when === 'during') {
        client.listPasskeys.mockReturnValueOnce(
          new Promise((resolve) => {
            finishStaleList = resolve
          }),
        )
      }
      client.listPasskeys.mockResolvedValueOnce({
        ok: true,
        passkeys: [added, renamed],
        requiresPassword: false,
      })
      await userEvent.click(addButton())
      if (when === 'during') await act(async () => finishAdd(failure(0)))
      await userEvent.click(renameButton('Work phone'))
      await userEvent.clear(renameInput())
      await userEvent.type(renameInput(), 'Renamed phone{Enter}')
      expect(renameButton('Renamed phone')).toBeTruthy()

      if (when === 'during') {
        await act(async () =>
          finishStaleList({
            ok: true,
            passkeys: [WORK],
            requiresPassword: false,
          }),
        )
      } else {
        await act(async () => finishAdd(failure(0)))
      }

      expect(removeButton('New phone')).toBeTruthy()
      expect(renameButton('Renamed phone')).toBeTruthy()
      expect(screen.getByRole('status').textContent).toBe('Passkey added')
    },
  )

  it('ignores a background list snapshot that predates confirmed removal', async () => {
    let finish: (value: unknown) => void = () => {}
    client.registerPasskey.mockResolvedValue(failure(500))
    client.deletePasskey.mockResolvedValue({ ok: true })
    await mountWithRows(false, WORK)
    client.listPasskeys.mockReturnValueOnce(
      new Promise((resolve) => {
        finish = resolve
      }),
    )
    await userEvent.click(addButton())
    await userEvent.click(removeButton('Work phone'))
    await userEvent.click(confirmButton())
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

    await act(async () =>
      finish({ ok: true, passkeys: [WORK], requiresPassword: false }),
    )

    expect(rowCount()).toBe(0)
    expect(screen.getByRole('status').textContent).toBe('Passkey removed')
  })

  it.each([true, false])(
    'refreshes after a lost delete reply, row remains: %s',
    async (remains) => {
      client.deletePasskey.mockResolvedValue(failure(0))
      await mountWithRows(false, WORK)
      client.listPasskeys.mockResolvedValueOnce({
        ok: true,
        passkeys: remains ? [WORK] : [],
        requiresPassword: true,
      })
      await userEvent.click(removeButton('Work phone'))
      await userEvent.click(confirmButton())

      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
      await waitFor(() =>
        expect(screen.getByRole('status').textContent).toBe(
          'Removal could not be confirmed. The passkey list was refreshed.',
        ),
      )
      expect(rowCount()).toBe(Number(remains))
    },
  )

  it('names every row’s Remove control with the passkey, the fallback included', async () => {
    await mountWithRows(true, WORK, passkey({ id: 'pk_2' }))

    expect(removeButton('Work phone')).toBeTruthy()
    expect(
      screen.getByRole('button', { name: /^Remove Passkey · added / }),
    ).toBeTruthy()
  })

  it('uses a sentence-friendly fallback for an unnamed passkey', async () => {
    await mountWithRows(false, passkey())
    await userEvent.click(
      screen.getByRole('button', { name: /^Remove Passkey · added / }),
    )
    const name = dialog().querySelector('bdi')
    expect(name?.textContent).toBe('this unnamed passkey')
    expect(name?.getAttribute('dir')).toBe('auto')
  })

  describe('on an account with a password', () => {
    it('asks for the password in a field that is natively required, and names the passkey', async () => {
      await mountWithRows(true, WORK, LAPTOP)

      await userEvent.click(removeButton('Work phone'))

      expect(
        within(dialog()).getByRole('heading', { name: 'Remove this passkey?' }),
      ).toBeTruthy()
      const description = dialog().getAttribute('aria-describedby') ?? ''
      const sentence = document.getElementById(description)
      expect(sentence?.textContent).toBe(
        'You will no longer be able to sign in to this account with Work phone. A saved entry may remain on your device or in your password manager.',
      )
      expect(sentence?.querySelector('bdi')?.getAttribute('dir')).toBe('auto')
      const input = passwordInput()
      expect(input.getAttribute('type')).toBe('password')
      expect(input.hasAttribute('required')).toBe(true)
      expect(input.getAttribute('autocomplete')).toBe('current-password')
      expect(input.getAttribute('enterkeyhint')).toBe('done')
      expect(document.activeElement).toBe(input)
      expect(
        within(dialog())
          .getByRole('link', { name: 'Forgot password?' })
          .getAttribute('href'),
      ).toBe('/forgot-password')
      await userEvent.click(
        within(dialog()).getByRole('button', { name: 'Show password' }),
      )
      expect(input.getAttribute('type')).toBe('text')
      await userEvent.click(
        within(dialog()).getByRole('button', { name: 'Hide password' }),
      )
      expect(input.getAttribute('type')).toBe('password')
      expect(
        within(dialog()).getByText('Enter your password to confirm.'),
      ).toBeTruthy()
      expect(within(dialog()).queryByText(/has no password/)).toBeNull()
    })

    it('sends the password, drops the row, announces it and hands focus to the header Add button', async () => {
      client.deletePasskey.mockResolvedValue({ ok: true })
      await mountWithRows(true, WORK, LAPTOP)
      await userEvent.click(removeButton('Work phone'))

      await userEvent.type(passwordInput(), 'hunter2')
      await userEvent.click(confirmButton())

      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
      expect(client.deletePasskey).toHaveBeenCalledWith('pk_1', 'hunter2')
      expect(screen.queryByText('Work phone')).toBeNull()
      expect(screen.getByText('Laptop')).toBeTruthy()
      await waitFor(() =>
        expect(screen.getByRole('status').textContent).toBe('Passkey removed'),
      )
      await waitFor(() => expect(document.activeElement).toBe(addButton()))
    })

    it('does not send an empty password: the field is natively required', async () => {
      await mountWithRows(true, WORK)
      await userEvent.click(removeButton('Work phone'))

      await userEvent.click(confirmButton())

      expect(client.deletePasskey).not.toHaveBeenCalled()
      expect(dialog()).toBeTruthy()
    })

    it('says a wrong password inline, keeps the dialog and the row, and focuses the field', async () => {
      client.deletePasskey.mockResolvedValue(
        failure(400, 'PASSKEY_INVALID_PASSWORD'),
      )
      await mountWithRows(true, WORK)
      await userEvent.click(removeButton('Work phone'))
      await userEvent.type(passwordInput(), 'nope{Enter}')

      expect(
        await within(dialog()).findByText('That password is not right.', {
          selector: '[id]',
        }),
      ).toBeTruthy()
      expect(passwordInput().getAttribute('aria-invalid')).toBe('true')
      const error = within(dialog()).getByText('That password is not right.', {
        selector: '[id]',
      })
      expectDescription(passwordInput(), error)
      await waitFor(() => expect(document.activeElement).toBe(passwordInput()))
      expect(within(dialog()).queryByRole('alert')).toBeNull()
      expect(rowCount()).toBe(1)
      expect(confirmButton()).toHaveProperty('disabled', false)
    })

    it('says a missing password the same inline way', async () => {
      client.deletePasskey.mockResolvedValue(
        failure(400, 'PASSKEY_PASSWORD_REQUIRED'),
      )
      await mountWithRows(true, WORK)
      await userEvent.click(removeButton('Work phone'))
      await userEvent.type(passwordInput(), 'x{Enter}')

      expect(
        await within(dialog()).findByText(
          'Enter your password to remove this passkey.',
          { selector: '[id]' },
        ),
      ).toBeTruthy()
      await waitFor(() => expect(document.activeElement).toBe(passwordInput()))
    })

    it('draws the password field when the server asks for one the hint did not predict', async () => {
      client.deletePasskey
        .mockResolvedValueOnce(failure(400, 'PASSKEY_PASSWORD_REQUIRED'))
        .mockResolvedValueOnce({ ok: true })
      await mountWithRows(false, WORK)
      await userEvent.click(removeButton('Work phone'))
      await userEvent.click(confirmButton())

      expect(
        await within(dialog()).findByText(
          'Enter your password to remove this passkey.',
          { selector: '[id]' },
        ),
      ).toBeTruthy()
      await waitFor(() => expect(document.activeElement).toBe(passwordInput()))
      expect(within(dialog()).queryByRole('alert')).toBeNull()
      expect(client.deletePasskey).toHaveBeenLastCalledWith('pk_1', undefined)

      await userEvent.type(passwordInput(), 'hunter2{Enter}')
      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
      expect(client.deletePasskey).toHaveBeenLastCalledWith('pk_1', 'hunter2')
    })

    it('refreshes on not-found and uses the replacement account’s password requirement', async () => {
      client.deletePasskey.mockResolvedValue(failure(404, 'PASSKEY_NOT_FOUND'))
      await mountWithRows(true, WORK)
      client.listPasskeys.mockResolvedValue({
        ok: true,
        passkeys: [LAPTOP],
        requiresPassword: false,
      })
      await userEvent.click(removeButton('Work phone'))
      await userEvent.type(passwordInput(), 'hunter2{Enter}')

      await screen.findByRole('button', { name: 'Remove Laptop' })
      expect(screen.queryByText('Work phone')).toBeNull()
      expect(screen.getByRole('status').textContent).toBe(
        'That passkey was unavailable. The list was refreshed.',
      )
      await userEvent.click(removeButton('Laptop'))
      expect(within(dialog()).queryByLabelText('Password')).toBeNull()
    })

    it('updates the live region on each identical refusal submitted with Enter', async () => {
      client.deletePasskey.mockResolvedValue(
        failure(400, 'PASSKEY_INVALID_PASSWORD'),
      )
      await mountWithRows(true, WORK)
      await userEvent.click(removeButton('Work phone'))
      await userEvent.type(passwordInput(), 'nope{Enter}')
      const live = within(dialog()).getByRole('status')
      const first = live.firstElementChild
      expect(first?.textContent).toBe('That password is not right.')
      await userEvent.keyboard('{Enter}')
      expect(live.firstElementChild).not.toBe(first)
      expect(live.textContent).toBe('That password is not right.')
      expect(document.activeElement).toBe(passwordInput())
    })

    it('can try again after a refusal', async () => {
      client.deletePasskey
        .mockResolvedValueOnce(failure(400, 'PASSKEY_INVALID_PASSWORD'))
        .mockResolvedValueOnce({ ok: true })
      await mountWithRows(true, WORK)
      await userEvent.click(removeButton('Work phone'))
      await userEvent.type(passwordInput(), 'nope{Enter}')
      await within(dialog()).findByText('That password is not right.', {
        selector: '[id]',
      })

      await userEvent.clear(passwordInput())
      await userEvent.type(passwordInput(), 'right{Enter}')

      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
      expect(client.deletePasskey).toHaveBeenLastCalledWith('pk_1', 'right')
    })
  })

  it.each([
    [500, 'Try again'],
    [401, 'Sign in again'],
  ])(
    'hides old rows during a refresh and recovers from %s',
    async (status, action) => {
      let finish: (value: unknown) => void = () => {}
      client.deletePasskey.mockResolvedValue(failure(404, 'PASSKEY_NOT_FOUND'))
      await mountWithRows(true, WORK, LAPTOP)
      client.listPasskeys.mockReturnValue(
        new Promise((resolve) => {
          finish = resolve
        }),
      )
      await userEvent.click(removeButton('Work phone'))
      await userEvent.type(passwordInput(), 'nope{Enter}')

      await waitFor(() => expect(client.listPasskeys).toHaveBeenCalledTimes(2))
      expect(rowCount()).toBe(0)
      expect(addButton()).toHaveProperty('disabled', true)
      expect(screen.getByRole('status').textContent).toBe('')
      expect(document.activeElement).toBe(
        screen.getByRole('heading', { name: 'Your passkeys' }),
      )

      finish(failure(status))
      const recovery = await screen.findByRole('button', { name: action })
      expect(rowCount()).toBe(0)
      expect(screen.getByRole('status').textContent).toBe('')
      // Focus moves in a passive effect, which can run after the button appears.
      if (status === 401) {
        await waitFor(() => expect(document.activeElement).toBe(recovery))
      }
    },
  )

  it.each([
    [
      'successful removal',
      { ok: true },
      { ok: true, passkey: { ...WORK, name: 'Renamed' } },
      'Passkey removed',
    ],
    ['successful removal', { ok: true }, failure(500), 'Passkey removed'],
    [
      'list replacement',
      failure(404, 'PASSKEY_NOT_FOUND'),
      { ok: true, passkey: { ...WORK, name: 'Renamed' } },
      'That passkey was unavailable. The list was refreshed.',
    ],
    [
      'list replacement',
      failure(404, 'PASSKEY_NOT_FOUND'),
      failure(500),
      'That passkey was unavailable. The list was refreshed.',
    ],
  ])(
    'ignores a late rename reply after %s',
    async (_label, removalResult, renameResult, outcome) => {
      let finish: (value: unknown) => void = () => {}
      client.renamePasskey.mockReturnValue(
        new Promise((resolve) => {
          finish = resolve
        }),
      )
      client.deletePasskey.mockResolvedValue(removalResult)
      await mountWithRows(false, WORK, LAPTOP)
      client.listPasskeys.mockResolvedValue({
        ok: true,
        passkeys: [WORK, LAPTOP],
        requiresPassword: true,
      })
      await userEvent.click(renameButton('Work phone'))
      await userEvent.clear(renameInput())
      await userEvent.type(renameInput(), 'Renamed')
      await userEvent.click(removeButton('Work phone'))
      expect(client.renamePasskey).toHaveBeenCalledWith(WORK.id, 'Renamed')
      await userEvent.click(confirmButton())
      await waitFor(() =>
        expect(screen.getByRole('status').textContent).toBe(outcome),
      )
      const focus = document.activeElement
      const count = rowCount()

      await act(async () => finish(renameResult))
      expect(screen.getByRole('status').textContent).toBe(outcome)
      expect(rowCount()).toBe(count)
      expect(screen.queryByText('Renamed')).toBeNull()
      expect(document.activeElement).toBe(focus)
    },
  )

  describe('on an account without a password', () => {
    it('asks for a plain confirmation and sends no password', async () => {
      client.deletePasskey.mockResolvedValue({ ok: true })
      await mountWithRows(false, WORK)
      await userEvent.click(removeButton('Work phone'))

      expect(within(dialog()).queryByLabelText('Password')).toBeNull()
      const description = document.getElementById(
        dialog().getAttribute('aria-describedby') ?? '',
      )
      expect(description?.textContent).toContain(
        'You can still use your other configured sign-in methods. Removing a passkey requires a recent sign-in. If your session is older, you’ll need to sign in again.',
      )

      await userEvent.click(confirmButton())

      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
      expect(client.deletePasskey).toHaveBeenCalledWith('pk_1', undefined)
    })

    it('puts the first focus on Cancel, the safe answer to a destructive question', async () => {
      await mountWithRows(false, WORK)

      await userEvent.click(removeButton('Work phone'))

      await waitFor(() =>
        expect(document.activeElement).toBe(
          within(dialog()).getByRole('button', { name: 'Cancel' }),
        ),
      )
    })
  })

  describe('cancelling', () => {
    it('returns focus to the Remove control of that row and sends nothing', async () => {
      await mountWithRows(true, WORK, LAPTOP)
      await userEvent.click(removeButton('Laptop'))

      await userEvent.click(
        within(dialog()).getByRole('button', { name: 'Cancel' }),
      )

      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
      expect(client.deletePasskey).not.toHaveBeenCalled()
      await waitFor(() =>
        expect(document.activeElement).toBe(removeButton('Laptop')),
      )
      expect(screen.getByText('Laptop')).toBeTruthy()
    })

    it('does the same on Escape', async () => {
      await mountWithRows(true, WORK)
      await userEvent.click(removeButton('Work phone'))

      await userEvent.keyboard('{Escape}')

      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
      await waitFor(() =>
        expect(document.activeElement).toBe(removeButton('Work phone')),
      )
    })

    it('starts the next opening clean: no password and no earlier refusal', async () => {
      client.deletePasskey.mockResolvedValue(
        failure(400, 'PASSKEY_INVALID_PASSWORD'),
      )
      await mountWithRows(true, WORK)
      await userEvent.click(removeButton('Work phone'))
      await userEvent.type(passwordInput(), 'nope{Enter}')
      await within(dialog()).findByText('That password is not right.', {
        selector: '[id]',
      })
      await userEvent.click(
        within(dialog()).getByRole('button', { name: 'Cancel' }),
      )
      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

      await userEvent.click(removeButton('Work phone'))

      expect((passwordInput() as HTMLInputElement).value).toBe('')
      expect(
        within(dialog()).queryByText('That password is not right.', {
          selector: '[id]',
        }),
      ).toBeNull()
    })
  })

  describe('while the request runs', () => {
    it('disables Cancel, shows the loading label, sends once and ignores Escape', async () => {
      let finish: (value: unknown) => void = () => {}
      client.deletePasskey.mockReturnValue(
        new Promise((resolve) => {
          finish = resolve
        }),
      )
      await mountWithRows(true, WORK)
      await userEvent.click(removeButton('Work phone'))
      await userEvent.type(passwordInput(), 'hunter2{Enter}')

      expect(
        within(dialog()).getByRole('button', { name: 'Cancel' }),
      ).toHaveProperty('disabled', true)
      expect(confirmButton().textContent).toContain('Removing the passkey')
      expect(within(dialog()).getByRole('status').textContent).toBe(
        'Removing the passkey',
      )
      expect(confirmButton()).toHaveProperty('disabled', false)
      expect(confirmButton().getAttribute('aria-disabled')).toBe('true')
      expect(confirmButton().getAttribute('aria-busy')).toBe('true')

      await userEvent.keyboard('{Escape}')
      await userEvent.keyboard('{Enter}')
      expect(screen.getByRole('dialog')).toBeTruthy()
      expect(client.deletePasskey).toHaveBeenCalledTimes(1)

      finish({ ok: true })
      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    })
  })

  describe.each([
    ['with a password', true],
    ['without one', false],
  ])('every other refusal, %s', (_label, requiresPassword) => {
    async function refuse(result: unknown): Promise<HTMLElement> {
      client.deletePasskey.mockResolvedValue(result)
      await mountWithRows(requiresPassword, WORK)
      await userEvent.click(removeButton('Work phone'))
      if (requiresPassword) await userEvent.type(passwordInput(), 'x{Enter}')
      else await userEvent.click(confirmButton())
      return within(dialog()).findByRole('alert')
    }

    it.each([
      [
        'a stale session',
        failure(400, 'PASSKEY_SESSION_NOT_FRESH'),
        'For your safety, removing a passkey requires a recent sign-in. Choosing ‘Sign in again’ will sign you out first, then take you to the sign-in page.',
      ],
      [
        'an ended session',
        failure(401),
        'Your session has ended. Sign in again to continue managing your passkeys.',
      ],
      [
        'a rate limit',
        failure(429),
        'Too many attempts. Try again in a few minutes.',
      ],
      [
        'an impersonated session',
        failure(403, 'PASSKEY_IMPERSONATED'),
        'You can’t remove a passkey while impersonating another account.',
      ],
    ])(
      'shows %s in one alert that takes focus, and keeps the dialog and the row',
      async (_name, result, text) => {
        const alert = await refuse(result)

        expect(alert.textContent).toContain(text)
        expect(alert.textContent).not.toContain('English')
        await waitFor(() => expect(document.activeElement).toBe(alert))
        expect(within(dialog()).getAllByRole('alert')).toHaveLength(1)
        expect(rowCount()).toBe(1)
      },
    )

    it('offers Sign in again, and only, for a stale or an ended session', async () => {
      const stale = await refuse(failure(400, 'PASSKEY_SESSION_NOT_FRESH'))
      expect(
        within(stale).getByRole('button', { name: 'Sign in again' }),
      ).toBeTruthy()
    })

    it('does not offer Sign in again for a refusal that signing in cannot fix', async () => {
      const alert = await refuse(failure(403, 'PASSKEY_IMPERSONATED'))
      expect(within(alert).queryByRole('button')).toBeNull()
      expect(
        within(dialog())
          .getAllByRole('button')
          .map((button) => button.textContent),
      ).toEqual(['Close'])
      await userEvent.keyboard('{Enter}')
      expect(client.deletePasskey).toHaveBeenCalledTimes(1)
      await userEvent.click(
        within(dialog()).getByRole('button', { name: 'Close' }),
      )
      await waitFor(() =>
        expect(document.activeElement).toBe(removeButton('Work phone')),
      )
    })

    it('never shows the server message', async () => {
      await refuse(failure(500, 'SOMETHING_ELSE'))
      expect(screen.queryByText('English')).toBeNull()
    })
  })

  it('puts focus back on Sign in again when signing out fails inside the dialog', async () => {
    client.deletePasskey.mockResolvedValue(
      failure(400, 'PASSKEY_SESSION_NOT_FRESH'),
    )
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')))
    await mountWithRows(false, WORK)
    await userEvent.click(removeButton('Work phone'))
    await userEvent.click(confirmButton())
    await userEvent.click(
      await within(dialog()).findByRole('button', { name: 'Sign in again' }),
    )

    await within(dialog()).findByText('Check your connection and try again.')
    const retry = within(dialog()).getByRole('button', {
      name: 'Sign in again',
    })
    await waitFor(() => expect(document.activeElement).toBe(retry))
    vi.unstubAllGlobals()
  })

  describe('after a removal', () => {
    it('empties the list into the empty state and hands focus to the header Add button, not the empty one', async () => {
      client.deletePasskey.mockResolvedValue({ ok: true })
      await mountWithRows(false, WORK)
      await userEvent.click(removeButton('Work phone'))
      await userEvent.click(confirmButton())

      expect(await screen.findByText('No passkeys yet')).toBeTruthy()
      await waitFor(() => expect(document.activeElement).toBe(addButton()))
      const adds = screen.getAllByRole('button', { name: 'Add a passkey' })
      expect(adds).toHaveLength(2)
      expect(document.activeElement).toBe(adds[0])
    })

    it('hands focus to the list heading when the Add button is disabled', async () => {
      client.isPasskeyEnrolmentSupported.mockReturnValue(false)
      client.deletePasskey.mockResolvedValue({ ok: true })
      await mountWithRows(false, WORK, LAPTOP)
      await userEvent.click(removeButton('Work phone'))
      await userEvent.click(confirmButton())

      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
      await waitFor(() =>
        expect(document.activeElement).toBe(
          screen.getByRole('heading', { name: 'Your passkeys' }),
        ),
      )
    })

    it('lifts the ceiling: the standing limit line goes and Add works again', async () => {
      const full = Array.from({ length: MAX_PASSKEYS_PER_USER }, (_, index) =>
        passkey({ id: `pk_${index}`, name: `Key ${index}` }),
      )
      client.deletePasskey.mockResolvedValue({ ok: true })
      await mountWithRows(false, ...full)
      expect(addButton()).toHaveProperty('disabled', true)
      expect(screen.getByText(/You have reached the limit of/)).toBeTruthy()

      await userEvent.click(removeButton('Key 0'))
      await userEvent.click(confirmButton())

      await waitFor(() => expect(addButton()).toHaveProperty('disabled', false))
      expect(screen.queryByText(/You have reached the limit of/)).toBeNull()
      await waitFor(() => expect(document.activeElement).toBe(addButton()))
    })

    it('lifts a limit the server refused with, which the list had not predicted', async () => {
      client.registerPasskey.mockResolvedValue({
        ok: false,
        aborted: false,
        alreadyEnrolled: false,
        failure: { code: 'PASSKEY_LIMIT_REACHED', status: 400, message: '' },
      })
      client.deletePasskey.mockResolvedValue({ ok: true })
      await mountWithRows(false, WORK, LAPTOP)
      await userEvent.click(addButton())
      await screen.findAllByText(/You have reached the limit of/)

      await userEvent.click(removeButton('Work phone'))
      await userEvent.click(confirmButton())

      await waitFor(() => expect(addButton()).toHaveProperty('disabled', false))
    })

    it('closes the rename field of the removed row', async () => {
      client.deletePasskey.mockResolvedValue({ ok: true })
      client.registerPasskey.mockResolvedValue({
        ok: true,
        passkey: passkey({ id: 'pk_new' }),
      })
      await mountWithRows(false, WORK)
      await userEvent.click(addButton())
      await screen.findByRole('textbox', { name: 'Name this passkey' })
      const remove = screen.getAllByRole('button', { name: /^Remove / })[0]
      fireEvent.click(remove)
      await userEvent.click(confirmButton())

      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
      expect(screen.queryByRole('textbox')).toBeNull()
    })
  })
})
