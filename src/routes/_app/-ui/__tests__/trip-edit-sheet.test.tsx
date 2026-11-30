// The sheet mounts Radix-backed primitives, which need the pointer-capture and scroll stubs jsdom
// does not implement.
import '#/components/ui/__tests__/test-env'

import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { encodePublicFailure } from '#/lib/errors'
import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import EnModules from '#/lib/i18n/messages/en/modules'
import PlModules from '#/lib/i18n/messages/pl/modules'
import Pl from '#/lib/i18n/messages/pl/shell'
import Settings from '#/lib/i18n/messages/en/settings'
import Shell from '#/lib/i18n/messages/en/shell'
import Ui from '#/lib/i18n/messages/en/ui'
import { TripEditSheet } from '../trip-actions'
import { tripCard } from './fixtures'

import type { Catalogue } from '#/lib/i18n'

const EN: Catalogue = {
  ...namespaceCatalogue('modules', EnModules),
  ...namespaceCatalogue('settings', Settings),
  ...namespaceCatalogue('shell', Shell),
  ...namespaceCatalogue('ui', Ui),
}
const PL: Catalogue = {
  ...namespaceCatalogue('modules', PlModules),
  ...namespaceCatalogue('shell', Pl),
  ...namespaceCatalogue('ui', Ui),
}

const server = vi.hoisted(() => ({ update: vi.fn() }))
const upload = vi.hoisted(() => ({ upload: vi.fn() }))
const router = vi.hoisted(() => ({ invalidate: vi.fn() }))

vi.mock('../../-server/trip-lifecycle', () => ({
  archiveTripFn: vi.fn(),
  copyTripFn: vi.fn(),
  deleteTripFn: vi.fn(),
  restoreTripFn: vi.fn(),
  setTripFavouriteFn: vi.fn(),
  tripDeleteSummaryFn: vi.fn(),
  updateTripFn: server.update,
}))
vi.mock('@tanstack/react-router', () => ({
  useRouter: () => router,
  Link: ({
    children,
    to,
    params,
    ref,
  }: {
    children?: React.ReactNode
    to: string
    params: { tripId: string }
    ref?: React.Ref<HTMLAnchorElement>
  }) => (
    <a
      ref={ref}
      href={to.replace('$tripId', encodeURIComponent(params.tripId))}
    >
      {children}
    </a>
  ),
}))
vi.mock('#/components/modules/files/upload', () => ({
  uploadFile: upload.upload,
}))

afterEach(() => {
  cleanup()
  server.update.mockReset()
  upload.upload.mockReset()
  router.invalidate.mockReset()
})

/** What a server function's refusal looks like once it has crossed the redaction middleware. */
function refusedWith(key: string): Error {
  return new Error(encodePublicFailure({ kind: 'refusal', message: key }))
}

async function save(locale: 'en' | 'pl', messages: Catalogue, submit = true) {
  const user = userEvent.setup()
  render(
    <I18nProvider locale={locale} messages={messages}>
      <TripEditSheet
        trip={tripCard({ currency: 'EUR' })}
        open
        onOpenChange={vi.fn()}
      />
    </I18nProvider>,
  )
  if (!submit) return
  await user.click(
    screen.getByRole('button', {
      name: locale === 'en' ? 'Save changes' : Pl['editTrip.submit'],
    }),
  )
}

describe('the trip edit sheet after an unexpected save failure', () => {
  it('keeps the sheet open without refreshing the trip', async () => {
    server.update.mockRejectedValue(
      new Error(
        encodePublicFailure({ kind: 'unexpected', reference: 'ref-1' }),
      ),
    )

    await save('en', EN)

    await screen.findByRole('alert')
    expect(router.invalidate).not.toHaveBeenCalled()
    expect(screen.queryByRole('dialog')).not.toBeNull()
  })

  it('falls back to the generic message for any other failure', async () => {
    // What the redaction middleware sends for a diagnostic: no text, only a reference.
    server.update.mockRejectedValue(
      new Error(
        encodePublicFailure({ kind: 'unexpected', reference: 'ref-1' }),
      ),
    )

    await save('en', EN)

    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toContain(Shell['editTrip.error'])
    expect(alert.textContent).not.toContain('shell.editTrip')
  })
})

