import '#/components/ui/__tests__/test-env'
import { useState } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Journal from '#/lib/i18n/messages/en/journal'
import Ui from '#/lib/i18n/messages/en/ui'
import { JourneyActions } from '../journey-actions'
import { JourneyShelf } from '../journey-shelf'
import type { JourneyWrites, SetJourneyStatus } from '../journey-actions'

const notices = vi.hoisted(() => ({ success: vi.fn(), error: vi.fn() }))
vi.mock('sonner', () => ({ toast: notices }))
vi.mock('@tanstack/react-router', () => ({
  useRouter: () => ({ invalidate: async () => {} }),
}))

const messages = {
  ...namespaceCatalogue('journal', Journal),
  ...namespaceCatalogue('ui', Ui),
}

interface Item {
  id: string
  title: string
  subtitle: null
  startedOn: null
  endedOn: null
  status: string
  canManage: boolean
}

const WALK: Item = {
  id: 'walk',
  title: 'A walk',
  subtitle: null,
  startedOn: null,
  endedOn: null,
  status: 'draft',
  canManage: true,
}
const RIDE: Item = {
  id: 'ride',
  title: 'A ride',
  subtitle: null,
  startedOn: null,
  endedOn: null,
  status: 'archived',
  canManage: true,
}

const writes = (setStatus: SetJourneyStatus): JourneyWrites => ({
  setStatus,
  update: async () => {},
  summary: async () => ({
    title: '',
    entries: 0,
    places: 0,
    photos: 0,
    requiresTitle: false,
  }),
  remove: async () => {},
})

/** The index as the route holds it: a saved status comes back through the loader. */
function Index({
  initial,
  fail = false,
}: {
  initial: ReadonlyArray<Item>
  fail?: boolean
}) {
  const [journeys, setJourneys] = useState(initial)
  return (
    <I18nProvider locale="en" messages={messages}>
      <JourneyShelf
        journeys={journeys}
        writes={writes(async ({ journeyId, status }) => {
          if (fail) throw new Error('refused')
          setJourneys((rows) =>
            rows.map((row) =>
              row.id === journeyId ? { ...row, status } : row,
            ),
          )
        })}
        renderTile={(journey) => <a href={`#${journey.id}`}>{journey.title}</a>}
        tail={<li>Write the next one</li>}
      />
    </I18nProvider>
  )
}

const trigger = (title: string) =>
  screen.getByRole('button', { name: `Actions for ${title}` })
const summary = (container: HTMLElement) => container.querySelector('summary')

async function choose(title: string, item: RegExp) {
  const user = userEvent.setup()
  await user.click(trigger(title))
  await user.click(await screen.findByRole('menuitem', { name: item }))
  return user
}

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

describe('JourneyShelf', () => {
  it('renders no archived section when nothing is archived', () => {
    const { container } = render(<Index initial={[WALK]} />)

    expect(container.querySelector('details')).toBeNull()
  })

  it('keeps archived journals in a closed disclosure that counts them', () => {
    const { container } = render(<Index initial={[WALK, RIDE]} />)

    expect(summary(container)?.textContent).toBe('Archived (1)')
    expect(container.querySelector('details')?.open).toBe(false)
    expect(
      container.querySelector('details [data-journey="ride"]'),
    ).not.toBeNull()
    expect(container.querySelector('details [data-journey="walk"]')).toBeNull()
  })

  it('puts the menu beside the card link, never inside it', () => {
    render(<Index initial={[WALK]} />)

    expect(trigger('A walk').closest('a')).toBeNull()
  })

  it('offers no menu on a journal the server says the reader cannot manage', () => {
    render(<Index initial={[{ ...WALK, canManage: false }]} />)

    expect(screen.queryByRole('button')).toBeNull()
  })

  it('says an archived journal still counts, in the menu and the notice', async () => {
    const user = userEvent.setup()
    render(<Index initial={[WALK]} />)

    await user.click(trigger('A walk'))
    const item = await screen.findByRole('menuitem', { name: 'Archive' })
    const hint = document.getElementById(
      item.getAttribute('aria-describedby') ?? '',
    )
    expect(hint?.textContent).toBe(
      "Tucks it away. It still counts toward your plan's journal limit.",
    )
    await user.click(item)

    await waitFor(() =>
      expect(notices.success).toHaveBeenCalledWith(
        'Archived',
        expect.objectContaining({
          description: "It still counts toward your plan's journal limit.",
        }),
      ),
    )
  })

  it('moves focus to the closed Archived summary after archiving', async () => {
    const { container } = render(<Index initial={[WALK]} />)

    await choose('A walk', /^Archive$/)

    await waitFor(() => expect(document.activeElement).toBe(summary(container)))
  })

  it('moves focus to the moved tile’s menu when the section is open', async () => {
    const { container } = render(<Index initial={[WALK, RIDE]} />)
    await userEvent.setup().click(summary(container) as HTMLElement)

    await choose('A walk', /^Archive$/)

    await waitFor(() => {
      expect(document.activeElement).toBe(trigger('A walk'))
      expect(trigger('A walk').closest('details')).not.toBeNull()
    })
  })

  it('moves focus to the restored tile’s menu in the grid', async () => {
    const { container } = render(<Index initial={[WALK, RIDE]} />)
    await userEvent.setup().click(summary(container) as HTMLElement)

    await choose('A ride', /^Restore$/)

    await waitFor(() => {
      expect(container.querySelector('details')).toBeNull()
      expect(document.activeElement).toBe(trigger('A ride'))
    })
    expect(notices.success).toHaveBeenCalledWith(
      'Restored as a draft',
      expect.anything(),
    )
  })

  it('keeps the tile and its focus when the change is refused', async () => {
    render(<Index initial={[WALK]} fail />)

    await choose('A walk', /^Archive$/)

    await waitFor(() =>
      expect(notices.error).toHaveBeenCalledWith(
        'That did not change. Try again.',
        expect.objectContaining({ description: '' }),
      ),
    )
    expect(document.activeElement).toBe(trigger('A walk'))
  })
})

describe('JourneyActions on a story', () => {
  it('returns focus to its trigger, which stays', async () => {
    const setStatus = vi.fn(async () => {})
    render(
      <I18nProvider locale="en" messages={messages}>
        <JourneyActions journey={WALK} writes={writes(setStatus)} />
      </I18nProvider>,
    )

    await choose('A walk', /^Archive$/)

    await waitFor(() => expect(notices.success).toHaveBeenCalled())
    expect(setStatus).toHaveBeenCalledWith({
      journeyId: 'walk',
      status: 'archived',
    })
    expect(document.activeElement).toBe(trigger('A walk'))
  })
})
