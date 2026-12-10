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

import { TooltipProvider } from '#/components/ui'
import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Modules from '#/lib/i18n/messages/en/modules'
import Shell from '#/lib/i18n/messages/en/shell'
import Ui from '#/lib/i18n/messages/en/ui'
import { MAX_CATEGORIES_PER_LIST, MAX_ITEMS_PER_LIST } from '#/lib/lists/limits'
import { createListCategoryFn, updateListItemFn } from '#/server/fns/lists'
import { ItemDialog } from '../list-dialogs'
import { ListsBoard } from '../lists-board'

import type { Catalogue } from '#/lib/i18n'
import type { ListData, ListItemData } from '../types'

/** Packing groups on the lists screen (#851): headings, the empty group, adding one, the ceilings. */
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
vi.mock('@tanstack/react-router', () => ({
  useRouter: () => ({ invalidate: vi.fn() }),
}))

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

function packing(overrides: Partial<ListData> = {}): ListData {
  return {
    id: 'list-1',
    name: 'Beach bag',
    kind: 'packing',
    colour: null,
    ownerUserId: null,
    weightLimitGrams: null,
    categories: [{ id: 'group-1', name: 'Toiletries' }],
    items: [],
    ...overrides,
  }
}

function wrap(children: React.ReactNode): void {
  render(
    <I18nProvider locale="en" messages={EN}>
      <TooltipProvider>{children}</TooltipProvider>
    </I18nProvider>,
  )
}

function mount(list: ListData, canWrite = true): void {
  wrap(
    <ListsBoard
      tripId="trip-1"
      lists={[list]}
      people={[]}
      viewerUserId="user-1"
      canWrite={canWrite}
      archived={false}
      newListOpen={false}
      onNewListOpenChange={() => {}}
    />,
  )
}

afterEach(() => {
  cleanup()
  vi.mocked(createListCategoryFn).mockReset()
  vi.mocked(updateListItemFn).mockReset()
})

const heading = (name: RegExp) => screen.getByRole('heading', { name })
const addGroup = () =>
  screen.getByRole('button', { name: 'Add a group to Beach bag' })