describe('what the trip edit sheet sends', () => {
  it('leaves the budget currency out of a save that did not change it', async () => {
    server.update.mockResolvedValue(undefined)

    await save('en', EN)

    expect(server.update).toHaveBeenCalledTimes(1)
    const { data } = server.update.mock.calls[0][0]
    expect(data).toMatchObject({ tripId: expect.any(String) })
    expect(data).not.toHaveProperty('currency')
  })
})

describe('the budget currency in the trip edit sheet', () => {
  it('reads as text with a pointer to the Costs tab, and offers no select', async () => {
    await save('en', EN, false)

    expect(screen.queryByRole('button', { name: 'Budget currency' })).toBeNull()
    expect(screen.getByText('EUR — Euro')).toBeTruthy()
    expect(
      screen.getByText('The budget currency is changed from the Costs tab.'),
    ).toBeTruthy()
    expect(
      screen
        .getByRole('link', { name: 'Open the Costs tab' })
        .getAttribute('href'),
    ).toBe('/trips/trip-1/costs')
  })

  it('removes the Costs destination while a field is dirty and restores it after a revert', async () => {
    const user = userEvent.setup()
    await save('en', EN, false)
    const destination = screen.getByLabelText('Destination')
    const costs = () =>
      screen.queryByRole('link', { name: 'Open the Costs tab' })

    await user.type(destination, ' and Porto')
    expect(costs()).toBeNull()
    const guidance = screen.getByText(
      'Save or cancel your changes before opening the Costs tab.',
    )
    await user.click(guidance)
    await user.keyboard('{Enter}')
    expect(screen.getByRole('dialog')).toBeTruthy()
    expect(destination).toHaveProperty('value', 'Lisbon and Porto')
    expect(server.update).not.toHaveBeenCalled()

    await user.clear(destination)
    await user.type(destination, 'Lisbon')
    expect(costs()?.getAttribute('href')).toBe('/trips/trip-1/costs')
  })

  it('keeps Costs unavailable during a clean save and restores it after a failure', async () => {
    let rejectSave: (error: Error) => void = () => {}
    server.update.mockReturnValue(
      new Promise<void>((_, reject) => {
        rejectSave = reject
      }),
    )
    await save('en', EN)

    expect(
      screen.queryByRole('link', { name: 'Open the Costs tab' }),
    ).toBeNull()
    rejectSave(new Error('Save failed'))
    await screen.findByRole('alert')
    expect(
      screen.getByRole('link', { name: 'Open the Costs tab' }),
    ).toBeTruthy()
  })

  it('preserves dirty fields and Retry when the update fails', async () => {
    const user = userEvent.setup()
    server.update.mockRejectedValue(new Error('Save failed'))
    await save('en', EN, false)
    const destination = screen.getByLabelText('Destination')
    await user.type(destination, ' and Porto')
    await user.click(screen.getByRole('button', { name: 'Save changes' }))

    await screen.findByRole('alert')
    expect(destination).toHaveProperty('value', 'Lisbon and Porto')
    expect(screen.getByRole('button', { name: 'Try again' })).toBeTruthy()
    expect(
      screen.queryByRole('link', { name: 'Open the Costs tab' }),
    ).toBeNull()
  })

  it('shows archived currency guidance without a Costs link', () => {
    render(
      <I18nProvider locale="en" messages={EN}>
        <TripEditSheet
          trip={tripCard({ currency: 'EUR', isArchived: true })}
          open
          onOpenChange={vi.fn()}
        />
      </I18nProvider>,
    )

    expect(screen.getByText('EUR — Euro')).toBeTruthy()
    expect(
      screen.getByText(
        'The budget currency can’t be changed while the trip is archived.',
      ),
    ).toBeTruthy()
    expect(
      screen.queryByRole('link', { name: 'Open the Costs tab' }),
    ).toBeNull()
  })

  it('never sends a currency, whatever else the save changes', async () => {
    server.update.mockResolvedValue(undefined)
    const user = userEvent.setup()
    await save('en', EN, false)

    await user.type(screen.getByLabelText('Destination'), ' and Porto')
    await user.click(screen.getByRole('button', { name: 'Save changes' }))

    expect(server.update).toHaveBeenCalledTimes(1)
    const { data } = server.update.mock.calls[0][0]
    expect(data).toMatchObject({ destination: 'Lisbon and Porto' })
    expect(data).not.toHaveProperty('currency')
  })
})

