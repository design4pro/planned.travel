// The board mounts Radix-backed primitives, which need the pointer-capture and scroll stubs jsdom
// does not implement.
import '#/components/ui/__tests__/test-env'

import { afterEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'

import { TooltipProvider, toast } from '#/components/ui'
import type * as Components from '#/components/ui'
import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Modules from '#/lib/i18n/messages/en/modules'
import Shell from '#/lib/i18n/messages/en/shell'
import Ui from '#/lib/i18n/messages/en/ui'
import {
  moveItemToCategoryFn,
  reorderListCategoriesFn,
  setListItemsDoneFn,
} from '#/server/fns/lists'
import { ListsBoard } from '../lists-board'

import type { Catalogue } from '#/lib/i18n'
import type { ListData, ListItemData } from '../types'

/** Folding, ordering and ticking a group (#854), and where focus lands. */
const EN: Catalogue = {
  ...namespaceCatalogue('modules', Modules),
  ...namespaceCatalogue('shell', Shell),
  ...namespaceCatalogue('ui', Ui),
}

vi.mock('#/server/fns/lists', () => ({
  setCategoryAssigneesFn: vi.fn(),
  adoptListCategoriesFn: vi.fn(),
  seedStarterSetFn: vi.fn(),
  deleteListCategoryFn: vi.fn(),
  renameListCategoryFn: vi.fn(),
  createListCategoryFn: vi.fn(),
  createListItemFn: vi.fn(),
  deleteListFn: vi.fn(),
  deleteListItemFn: vi.fn(),
  resetListFn: vi.fn(),
  reorderListItemsFn: vi.fn(),
  setListItemsDoneFn: vi.fn(),
  updateListItemFn: vi.fn(),
  moveItemToCategoryFn: vi.fn(),
  reorderListCategoriesFn: vi.fn(),
  createListFn: vi.fn(),
  updateListFn: vi.fn(),
  loadListTemplatesFn: vi.fn(),
  applyListTemplateFn: vi.fn(),
}))
vi.mock('#/server/fns/list-templates', () => ({
  saveListAsTemplateFn: vi.fn(),
  deleteListTemplateFn: vi.fn(),
  renameListTemplateFn: vi.fn(),
}))
const invalidate = vi.hoisted(() => vi.fn())
vi.mock('@tanstack/react-router', () => ({
  useRouter: () => ({ invalidate }),
}))
vi.mock('#/components/ui', async (original) => {
  const actual = await original<typeof Components>()
  return { ...actual, toast: { success: vi.fn(), error: vi.fn() } }
})

function row(overrides: Partial<ListItemData> & { id: string }): ListItemData {
  return {
    name: `Item ${overrides.id}`,
    category: null,
    categoryId: null,
    quantity: 1,
    weightGrams: null,
    isDone: false,
    assignedTo: null,
    priority: 'normal',
    ...overrides,
  }
}

const SOAP = row({
  id: '1',
  name: 'Soap',
  categoryId: 'group-1',
  category: 'Toiletries',
})

function packing(overrides: Partial<ListData> = {}): ListData {
  return {
    id: 'list-1',
    name: 'Beach bag',
    kind: 'packing',
    colour: null,
    ownerUserId: null,
    weightLimitGrams: null,
    categories: [
      { id: 'group-1', name: 'Toiletries' },
      { id: 'group-2', name: 'Clothes' },
    ],
    items: [SOAP],
    ...overrides,
  }
}

function tree(list: ListData, canWrite = true) {
  return (
    <I18nProvider locale="en" messages={EN}>
      <TooltipProvider>
        <ListsBoard
          tripId="trip-1"
          lists={[list]}
          people={[]}
          viewerUserId="user-1"
          canWrite={canWrite}
          archived={false}
          newListOpen={false}
          onNewListOpenChange={() => {}}
        />
      </TooltipProvider>
    </I18nProvider>
  )
}

function mount(list: ListData = packing(), canWrite = true) {
  const view = render(tree(list, canWrite))
  return {
    reload: (next: ListData) => view.rerender(tree(next, canWrite)),
    unmount: view.unmount,
  }
}

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.mocked(moveItemToCategoryFn).mockReset()
  vi.mocked(reorderListCategoriesFn).mockReset()
  vi.mocked(setListItemsDoneFn).mockReset()
  vi.mocked(toast.success).mockReset()
  vi.mocked(toast.error).mockReset()
  invalidate.mockReset()
})

