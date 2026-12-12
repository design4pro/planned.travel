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
import { MAX_CATEGORIES_PER_LIST } from '#/lib/lists/limits'
import {
  adoptListCategoriesFn,
  deleteListCategoryFn,
  renameListCategoryFn,
} from '#/server/fns/lists'
import { ListsBoard } from '../lists-board'

import type { Catalogue } from '#/lib/i18n'
import type { ListData, ListItemData } from '../types'

/** Renaming, deleting and converting packing groups (#852), and where focus lands. */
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

const TOILETRIES = { id: 'group-1', name: 'Toiletries' }
const CLOTHES = { id: 'group-2', name: 'Clothes' }

function packing(overrides: Partial<ListData> = {}): ListData {
  return {
    id: 'list-1',
    name: 'Beach bag',
    kind: 'packing',
    colour: null,
    ownerUserId: null,
    weightLimitGrams: null,
    categories: [TOILETRIES, CLOTHES],
    items: [
      row({
        id: '1',
        categoryId: 'group-1',
        category: 'Toiletries',
        isDone: true,
      }),
    ],
    ...overrides,
  }
}

function mount(list: ListData, canWrite = true) {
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
  /** What the loader answers after a write. */
  return { reload: (next: ListData) => view.rerender(tree(next)) }
}

afterEach(() => {
  cleanup()
  vi.mocked(adoptListCategoriesFn).mockReset()
  vi.mocked(deleteListCategoryFn).mockReset()
  vi.mocked(renameListCategoryFn).mockReset()
  invalidate.mockReset()
})

const heading = (name: RegExp) => screen.getByRole('heading', { name })
const menuOf = (name: string) =>
  screen.getByRole('button', { name: `Actions for ${name}` })

async function choose(group: string, item: string): Promise<void> {
  const trigger = menuOf(group)
  trigger.focus()
  fireEvent.keyDown(trigger, { key: 'Enter' })
  fireEvent.click(await screen.findByRole('menuitem', { name: item }))
  await screen.findByRole('dialog')
}

const field = () => screen.getByRole('textbox', { name: /Group name/u })

function type(value: string): void {
  fireEvent.change(field(), { target: { value } })
  fireEvent.submit(field().closest('form')!)
}

const closed = () =>
  waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

describe('renaming a group', () => {
  it('applies the name at once and returns focus to the group’s menu', async () => {
    let finish!: (value: { categoryId: string }) => void
    vi.mocked(renameListCategoryFn).mockReturnValue(
      new Promise((resolve) => {
        finish = resolve
      }),
    )
    mount(packing())
    await choose('Toiletries', 'Rename group…')

    type('  Wash bag ')

    await closed()
    expect(heading(/Wash bag/u)).not.toBeNull()
    expect(renameListCategoryFn).toHaveBeenCalledWith({
      data: { tripId: 'trip-1', categoryId: 'group-1', name: 'Wash bag' },
    })
    await waitFor(() => expect(document.activeElement).toBe(menuOf('Wash bag')))
    finish({ categoryId: 'group-1' })
  })

  it('restores the old name and reads the list again when the write fails', async () => {
    vi.mocked(renameListCategoryFn).mockRejectedValue(new Error('gone'))
    mount(packing())
    await choose('Toiletries', 'Rename group…')

    type('Wash bag')

    await closed()
    await waitFor(() => expect(heading(/Toiletries/u)).not.toBeNull())
    expect(invalidate).toHaveBeenCalled()
    await waitFor(() =>
      expect(document.activeElement).toBe(menuOf('Toiletries')),
    )
  })

  it('moves focus on when the refused group turns out to be deleted', async () => {
    vi.mocked(renameListCategoryFn).mockRejectedValue(new Error('gone'))
    const view = mount(packing())
    await choose('Toiletries', 'Rename group…')

    type('Wash bag')
    await closed()
    await waitFor(() =>
      expect(document.activeElement).toBe(menuOf('Toiletries')),
    )
    await waitFor(() => expect(invalidate).toHaveBeenCalled())
    view.reload(packing({ categories: [CLOTHES], items: [row({ id: '1' })] }))

    await waitFor(() =>
      expect(document.activeElement).toBe(heading(/Clothes/u)),
    )
  })

  it('refuses a taken name in the field, a group’s or an old heading’s', async () => {
    mount(packing({ items: [row({ id: '1', category: 'Snacks' })] }))
    await choose('Toiletries', 'Rename group…')

    for (const name of [' CLOTHES ', 'snacks']) {
      type(name)
      expect(
        screen.getByText('This list already has a group with that name.'),
      ).not.toBeNull()
      expect(document.activeElement).toBe(field())
    }
    type('x'.repeat(61))
    expect(
      screen.getByText('A group name is 1 to 60 characters.'),
    ).not.toBeNull()
    expect(renameListCategoryFn).not.toHaveBeenCalled()
  })

  it('writes nothing for an unchanged name, and Escape returns focus too', async () => {
    mount(packing())
    await choose('Toiletries', 'Rename group…')
    type('Toiletries')
    await closed()
    await waitFor(() =>
      expect(document.activeElement).toBe(menuOf('Toiletries')),
    )

    await choose('Clothes', 'Rename group…')
    fireEvent.keyDown(field(), { key: 'Escape' })
    await closed()
    await waitFor(() => expect(document.activeElement).toBe(menuOf('Clothes')))
    expect(renameListCategoryFn).not.toHaveBeenCalled()
  })
})

