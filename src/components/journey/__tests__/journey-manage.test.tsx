import '#/components/ui/__tests__/test-env'
import { useState } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Journal from '#/lib/i18n/messages/en/journal'
import Modules from '#/lib/i18n/messages/en/modules'
import Shell from '#/lib/i18n/messages/en/shell'
import Ui from '#/lib/i18n/messages/en/ui'
import { JourneyShelf } from '../journey-shelf'
import type { JournalDeleteSummary, JourneyWrites } from '../journey-actions'

const notices = vi.hoisted(() => ({ success: vi.fn(), error: vi.fn() }))
vi.mock('sonner', () => ({ toast: notices }))
vi.mock('@tanstack/react-router', () => ({
  useRouter: () => ({ invalidate: async () => {} }),
}))

const messages = {
  ...namespaceCatalogue('journal', Journal),
  ...namespaceCatalogue('modules', Modules),
  ...namespaceCatalogue('shell', Shell),
  ...namespaceCatalogue('ui', Ui),
}

interface Item {
  id: string
  title: string
  subtitle: string | null
  startedOn: string | null
  endedOn: string | null
  status: string
  canManage: boolean
}

const item = (id: string, title: string): Item => ({
  id,
  title,
  subtitle: null,
  startedOn: '2026-04-10',
  endedOn: null,
  status: 'draft',
  canManage: true,
})

const WALK = item('walk', 'A walk')
const RIDE = item('ride', 'A ride')
const SAIL = item('sail', 'A sail')

const FULL: JournalDeleteSummary = {
  title: 'A walk',
  entries: 2,
  places: 1,
  photos: 3,
  requiresTitle: true,
}
const EMPTY: JournalDeleteSummary = {
  title: 'A walk',
  entries: 0,
  places: 0,
  photos: 0,
  requiresTitle: false,
}

function writes(over: Partial<JourneyWrites> = {}): JourneyWrites {
  return {
    setStatus: vi.fn(async () => {}),
    update: vi.fn(async () => {}),
    summary: vi.fn(async () => FULL),
    remove: vi.fn(async () => {}),
    ...over,
  }
}

function Index({
  initial,
  calls,
}: {
  initial: ReadonlyArray<Item>
  calls: JourneyWrites
}) {
  const [journeys, setJourneys] = useState(initial)
  return (
    <I18nProvider locale="en" messages={messages}>
      <main>
        <h1>Journey</h1>
        <JourneyShelf
          journeys={journeys}
          writes={{
            ...calls,
            remove: async (input) => {
              await calls.remove(input)
              setJourneys((rows) =>
                rows.filter((row) => row.id !== input.journeyId),
              )
            },
          }}
          renderTile={(journey) => (
            <a href={`#${journey.id}`}>{journey.title}</a>
          )}
          tail={<li>Write the next one</li>}
        />
      </main>
    </I18nProvider>
  )
}

const trigger = (title: string) =>
  screen.getByRole('button', { name: `Actions for ${title}` })

async function choose(title: string, name: string) {
  const user = userEvent.setup()
  await user.click(trigger(title))
  await user.click(await screen.findByRole('menuitem', { name }))
  return user
}

const button = (name: string) => screen.getByRole('button', { name })
const field = (name: RegExp) => screen.getByLabelText(name) as HTMLInputElement

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