const toggle = (name: string) =>
  screen.getByRole('button', { name: `Items in ${name}` })
const bodyOf = (name: string) =>
  document.getElementById(toggle(name).getAttribute('aria-controls')!)!
const menuOf = (name: string) =>
  screen.getByRole('button', { name: `Actions for ${name}` })
const headings = () =>
  screen
    .getAllByRole('heading', { level: 3 })
    .map((heading) => heading.querySelector('span')!.textContent)

async function openMenu(name: string): Promise<void> {
  const trigger = menuOf(name)
  trigger.focus()
  fireEvent.keyDown(trigger, { key: 'Enter' })
  await screen.findByRole('menu')
}
const entry = (name: string) => screen.getByRole('menuitem', { name })
const disabled = (name: string) =>
  entry(name).getAttribute('aria-disabled') === 'true'

async function choose(group: string, name: string): Promise<void> {
  await openMenu(group)
  fireEvent.click(entry(name))
}

function deferred(mock: { mockReturnValue: (value: never) => unknown }) {
  const handle = {
    resolve: (_: unknown): void => {},
    reject: (_: unknown): void => {},
  }
  mock.mockReturnValue(
    new Promise((resolve, reject) => {
      handle.resolve = resolve
      handle.reject = reject
    }) as never,
  )
  return handle
}

