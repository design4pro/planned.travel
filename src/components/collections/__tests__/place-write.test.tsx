import '#/components/ui/__tests__/test-env'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactNode } from 'react'
import { I18nProvider } from '#/lib/i18n'
import { encodePublicFailure } from '#/lib/errors'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Modules from '#/lib/i18n/messages/en/modules'
import Trips from '#/lib/i18n/messages/en/trips'
import Ui from '#/lib/i18n/messages/en/ui'
import { AddPlaceDialog } from '../add-place-dialog'
import { PlaceSheet } from '../place-sheet'
import type { SheetPlace } from '../place-sheet'
import type { PlaceValues } from '#/lib/collections/place-draft'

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

const refusal = (code: 'QUOTA_EXCEEDED') =>
  new Error(
    encodePublicFailure({ kind: 'unexpected', code, reference: 'ref-1' }),
  )
const failed = new Error(encodePublicFailure({ kind: 'unexpected' }))

function dialog(props: Partial<Parameters<typeof AddPlaceDialog>[0]> = {}) {
  const handlers = {
    add: vi.fn(async (values: { name: string }) => ({ id: 'new', ...values })),
    onAdded: vi.fn(),
    onClose: vi.fn(),
    reread: vi.fn(async () => undefined),
    returnFocus: vi.fn(),
  }
  render(wrap(<AddPlaceDialog {...handlers} {...props} />))
  return { handlers, user: userEvent.setup() }
}
const field = (name: string) => screen.getByRole('textbox', { name })

describe('AddPlaceDialog', () => {
  it('names every field error and keeps focus in the form', async () => {
    const { handlers, user } = dialog()
    await user.type(field('Website'), 'not a link')
    await user.type(field('Latitude'), '12')
    await user.click(screen.getByRole('button', { name: 'Save place' }))
    expect(handlers.add).not.toHaveBeenCalled()
    expect(screen.getByText('Enter a name.')).toBeTruthy()
    expect(
      screen.getByText('Enter a web address that starts with https://.'),
    ).toBeTruthy()
    expect(
      screen.getByText(
        'Enter both latitude and longitude, or leave both empty.',
      ),
    ).toBeTruthy()
    expect(document.activeElement).not.toBe(document.body)
  })

  it('sends trimmed values once and hands the row on', async () => {
    let finish: () => void = () => undefined
    const add = vi.fn(
      (values: { name: string }) =>
        new Promise<{ id: string; name: string }>((resolve) => {
          finish = () => resolve({ id: 'new', name: values.name })
        }),
    )
    const { handlers, user } = dialog({ add })
    await user.type(field('Name'), '  Fushimi Inari  ')
    await user.type(field('City'), 'Kyoto')
    const save = screen.getByRole('button', { name: 'Save place' })
    await user.click(save)
    await user.click(screen.getByRole('button', { name: /Saving/ }))
    expect(add).toHaveBeenCalledOnce()
    expect(add.mock.calls[0]?.[0]).toMatchObject({
      name: 'Fushimi Inari',
      city: 'Kyoto',
      priceMinor: null,
      lat: null,
      lng: null,
    })
    finish()
    await waitFor(() =>
      expect(handlers.onAdded).toHaveBeenCalledWith({
        id: 'new',
        name: 'Fushimi Inari',
      }),
    )
  })

  it('fills both halves of a pasted position', async () => {
    const { user } = dialog()
    await user.click(field('Latitude'))
    await user.paste('35.0116, 135.7681')
    expect((field('Latitude') as HTMLInputElement).value).toBe('35.0116')
    expect((field('Longitude') as HTMLInputElement).value).toBe('135.7681')
  })

  it('keeps the entries after a failure the server reported', async () => {
    const { user } = dialog({ add: vi.fn().mockRejectedValue(failed) })
    // A reported failure carries an envelope: nothing was changed.
    await user.type(field('Name'), 'Cafe')
    await user.click(screen.getByRole('button', { name: 'Save place' }))
    await screen.findByText(/Your entries are still here/)
    expect((field('Name') as HTMLInputElement).value).toBe('Cafe')
  })

  it('says unconfirmed, re-reads and keeps the entries on a dropped connection', async () => {
    const { handlers, user } = dialog({
      add: vi.fn().mockRejectedValue(new Error('Failed to fetch')),
    })
    await user.type(field('Name'), 'Cafe')
    await user.click(screen.getByRole('button', { name: 'Save place' }))
    await screen.findByText(/could not confirm this place was saved/)
    expect(handlers.reread).toHaveBeenCalledOnce()
    expect((field('Name') as HTMLInputElement).value).toBe('Cafe')
  })

  it('shows the quota refusal as an alert with a link that opens a new tab', async () => {
    const { user } = dialog({
      add: vi.fn().mockRejectedValue(refusal('QUOTA_EXCEEDED')),
    })
    await user.type(field('Name'), 'Cafe')
    await user.click(screen.getByRole('button', { name: 'Save place' }))
    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toContain('limit on places')
    const link = screen.getByRole('link', { name: /See plans/ })
    expect(link.getAttribute('target')).toBe('_blank')
    expect((field('Name') as HTMLInputElement).value).toBe('Cafe')
  })

  it('closes at once when clean and asks first when dirty', async () => {
    const clean = dialog()
    await clean.user.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(clean.handlers.onClose).toHaveBeenCalledOnce()
    cleanup()

    const { handlers, user } = dialog()
    await user.type(field('Name'), 'Cafe')
    await user.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(handlers.onClose).not.toHaveBeenCalled()
    await user.click(screen.getByRole('button', { name: 'Keep editing' }))
    expect(handlers.onClose).not.toHaveBeenCalled()
    await user.click(screen.getByRole('button', { name: 'Cancel' }))
    await user.click(screen.getByRole('button', { name: 'Discard' }))
    expect(handlers.onClose).toHaveBeenCalledOnce()
  })
})

