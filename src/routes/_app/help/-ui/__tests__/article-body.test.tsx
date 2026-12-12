import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, screen, waitFor } from '@testing-library/react'

import { ArticleBody } from '../article-body'
import { renderHandbook } from './handbook-harness'

import type { HelpArticle } from '../../-content'

const KEY = 'settings.help.article.getting-started'

const article: HelpArticle = {
  slug: 'getting-started',
  title: `${KEY}.title`,
  summary: `${KEY}.summary`,
  blocks: [
    {
      kind: 'heading',
      level: 2,
      text: `${KEY}.trip.heading`,
      anchor: 'starting-a-trip',
    },
    { kind: 'paragraph', text: `${KEY}.intro` },
    { kind: 'list', ordered: false, items: [`${KEY}.around.atlas`] },
    {
      kind: 'steps',
      items: [
        { title: `${KEY}.trip.new.title`, detail: `${KEY}.trip.new.detail` },
      ],
    },
    {
      kind: 'callout',
      tone: 'info',
      title: `${KEY}.trip.undated.title`,
      text: `${KEY}.trip.undated.body`,
    },
    {
      kind: 'shortcut',
      keys: ['Shift', 'Enter'],
      description: `${KEY}.summary`,
    },
    {
      kind: 'link',
      to: '/settings',
      label: `${KEY}.next.settings.label`,
      description: `${KEY}.next.settings.description`,
    },
  ],
}

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  Element.prototype.scrollIntoView = vi.fn()
  vi.stubGlobal('CSS', { escape: (value: string) => value })
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const open = (path?: string) =>
  renderHandbook(() => <ArticleBody article={article} />, path)

describe('an article', () => {
  it('has its title as the only h1 and renders each block', async () => {
    open()
    const title = await screen.findByRole('heading', { level: 1 })
    expect(title.textContent).toBe('Getting started')
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(
      'Starting a trip',
    )
    expect(screen.getAllByRole('list')).toHaveLength(2)
    expect(
      screen.getByRole('link', { name: /Settings/ }).getAttribute('href'),
    ).toBe('/settings')
  })

  it('renders a callout as a note that is not announced', async () => {
    open()
    const note = await screen.findByRole('note')
    expect(note.getAttribute('aria-live')).toBe('off')
    expect(note.textContent).toContain('No dates yet?')
  })

  it('keeps the key names of a shortcut as text', async () => {
    const { container } = open()
    await screen.findByRole('heading', { level: 1 })
    expect(
      [...container.querySelectorAll('kbd')].map((cap) => cap.textContent),
    ).toEqual(['Shift', 'Enter'])
  })

  it('names the section link after its section and copies the address', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { clipboard: { writeText } })
    const { router } = open()
    const link = await screen.findByRole('link', {
      name: 'Copy link to Starting a trip',
    })
    expect(link.getAttribute('href')).toBe('#starting-a-trip')
    fireEvent.click(link)
    await waitFor(() =>
      expect(screen.getByRole('status').textContent).toBe('Link copied'),
    )
    expect(writeText.mock.calls[0]?.[0]).toContain('#starting-a-trip')
    expect(router.state.location.hash).toBe('starting-a-trip')
  })

  it('says so when the clipboard refuses', async () => {
    vi.stubGlobal('navigator', {
      clipboard: { writeText: vi.fn().mockRejectedValue(new Error('no')) },
    })
    open()
    fireEvent.click(
      await screen.findByRole('link', {
        name: 'Copy link to Starting a trip',
      }),
    )
    await waitFor(() =>
      expect(screen.getByRole('status').textContent).toContain(
        'The link could not be copied.',
      ),
    )
  })

  it('moves focus to the heading a deep link names', async () => {
    open('/help/getting-started#starting-a-trip')
    await waitFor(() =>
      expect(document.activeElement?.id).toBe('starting-a-trip'),
    )
  })
})