describe('editing a journal', () => {
  it('saves the four details and returns focus to the menu', async () => {
    const calls = writes()
    render(<Index initial={[WALK]} calls={calls} />)
    const user = await choose('A walk', 'Edit details')

    await user.clear(field(/^Title/))
    await user.type(field(/^Title/), 'A long walk')
    await user.click(button('Save changes'))

    expect(calls.update).toHaveBeenCalledWith({
      journeyId: 'walk',
      title: 'A long walk',
      subtitle: '',
      startedOn: '2026-04-10',
      endedOn: '',
    })
    await waitFor(() => {
      expect(document.activeElement).toBe(trigger('A walk'))
    })
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('keeps the sheet and its values after a failed save', async () => {
    const calls = writes({
      update: vi.fn(async () => {
        throw new Error('offline')
      }),
    })
    render(<Index initial={[WALK]} calls={calls} />)
    const user = await choose('A walk', 'Edit details')

    await user.type(field(/^Subtitle/), 'Two days')
    await user.click(button('Save changes'))

    const alert = await screen.findByText(
      'That did not save. Nothing was changed.',
    )
    expect(field(/^Subtitle/).value).toBe('Two days')
    expect(button('Try again')).toBeDefined()
    expect(document.activeElement?.contains(alert)).toBe(true)
  })

  it('refuses an end before the start on the form', async () => {
    const calls = writes()
    render(<Index initial={[WALK]} calls={calls} />)
    const user = await choose('A walk', 'Edit details')

    await user.type(field(/^Ended/), '2026-04-09')

    expect(screen.getByText('The end date is before the start.')).toBeDefined()
    expect(button('Save changes').getAttribute('disabled')).not.toBeNull()
  })

  it('returns focus to the menu when cancelled', async () => {
    render(<Index initial={[WALK]} calls={writes()} />)
    const user = await choose('A walk', 'Edit details')

    await user.click(button('Cancel'))

    await waitFor(() => {
      expect(document.activeElement).toBe(trigger('A walk'))
    })
  })
})

describe('deleting a journal', () => {
  const confirm = () => button('Delete journal')

  it('names what it holds and arms only on the exact title', async () => {
    const calls = writes()
    render(<Index initial={[WALK]} calls={calls} />)
    const user = await choose('A walk', 'Delete...')

    expect(
      await screen.findByText(
        'This journal holds 2 entries, 1 place and 3 photographs.',
      ),
    ).toBeDefined()
    expect(screen.getByText(/Archive it instead/)).toBeDefined()
    expect(confirm().getAttribute('disabled')).not.toBeNull()

    await user.type(field(/^Journal title/), 'a walk')
    expect(confirm().getAttribute('disabled')).not.toBeNull()

    await user.clear(field(/^Journal title/))
    await user.type(field(/^Journal title/), 'A walk')
    await user.click(confirm())

    expect(calls.remove).toHaveBeenCalledWith({
      journeyId: 'walk',
      confirmTitle: 'A walk',
    })
  })

  it('takes one confirmation for an empty journal', async () => {
    const calls = writes({ summary: vi.fn(async () => EMPTY) })
    render(<Index initial={[WALK]} calls={calls} />)
    const user = await choose('A walk', 'Delete...')

    await screen.findByText(/This journal holds 0 entries/)
    expect(screen.queryByLabelText(/^Journal title/)).toBeNull()
    await user.click(confirm())

    expect(calls.remove).toHaveBeenCalledWith({ journeyId: 'walk' })
  })

  it('says it is loading, then offers a retry and no delete on failure', async () => {
    let fail: () => void = () => {}
    const summary = vi
      .fn<JourneyWrites['summary']>()
      .mockImplementationOnce(
        () =>
          new Promise((_, reject) => {
            fail = () => reject(new Error('offline'))
          }),
      )
      .mockResolvedValue(EMPTY)
    render(<Index initial={[WALK]} calls={writes({ summary })} />)
    const user = await choose('A walk', 'Delete...')

    expect(
      screen.getByRole('status', { name: 'Loading what this journal holds' }),
    ).toBeDefined()
    fail()
    await screen.findByText('Nothing was deleted. Try again.')
    expect(screen.queryByRole('button', { name: 'Delete journal' })).toBeNull()

    await user.click(button('Try again'))

    await screen.findByText(/This journal holds 0 entries/)
  })

  it('cancels on Escape and returns focus to the menu', async () => {
    const calls = writes()
    render(<Index initial={[WALK]} calls={calls} />)
    const user = await choose('A walk', 'Delete...')

    await user.keyboard('{Escape}')

    await waitFor(() => {
      expect(document.activeElement).toBe(trigger('A walk'))
    })
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(calls.remove).not.toHaveBeenCalled()
  })

  it('stays open when the delete fails', async () => {
    const calls = writes({
      summary: vi.fn(async () => EMPTY),
      remove: vi.fn(async () => {
        throw new Error('offline')
      }),
    })
    render(<Index initial={[WALK]} calls={calls} />)
    const user = await choose('A walk', 'Delete...')
    await screen.findByText(/This journal holds/)

    await user.click(confirm())

    const alert = await screen.findByText(
      'The journal was not deleted. Nothing was removed.',
    )
    expect(screen.getByRole('dialog')).toBeDefined()
    expect(document.activeElement?.contains(alert)).toBe(true)
  })

  it.each([
    ['the next tile', [WALK, RIDE, SAIL], 'A ride', 'A sail'],
    ['the previous tile', [WALK, RIDE], 'A ride', 'A walk'],
    ['the page heading', [WALK], 'A walk', 'Journey'],
  ])('moves focus to %s', async (_what, initial, doomed, next) => {
    const calls = writes({ summary: vi.fn(async () => EMPTY) })
    render(<Index initial={initial} calls={calls} />)
    const user = await choose(doomed, 'Delete...')
    await screen.findByText(/This journal holds/)

    await user.click(confirm())

    await waitFor(() => {
      expect(document.activeElement?.textContent).toBe(next)
    })
    expect(notices.success).toHaveBeenCalledWith(
      'Journal deleted',
      expect.anything(),
    )
  })
})