const place: SheetPlace = {
  id: 'p1',
  name: 'Fushimi Inari',
  notes: 'Go early',
  city: 'Kyoto',
  address: '68 Fukakusa',
  countryCode: 'JP',
  lat: 35.0116,
  lng: 135.7681,
  status: 'idea',
  priceMinor: 1500,
  currency: 'EUR',
  website: 'https://example.com',
  phone: '+81 75 000',
  imageUrl: null,
  labelIds: ['l1'],
  provenance: { tripName: 'Kyoto', tripStartDate: '2026-03-04' },
}

function sheet(props: Partial<Parameters<typeof PlaceSheet>[0]> = {}) {
  const handlers = {
    update: vi.fn(async (_values: PlaceValues) => undefined),
    remove: vi.fn(async () => undefined),
    setStatus: vi.fn(async () => undefined),
    readStatus: vi.fn(async () => 'idea' as const),
    onStatusSaved: vi.fn(async () => undefined),
    onSaved: vi.fn(async () => undefined),
    onRemoved: vi.fn(),
    onClose: vi.fn(),
    onAnnounce: vi.fn(),
    reread: vi.fn(async () => undefined),
    returnFocus: vi.fn(),
  }
  render(
    wrap(
      <PlaceSheet
        place={place}
        labels={[{ id: 'l1', name: 'Food', colour: '#123456' }]}
        savedByName="Ana"
        canManage
        ownerName="Ola"
        {...handlers}
        {...props}
      />,
    ),
  )
  return { handlers, user: userEvent.setup() }
}