describe('packing groups on the board', () => {
  it('draws an empty group with its heading and a way to fill it', () => {
    mount(packing())

    expect(heading(/Toiletries/u)).not.toBeNull()
    expect(screen.getByText('Nothing in this group yet')).not.toBeNull()
    expect(
      screen.getByRole('button', { name: 'Add an item to Toiletries' }),
    ).not.toBeNull()
  })

  it('shows a reader the empty group and offers them nothing to press', () => {
    mount(packing(), false)

    expect(heading(/Toiletries/u)).not.toBeNull()
    expect(screen.queryByRole('button', { name: /Add a/u })).toBeNull()
  })

  it('tells a reader of a list with nothing in it that nothing was added', () => {
    mount(packing({ categories: [] }), false)

    expect(
      screen.getByText('Nothing has been added to this list yet.'),
    ).not.toBeNull()
    expect(screen.queryByRole('button', { name: /Add a group/u })).toBeNull()
  })

  it('marks an old heading, and only that one, as not a group yet', () => {
    mount(packing({ items: [row({ id: '1', category: 'Snacks' })] }))

    const legacy = '[data-part="category-legacy"]'
    expect(heading(/Snacks/u).closest(legacy)).not.toBeNull()
    expect(heading(/Toiletries/u).closest(legacy)).toBeNull()
  })

  it('refuses a name already taken by a group or an old heading', () => {
    mount(packing({ items: [row({ id: '1', category: 'Snacks' })] }))
    fireEvent.click(addGroup())
    const input = screen.getByRole('textbox', { name: /Group name/u })

    for (const name of [' toiletries ', 'SNACKS']) {
      fireEvent.change(input, { target: { value: name } })
      expect(
        screen.getByText('This list already has a group with that name.'),
      ).not.toBeNull()
      fireEvent.submit(input.closest('form')!)
    }
    expect(createListCategoryFn).not.toHaveBeenCalled()
  })

  it('refuses a blank or over-long name and sends a good one trimmed', async () => {
    vi.mocked(createListCategoryFn).mockResolvedValue({
      categoryId: 'group-2',
    })
    mount(packing())
    fireEvent.click(addGroup())
    const input = screen.getByRole('textbox', { name: /Group name/u })
    const message = 'A group name is 1 to 60 characters.'

    fireEvent.click(screen.getByRole('button', { name: 'Add a group' }))
    expect(screen.getByText(message)).not.toBeNull()
    expect(document.activeElement).toBe(input)
    fireEvent.change(input, { target: { value: 'x'.repeat(61) } })
    expect(screen.getByText(message)).not.toBeNull()
    expect(createListCategoryFn).not.toHaveBeenCalled()

    fireEvent.change(input, { target: { value: '  Clothing  ' } })
    fireEvent.submit(input.closest('form')!)
    await waitFor(() =>
      expect(createListCategoryFn).toHaveBeenCalledWith({
        data: { tripId: 'trip-1', listId: 'list-1', name: 'Clothing' },
      }),
    )
  })

  it('says why no further group fits, and opens nothing', () => {
    mount(
      packing({
        categories: Array.from(
          { length: MAX_CATEGORIES_PER_LIST },
          (_, index) => ({
            id: `group-${index}`,
            name: `Group ${index}`,
          }),
        ),
      }),
    )

    expect(addGroup().getAttribute('aria-disabled')).toBe('true')
    expect(screen.getByText('A list holds up to 40 groups.')).not.toBeNull()
    fireEvent.click(addGroup())
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('says why no further item fits', () => {
    mount(
      packing({
        items: Array.from({ length: MAX_ITEMS_PER_LIST }, (_, index) =>
          row({ id: `item-${index}` }),
        ),
      }),
    )

    expect(screen.getByText('A list holds up to 500 items.')).not.toBeNull()
  }, 30_000)
})

describe('focus after a dialog is dismissed', () => {
  it.each([['Add a group to Beach bag']])('returns to “%s”', async (name) => {
    mount(packing({ items: [row({ id: '1' })] }))
    const opener = screen.getByRole('button', { name })
    opener.focus()
    fireEvent.click(opener)

    fireEvent.keyDown(document.activeElement!, { key: 'Escape' })

    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(opener))
  })
})

describe('the group field of an item', () => {
  const groups = [{ id: 'group-1', name: 'Toiletries' }]

  function dialog(props: { item?: ListItemData }): void {
    wrap(
      <ItemDialog
        tripId="trip-1"
        listId="list-1"
        people={[]}
        groups={groups}
        full={false}
        open
        onOpenChange={() => {}}
        {...props}
      />,
    )
  }
  const field = () => screen.getByRole('combobox', { name: /Group/u })

  async function saved(item: ListItemData): Promise<object> {
    vi.mocked(updateListItemFn).mockResolvedValue({ ok: true } as never)
    dialog({ item })
    fireEvent.click(screen.getByRole('button', { name: /Save/u }))
    await waitFor(() => expect(updateListItemFn).toHaveBeenCalled())
    return vi.mocked(updateListItemFn).mock.lastCall![0].data
  }

  it('sends the id of the group an item is on', async () => {
    expect(await saved(row({ id: '1', categoryId: 'group-1' }))).toHaveProperty(
      'categoryId',
      'group-1',
    )
  })

  it('leaves an old heading alone when no group is picked', async () => {
    const data = await saved(row({ id: '1', category: 'Snacks' }))

    expect(data).not.toHaveProperty('categoryId')
    expect(field().textContent).not.toContain('No group')
  })

  it('sends an empty choice for an item under no heading', async () => {
    expect(await saved(row({ id: '1' }))).toHaveProperty('categoryId', '')
  })

  it('names the old heading of an item that is on no group yet', () => {
    dialog({ item: row({ id: '1', category: 'Snacks' }) })

    expect(
      screen.getByText('Now under “Snacks”, which is not a group yet.'),
    ).not.toBeNull()
  })
})

describe('a filter on a list with an empty group', () => {
  it.each([
    ['Done', false, 'Nothing ticked off yet'],
    ['Still to do', true, 'Everything here is done'],
  ])('says why the rows are gone under "%s"', (chip, isDone, message) => {
    mount(packing({ items: [row({ id: '1', isDone })] }))

    fireEvent.click(screen.getByRole('button', { name: chip }))

    expect(screen.getByText(message)).not.toBeNull()
    expect(screen.getByText('Nothing in this group yet')).not.toBeNull()
  })
})
