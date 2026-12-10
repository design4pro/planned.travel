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
  within,
} from '@testing-library/react'

import { TooltipProvider } from '#/components/ui'
import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Modules from '#/lib/i18n/messages/en/modules'
import Shell from '#/lib/i18n/messages/en/shell'
import Ui from '#/lib/i18n/messages/en/ui'
import { setCategoryAssigneesFn } from '#/server/fns/lists'
import { ListsBoard } from '../lists-board'

import type { Catalogue } from '#/lib/i18n'
import type { ListData } from '../types'

/** The people picker on a group header (#856): commit once on close, Escape discards, the name. */
const EN: Catalogue = {
  ...namespaceCatalogue('modules', Modules),
  ...namespaceCatalogue('shell', Shell),
  ...namespaceCatalogue('ui', Ui),
}

vi.mock('#/server/fns/lists', () => ({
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
  setCategoryAssigneesFn: vi.fn(),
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

const PEOPLE = [
  { userId: 'u-jonas', name: 'Jonas', image: null },
  { userId: 'u-mika', name: 'Mika', image: null },
]

function packing(assigneeUserIds: ReadonlyArray<string>): ListData {
  return {
    id: 'list-1',
    name: 'Beach bag',
    kind: 'packing',
    colour: null,
    ownerUserId: null,
    weightLimitGrams: null,
    categories: [{ id: 'group-1', name: 'Toiletries', assigneeUserIds }],
    items: [],
  }
}

function mount(list: ListData, canWrite = true) {
  return render(
    <I18nProvider locale="en" messages={EN}>
      <TooltipProvider>
        <ListsBoard
          tripId="trip-1"
          lists={[list]}
          people={PEOPLE}
          viewerUserId="u-jonas"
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
  vi.mocked(setCategoryAssigneesFn).mockReset()
})

const trigger = (name: RegExp) => screen.getByRole('button', { name })

describe('who packs a group', () => {
  it('names the current people on the trigger, or says nobody yet', () => {
    mount(packing(['u-jonas', 'u-mika']))
    expect(
      trigger(/Choose who packs Toiletries, now: Jonas and Mika/),
    ).toBeTruthy()
    cleanup()
    mount(packing([]))
    expect(trigger(/Choose who packs Toiletries, now: Nobody yet/)).toBeTruthy()
  })

  it('shows only people who are still on the trip', () => {
    mount(packing(['u-jonas', 'u-left']))
    expect(trigger(/now: Jonas$/)).toBeTruthy()
  })

  it('commits once, when the picker closes', async () => {
    vi.mocked(setCategoryAssigneesFn).mockResolvedValue({
      categoryId: 'group-1',
      added: 1,
    })
    mount(packing(['u-jonas']))
    fireEvent.click(trigger(/Choose who packs/))
    const mika = await screen.findByRole('checkbox', { name: 'Mika' })
    fireEvent.click(mika)
    expect(setCategoryAssigneesFn).not.toHaveBeenCalled()
    fireEvent.click(
      within(screen.getByRole('dialog')).getByRole('button', { name: 'Done' }),
    )
    await waitFor(() => expect(setCategoryAssigneesFn).toHaveBeenCalledTimes(1))
    expect(setCategoryAssigneesFn).toHaveBeenCalledWith({
      data: {
        tripId: 'trip-1',
        categoryId: 'group-1',
        userIds: ['u-jonas', 'u-mika'],
      },
    })
  })

  it('saves nothing when nothing changed', async () => {
    mount(packing(['u-jonas']))
    fireEvent.click(trigger(/Choose who packs/))
    await screen.findByRole('checkbox', { name: 'Mika' })
    fireEvent.click(
      within(screen.getByRole('dialog')).getByRole('button', { name: 'Done' }),
    )
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    expect(setCategoryAssigneesFn).not.toHaveBeenCalled()
  })

  it('discards the pending change on Escape', async () => {
    mount(packing(['u-jonas']))
    fireEvent.click(trigger(/Choose who packs/))
    fireEvent.click(await screen.findByRole('checkbox', { name: 'Mika' }))
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    expect(setCategoryAssigneesFn).not.toHaveBeenCalled()
  })

  it('gives a reader who cannot write no control', () => {
    mount(packing(['u-jonas']), false)
    expect(
      screen.queryByRole('button', { name: /Choose who packs/ }),
    ).toBeNull()
  })
})