describe('PlaceSheet', () => {
  it('reads the place closely with real links and the provenance line', () => {
    sheet()
    expect(
      screen.getByRole('link', { name: 'Website' }).getAttribute('href'),
    ).toBe('https://example.com')
    expect(
      screen.getByRole('link', { name: /Phone/ }).getAttribute('href'),
    ).toBe('tel:+81 75 000')
    expect(screen.getByText('Go early')).toBeTruthy()
    expect(screen.getByText('Saved by Ana')).toBeTruthy()
    expect(screen.getByText('Saved from Kyoto, March 2026')).toBeTruthy()
    expect(screen.getByText('Food')).toBeTruthy()
  })

  it('words the provenance for an undated and an unreadable trip', () => {
    sheet({
      place: {
        ...place,
        provenance: { tripName: 'Kyoto', tripStartDate: null },
      },
    })
    expect(screen.getByText('Saved from Kyoto')).toBeTruthy()
    cleanup()
    sheet({
      place: { ...place, provenance: { tripName: null, tripStartDate: null } },
    })
    expect(screen.getByText('Saved from a trip')).toBeTruthy()
  })

  it('offers no Remove to someone who cannot manage and says why', () => {
    sheet({ canManage: false })
    expect(screen.queryByRole('button', { name: 'Remove place' })).toBeNull()
    expect(
      screen.getByText('Only Ola or an admin can remove places.'),
    ).toBeTruthy()
    cleanup()
    sheet({ canManage: false, ownerName: null })
    expect(screen.getByText('Only an admin can remove places.')).toBeTruthy()
  })

  it('edits in place, saves, announces and returns focus to Edit', async () => {
    const { handlers, user } = sheet()
    await user.click(screen.getByRole('button', { name: 'Edit' }))
    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByRole('textbox', { name: /Name/ }),
      ),
    )
    const notes = screen.getByRole('textbox', { name: 'Notes' })
    await user.clear(notes)
    await user.type(notes, 'Go at dawn')
    await user.click(screen.getByRole('button', { name: 'Save changes' }))
    await waitFor(() => expect(handlers.update).toHaveBeenCalledOnce())
    expect(handlers.update.mock.calls[0]?.[0]).toMatchObject({
      name: 'Fushimi Inari',
      notes: 'Go at dawn',
      priceMinor: 1500,
    })
    await waitFor(() =>
      expect(handlers.onAnnounce).toHaveBeenCalledWith('Changes saved.'),
    )
    await waitFor(() =>
      expect(document.activeElement).toBe(
        screen.getByRole('button', { name: 'Edit' }),
      ),
    )
  })

  it('keeps an edit that failed and asks before cancelling a dirty one', async () => {
    const { handlers, user } = sheet({
      update: vi.fn().mockRejectedValue(failed),
    })
    await user.click(screen.getByRole('button', { name: 'Edit' }))
    const notes = screen.getByRole('textbox', { name: 'Notes' })
    await user.type(notes, '!')
    await user.click(screen.getByRole('button', { name: 'Save changes' }))
    await screen.findByText(/Your entries are still here/)
    expect((notes as HTMLTextAreaElement).value).toBe('Go early!')
    await user.click(screen.getByRole('button', { name: 'Cancel editing' }))
    expect(screen.getByText('Discard your changes?')).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Discard' }))
    expect(handlers.onClose).not.toHaveBeenCalled()
    expect(screen.getByRole('button', { name: 'Edit' })).toBeTruthy()
  })

  it('confirms a removal by name and reports it', async () => {
    const { handlers, user } = sheet()
    await user.click(screen.getByRole('button', { name: 'Remove place' }))
    expect(
      screen.getByText(
        'Remove Fushimi Inari from this collection? This cannot be undone.',
      ),
    ).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Remove' }))
    await waitFor(() => expect(handlers.remove).toHaveBeenCalledOnce())
    expect(handlers.onAnnounce).toHaveBeenCalledWith(
      'Fushimi Inari removed from this collection.',
    )
    expect(handlers.onRemoved).toHaveBeenCalledOnce()
  })

  it('says nothing was changed when a removal fails, and unconfirmed when it cannot know', async () => {
    const reported = sheet({ remove: vi.fn().mockRejectedValue(failed) })
    await reported.user.click(
      screen.getByRole('button', { name: 'Remove place' }),
    )
    await reported.user.click(screen.getByRole('button', { name: 'Remove' }))
    await screen.findByText(/Nothing was changed/)
    expect(reported.handlers.onRemoved).not.toHaveBeenCalled()
    cleanup()

    const dropped = sheet({
      remove: vi.fn().mockRejectedValue(new Error('Failed to fetch')),
    })
    await dropped.user.click(
      screen.getByRole('button', { name: 'Remove place' }),
    )
    await dropped.user.click(screen.getByRole('button', { name: 'Remove' }))
    await screen.findByText(/could not confirm this place was removed/)
    expect(dropped.handlers.reread).toHaveBeenCalledOnce()
  })
})
