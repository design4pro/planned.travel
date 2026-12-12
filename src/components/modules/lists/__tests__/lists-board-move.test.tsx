// The board mounts Radix-backed primitives, which need the pointer-capture and scroll stubs jsdom
// does not implement.
import '#/components/ui/__tests__/test-env'

import { afterEach, describe, expect, it, vi } from 'vitest'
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
import { createListItemFn, moveItemToCategoryFn } from '#/server/fns/lists'
import { ListsBoard } from '../lists-board'

import type { Catalogue } from '#/lib/i18n'
import type { ListData, ListItemData } from '../types'

/** "Move to…" and the in-group composer (#853), and where focus lands. */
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
  reorderListCategoriesFn: vi.fn(),
  setListItemsDoneFn: vi.fn(),
  updateListItemFn: vi.fn(),
  moveItemToCategoryFn: vi.fn(),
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

function mount(list: ListData = packing(), canWrite = true) {
  const tree = (next: ListData) => (
    <I18nProvider locale="en" messages={EN}>
      <TooltipProvider>
        <ListsBoard
          tripId="trip-1"
          lists={[next]}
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
  const view = render(tree(list))
  return { reload: (next: ListData) => view.rerender(tree(next)) }
}

afterEach(() => {
  cleanup()
  vi.mocked(moveItemToCategoryFn).mockReset()
  vi.mocked(createListItemFn).mockReset()
  vi.mocked(toast.success).mockReset()
  vi.mocked(toast.error).mockReset()
  invalidate.mockReset()
})

const menuOf = (name: string) =>
  screen.getByRole('button', { name: `Actions for ${name}` })
const choice = (name: string) => screen.getByRole('button', { name })
const section = (name: RegExp) =>
  screen.getByRole('heading', { name }).closest('section')!

async function openMove(item: string): Promise<void> {
  const trigger = menuOf(item)
  trigger.focus()
  fireEvent.keyDown(trigger, { key: 'Enter' })
  fireEvent.click(await screen.findByRole('menuitem', { name: 'Move to…' }))
  await screen.findByRole('dialog')
}

describe('Move to…', () => {
  it('marks the current group, checks it and focuses it first', async () => {
    mount()
    await openMove('Soap')

    const current = choice('Toiletries')
    expect(current.getAttribute('aria-current')).toBe('true')
    expect(current.querySelector('svg')).not.toBeNull()
    expect(choice('Clothes').getAttribute('aria-current')).toBeNull()
    await waitFor(() => expect(document.activeElement).toBe(current))
  })

  it('returns focus to the row menu on Escape, and writes nothing', async () => {
    mount()
    await openMove('Soap')

    fireEvent.keyDown(document.activeElement!, { key: 'Escape' })

    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(menuOf('Soap')))
    expect(moveItemToCategoryFn).not.toHaveBeenCalled()
  })

  it('writes nothing when the current group is chosen', async () => {
    mount()
    await openMove('Soap')

    fireEvent.click(choice('Toiletries'))

    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    expect(moveItemToCategoryFn).not.toHaveBeenCalled()
  })

  it.each([
    ['Clothes', 'group-2', /Clothes/u, 'Moved “Soap” to Clothes'],
    ['No group', '', /Everything else/u, 'Moved “Soap” to “Everything else”'],
  ])(
    'moves to "%s" at once, and focuses the row where it landed',
    async (name, categoryId, landed, message) => {
      let settle = (_: unknown): void => {}
      vi.mocked(moveItemToCategoryFn).mockReturnValue(
        new Promise((resolve) => {
          settle = resolve
        }) as never,
      )
      mount()
      await openMove('Soap')

      fireEvent.click(choice(name))

      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
      expect(section(landed).textContent).toContain('Soap')
      await waitFor(() => expect(document.activeElement).toBe(menuOf('Soap')))
      expect(vi.mocked(moveItemToCategoryFn).mock.lastCall![0].data).toEqual({
        tripId: 'trip-1',
        itemId: '1',
        categoryId,
      })

      settle({ itemId: '1', categoryId: categoryId || null })
      await waitFor(() =>
        expect(vi.mocked(toast.success).mock.lastCall?.[0]).toBe(message),
      )
    },
  )

  // In the browser the reload is drawn a frame after the overlay settles, so the row is redrawn.
  it('refocuses the row when the reload lands after the move settles', async () => {
    vi.mocked(moveItemToCategoryFn).mockResolvedValue({
      itemId: '1',
      categoryId: 'group-2',
    } as never)
    const view = mount()
    await openMove('Soap')
    fireEvent.click(choice('Clothes'))
    await waitFor(() =>
      expect(section(/Toiletries/u).textContent).toContain('Soap'),
    )

    view.reload(
      packing({
        items: [{ ...SOAP, categoryId: 'group-2', category: 'Clothes' }],
      }),
    )

    expect(section(/Clothes/u).textContent).toContain('Soap')
    await waitFor(() => expect(document.activeElement).toBe(menuOf('Soap')))
  })

  it('puts the row back and refocuses it when the move fails', async () => {
    let fail = (_: unknown): void => {}
    vi.mocked(moveItemToCategoryFn).mockReturnValue(
      new Promise((_, reject) => {
        fail = reject
      }) as never,
    )
    mount()
    await openMove('Soap')
    fireEvent.click(choice('Clothes'))
    await waitFor(() => expect(document.activeElement).toBe(menuOf('Soap')))

    fail(new Error('offline'))

    await waitFor(() =>
      expect(section(/Toiletries/u).textContent).toContain('Soap'),
    )
    await waitFor(() => expect(document.activeElement).toBe(menuOf('Soap')))
    expect(vi.mocked(toast.error).mock.lastCall?.[0]).toBe(
      'That move did not save. The item is back where it was.',
    )
  })

  it('marks nothing for a row under an old heading', async () => {
    mount(packing({ items: [row({ id: '1', name: 'Hat', category: 'Old' })] }))
    await openMove('Hat')

    expect(
      screen.getByRole('dialog').querySelector('[aria-current]'),
    ).toBeNull()
  })

  it('offers the row menu’s items on long-press, keeping the menu', async () => {
    mount()
    const trigger = menuOf('Soap')
    fireEvent.keyDown(trigger, { key: 'Enter' })
    const names = () =>
      screen.getAllByRole('menuitem').map((entry) => entry.textContent)
    await screen.findByRole('menu')
    const fromMenu = names()
    fireEvent.keyDown(document.activeElement!, { key: 'Escape' })
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())

    fireEvent.contextMenu(screen.getByText('Soap'))

    await screen.findByRole('menu')
    expect(names()).toEqual(fromMenu)
    expect(fromMenu).toContain('Move to…')
  })

  it('opens no menu when the drag handle is held', () => {
    mount()
    fireEvent.click(screen.getByRole('button', { name: /drag/iu }))

    fireEvent.contextMenu(screen.getByRole('button', { name: /Reorder Soap/u }))

    expect(screen.queryByRole('menu')).toBeNull()
  })
})

