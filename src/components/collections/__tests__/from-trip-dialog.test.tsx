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
import { placesToAdd } from '#/lib/collections/dedupe'
import { FromTripDialog } from '../from-trip-dialog'
import type { TripPlaceChoice } from '../from-trip-dialog'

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

const trips = [
  { id: 'rome', title: 'Rome', placeCount: 3, visibleToWorkspace: true },
  { id: 'empty', title: 'Empty trip', placeCount: 0, visibleToWorkspace: true },
  { id: 'quiet', title: 'Quiet', placeCount: 1, visibleToWorkspace: false },
]
const place = (
  id: string,
  name: string,
  alreadySaved = false,
): TripPlaceChoice => ({ id, name, city: null, address: null, alreadySaved })
const rome = {
  tripTitle: 'Rome',
  visibleToWorkspace: true,
  places: [
    place('a', 'Pantheon'),
    place('b', 'Colosseum'),
    place('c', 'Forum', true),
  ],
}

function open(
  props: Partial<React.ComponentProps<typeof FromTripDialog>> = {},
) {
  const add = vi.fn(async () => ({ added: 2, skipped: 0 }))
  const onAnnounce = vi.fn()
  const onClose = vi.fn()
  const onAdded = vi.fn()
  render(
    wrap(
      <FromTripDialog
        sharing="private"
        loadTrips={async () => ({ trips })}
        loadPlaces={async ({ tripId }) =>
          tripId === 'quiet'
            ? { ...rome, tripTitle: 'Quiet', visibleToWorkspace: false }
            : rome
        }
        add={add}
        onAdded={onAdded}
        onAnnounce={onAnnounce}
        onClose={onClose}
        reread={async () => undefined}
        returnFocus={vi.fn()}
        {...props}
      />,
    ),
  )
  return { user: userEvent.setup(), add, onAnnounce, onClose, onAdded }
}