describe('the trip edit sheet and the cover image', () => {
  const cover = new File(['x'], 'beach.png', { type: 'image/png' })

  it('moves focus to the currency guidance when a drop removes the focused Costs link', async () => {
    URL.createObjectURL = vi.fn(() => 'blob:preview')
    URL.revokeObjectURL = vi.fn()
    await save('en', EN, false)
    screen.getByRole('link', { name: 'Open the Costs tab' }).focus()

    fireEvent.drop(screen.getByRole('button', { name: 'Add a cover image' }), {
      dataTransfer: { files: [cover], types: ['Files'] },
    })

    expect(
      screen.queryByRole('link', { name: 'Open the Costs tab' }),
    ).toBeNull()
    expect(document.activeElement).toBe(
      screen.getByRole('group', { name: 'Budget currency' }),
    )
    expect(screen.getByRole('status').textContent).toBe(
      'Save or cancel your changes before opening the Costs tab.',
    )
  })

  async function chooseCover(locale: 'en' | 'pl' = 'en') {
    URL.createObjectURL = vi.fn(() => 'blob:preview')
    URL.revokeObjectURL = vi.fn()
    const user = userEvent.setup()
    render(
      <I18nProvider locale={locale} messages={locale === 'pl' ? PL : EN}>
        <TripEditSheet
          trip={tripCard({ currency: 'EUR' })}
          open
          onOpenChange={vi.fn()}
        />
      </I18nProvider>,
    )
    const input = document.querySelector('input[type="file"]')
    if (!(input instanceof HTMLInputElement)) {
      throw new Error('no file input')
    }
    await user.upload(input, cover)
    return user
  }

  it('restores the Costs link when the chosen cover is removed', async () => {
    const user = await chooseCover()
    expect(
      screen.queryByRole('link', { name: 'Open the Costs tab' }),
    ).toBeNull()
    await user.click(
      screen.getByRole('button', { name: 'Remove the cover image' }),
    )
    expect(
      screen.getByRole('link', { name: 'Open the Costs tab' }),
    ).toBeTruthy()
  })

  it('keeps the draft and Costs unavailable during and after a failed cover upload', async () => {
    const failure = { ok: false, code: 'quota', message: 'Upload failed' }
    let finishUpload: (result: typeof failure) => void = () => {}
    upload.upload.mockReturnValue(
      new Promise<typeof failure>((resolve) => {
        finishUpload = resolve
      }),
    )
    const user = await chooseCover()
    const destination = screen.getByLabelText('Destination')
    await user.type(destination, ' and Porto')
    await user.click(screen.getByRole('button', { name: 'Save changes' }))
    expect(upload.upload).toHaveBeenCalledTimes(1)
    expect(
      screen.queryByRole('link', { name: 'Open the Costs tab' }),
    ).toBeNull()
    await user.tab()
    expect(document.activeElement?.getAttribute('href')).not.toBe(
      '/trips/trip-1/costs',
    )

    finishUpload(failure)
    await screen.findByText(EnModules['files.storage.full'])
    expect(
      screen.getByRole('button', { name: 'Save without the new cover' }),
    ).toBeTruthy()
    expect(
      screen.queryByRole('link', { name: 'Open the Costs tab' }),
    ).toBeNull()
    expect(destination).toHaveProperty('value', 'Lisbon and Porto')
    expect(server.update).not.toHaveBeenCalled()
  })

  it('uploads the image first and sends its id in the one update', async () => {
    upload.upload.mockResolvedValue({ ok: true, file: { id: 'file-1' } })
    server.update.mockResolvedValue(undefined)
    const user = await chooseCover()

    await user.click(screen.getByRole('button', { name: 'Save changes' }))

    await waitFor(() => {
      expect(server.update).toHaveBeenCalledTimes(1)
    })
    expect(server.update.mock.calls[0][0].data).toMatchObject({
      tripId: 'trip-1',
      coverFileId: 'file-1',
    })
    expect(server.update.mock.invocationCallOrder[0]).toBeGreaterThan(
      upload.upload.mock.invocationCallOrder[0],
    )
  })

  it('localizes the quota refusal without displaying its raw message', async () => {
    upload.upload.mockResolvedValue({
      ok: false,
      code: 'quota',
      message: 'The workspace is out of storage.',
    })
    const user = await chooseCover('pl')

    await user.click(
      screen.getByRole('button', { name: Pl['editTrip.submit'] }),
    )
    await screen.findByText(PlModules['files.storage.full'])
    expect(screen.queryByText('The workspace is out of storage.')).toBeNull()
  })

  it.each(['role changed', 'refresh failed'])(
    'disarms recovery after an upload refusal when %s',
    async (outcome) => {
      upload.upload.mockResolvedValue({ ok: false, code: 'FORBIDDEN' })
      URL.createObjectURL = vi.fn(() => 'blob:preview')
      URL.revokeObjectURL = vi.fn()
      const user = userEvent.setup()
      const sheet = (role: 'owner' | 'editor') => (
        <I18nProvider locale="en" messages={EN}>
          <TripEditSheet
            trip={tripCard({ role })}
            open
            onOpenChange={vi.fn()}
          />
        </I18nProvider>
      )
      const view = render(sheet('owner'))
      router.invalidate.mockImplementation(async () => {
        if (outcome === 'refresh failed') throw new Error('offline')
        view.rerender(sheet('editor'))
      })
      const input = document.querySelector('input[type="file"]')
      if (!(input instanceof HTMLInputElement)) throw new Error('no file input')
      await user.upload(input, cover)
      await user.click(screen.getByRole('button', { name: 'Save changes' }))

      await waitFor(() => expect(router.invalidate).toHaveBeenCalledOnce())
      expect(server.update).not.toHaveBeenCalled()
      expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull()
      expect(
        screen.queryByRole('button', { name: 'Save without the new cover' }),
      ).toBeNull()
      expect(document.activeElement).toBe(
        outcome === 'refresh failed'
          ? screen.getByRole('alert').parentElement
          : screen.getByRole('group', {
              name: Shell['newTrip.coverFailedTitle'],
            }),
      )
    },
  )

  it('focuses recovery after the upload expires and disables it for an invalid title', async () => {
    upload.upload.mockReturnValue(new Promise(() => {}))
    const user = await chooseCover()
    vi.useFakeTimers()
    try {
      await act(async () => {
        screen.getByRole('button', { name: 'Save changes' }).click()
      })
      await act(async () => {
        await vi.advanceTimersByTimeAsync(300_000)
      })
      expect(upload.upload.mock.calls[0][0].signal.aborted).toBe(true)
      expect(server.update).not.toHaveBeenCalled()
      const summary = screen.getByRole('group', {
        name: Shell['newTrip.coverFailedTitle'],
      })
      expect(document.activeElement).toBe(summary)
      expect(summary.getAttribute('aria-live')).toBe('off')
    } finally {
      vi.useRealTimers()
    }
    const title = screen.getByLabelText(/Trip name/)
    const retry = screen.getByRole('button', { name: 'Try again' })
    const skip = screen.getByRole('button', {
      name: 'Save without the new cover',
    })
    await user.clear(title)
    expect(retry.hasAttribute('disabled')).toBe(true)
    expect(skip.hasAttribute('disabled')).toBe(true)
    await user.type(title, 'Revised title')
    expect(retry.hasAttribute('disabled')).toBe(false)
    expect(skip.hasAttribute('disabled')).toBe(false)
  })

  it('reuses the uploaded file when the cover write fails', async () => {
    upload.upload.mockResolvedValue({ ok: true, file: { id: 'file-1' } })
    server.update.mockRejectedValueOnce(new Error('Unexpected failure'))
    const user = await chooseCover()

    await user.click(screen.getByRole('button', { name: 'Save changes' }))
    const retry = await screen.findByRole('button', { name: 'Try again' })
    expect(screen.queryByText('Unexpected failure')).toBeNull()
    await user.click(retry)

    expect(upload.upload).toHaveBeenCalledOnce()
    expect(server.update).toHaveBeenCalledTimes(2)
    expect(server.update.mock.calls[1][0].data.coverFileId).toBe('file-1')
  })

  it('writes nothing when the image fails, and saves the rest on request', async () => {
    upload.upload.mockResolvedValue({ ok: false, code: 'x', message: 'no' })
    server.update.mockResolvedValue(undefined)
    const user = await chooseCover()

    await user.click(screen.getByRole('button', { name: 'Save changes' }))
    await screen.findByText(/could not be uploaded as the cover/)
    expect(server.update).not.toHaveBeenCalled()

    await user.click(
      screen.getByRole('button', { name: 'Save without the new cover' }),
    )
    await waitFor(() => {
      expect(server.update).toHaveBeenCalledTimes(1)
    })
    expect(server.update.mock.calls[0][0].data).not.toHaveProperty(
      'coverFileId',
    )
  })

  it('asks to drop the current cover with a null id', async () => {
    server.update.mockResolvedValue(undefined)
    const user = userEvent.setup()
    render(
      <I18nProvider locale="en" messages={EN}>
        <TripEditSheet
          trip={tripCard({ coverImageUrl: '/api/trips/trip-1/cover?v=f' })}
          open
          onOpenChange={vi.fn()}
        />
      </I18nProvider>,
    )
    await user.click(
      screen.getByRole('button', { name: 'Remove the cover image' }),
    )
    expect(
      screen.queryByRole('link', { name: 'Open the Costs tab' }),
    ).toBeNull()
    await user.click(screen.getByRole('button', { name: 'Save changes' }))

    await waitFor(() => {
      expect(server.update).toHaveBeenCalledTimes(1)
    })
    expect(server.update.mock.calls[0][0].data.coverFileId).toBeNull()
    expect(upload.upload).not.toHaveBeenCalled()
  })
})