const plus = (group: string) =>
  screen.getByRole('button', { name: `Add an item to ${group}` })
const composer = (group: string) =>
  screen.queryByRole('textbox', { name: `Add an item to ${group}` })

describe('the composer inside a group', () => {
  it('opens from the "+" with focus, and Escape hands it back', () => {
    mount()
    const opener = plus('Clothes')
    expect(opener.getAttribute('aria-expanded')).toBe('false')

    fireEvent.click(opener)

    const field = composer('Clothes')!
    expect(document.activeElement).toBe(field)
    expect(opener.getAttribute('aria-expanded')).toBe('true')
    expect(opener.getAttribute('aria-controls')).toBe(field.closest('form')!.id)

    fireEvent.keyDown(field, { key: 'Escape' })

    expect(composer('Clothes')).toBeNull()
    expect(document.activeElement).toBe(opener)
  })

  it('moves to another group while nothing is typed', () => {
    mount()
    fireEvent.click(plus('Clothes'))
    fireEvent.click(plus('Toiletries'))

    expect(composer('Clothes')).toBeNull()
    expect(document.activeElement).toBe(composer('Toiletries'))
  })

  it('keeps typed text when another "+" is pressed, and focuses it', () => {
    mount()
    fireEvent.click(plus('Clothes'))
    fireEvent.change(composer('Clothes')!, { target: { value: 'Scarf' } })
    plus('Toiletries').focus()

    fireEvent.click(plus('Toiletries'))

    expect(composer('Toiletries')).toBeNull()
    expect(document.activeElement).toBe(composer('Clothes'))
    expect((composer('Clothes') as HTMLInputElement).value).toBe('Scarf')
  })

  it('keeps its group drawn when a filter hides that group’s rows', () => {
    mount()
    fireEvent.click(plus('Toiletries'))
    fireEvent.change(composer('Toiletries')!, { target: { value: 'Floss' } })

    fireEvent.click(screen.getByRole('button', { name: 'Done' }))

    expect((composer('Toiletries') as HTMLInputElement).value).toBe('Floss')
  })

  it('keeps focus in the list on Escape when the group leaves with it', () => {
    mount()
    fireEvent.click(plus('Toiletries'))
    fireEvent.click(screen.getByRole('button', { name: 'Done' }))

    fireEvent.keyDown(composer('Toiletries')!, { key: 'Escape' })

    expect(screen.queryByRole('heading', { name: /Toiletries/u })).toBeNull()
    expect(document.activeElement?.hasAttribute('data-add-group')).toBe(true)
  })

  it('adds into the group, says so, and stays ready for the next', async () => {
    vi.mocked(createListItemFn).mockResolvedValue({ itemId: '9' } as never)
    mount()
    fireEvent.click(plus('Clothes'))
    const field = composer('Clothes') as HTMLInputElement
    fireEvent.change(field, { target: { value: ' Scarf ' } })

    fireEvent.submit(field.closest('form')!)

    await waitFor(() => expect(field.value).toBe(''))
    expect(vi.mocked(createListItemFn).mock.lastCall![0].data).toMatchObject({
      categoryId: 'group-2',
      name: 'Scarf',
    })
    expect(vi.mocked(toast.success).mock.lastCall?.[0]).toBe('Added Scarf')
    expect(document.activeElement).toBe(field)
  })

  it('is not offered to a reader who may not write', () => {
    mount(packing(), false)

    expect(screen.queryByRole('button', { name: /Add an item/u })).toBeNull()
    fireEvent.contextMenu(screen.getByText('Soap'))
    expect(screen.queryByRole('menu')).toBeNull()
  })
})