describe('FromTripDialog', () => {
  it('lists a trip without places as unselectable, with its reason', async () => {
    const { user } = open()
    const row = await screen.findByRole('button', { name: /Empty trip/ })
    expect(row.getAttribute('aria-disabled')).toBe('true')
    expect(row.getAttribute('aria-describedby')).not.toBeNull()
    await user.click(row)
    expect(screen.queryByRole('heading', { name: /Places in/ })).toBeNull()
  })

  it('moves focus to the places heading, and back to the chosen trip', async () => {
    const { user } = open()
    await user.click(await screen.findByRole('button', { name: /Rome/ }))
    const heading = await screen.findByRole('heading', {
      name: 'Places in Rome',
    })
    expect(document.activeElement).toBe(heading)
    await user.click(screen.getByRole('button', { name: 'Back to trips' }))
    const row = await screen.findByRole('button', { name: /Rome/ })
    expect(document.activeElement).toBe(row)
  })

  it('leaves a place already in the collection unticked and unselectable', async () => {
    const { user } = open()
    await user.click(await screen.findByRole('button', { name: /Rome/ }))
    const forum = await screen.findByRole('checkbox', { name: /Forum/ })
    expect(forum.getAttribute('aria-disabled')).toBe('true')
    expect(forum.getAttribute('aria-checked')).toBe('false')
    await user.click(forum)
    expect(forum.getAttribute('aria-checked')).toBe('false')
    expect(screen.getByText('Already in this collection')).toBeTruthy()
  })

  it('carries the count on the button and adds exactly what was ticked', async () => {
    const { user, add, onAnnounce, onClose } = open()
    await user.click(await screen.findByRole('button', { name: /Rome/ }))
    const none = await screen.findByRole('button', { name: 'Add places' })
    expect(none.getAttribute('aria-disabled')).toBe('true')
    await user.click(none)
    expect(add).not.toHaveBeenCalled()
    await user.click(screen.getByRole('checkbox', { name: /Pantheon/ }))
    await user.click(screen.getByRole('checkbox', { name: /Colosseum/ }))
    expect(screen.getByText('2 places will be added')).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Add 2 places' }))
    await waitFor(() => expect(onClose).toHaveBeenCalled())
    expect(add).toHaveBeenCalledWith({ tripId: 'rome', placeIds: ['a', 'b'] })
    expect(onAnnounce).toHaveBeenCalledWith('2 places added.')
  })

  it('announces the ones that were already there', async () => {
    const { user, onAnnounce } = open({
      add: async () => ({ added: 1, skipped: 1 }),
    })
    await user.click(await screen.findByRole('button', { name: /Rome/ }))
    await user.click(await screen.findByRole('checkbox', { name: /Pantheon/ }))
    await user.click(screen.getByRole('checkbox', { name: /Colosseum/ }))
    await user.click(screen.getByRole('button', { name: 'Add 2 places' }))
    await waitFor(() =>
      expect(onAnnounce).toHaveBeenCalledWith(
        '1 place added. 1 was already there.',
      ),
    )
  })

  it('keeps each trip’s ticks across Back', async () => {
    const { user } = open()
    await user.click(await screen.findByRole('button', { name: /Rome/ }))
    await user.click(await screen.findByRole('checkbox', { name: /Pantheon/ }))
    await user.click(screen.getByRole('button', { name: 'Back to trips' }))
    await user.click(await screen.findByRole('button', { name: /Rome/ }))
    const box = await screen.findByRole('checkbox', { name: /Pantheon/ })
    expect(box.getAttribute('aria-checked')).toBe('true')
  })

  it('stops at 100 ticks and says why on the rest', async () => {
    const many = Array.from({ length: 105 }, (_, index) =>
      place(`p${index}`, `Place ${index}`),
    )
    const { user } = open({
      loadPlaces: async () => ({ ...rome, places: many }),
    })
    await user.click(await screen.findByRole('button', { name: /Rome/ }))
    const boxes = await screen.findAllByRole('checkbox')
    for (const box of boxes.slice(0, 100)) {
      await user.click(box)
    }
    expect(boxes[100]!.getAttribute('aria-disabled')).toBe('true')
    await user.click(boxes[100]!)
    expect(boxes[100]!.getAttribute('aria-checked')).toBe('false')
    expect(
      screen.getAllByText('100 selected, the most you can add at once').length,
    ).toBeGreaterThan(0)
    expect(screen.getByRole('button', { name: 'Add 100 places' })).toBeTruthy()
  }, 30_000)

  it('says before the add that a private trip’s notes are left out of a shared collection', async () => {
    const { user } = open({ sharing: 'organization' })
    await user.click(await screen.findByRole('button', { name: /Quiet/ }))
    await screen.findByRole('checkbox', { name: /Pantheon/ })
    expect(
      screen.getByText(/notes and descriptions are left out of the copies/),
    ).toBeTruthy()
  })

  it('does not say it for a private collection', async () => {
    const { user } = open({ sharing: 'private' })
    await user.click(await screen.findByRole('button', { name: /Quiet/ }))
    await screen.findByRole('checkbox', { name: /Pantheon/ })
    expect(screen.queryByText(/left out of the copies/)).toBeNull()
  })

  it('shows a load failure with a way to try again', async () => {
    const loadTrips = vi
      .fn()
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValue({ trips })
    const { user } = open({ loadTrips })
    await screen.findByText('We could not load your trips.')
    await user.click(screen.getByRole('button', { name: 'Try again' }))
    expect(await screen.findByRole('button', { name: /Rome/ })).toBeTruthy()
  })

  it('keeps the ticks and says so when the add could not be confirmed', async () => {
    const { user, onClose } = open({
      add: async () => {
        throw new Error('dropped')
      },
    })
    await user.click(await screen.findByRole('button', { name: /Rome/ }))
    await user.click(await screen.findByRole('checkbox', { name: /Pantheon/ }))
    await user.click(screen.getByRole('button', { name: 'Add 1 place' }))
    await screen.findByText(/could not confirm the places were added/)
    expect(onClose).not.toHaveBeenCalled()
    expect(
      screen
        .getByRole('checkbox', { name: /Pantheon/ })
        .getAttribute('aria-checked'),
    ).toBe('true')
  })

  it('promises the count the server will add', () => {
    const existing = [
      {
        name: 'Forum',
        lat: null,
        lng: null,
        city: null,
        countryCode: null,
        sourcePlaceId: null,
      },
    ]
    const candidates = [
      {
        name: 'Pantheon',
        lat: null,
        lng: null,
        city: null,
        countryCode: null,
        sourcePlaceId: null,
      },
      {
        name: ' forum ',
        lat: null,
        lng: null,
        city: null,
        countryCode: null,
        sourcePlaceId: null,
      },
    ]
    expect(placesToAdd(candidates, existing).add).toHaveLength(1)
  })
})