describe('folding a group', () => {
  it('hides the rows, keeps the name and the count, and says so by aria-expanded', () => {
    mount()
    const button = toggle('Toiletries')
    expect(button.getAttribute('aria-expanded')).toBe('true')
    expect(button.getAttribute('data-part')).toBe('category-collapse')
    expect(button.closest('h3')).toBeNull()
    const body = bodyOf('Toiletries')
    expect(body.textContent).toContain('Soap')

    fireEvent.click(button)

    expect(toggle('Toiletries')).toBe(button)
    expect(button.getAttribute('aria-expanded')).toBe('false')
    expect(body.hasAttribute('inert')).toBe(true)
    expect(
      screen.getByRole('heading', { name: /Toiletries/u }).textContent,
    ).toContain('0/1')
    expect(toast.success).not.toHaveBeenCalled()
    // Both chevrons turn with the reading direction.
    const mirrored = () =>
      button.querySelector('svg')!.hasAttribute('data-mirror-rtl')
    expect(mirrored()).toBe(true)
    fireEvent.click(button)
    expect(mirrored()).toBe(true)
    // A fold is the reader's own: nothing is written or read again for it.
    expect(setListItemsDoneFn).not.toHaveBeenCalled()
    expect(reorderListCategoriesFn).not.toHaveBeenCalled()
    expect(moveItemToCategoryFn).not.toHaveBeenCalled()
    expect(invalidate).not.toHaveBeenCalled()
  })

  it('animates a toggle, then hides what it folded', () => {
    mount()
    const body = bodyOf('Toiletries')
    expect(body.className).toBe('')

    fireEvent.click(toggle('Toiletries'))

    expect(body.className).toContain('animate-fold-out')
    expect(body.hidden).toBe(false)
    expect(body.hasAttribute('data-motion-transform')).toBe(true)

    fireEvent.animationEnd(body)
    fireEvent(body, new Event('webkitAnimationEnd', { bubbles: true }))

    expect(body.hidden).toBe(true)

    fireEvent.click(toggle('Toiletries'))

    expect(body.hidden).toBe(false)
    expect(body.hasAttribute('inert')).toBe(false)
    expect(body.className).toContain('animate-fold-in')
  })

  it('remembers the fold across a reload, applied without animating', () => {
    mount().unmount()
    const first = mount()
    fireEvent.click(toggle('Toiletries'))
    first.unmount()

    mount()

    expect(toggle('Toiletries').getAttribute('aria-expanded')).toBe('false')
    expect(bodyOf('Toiletries').hidden).toBe(true)
    expect(bodyOf('Toiletries').className).toBe('')
    expect(toggle('Clothes').getAttribute('aria-expanded')).toBe('true')
  })

  it('renders open on the server and folds on hydration without a mismatch', async () => {
    localStorage.setItem(
      'planned.lists.folded-groups',
      JSON.stringify({ v: 1, entries: [['group-1', true]] }),
    )
    const container = document.createElement('div')
    document.body.appendChild(container)
    container.innerHTML = renderToString(tree(packing()))
    expect(
      container
        .querySelector('[data-group-toggle="group-1"]')!
        .getAttribute('aria-expanded'),
    ).toBe('true')
    const errors = vi.fn()

    const root = await act(async () =>
      hydrateRoot(container, tree(packing()), { onRecoverableError: errors }),
    )

    expect(errors).not.toHaveBeenCalled()
    expect(toggle('Toiletries').getAttribute('aria-expanded')).toBe('false')
    expect(bodyOf('Toiletries').hidden).toBe(true)
    expect(bodyOf('Toiletries').className).toBe('')
    act(() => root.unmount())
    container.remove()
  })

  it('is the only control a viewer gets', () => {
    mount(packing(), false)

    fireEvent.click(toggle('Toiletries'))

    expect(toggle('Toiletries').getAttribute('aria-expanded')).toBe('false')
    expect(screen.queryByRole('button', { name: /Actions for/u })).toBeNull()
    expect(screen.queryByRole('button', { name: /Add an item/u })).toBeNull()
  })

  it('is not offered on an old heading or the rows under none', () => {
    mount(
      packing({
        categories: [],
        items: [
          row({ id: '1', name: 'Hat', category: 'Old' }),
          row({ id: '2', name: 'Map' }),
        ],
      }),
    )

    expect(screen.queryByRole('button', { name: /^Items in/u })).toBeNull()
  })

  it('unfolds when its "+" is pressed, and focuses the composer', () => {
    mount()
    fireEvent.click(toggle('Clothes'))

    fireEvent.click(
      screen.getByRole('button', { name: 'Add an item to Clothes' }),
    )

    expect(toggle('Clothes').getAttribute('aria-expanded')).toBe('true')
    expect(document.activeElement).toBe(
      screen.getByRole('textbox', { name: 'Add an item to Clothes' }),
    )
  })

  it('unfolds the composer that keeps typed text when another "+" is pressed', () => {
    mount()
    const plus = (group: string) =>
      screen.getByRole('button', { name: `Add an item to ${group}` })
    fireEvent.click(plus('Clothes'))
    const field = screen.getByRole('textbox', {
      name: 'Add an item to Clothes',
    })
    fireEvent.change(field, { target: { value: 'Scarf' } })
    fireEvent.click(toggle('Clothes'))
    expect(plus('Clothes').getAttribute('aria-expanded')).toBe('false')

    fireEvent.click(plus('Toiletries'))

    expect(toggle('Clothes').getAttribute('aria-expanded')).toBe('true')
    expect(document.activeElement).toBe(field)
  })

  it('focuses the row left in the old place when a move lands in a folded group', async () => {
    const write = deferred(vi.mocked(moveItemToCategoryFn))
    mount(
      packing({
        items: [SOAP, { ...SOAP, id: '2', name: 'Comb' }],
      }),
    )
    fireEvent.click(toggle('Clothes'))
    await choose('Soap', 'Move to…')
    await screen.findByRole('dialog')

    fireEvent.click(screen.getByRole('button', { name: 'Clothes' }))

    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(menuOf('Comb')))

    // A refused move brings the row back, and the focus with it.
    write.reject(new Error('offline'))
    await waitFor(() => expect(document.activeElement).toBe(menuOf('Soap')))
  })
})

describe('moving the only loose row into a folded group', () => {
  it('focuses the fold that took it in', async () => {
    deferred(vi.mocked(moveItemToCategoryFn))
    mount(packing({ items: [row({ id: '9', name: 'Map' })] }))
    fireEvent.click(toggle('Clothes'))
    await choose('Map', 'Move to…')
    await screen.findByRole('dialog')

    fireEvent.click(screen.getByRole('button', { name: 'Clothes' }))

    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(toggle('Clothes')))
  })
})

