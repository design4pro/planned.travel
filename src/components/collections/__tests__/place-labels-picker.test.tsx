import '#/components/ui/__tests__/test-env'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ComponentProps, ReactNode } from 'react'
import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Modules from '#/lib/i18n/messages/en/modules'
import Ui from '#/lib/i18n/messages/en/ui'
import { PlaceLabelsPicker } from '../place-labels-picker'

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

const label = (id: string, name = id) => ({ id, name, colour: '#123456' })
const food = label('food', 'Food')
const rain = label('rain', 'Rain')
const button = (name: string) => screen.getByRole('button', { name })

type PickerProps = ComponentProps<typeof PlaceLabelsPicker>

async function picker(props: Partial<PickerProps> = {}) {
  render(
    wrap(
      <PlaceLabelsPicker
        place={{ id: 'place', name: 'Cafe', labelIds: ['food'] }}
        labels={[food, rain]}
        setLabels={vi.fn()}
        onSaved={async () => undefined}
        onFailed={vi.fn()}
        onManage={vi.fn()}
        {...props}
      />,
    ),
  )
  const user = userEvent.setup()
  await user.click(button('Labels for Cafe'))
  return user
}
const box = (name: string) => screen.getByRole('checkbox', { name })

describe('PlaceLabelsPicker', () => {
  it('sends the full set and blocks a second write while one is in flight', async () => {
    let finish: () => void = () => undefined
    const setLabels = vi.fn(
      () =>
        new Promise<{ labelIds: Array<string> }>((resolve) => {
          finish = () => resolve({ labelIds: ['food', 'rain'] })
        }),
    )
    const user = await picker({ setLabels })
    await user.click(box('Rain'))
    expect(setLabels).toHaveBeenCalledWith({
      collectionPlaceId: 'place',
      labelIds: ['food', 'rain'],
    })
    expect(box('Food').getAttribute('aria-disabled')).toBe('true')
    await user.click(box('Food'))
    expect(setLabels).toHaveBeenCalledOnce()
    finish()
    await waitFor(() =>
      expect(box('Food').getAttribute('aria-disabled')).toBe('false'),
    )
    expect(box('Rain').getAttribute('aria-checked')).toBe('true')
  })

  it('returns to the saved set after a failure and retries', async () => {
    const onFailed = vi.fn()
    const setLabels = vi
      .fn()
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValue({ labelIds: [] })
    const user = await picker({ setLabels, onFailed })
    await user.click(box('Food'))
    await waitFor(() => expect(button('Try again')).toBeTruthy())
    expect(box('Food').getAttribute('aria-checked')).toBe('true')
    expect(onFailed).toHaveBeenCalledOnce()
    await user.click(button('Try again'))
    await waitFor(() =>
      expect(box('Food').getAttribute('aria-checked')).toBe('false'),
    )
    expect(setLabels).toHaveBeenLastCalledWith({
      collectionPlaceId: 'place',
      labelIds: [],
    })
  })

  it('describes every unchecked box once a place carries sixteen labels', async () => {
    const labels = Array.from({ length: 17 }, (_, index) =>
      label(`label ${index}`),
    )
    const setLabels = vi.fn()
    const user = await picker({
      labels,
      setLabels,
      place: {
        id: 'place',
        name: 'Cafe',
        labelIds: labels.slice(0, 16).map((row) => row.id),
      },
    })
    const reason = screen.getByText('A place can carry up to 16 labels.')
    const extra = box('label 16')
    expect(extra.getAttribute('aria-disabled')).toBe('true')
    expect(extra.getAttribute('aria-describedby')).toBe(reason.id)
    expect(extra.hasAttribute('disabled')).toBe(false)
    expect(box('label 0').getAttribute('aria-disabled')).toBe('false')
    await user.click(extra)
    expect(setLabels).not.toHaveBeenCalled()
  })

  it('links into the manager when the collection has no labels', async () => {
    const onManage = vi.fn()
    const user = await picker({ labels: [], onManage })
    await user.click(button('Manage labels'))
    expect(onManage).toHaveBeenCalledWith(button('Labels for Cafe'))
  })
})
