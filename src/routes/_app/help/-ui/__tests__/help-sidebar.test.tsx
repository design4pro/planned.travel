import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'

import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Ui from '#/lib/i18n/messages/en/ui'
import { HelpShell } from '../help-sidebar'
import { HelpArticlePending, HelpOverviewPending } from '../help-states'
import { renderHandbook } from './handbook-harness'

vi.mock('#/components/layout/error-state', () => ({ ErrorPanel: () => null }))

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
  }))
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const article = () =>
  renderHandbook((slug) => (
    <HelpShell slug={slug}>
      <h1 tabIndex={-1} data-part="help-article-title">
        Getting started
      </h1>
    </HelpShell>
  ))

const filterInput = async (scope = screen) =>
  (await scope.findByRole('textbox', {
    name: 'Find an article by title',
  })) as HTMLInputElement

const count = () => document.querySelector('[data-part="help-count"]')

describe('the contents', () => {
  it('marks the open article', async () => {
    article()
    const nav = await screen.findByRole('navigation', {
      name: 'Handbook contents',
    })
    expect(
      within(nav)
        .getByRole('link', { name: 'Getting started' })
        .getAttribute('aria-current'),
    ).toBe('page')
  })

  it('filters after a pause and announces the count', async () => {
    article()
    const input = await filterInput()
    expect(count()?.getAttribute('aria-live')).toBe('polite')
    expect(count()?.textContent).toBe('')
    fireEvent.change(input, { target: { value: 'zzz' } })
    expect(screen.queryByText('Nothing matches that')).toBeNull()
    await screen.findByText('Nothing matches that')
    expect(count()?.textContent).toBe('0 articles')
  })

  it.each(['Escape', 'Clear search'])(
    'empties the filter on %s and returns focus to it',
    async (way) => {
      article()
      const input = await filterInput()
      fireEvent.change(input, { target: { value: 'zzz' } })
      const clear = await screen.findByRole('button', { name: 'Clear search' })
      if (way === 'Escape') fireEvent.keyDown(input, { key: 'Escape' })
      else fireEvent.click(clear)
      expect(input.value).toBe('')
      expect(document.activeElement).toBe(input)
      await waitFor(() => expect(count()?.textContent).toBe('3 articles'))
    },
  )

  it('in the sheet, clears on the first Escape and closes on the next', async () => {
    article()
    fireEvent.click(await screen.findByRole('button', { name: 'Contents' }))
    const sheet = await screen.findByRole('dialog', { name: 'Contents' })
    const input = (await within(sheet).findByRole(
      'textbox',
    )) as HTMLInputElement
    fireEvent.change(input, { target: { value: 'get' } })
    fireEvent.keyDown(input, { key: 'Escape' })
    expect(input.value).toBe('')
    expect(sheet.getAttribute('data-state')).toBe('open')
    fireEvent.keyDown(input, { key: 'Escape' })
    await waitFor(() => expect(sheet.getAttribute('data-state')).toBe('closed'))
  })

  it('closes the sheet on choosing an article and asks it not to restore focus', async () => {
    article()
    fireEvent.click(await screen.findByRole('button', { name: 'Contents' }))
    const sheet = await screen.findByRole('dialog', { name: 'Contents' })
    fireEvent.click(
      within(sheet).getByRole('link', { name: 'Getting started' }),
    )
    await waitFor(() => expect(sheet.getAttribute('data-state')).toBe('closed'))
  })

  it('has no contents button on the overview', async () => {
    renderHandbook(
      (slug) => (
        <HelpShell slug={slug}>
          <p>overview</p>
        </HelpShell>
      ),
      '/help',
    )
    await screen.findByText('overview')
    expect(screen.queryByRole('button', { name: 'Contents' })).toBeNull()
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
      'Using planned.travel',
    )
  })
})

describe('pending pages', () => {
  it.each([
    ['article', HelpArticlePending, ['h-10', 'h-18', 'h-18', 'h-18']],
    ['overview', HelpOverviewPending, ['h-22', 'h-22', 'h-22']],
  ])('the %s skeleton holds its final heights', (_, Pending, heights) => {
    const { container } = render(
      <I18nProvider locale="en" messages={namespaceCatalogue('ui', Ui)}>
        <Pending />
      </I18nProvider>,
    )
    const root = container.firstElementChild!
    expect(root.getAttribute('aria-busy')).toBe('true')
    const bars = [...root.children].slice(1)
    expect(bars).toHaveLength(heights.length)
    heights.forEach((height, index) =>
      expect(bars[index]!.className).toContain(height),
    )
  })
})