describe('moving a group', () => {
  it('disables the move that would leave the list', async () => {
    mount()
    await openMenu('Toiletries')
    expect(disabled('Move up')).toBe(true)
    expect(disabled('Move down')).toBe(false)
    fireEvent.keyDown(document.activeElement!, { key: 'Escape' })
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())

    await openMenu('Clothes')
    expect(disabled('Move up')).toBe(false)
    expect(disabled('Move down')).toBe(true)
  })

  it('moves at once, keeps focus on the menu and says where it is', async () => {
    const write = deferred(vi.mocked(reorderListCategoriesFn))
    const view = mount()

    await choose('Clothes', 'Move up')

    expect(headings()).toEqual(['Clothes', 'Toiletries'])
    await waitFor(() => expect(document.activeElement).toBe(menuOf('Clothes')))
    expect(vi.mocked(reorderListCategoriesFn).mock.lastCall![0].data).toEqual({
      tripId: 'trip-1',
      listId: 'list-1',
      categoryIds: ['group-2', 'group-1'],
    })

    await act(async () => write.resolve({ listId: 'list-1' }))
    view.reload(
      packing({
        categories: [
          { id: 'group-2', name: 'Clothes' },
          { id: 'group-1', name: 'Toiletries' },
        ],
      }),
    )

    await waitFor(() =>
      expect(vi.mocked(toast.success).mock.lastCall?.[0]).toBe(
        'Clothes is now 1 of 2',
      ),
    )
    expect(document.activeElement).toBe(menuOf('Clothes'))
  })

  it('puts the order back with the failure toast when the write fails', async () => {
    const write = deferred(vi.mocked(reorderListCategoriesFn))
    mount()
    await choose('Toiletries', 'Move down')
    await waitFor(() =>
      expect(document.activeElement).toBe(menuOf('Toiletries')),
    )

    await act(async () => write.reject(new Error('offline')))

    expect(headings()).toEqual(['Toiletries', 'Clothes'])
    await waitFor(() =>
      expect(document.activeElement).toBe(menuOf('Toiletries')),
    )
    expect(vi.mocked(toast.error).mock.lastCall?.[0]).toBe(
      'That order did not save. The groups are as they were.',
    )
    expect(toast.success).not.toHaveBeenCalled()
  })
})

describe('ticking a group', () => {
  const many = (count: number, isDone = false) =>
    Array.from({ length: count }, (_, index) => ({
      ...SOAP,
      id: `item-${index}`,
      name: `Thing ${index}`,
      isDone,
    }))

  it('sends that group’s unticked ids in requests of at most 200, one at a time', async () => {
    const first = deferred(vi.mocked(setListItemsDoneFn))
    mount(
      packing({
        items: [
          ...many(201),
          row({ id: 'sock', categoryId: 'group-2', category: 'Clothes' }),
        ],
      }),
    )

    await choose('Toiletries', 'Tick everything in this group')

    expect(setListItemsDoneFn).toHaveBeenCalledTimes(1)
    vi.mocked(setListItemsDoneFn).mockResolvedValue({ changed: 1 } as never)
    await act(async () => first.resolve({ changed: 200 }))

    const sent = vi
      .mocked(setListItemsDoneFn)
      .mock.calls.map(([call]) => call.data)
    expect(sent.map((data) => data.itemIds.length)).toEqual([200, 1])
    expect(sent.every((data) => data.isDone)).toBe(true)
    expect(sent.flatMap((data) => data.itemIds)).not.toContain('sock')
  }, 30_000)

  it('stops at the first refused request', async () => {
    vi.mocked(setListItemsDoneFn).mockRejectedValue(new Error('offline'))
    mount(packing({ items: many(201, true) }))

    await choose('Toiletries', 'Untick everything in this group')

    await waitFor(() => expect(toast.error).toHaveBeenCalled())
    expect(setListItemsDoneFn).toHaveBeenCalledTimes(1)
  }, 30_000)

  it('does not claim a partly saved tick went back', async () => {
    vi.mocked(setListItemsDoneFn)
      .mockResolvedValueOnce({ changed: 200 } as never)
      .mockRejectedValue(new Error('offline'))
    mount(packing({ items: many(201) }))

    await choose('Toiletries', 'Tick everything in this group')

    await waitFor(() => expect(toast.error).toHaveBeenCalled())
    expect(vi.mocked(toast.error).mock.lastCall?.[1]).toEqual({
      description:
        'Only some of the items were saved. The rest are as they were.',
    })
  }, 30_000)

  it.each([
    ['nothing ticked', [SOAP], false, true],
    ['everything ticked', [{ ...SOAP, isDone: true }], true, false],
    ['some ticked', [SOAP, { ...SOAP, id: '2', isDone: true }], false, false],
    ['no items', [], true, true],
  ])(
    'disables by the group’s own state: %s',
    async (_, items, tick, untick) => {
      mount(packing({ items }))

      await openMenu('Toiletries')

      expect(disabled('Tick everything in this group')).toBe(tick)
      expect(disabled('Untick everything in this group')).toBe(untick)
    },
  )
})
