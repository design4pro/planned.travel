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
import { seedStarterSetFn } from '#/server/fns/lists'
import { ListsBoard } from '../lists-board'

import type { Catalogue } from '#/lib/i18n'
import type { ListData, PersonOption } from '../types'

/**
 * The empty-list state of a packing list offers the starter set (Phase 5): to a writer, on a packing
 * list with no group and no item, with a preview, and never otherwise.
 */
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
  createListItemFn: vi.fn(),
  createListCategoryFn: vi.fn(),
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

const PEOPLE: ReadonlyArray<PersonOption> = [
  { userId: 'user-1', name: 'Ada', image: null },
]

function list(patch: Partial<ListData> = {}): ListData {
  return {
    id: 'list-1',
    name: 'Beach bag',
    kind: 'packing',
    colour: null,
    ownerUserId: null,
    weightLimitGrams: null,
    categories: [],
    items: [],
    ...patch,
  }
}

function mount(lists: ReadonlyArray<ListData>, canWrite = true): void {
  render(
    <I18nProvider locale="en" messages={EN}>
      <TooltipProvider>
        <ListsBoard
          tripId="trip-1"
          lists={lists}
          people={PEOPLE}
          viewerUserId="user-1"
          canWrite={canWrite}
          archived={false}
          newListOpen={false}
          onNewListOpenChange={() => {}}
        />
      </TooltipProvider>
    </I18nProvider>,
  )
}

afterEach(() => {
  cleanup()
  vi.mocked(seedStarterSetFn).mockReset()
})

describe('the starter set on an empty packing list', () => {
  it('is offered to a writer, beside "Add a group", with a preview', () => {
    mount([list()])

    expect(
      screen.getByRole('button', { name: 'Add the starter set' }),
    ).not.toBeNull()
    expect(screen.getByRole('button', { name: /Add a group/u })).not.toBeNull()
    expect(
      screen.getByText(
        'Documents, clothing, toiletries, tech and health: 20 things to start from.',
      ),
    ).not.toBeNull()
  })

  it('sends the set in the reader’s language, and nothing else', async () => {
    vi.mocked(seedStarterSetFn).mockResolvedValue({ categories: 5, items: 20 })
    mount([list()])

    fireEvent.click(screen.getByRole('button', { name: 'Add the starter set' }))

    await waitFor(() => expect(seedStarterSetFn).toHaveBeenCalledTimes(1))
    const call = vi.mocked(seedStarterSetFn).mock.calls[0]?.[0] as unknown as {
      data: {
        tripId: string
        listId: string
        groups: Array<{
          name: string
          items: Array<{ name: string; quantity: number }>
        }>
      }
    }
    expect(call.data.tripId).toBe('trip-1')
    expect(call.data.listId).toBe('list-1')
    expect(call.data.groups.map((group) => group.name)).toEqual([
      'Documents',
      'Clothing',
      'Toiletries',
      'Tech',
      'Health',
    ])
    expect(call.data.groups.flatMap((group) => group.items)).toHaveLength(20)
    expect(call.data.groups[0]?.items[0]).toEqual({
      name: 'Passport or ID',
      quantity: 1,
    })
  })

  it('is not offered to a reader who may not write', () => {
    mount([list()], false)

    expect(screen.queryByText(/starter set/iu)).toBeNull()
  })

  it.each(['shopping', 'todo', 'documents'])(
    'is not offered on a %s list',
    (kind) => {
      mount([list({ kind })])

      expect(screen.queryByText(/starter set/iu)).toBeNull()
    },
  )

  it('is not offered once the list has an item or a group', () => {
    mount([
      list({
        categories: [{ id: 'c1', name: 'Mine' }],
      }),
    ])

    expect(screen.queryByText(/starter set/iu)).toBeNull()
  })
})