describe('deleting a group', () => {
  const confirm = () =>
    fireEvent.click(screen.getByRole('button', { name: 'Delete group' }))

  it('says what stays, then moves focus to the next group', async () => {
    vi.mocked(deleteListCategoryFn).mockResolvedValue({
      categoryId: 'group-1',
      released: 1,
    })
    const view = mount(packing())
    await choose('Toiletries', 'Delete group')
    expect(
      screen.getByText('The 1 item in it stays on the list, without a group.'),
    ).not.toBeNull()

    confirm()
    await closed()
    view.reload(packing({ categories: [CLOTHES], items: [row({ id: '1' })] }))

    expect(deleteListCategoryFn).toHaveBeenCalledWith({
      data: { tripId: 'trip-1', categoryId: 'group-1' },
    })
    await waitFor(() =>
      expect(document.activeElement).toBe(heading(/Clothes/u)),
    )
  })

  it.each([
    ['items left on the list', [row({ id: '1' })]],
    ['nothing left on the list', []],
  ])(
    'moves focus to “Add a group” after the last one, with %s',
    async (_label, items) => {
      vi.mocked(deleteListCategoryFn).mockResolvedValue({
        categoryId: 'group-2',
        released: 0,
      })
      const view = mount(packing({ categories: [CLOTHES], items }))
      await choose('Clothes', 'Delete group')
      expect(screen.getByText('It has nothing in it.')).not.toBeNull()

      confirm()
      await closed()
      view.reload(packing({ categories: [], items }))

      await waitFor(() =>
        expect(document.activeElement).toBe(
          screen.getByRole('button', { name: 'Add a group to Beach bag' }),
        ),
      )
    },
  )

  it('returns focus to the menu when the group is kept', async () => {
    mount(packing())
    await choose('Toiletries', 'Delete group')

    fireEvent.click(screen.getByRole('button', { name: 'Keep it' }))

    await closed()
    await waitFor(() =>
      expect(document.activeElement).toBe(menuOf('Toiletries')),
    )
    expect(deleteListCategoryFn).not.toHaveBeenCalled()
  })
})

describe('old headings', () => {
  const legacy = [
    row({ id: '1', category: 'Snacks' }),
    row({ id: '2', category: 'Tech' }),
    row({ id: '3' }),
  ]
  const convert = () =>
    screen.queryByRole('button', {
      name: 'Make the headings in Beach bag groups',
    })
  const sentence = () =>
    screen.queryByText("These headings can't be renamed or deleted yet.")

  it('draws one read-only block, after the groups and before the headings', () => {
    mount(packing({ items: legacy }))

    expect(screen.getAllByText('Make them groups')).toHaveLength(1)
    const order = [
      heading(/Clothes/u),
      sentence()!,
      heading(/Snacks/u),
      heading(/Tech/u),
      heading(/Everything else/u),
    ]
    for (const [index, element] of order.slice(1).entries()) {
      expect(
        order[index].compareDocumentPosition(element) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy()
    }
    const part = '[data-part="category-legacy"]'
    expect(heading(/Snacks/u).closest(part)).not.toBeNull()
    expect(heading(/Clothes/u).closest(part)).toBeNull()
    expect(
      screen.queryByRole('button', { name: 'Actions for Snacks' }),
    ).toBeNull()
  })

  it('gives a reader the headings and none of the controls', () => {
    mount(packing({ items: legacy }), false)

    expect(heading(/Snacks/u)).not.toBeNull()
    expect(sentence()).toBeNull()
    expect(convert()).toBeNull()
    expect(screen.queryByRole('button', { name: /^Actions for/u })).toBeNull()
  })

  it('shows nothing for an empty or whitespace heading', () => {
    mount(
      packing({
        items: [
          row({ id: '1', category: '' }),
          row({ id: '2', category: '   ' }),
        ],
      }),
    )

    expect(convert()).toBeNull()
    expect(sentence()).toBeNull()
  })

  it('converts them and moves focus to the first converted group', async () => {
    vi.mocked(adoptListCategoriesFn).mockResolvedValue({ created: 2 })
    const view = mount(packing({ items: legacy }))

    fireEvent.click(convert()!)
    await waitFor(() =>
      expect(adoptListCategoriesFn).toHaveBeenCalledWith({
        data: { tripId: 'trip-1', listId: 'list-1' },
      }),
    )
    view.reload(
      packing({
        categories: [
          TOILETRIES,
          CLOTHES,
          { id: 'group-3', name: 'Snacks' },
          { id: 'group-4', name: 'Tech' },
        ],
        items: [row({ id: '1', categoryId: 'group-3', category: 'Snacks' })],
      }),
    )

    await waitFor(() => expect(document.activeElement).toBe(heading(/Snacks/u)))
    expect(convert()).toBeNull()
  })

  it('says why they cannot all become groups, and writes nothing', () => {
    mount(
      packing({
        categories: Array.from(
          { length: MAX_CATEGORIES_PER_LIST - 1 },
          (_, index) => ({ id: `g-${index}`, name: `Group ${index}` }),
        ),
        items: legacy,
      }),
    )

    const button = convert()!
    expect(button.getAttribute('aria-disabled')).toBe('true')
    const reason = document.getElementById(
      button.getAttribute('aria-describedby')!,
    )
    expect(reason?.textContent).toBe(
      'Together with the groups already here these would pass the limit of 40 groups.',
    )
    fireEvent.click(button)
    expect(adoptListCategoriesFn).not.toHaveBeenCalled()
  })
})
