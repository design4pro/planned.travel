// The library mounts Radix-backed primitives, which need the pointer-capture and scroll stubs jsdom
// does not implement.
import '#/components/ui/__tests__/test-env'

import { useState } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'

import { toast } from '#/components/ui'
import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Modules from '#/lib/i18n/messages/en/modules'
import Shell from '#/lib/i18n/messages/en/shell'
import Ui from '#/lib/i18n/messages/en/ui'
import { deleteListTemplateFn } from '#/server/fns/list-templates'
import { applyListTemplateFn, loadListTemplatesFn } from '#/server/fns/lists'
import { TemplateDialog } from '../list-dialogs'

import type { Catalogue } from '#/lib/i18n'
import type { ListTemplateOption } from '#/server/fns/lists'

const EN: Catalogue = {
  ...namespaceCatalogue('modules', Modules),
  ...namespaceCatalogue('shell', Shell),
  ...namespaceCatalogue('ui', Ui),
}

vi.mock('#/server/fns/list-templates', () => ({
  deleteListTemplateFn: vi.fn(),
}))
vi.mock('#/server/fns/lists', () => ({
  applyListTemplateFn: vi.fn(),
  createListFn: vi.fn(),
  createListItemFn: vi.fn(),
  loadListTemplatesFn: vi.fn(),
  updateListFn: vi.fn(),
  updateListItemFn: vi.fn(),
}))
const invalidate = vi.fn()
vi.mock('@tanstack/react-router', () => ({
  useRouter: () => ({ invalidate }),
}))

const remove = vi.mocked(deleteListTemplateFn)
const load = vi.mocked(loadListTemplatesFn)
const apply = vi.mocked(applyListTemplateFn)

function template(
  id: string,
  name: string,
  canDelete = true,
  itemCount = 3,
): ListTemplateOption {
  return {
    id,
    name,
    kind: 'packing',
    description: null,
    itemCount,
    sample: ['Socks'],
    canDelete,
  }
}

const ROWS = [
  template('a', 'Alps'),
  template('b', 'Beach', false),
  template('c', 'City'),
]

function Harness() {
  const [open, setOpen] = useState(true)
  return (
    <I18nProvider locale="en" messages={EN}>
      <TemplateDialog tripId="trip-1" open={open} onOpenChange={setOpen} />
    </I18nProvider>
  )
}

async function openLibrary(rows: ReadonlyArray<ListTemplateOption> = ROWS) {
  load.mockResolvedValueOnce(rows)
  render(<Harness />)
  await screen.findByText(rows[0]?.name ?? 'No templates yet')
}

const deleteButton = (name: string) =>
  screen.getByRole('button', { name: `Delete “${name}”` })
const selectButton = (name: string) =>
  screen
    .getAllByRole('button', { pressed: undefined })
    .find(
      (node) =>
        node.dataset.part === 'template-select' &&
        node.textContent?.includes(name),
    ) as HTMLElement
const confirmation = () => screen.queryByText(/^Delete “.*”\?$/)
const status = () => screen.getByRole('status')

/** Watches every DOM change for the order of effects: nothing is announced under an open confirmation. */
function watchOrder(): { violations: Array<string>; stop: () => void } {
  const violations: Array<string> = []
  const observer = new MutationObserver(() => {
    const open = confirmation() !== null
    const announced =
      (document.querySelector('[role="status"]')?.textContent ?? '') !== ''
    const alerted = document.querySelector('[role="alert"]') !== null
    if (open && (announced || alerted)) {
      violations.push(announced ? 'status text' : 'alert')
    }
  })
  observer.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
  })
  return { violations, stop: () => observer.disconnect() }
}

