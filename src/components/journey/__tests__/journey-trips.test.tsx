import '#/components/ui/__tests__/test-env'
import { useState } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Journal from '#/lib/i18n/messages/en/journal'
import Ui from '#/lib/i18n/messages/en/ui'
import { JourneyTrips } from '../journey-trips'
import type { TripImport, TripOffer } from '../trip-link-dialog'

const notices = vi.hoisted(() => ({ success: vi.fn(), error: vi.fn() }))
vi.mock('sonner', () => ({ toast: notices }))

const messages = {
  ...namespaceCatalogue('journal', Journal),
  ...namespaceCatalogue('ui', Ui),
}

const offer = (over: Partial<TripOffer> = {}): TripOffer => ({
  audience: 'workspace',
  audienceTripTitle: null,
  linkable: [{ tripId: 'lisbon', title: 'Lisbon', toAdd: 45 }],
  ...over,
})

function imports(
  ...results: Array<{ added: number; remaining: number } | Error>
): TripImport {
  const queue = [...results]
  return vi.fn(async () => {
    const next = queue.shift()!
    if (next instanceof Error) throw next
    return { ...next, skipped: 0 }
  })
}

function Story(props: {
  trips?: ReadonlyArray<{ tripId: string; title: string }>
  canManage?: boolean
  load?: () => Promise<TripOffer>
  importPlaces?: TripImport
  onImported?: () => void
}) {
  const [writes] = useState(() => ({
    load: props.load ?? (async () => offer()),
    importPlaces: props.importPlaces ?? imports(),
  }))
  return (
    <JourneyTrips
      journeyId="walk"
      trips={props.trips ?? []}
      canManage={props.canManage ?? true}
      writes={writes}
      onImported={async () => props.onImported?.()}
    />
  )
}

function show(props: Parameters<typeof Story>[0] = {}) {
  const user = userEvent.setup()
  const view = render(
    <I18nProvider locale="en" messages={messages}>
      <Story {...props} />
    </I18nProvider>,
  )
  return { user, ...view }
}

const opener = () =>
  screen.getByRole('button', { name: "Import a trip's places" })

async function choose(
  user: ReturnType<typeof userEvent.setup>,
  title = 'Lisbon',
) {
  await user.click(opener())
  await user.click(await screen.findByRole('combobox', { name: 'Trip' }))
  await user.click(await screen.findByRole('option', { name: title }))
}

const submit = () => screen.getByRole('button', { name: 'Import places' })

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

describe('the trips panel (#1100)', () => {
  it('shows nothing to a reader who can read none of the trips', () => {
    const { container } = show({ canManage: false })
    expect(container.textContent).toBe('')
  })

  it('invites the owner of an empty journal in', () => {
    show()
    expect(
      screen.getByText('This journal is not tied to a trip yet'),
    ).toBeDefined()
    expect(opener()).toBeDefined()
  })

  it('lists the trips, with no import for a reader', () => {
    show({ canManage: false, trips: [{ tripId: 'l', title: 'Lisbon' }] })
    expect(screen.getByText('Lisbon')).toBeDefined()
    expect(screen.queryByRole('button')).toBeNull()
  })
})

describe('the import dialog (#1100)', () => {
  it('states the count and the audience, then imports to the end in one click', async () => {
    const importPlaces = imports(
      { added: 30, remaining: 15 },
      { added: 15, remaining: 0 },
    )
    const onImported = vi.fn()
    const { user } = show({ importPlaces, onImported })

    await choose(user)
    expect(
      screen.getByText(
        'Adds 45 places as anchors; ones already here are skipped.',
      ),
    ).toBeDefined()
    expect(
      screen.getByText('Everyone in this workspace will see these places.', {
        exact: false,
      }),
    ).toBeDefined()

    await user.click(submit())

    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    expect(importPlaces).toHaveBeenCalledTimes(2)
    expect(importPlaces).toHaveBeenLastCalledWith({
      journeyId: 'walk',
      tripId: 'lisbon',
    })
    expect(notices.success).toHaveBeenCalledWith(
      'Added 45 places',
      expect.anything(),
    )
    expect(onImported).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(document.activeElement).toBe(opener()))
  })

  it('says as information that everything is already here', async () => {
    const { user } = show({
      load: async () =>
        offer({
          linkable: [{ tripId: 'lisbon', title: 'Lisbon', toAdd: 0 }],
        }),
      importPlaces: imports({ added: 0, remaining: 0 }),
    })

    await choose(user)
    await user.click(submit())

    const note = await screen.findByText(
      'Every place from that trip is already here',
    )
    expect(note.closest('[role="status"]')).not.toBeNull()
    expect(screen.queryByRole('alert')).toBeNull()
    expect(screen.getByRole('dialog')).toBeDefined()
    await waitFor(() => expect(document.activeElement).toBe(submit()))
  })

  it('reports a partial import and keeps the dialog for a retry', async () => {
    const onImported = vi.fn()
    const { user } = show({
      importPlaces: imports(
        { added: 30, remaining: 15 },
        new Error('dropped'),
        { added: 15, remaining: 0 },
      ),
      onImported,
    })

    await choose(user)
    await user.click(submit())

    const partial = await screen.findByText(
      'Added 30 of 45. Import again for the rest.',
    )
    expect(partial.closest('[tabindex="-1"]')).toBe(document.activeElement)
    expect(onImported).toHaveBeenCalledTimes(1)
    expect(
      screen.getByText(
        'Adds 15 places as anchors; ones already here are skipped.',
      ),
    ).toBeDefined()

    await user.click(submit())
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  })

  it('stops when a call adds nothing and leaves places behind', async () => {
    const importPlaces = imports({ added: 0, remaining: 15 })
    const { user } = show({ importPlaces })

    await choose(user)
    await user.click(submit())

    await screen.findByText('Added 0 of 45. Import again for the rest.')
    expect(importPlaces).toHaveBeenCalledTimes(1)
  })

  it('keeps the dialog open after a failure', async () => {
    const { user } = show({ importPlaces: imports(new Error('no')) })

    await choose(user)
    await user.click(submit())

    const failed = await screen.findByText(
      'The places were not imported. Nothing was added twice.',
    )
    expect(failed.closest('[tabindex="-1"]')).toBe(document.activeElement)
    expect(submit()).toBeDefined()
  })

  it.each([
    ['trip', 'Lisbon', 'Everyone who can open Lisbon will see these places.'],
    ['owner', null, 'Only you will see these places.'],
  ] as const)('names the %s audience', async (audience, title, sentence) => {
    const { user } = show({
      load: async () => offer({ audience, audienceTripTitle: title }),
    })

    await choose(user)

    expect(screen.getByText(sentence, { exact: false })).toBeDefined()
  })

  it('says why there is nothing to import', async () => {
    const { user } = show({ load: async () => offer({ linkable: [] }) })

    await user.click(opener())

    expect(await screen.findByText('No trips to import')).toBeDefined()
    expect(screen.queryByRole('button', { name: 'Import places' })).toBeNull()
  })

  it('offers to read the trips again, and returns focus on Escape', async () => {
    const load = vi
      .fn<() => Promise<TripOffer>>()
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValue(offer())
    const { user } = show({ load })

    await user.click(opener())
    await user.click(await screen.findByRole('button', { name: 'Try again' }))
    expect(await screen.findByRole('combobox', { name: 'Trip' })).toBeDefined()

    await user.keyboard('{Escape}')
    await waitFor(() => expect(document.activeElement).toBe(opener()))
  })
})
