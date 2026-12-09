import '#/components/ui/__tests__/test-env'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactNode } from 'react'
import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Modules from '#/lib/i18n/messages/en/modules'
import Ui from '#/lib/i18n/messages/en/ui'
import type * as PinsModule from '#/components/map/pins'
import { CollectionMap } from '../collection-map'
import { LoadMore } from '../load-more'

vi.mock('#/components/map', async () => {
  const actual: typeof PinsModule = await vi.importActual(
    '#/components/map/pins',
  )
  return {
    PlacePin: actual.PlacePin,
    MapCanvas: ({ children }: { children: ReactNode }) => (
      <div data-map-ready="true">{children}</div>
    ),
    MapMarker: ({ children }: { children: ReactNode }) => <div>{children}</div>,
    FitBounds: () => null,
    MapControls: () => null,
    MapAttribution: () => null,
  }
})

const messages = {
  ...namespaceCatalogue('modules', Modules),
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

const pin = (id: string, status = 'idea') => ({
  id,
  name: `Place ${id}`,
  lat: 10,
  lng: 20,
  status,
})

function map(props: Partial<Parameters<typeof CollectionMap>[0]> = {}) {
  const handlers = { onSelectPin: vi.fn(), onFixPosition: vi.fn() }
  render(
    wrap(
      <CollectionMap
        pins={[pin('a'), pin('b', 'visited')]}
        total={2}
        unmapped={0}
        first={{ id: 'a', name: 'Place a' }}
        highlightedId={null}
        {...handlers}
        {...props}
      />,
    ),
  )
  return { handlers, user: userEvent.setup() }
}

describe('CollectionMap', () => {
  it('names each pin with its place and its status, and keeps pins out of the tab order', () => {
    map()
    const first = screen.getByRole('button', { name: 'Place a, Idea' })
    expect(first.getAttribute('tabindex')).toBe('-1')
    expect(
      screen
        .getByRole('button', { name: 'Place b, Visited' })
        .querySelector('[data-pin-status="visited"]'),
    ).not.toBeNull()
  })

  it('selects a place from its pin', async () => {
    const { handlers, user } = map()
    await user.click(screen.getByRole('button', { name: 'Place b, Visited' }))
    expect(handlers.onSelectPin).toHaveBeenCalledWith('b')
  })

  it('is a collapsible strip: "Map" reports whether it is expanded, collapsed by default', async () => {
    const { user } = map()
    const toggle = screen.getByRole('button', { name: 'Map' })
    expect(toggle.getAttribute('aria-expanded')).toBe('false')
    await user.click(toggle)
    expect(toggle.getAttribute('aria-expanded')).toBe('true')
  })

  it('says how many places are not on the map when some are unmapped', () => {
    map({ total: 5, unmapped: 3 })
    expect(screen.getByText('3 places are not on the map.')).toBeTruthy()
  })

  it('says it cut the pins', () => {
    map({ total: 1200, unmapped: 0 })
    expect(screen.getByText('Showing the first 2 pins.')).toBeTruthy()
  })

  it('shows no map and a line with a link to the first place when no match has a position', async () => {
    const { handlers, user } = map({
      pins: [],
      total: 4,
      unmapped: 4,
      first: { id: 'a', name: 'Louvre' },
    })
    expect(screen.queryByRole('button', { name: 'Map' })).toBeNull()
    expect(document.querySelector('[data-map-ready]')).toBeNull()
    expect(
      screen.getByText('None of these 4 places has a position yet.'),
    ).toBeTruthy()
    await user.click(
      screen.getByRole('button', { name: 'Add a position to Louvre' }),
    )
    expect(handlers.onFixPosition).toHaveBeenCalledWith('a', expect.anything())
  })

  it('renders nothing when nothing matches', () => {
    map({ pins: [], total: 0, unmapped: 0, first: null })
    expect(document.body.textContent).toBe('')
  })
})

describe('LoadMore', () => {
  it('keeps focus and ignores activation while a page is on its way', async () => {
    const onLoad = vi.fn()
    render(wrap(<LoadMore busy failed={false} onLoad={onLoad} />))
    const button = screen.getByRole('button')
    expect(button.getAttribute('aria-busy')).toBe('true')
    expect(button.getAttribute('aria-disabled')).toBe('true')
    expect(button.hasAttribute('disabled')).toBe(false)
    await userEvent.setup().click(button)
    expect(onLoad).not.toHaveBeenCalled()
  })

  it('offers Try again in an inline alert after a failure and loads on activation', async () => {
    const onLoad = vi.fn()
    render(wrap(<LoadMore busy={false} failed onLoad={onLoad} />))
    expect(screen.getByRole('alert').textContent).toContain(
      'We could not load more places.',
    )
    await userEvent
      .setup()
      .click(screen.getByRole('button', { name: 'Try again' }))
    expect(onLoad).toHaveBeenCalledTimes(1)
  })

  it('says "Show more" when idle', () => {
    render(wrap(<LoadMore busy={false} failed={false} onLoad={() => {}} />))
    expect(screen.getByRole('button', { name: 'Show more' })).toBeTruthy()
  })
})