describe('the trip edit sheet when the server refuses the save', () => {
  const REFUSED = 'You can no longer edit this trip.'

  function sheetFor(role: 'owner' | 'editor') {
    return (
      <I18nProvider locale="en" messages={EN}>
        <TripEditSheet
          trip={tripCard({ currency: 'EUR', role })}
          open
          onOpenChange={vi.fn()}
        />
      </I18nProvider>
    )
  }

  const saveButton = () => screen.getByRole('button', { name: 'Save changes' })

  it('re-reads the trip, keeps the refusal and disarms the save once the role is gone', async () => {
    server.update.mockRejectedValue(refusedWith(REFUSED))
    const view = render(sheetFor('owner'))
    router.invalidate.mockImplementation(async () => {
      view.rerender(sheetFor('editor'))
    })

    await userEvent.click(saveButton())

    expect(router.invalidate).toHaveBeenCalledTimes(1)
    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toContain(REFUSED)
    expect(saveButton().hasAttribute('disabled')).toBe(true)
    // Save held focus and is now disabled: focus moves to the refusal, and its Retry is gone.
    expect(document.activeElement).toBe(alert.parentElement)
    expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull()

    await userEvent.click(saveButton())
    expect(server.update).toHaveBeenCalledTimes(1)
  })

  it.each(['validation', 'unexpected'] as const)(
    'does not re-read after a %s failure',
    async (kind) => {
      server.update.mockRejectedValue(
        new Error(
          encodePublicFailure(
            kind === 'unexpected'
              ? { kind, reference: 'ref-1' }
              : { kind, message: REFUSED },
          ),
        ),
      )
      render(sheetFor('owner'))

      await userEvent.click(saveButton())

      await screen.findByRole('alert')
      expect(router.invalidate).not.toHaveBeenCalled()
      expect(saveButton().hasAttribute('disabled')).toBe(false)
    },
  )

  it('shows the refusal even when the re-read itself fails', async () => {
    server.update.mockRejectedValue(refusedWith(REFUSED))
    router.invalidate.mockRejectedValue(new Error('offline'))
    render(sheetFor('owner'))

    await userEvent.click(saveButton())

    expect((await screen.findByRole('alert')).textContent).toContain(REFUSED)
    expect(router.invalidate).toHaveBeenCalledTimes(1)
  })
})