beforeEach(() => {
  load.mockReset()
  remove.mockReset()
  apply.mockReset()
  invalidate.mockReset()
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('the library’s Delete button', () => {
  it('is drawn only on rows the reader may delete, as a sibling of the select button', async () => {
    await openLibrary()

    expect(screen.queryByRole('button', { name: 'Delete “Beach”' })).toBeNull()
    for (const name of ['Alps', 'City']) {
      const button = deleteButton(name)
      const row = button.closest('li') as HTMLElement
      expect(row.contains(selectButton(name))).toBe(true)
      expect(selectButton(name).contains(button)).toBe(false)
      expect(button.parentElement).toBe(selectButton(name).parentElement)
      expect(button.className).toContain('size-8')
    }
  })

  it('opens a confirmation naming the template and its item count', async () => {
    await openLibrary()

    fireEvent.click(deleteButton('Alps'))

    const title = await screen.findByText('Delete “Alps”?')
    expect(title.className).toContain('[overflow-wrap:anywhere]')
    expect(
      screen.getByText(/The template and its 3 items are removed/),
    ).toBeTruthy()
    expect(screen.getByText(/This cannot be undone/)).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Delete template' })).toBeTruthy()
  })

  it('wraps a long name rather than clipping it', async () => {
    await openLibrary([template('a', 'A'.repeat(120))])

    fireEvent.click(deleteButton('A'.repeat(120)))

    const title = await screen.findByText(`Delete “${'A'.repeat(120)}”?`)
    expect(title.className).toContain('[overflow-wrap:anywhere]')
  })
})

describe('confirming a delete', () => {
  it('removes the row, re-reads in place and announces only after the confirmation closes', async () => {
    const order = watchOrder()
    remove.mockResolvedValueOnce({ status: 'deleted', templateId: 'a' })
    await openLibrary()
    load.mockResolvedValueOnce([
      ROWS[1] as ListTemplateOption,
      ROWS[2] as ListTemplateOption,
    ])
    const successToast = vi.spyOn(toast, 'success')

    fireEvent.click(deleteButton('Alps'))
    await screen.findByText('Delete “Alps”?')
    fireEvent.click(screen.getByRole('button', { name: 'Delete template' }))

    await waitFor(() => expect(status().textContent).toBe('Deleted “Alps”.'))
    expect(remove).toHaveBeenCalledWith({ data: { templateId: 'a' } })
    expect(screen.queryByText('Alps')).toBeNull()
    expect(confirmation()).toBeNull()
    await waitFor(() => expect(load).toHaveBeenCalledTimes(2))
    expect(document.querySelector('[aria-busy="true"]')).toBeNull()
    expect(document.activeElement).toBe(selectButton('Beach'))
    expect(order.violations).toEqual([])
    expect(successToast).not.toHaveBeenCalled()
    expect(invalidate).not.toHaveBeenCalled()
    order.stop()
  })

  it('moves focus to the previous row when the last one was deleted', async () => {
    remove.mockResolvedValueOnce({ status: 'deleted', templateId: 'c' })
    await openLibrary()
    load.mockResolvedValueOnce([
      ROWS[0] as ListTemplateOption,
      ROWS[1] as ListTemplateOption,
    ])

    fireEvent.click(deleteButton('City'))
    await screen.findByText('Delete “City”?')
    fireEvent.click(screen.getByRole('button', { name: 'Delete template' }))

    await waitFor(() => expect(status().textContent).toBe('Deleted “City”.'))
    expect(document.activeElement).toBe(selectButton('Beach'))
  })

  it('moves focus to Cancel when the library is now empty', async () => {
    remove.mockResolvedValueOnce({ status: 'deleted', templateId: 'a' })
    await openLibrary([template('a', 'Alps')])
    load.mockResolvedValueOnce([])

    fireEvent.click(deleteButton('Alps'))
    await screen.findByText('Delete “Alps”?')
    fireEvent.click(screen.getByRole('button', { name: 'Delete template' }))

    await waitFor(() => expect(status().textContent).toBe('Deleted “Alps”.'))
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'Cancel' }),
    )
  })

  it('shows no load error when the re-read fails: the delete succeeded', async () => {
    remove.mockResolvedValueOnce({ status: 'deleted', templateId: 'a' })
    await openLibrary()
    load.mockRejectedValueOnce(new Error('offline'))

    fireEvent.click(deleteButton('Alps'))
    await screen.findByText('Delete “Alps”?')
    fireEvent.click(screen.getByRole('button', { name: 'Delete template' }))

    await waitFor(() => expect(status().textContent).toBe('Deleted “Alps”.'))
    await waitFor(() => expect(load).toHaveBeenCalledTimes(2))
    expect(screen.queryByRole('alert')).toBeNull()
    expect(screen.queryByText('Alps')).toBeNull()
    expect(screen.getByText('Beach')).toBeTruthy()
    expect(document.querySelector('[aria-busy="true"]')).toBeNull()
  })

  it('treats deleting as idempotent: a template already gone reads as deleted', async () => {
    remove.mockResolvedValueOnce({ status: 'deleted', templateId: 'a' })
    await openLibrary()
    load.mockResolvedValueOnce([
      ROWS[1] as ListTemplateOption,
      ROWS[2] as ListTemplateOption,
    ])

    fireEvent.click(deleteButton('Alps'))
    await screen.findByText('Delete “Alps”?')
    fireEvent.click(screen.getByRole('button', { name: 'Delete template' }))

    await waitFor(() => expect(status().textContent).toBe('Deleted “Alps”.'))
    expect(screen.queryByRole('alert')).toBeNull()
  })
})

