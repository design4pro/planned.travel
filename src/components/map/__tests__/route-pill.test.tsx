// @vitest-environment jsdom
import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'

import { RoutePill } from '../route-pill'
import { MapAttribution } from '../map-attribution'

const harness = vi.hoisted(() => ({ basemap: 'available' }))

vi.mock('../map-context', () => ({
  useMapContext: () => ({ basemap: harness.basemap }),
  useAttributionSlot: () => {},
}))
vi.mock('../map-marker', () => ({
  MapMarker: ({ children }: { children: React.ReactNode }) => children,
}))

afterEach(() => {
  cleanup()
  harness.basemap = 'available'
})

it('shows the straight-line distance alone for a segment nobody routed', () => {
  render(<RoutePill at={[10, 1]} direct="1.2 km direct" road={null} />)
  const pill = screen.getByTestId('route-pill')
  expect(pill.textContent).toBe('1.2 km direct')
  expect(pill.getAttribute('data-routed')).toBeNull()
})

it('adds the road answer beside the straight line and keeps it off paper', () => {
  render(
    <RoutePill at={[10, 1]} direct="1.2 km direct" road="5m, 1.9 km by road" />,
  )
  expect(screen.getByTestId('route-pill').textContent).toBe(
    '5m, 1.9 km by road1.2 km direct',
  )
  expect(screen.getByText('5m, 1.9 km by road').className).toContain(
    'print:hidden',
  )
})

it('credits HERE only while a routed answer is on screen', () => {
  const { rerender } = render(<MapAttribution />)
  expect(screen.queryByRole('link', { name: /HERE/ })).toBeNull()
  rerender(<MapAttribution routed />)
  expect(screen.getByRole('link', { name: /HERE/ })).toBeDefined()
})

it('still credits HERE when the basemap is unavailable', () => {
  harness.basemap = 'unavailable'
  const { container, rerender } = render(<MapAttribution />)
  expect(container.textContent).toBe('')
  rerender(<MapAttribution routed />)
  expect(screen.getByRole('link', { name: /HERE/ })).toBeDefined()
})