describe('an edit sheet left open on an archived trip', () => {
  it.each(['en', 'pl'] as const)(
    'localizes the refusal without Retry in %s',
    async (locale) => {
      server.update.mockRejectedValue(
        refusedWith('shell.trips.card.archivedReason'),
      )
      // Refresh removes the archived list row that owns this sheet.
      router.invalidate.mockImplementation(async () => cleanup())
      await save(locale, locale === 'en' ? EN : PL, false)
      const name = screen.getByRole('textbox', {
        name: (locale === 'en' ? Shell : Pl)['newTrip.name'],
      })
      await userEvent.clear(name)
      await userEvent.type(name, 'Unsaved draft')
      await userEvent.click(
        screen.getByRole('button', {
          name: (locale === 'en' ? Shell : Pl)['editTrip.submit'],
        }),
      )
      const alert = await screen.findByRole('alert')
      expect(alert.textContent).toContain(
        (locale === 'en' ? Shell : Pl)['trips.card.archivedReason'],
      )
      expect(alert.textContent).not.toContain('shell.trips.card.archivedReason')
      expect(alert.textContent).not.toContain('This trip is archived.')
      expect(
        screen.queryByRole('button', {
          name: (locale === 'en' ? Shell : Pl)['editTrip.retry'],
        }),
      ).toBeNull()
      expect(router.invalidate).not.toHaveBeenCalled()
      expect((name as HTMLInputElement).value).toBe('Unsaved draft')
    },
  )

  it('keeps Retry for a transient failure', async () => {
    server.update.mockRejectedValue(
      new Error(encodePublicFailure({ kind: 'unexpected' })),
    )
    await save('en', EN)
    expect(
      await screen.findByRole('button', { name: Shell['editTrip.retry'] }),
    ).toBeTruthy()
  })
})

it('moves focus to the archived refusal when Retry disappears', async () => {
  server.update
    .mockRejectedValueOnce(
      new Error(encodePublicFailure({ kind: 'unexpected' })),
    )
    .mockRejectedValueOnce(refusedWith('shell.trips.card.archivedReason'))
  await save('en', EN)
  await userEvent.click(
    await screen.findByRole('button', { name: Shell['editTrip.retry'] }),
  )
  await waitFor(() => {
    expect(
      screen.queryByRole('button', { name: Shell['editTrip.retry'] }),
    ).toBeNull()
    expect(document.activeElement).toBe(screen.getByRole('alert').parentElement)
  })
})
