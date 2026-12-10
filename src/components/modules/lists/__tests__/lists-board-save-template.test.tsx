// The board mounts Radix-backed primitives, which need the pointer-capture and scroll stubs jsdom
// does not implement.
import '#/components/ui/__tests__/test-env'

import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'

import { TooltipProvider } from '#/components/ui'
import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Modules from '#/lib/i18n/messages/en/modules'
import Shell from '#/lib/i18n/messages/en/shell'
import Ui from '#/lib/i18n/messages/en/ui'
import { ListsBoard } from '../lists-board'

import type { Catalogue } from '#/lib/i18n'
import type { ListData, PersonOption } from '../types'

/**
 * "Save as template" in a list's menu: drawn exactly when the board can write, disabled while the
 * list has no items, and opening the dialog that saves it.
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

afterEach(cleanup)

function menu(name: string): void {
  const trigger = screen.getByRole('button', { name: `Actions for ${name}` })
  trigger.focus()
  fireEvent.keyDown(trigger, { key: 'Enter' })
}

const item = (name = 'Sunscreen') => ({
  id: `item-${name}`,
  name,
  categoryId: null,
  category: null,
  description: null,
  quantity: 1,
  weightGrams: null,
  isDone: false,
  assignedTo: null,
  dueDate: null,
  priority: 'normal' as const,
  sortOrder: 0,
})

describe('"Save as template" in the list menu', () => {
  it('is offered to a writer, and opens the dialog with the list name', async () => {
    mount([list({ items: [item()] })])

    menu('Beach bag')
    const entry = await screen.findByRole('menuitem', {
      name: 'Save as template',
    })
    expect(entry.getAttribute('aria-disabled')).toBeNull()
    expect(entry.getAttribute('data-part')).toBe('template-save')
    fireEvent.click(entry)

    const field = await screen.findByRole<HTMLInputElement>('textbox', {
      name: /Template name/u,
    })
    expect(field.value).toBe('Beach bag')
  })

  it('is disabled while the list has no items', async () => {
    mount([list()])

    menu('Beach bag')

    const entry = await screen.findByRole('menuitem', {
      name: 'Save as template',
    })
    expect(entry.getAttribute('aria-disabled')).toBe('true')
  })

  it('is absent for a reader who may not write, who has no list menu at all', () => {
    mount([list({ items: [item()] })], false)

    expect(screen.queryByRole('button', { name: /Actions for/u })).toBeNull()
    expect(screen.queryByText('Save as template')).toBeNull()
  })
})