describe('cancelling a delete', () => {
  it('deletes nothing, announces nothing and returns focus to the Delete button', async () => {
    await openLibrary()

    fireEvent.click(deleteButton('Alps'))
    await screen.findByText('Delete “Alps”?')
    fireEvent.click(
      screen.getByRole('button', { name: 'Cancel', hidden: false }),
    )

    await waitFor(() => expect(confirmation()).toBeNull())
    expect(remove).not.toHaveBeenCalled()
    expect(status().textContent).toBe('')
    expect(screen.queryByRole('alert')).toBeNull()
    expect(screen.getByText('Alps')).toBeTruthy()
    expect(document.activeElement).toBe(deleteButton('Alps'))
  })
})

describe('a refused or failed delete', () => {
  it('closes the confirmation, returns focus to the Delete button, then shows the refusal', async () => {
    const order = watchOrder()
    remove.mockResolvedValueOnce({ status: 'forbidden' })
    await openLibrary()

    fireEvent.click(deleteButton('Alps'))
    await screen.findByText('Delete “Alps”?')
    fireEvent.click(screen.getByRole('button', { name: 'Delete template' }))

    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toContain(
      'Only the person who saved it, or a workspace admin, can delete this template.',
    )
    expect(confirmation()).toBeNull()
    expect(document.activeElement).toBe(deleteButton('Alps'))
    expect(screen.getByText('Alps')).toBeTruthy()
    expect(status().textContent).toBe('')
    expect(order.violations).toEqual([])
    order.stop()
  })

  it('reports a thrown failure with its own copy, in the toast and the alert', async () => {
    remove.mockRejectedValueOnce(new Error('offline'))
    const failure = vi.spyOn(toast, 'error')
    await openLibrary()

    fireEvent.click(deleteButton('Alps'))
    await screen.findByText('Delete “Alps”?')
    fireEvent.click(screen.getByRole('button', { name: 'Delete template' }))

    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toContain(
      'That template was not deleted. Check your connection and try again.',
    )
    expect(failure).toHaveBeenCalledWith('The template was not deleted', {
      description:
        'That template was not deleted. Check your connection and try again.',
    })
    expect(document.activeElement).toBe(deleteButton('Alps'))
    expect(screen.getAllByRole('alert')).toHaveLength(1)
  })

  it('clears the alert and the status line when another row is selected', async () => {
    remove.mockResolvedValueOnce({ status: 'forbidden' })
    await openLibrary()

    fireEvent.click(deleteButton('Alps'))
    await screen.findByText('Delete “Alps”?')
    fireEvent.click(screen.getByRole('button', { name: 'Delete template' }))
    await screen.findByRole('alert')

    fireEvent.click(selectButton('City'))

    expect(screen.queryByRole('alert')).toBeNull()
  })
})
