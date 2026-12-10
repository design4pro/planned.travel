// The dialog mounts Radix-backed primitives, which need the pointer-capture and scroll stubs jsdom
// does not implement.
import '#/components/ui/__tests__/test-env'

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'

import { toast } from '#/components/ui'
import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Modules from '#/lib/i18n/messages/en/modules'
import Shell from '#/lib/i18n/messages/en/shell'
import Ui from '#/lib/i18n/messages/en/ui'
import {
  deleteListTemplateFn,
  renameListTemplateFn,
} from '#/server/fns/list-templates'
import { applyListTemplateFn, loadListTemplatesFn } from '#/server/fns/lists'
import { TemplateDialog } from '../list-dialogs'

import type { Catalogue } from '#/lib/i18n'
import type {
  DeleteTemplateResult,
  RenameTemplateResult,
} from '#/server/fns/list-templates'
import type { ListTemplateOption } from '#/server/fns/lists'

const EN: Catalogue = {
  ...namespaceCatalogue('modules', Modules),
  ...namespaceCatalogue('shell', Shell),
  ...namespaceCatalogue('ui', Ui),
}

vi.mock('#/server/fns/list-templates', () => ({
  saveListAsTemplateFn: vi.fn(),
  deleteListTemplateFn: vi.fn(),
  renameListTemplateFn: vi.fn(),
}))
vi.mock('#/server/fns/lists', () => ({
  loadListTemplatesFn: vi.fn(),
  applyListTemplateFn: vi.fn(),
  createListFn: vi.fn(),
  createListItemFn: vi.fn(),
  updateListFn: vi.fn(),
  updateListItemFn: vi.fn(),
}))
const invalidate = vi.fn()
vi.mock('@tanstack/react-router', () => ({
  useRouter: () => ({ invalidate }),
}))

const load = vi.mocked(loadListTemplatesFn)
const remove = vi.mocked(deleteListTemplateFn)
const rename = vi.mocked(renameListTemplateFn)
const apply = vi.mocked(applyListTemplateFn)

function option(
  id: string,
  name: string,
  patch: Partial<ListTemplateOption> = {},
): ListTemplateOption {
  return {
    id,
    name,
    kind: 'packing',
    description: null,
    itemCount: 3,
    sample: ['Boots'],
    canDelete: true,
    ...patch,
  }
}

const ALPHA = option('t-a', 'Alpha')
const BETA = option('t-b', 'Beta')
const GAMMA = option('t-c', 'Gamma', { itemCount: 1 })

let success: ReturnType<typeof vi.spyOn>
let failure: ReturnType<typeof vi.spyOn>
let consoleError: ReturnType<typeof vi.spyOn>
let consoleWarn: ReturnType<typeof vi.spyOn>

beforeEach(() => {
  success = vi.spyOn(toast, 'success').mockImplementation(() => 1)
  failure = vi.spyOn(toast, 'error').mockImplementation(() => 1)
  consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
  consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {})
})

afterEach(() => {
  cleanup()
  load.mockReset()
  remove.mockReset()
  rename.mockReset()
  apply.mockReset()
  invalidate.mockReset()
  vi.restoreAllMocks()
})

async function openLibrary(rows: ReadonlyArray<ListTemplateOption>) {
  load.mockResolvedValueOnce(rows)
  render(
    <I18nProvider locale="en" messages={EN}>
      <TemplateDialog tripId="trip-1" open onOpenChange={() => {}} />
    </I18nProvider>,
  )
  await screen.findAllByRole('button', { name: /^(Alpha|Beta|Gamma|x{3})/u })
}

const deleteButton = (name: string) =>
  screen.getByRole<HTMLButtonElement>('button', { name: `Delete “${name}”` })

const selectButton = (name: string) =>
  screen.getByRole<HTMLButtonElement>('button', {
    name: new RegExp(`^${name}`, 'u'),
  })

const confirmButton = () =>
  screen.getByRole<HTMLButtonElement>('button', { name: 'Delete template' })

// The library sits behind the open confirmation, hidden from assistive technology.
const status = () => screen.getByRole('status', { hidden: true })

describe('the library’s Delete button', () => {
  it('is drawn only on rows the reader may delete, beside the select button, never inside it', async () => {
    await openLibrary([ALPHA, option('t-b', 'Beta', { canDelete: false })])

    const button = deleteButton('Alpha')
    expect(screen.queryByRole('button', { name: 'Delete “Beta”' })).toBeNull()
    expect(button.closest('li')).toBe(selectButton('Alpha').closest('li'))
    expect(selectButton('Alpha').contains(button)).toBe(false)
    expect(button.querySelector('button')).toBeNull()
    expect(button.getAttribute('data-part')).toBe('template-delete')
  })

  it('opens a confirmation that names the template, counts its items and says it cannot be undone', async () => {
    await openLibrary([ALPHA, BETA])

    fireEvent.click(deleteButton('Alpha'))

    const dialog = await screen.findByRole('dialog', {
      name: 'Delete “Alpha”?',
    })
    expect(dialog.textContent).toContain('its 3 items are removed')
    expect(dialog.textContent).toContain(
      'Lists already made from it are untouched',
    )
    expect(dialog.textContent).toContain('This cannot be undone.')
    expect(
      within(dialog).getByRole('button', { name: 'Delete template' }),
    ).toBeTruthy()
  })

  it('uses the singular branch for one item', async () => {
    await openLibrary([GAMMA])

    fireEvent.click(deleteButton('Gamma'))

    const dialog = await screen.findByRole('dialog', {
      name: 'Delete “Gamma”?',
    })
    expect(dialog.textContent).toContain('its 1 item are removed')
  })

  it('lets a very long name wrap in the confirmation title', async () => {
    const long = 'x'.repeat(120)
    await openLibrary([option('t-l', long)])

    fireEvent.click(deleteButton(long))

    const title = await screen.findByText(`Delete “${long}”?`)
    expect(title.className).toContain('[overflow-wrap:anywhere]')
  })
})

describe('confirming a delete', () => {
  it('removes the row at once, re-reads in place, announces only after the confirmation has closed and moves focus', async () => {
    await openLibrary([ALPHA, BETA, GAMMA])
    let reread!: (rows: ReadonlyArray<ListTemplateOption>) => void
    remove.mockResolvedValueOnce({ status: 'deleted', templateId: 't-b' })
    load.mockReturnValueOnce(
      new Promise((resolve) => {
        reread = resolve
      }),
    )

    fireEvent.click(deleteButton('Beta'))
    await screen.findByRole('dialog', { name: 'Delete “Beta”?' })
    fireEvent.click(confirmButton())

    // At once: the row is gone while the re-read is still pending, and the skeleton never returns.
    await waitFor(() =>
      expect(screen.queryByRole('button', { name: /^Beta/u })).toBeNull(),
    )
    expect(document.querySelector('[aria-busy="true"]')).toBeNull()
    expect(selectButton('Alpha')).toBeTruthy()

    // The order of effects: closed first, then focus and the status line.
    await waitFor(() =>
      expect(
        screen.queryByRole('dialog', { name: 'Delete “Beta”?' }),
      ).toBeNull(),
    )
    await waitFor(() => expect(status().textContent).toBe('Deleted “Beta”.'))
    expect(document.activeElement).toBe(selectButton('Gamma'))
    expect(screen.queryByRole('alert', { hidden: true })).toBeNull()

    // The re-read replaces the rows in place, without a load error.
    reread([ALPHA, GAMMA])
    await waitFor(() => expect(load).toHaveBeenCalledTimes(2))
    expect(screen.queryByText('The templates did not load')).toBeNull()
    expect(selectButton('Gamma')).toBeTruthy()

    // The dialog stays open; no success toast; the trip is not re-read.
    expect(
      screen.getByRole('dialog', { name: 'Start from a template' }),
    ).toBeTruthy()
    expect(success).not.toHaveBeenCalled()
    expect(invalidate).not.toHaveBeenCalled()
    expect(remove).toHaveBeenCalledWith({ data: { templateId: 't-b' } })
  })

  it('never shows the status text or an alert while the confirmation is still in the DOM', async () => {
    await openLibrary([ALPHA, BETA])
    let finish!: (result: DeleteTemplateResult) => void
    remove.mockReturnValueOnce(
      new Promise((resolve) => {
        finish = resolve
      }),
    )
    load.mockResolvedValueOnce([BETA])

    fireEvent.click(deleteButton('Alpha'))
    await screen.findByRole('dialog', { name: 'Delete “Alpha”?' })
    fireEvent.click(confirmButton())

    expect(screen.queryByRole('alert', { hidden: true })).toBeNull()
    expect(status().textContent).toBe('')
    expect(screen.queryByText(/Deleted “Alpha”/u)).toBeNull()

    finish({ status: 'deleted', templateId: 't-a' })
    await waitFor(() => expect(status().textContent).toBe('Deleted “Alpha”.'))
    expect(screen.queryByRole('dialog', { name: 'Delete “Alpha”?' })).toBeNull()
  })

  it('focuses the previous row when the last one is deleted', async () => {
    await openLibrary([ALPHA, BETA])
    remove.mockResolvedValueOnce({ status: 'deleted', templateId: 't-b' })
    load.mockResolvedValueOnce([ALPHA])

    fireEvent.click(deleteButton('Beta'))
    await screen.findByRole('dialog', { name: 'Delete “Beta”?' })
    fireEvent.click(confirmButton())

    await waitFor(() => expect(status().textContent).toBe('Deleted “Beta”.'))
    expect(document.activeElement).toBe(selectButton('Alpha'))
  })

  it('focuses Cancel and shows the empty state when the library is now empty', async () => {
    await openLibrary([ALPHA])
    remove.mockResolvedValueOnce({ status: 'deleted', templateId: 't-a' })
    load.mockResolvedValueOnce([])

    fireEvent.click(deleteButton('Alpha'))
    await screen.findByRole('dialog', { name: 'Delete “Alpha”?' })
    fireEvent.click(confirmButton())

    await waitFor(() => expect(status().textContent).toBe('Deleted “Alpha”.'))
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'Cancel' }),
    )
    expect(screen.getByText('No templates yet')).toBeTruthy()
  })

  it('shows no load error when the re-read fails', async () => {
    await openLibrary([ALPHA, BETA])
    remove.mockResolvedValueOnce({ status: 'deleted', templateId: 't-a' })
    load.mockRejectedValueOnce(new Error('offline'))

    fireEvent.click(deleteButton('Alpha'))
    await screen.findByRole('dialog', { name: 'Delete “Alpha”?' })
    fireEvent.click(confirmButton())

    await waitFor(() => expect(status().textContent).toBe('Deleted “Alpha”.'))
    await waitFor(() => expect(load).toHaveBeenCalledTimes(2))
    expect(screen.queryByText('The templates did not load')).toBeNull()
    expect(screen.queryByRole('alert', { hidden: true })).toBeNull()
    expect(selectButton('Beta')).toBeTruthy()
    expect(screen.queryByRole('button', { name: /^Alpha/u })).toBeNull()
  })
})

describe('cancelling, refusing and failing', () => {
  it('cancelling deletes nothing, announces nothing and returns focus to the Delete button', async () => {
    await openLibrary([ALPHA, BETA])

    fireEvent.click(deleteButton('Alpha'))
    await screen.findByRole('dialog', { name: 'Delete “Alpha”?' })
    fireEvent.click(
      within(screen.getByRole('dialog', { name: 'Delete “Alpha”?' })).getByRole(
        'button',
        { name: 'Cancel' },
      ),
    )

    await waitFor(() =>
      expect(
        screen.queryByRole('dialog', { name: 'Delete “Alpha”?' }),
      ).toBeNull(),
    )
    await waitFor(() =>
      expect(document.activeElement).toBe(deleteButton('Alpha')),
    )
    expect(remove).not.toHaveBeenCalled()
    expect(status().textContent).toBe('')
    expect(screen.queryByRole('alert', { hidden: true })).toBeNull()
    expect(selectButton('Alpha')).toBeTruthy()
  })

  it('a refusal closes the confirmation, returns focus to the Delete button, then shows its alert', async () => {
    await openLibrary([ALPHA, BETA])
    remove.mockResolvedValueOnce({ status: 'forbidden' })

    fireEvent.click(deleteButton('Alpha'))
    await screen.findByRole('dialog', { name: 'Delete “Alpha”?' })
    fireEvent.click(confirmButton())

    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toContain(
      'Only the person who saved it, or a workspace admin, can delete this template.',
    )
    expect(screen.queryByRole('dialog', { name: 'Delete “Alpha”?' })).toBeNull()
    expect(document.activeElement).toBe(deleteButton('Alpha'))
    expect(selectButton('Alpha')).toBeTruthy()
    expect(failure).not.toHaveBeenCalled()
  })

  it('a thrown failure shows the dedicated copy in the toast and in the alert, once', async () => {
    await openLibrary([ALPHA, BETA])
    remove.mockRejectedValueOnce(new Error('offline'))

    fireEvent.click(deleteButton('Alpha'))
    await screen.findByRole('dialog', { name: 'Delete “Alpha”?' })
    fireEvent.click(confirmButton())

    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toContain(
      'That template was not deleted. Check your connection and try again.',
    )
    expect(screen.getAllByRole('alert', { hidden: true })).toHaveLength(1)
    expect(document.activeElement).toBe(deleteButton('Alpha'))
    expect(failure).toHaveBeenCalledWith('The template was not deleted', {
      description:
        'That template was not deleted. Check your connection and try again.',
    })
    expect(success).not.toHaveBeenCalled()
  })

  it('clears the alert on selecting another row', async () => {
    await openLibrary([ALPHA, BETA])
    remove.mockResolvedValueOnce({ status: 'forbidden' })

    fireEvent.click(deleteButton('Alpha'))
    await screen.findByRole('dialog', { name: 'Delete “Alpha”?' })
    fireEvent.click(confirmButton())
    await screen.findByRole('alert')

    fireEvent.click(selectButton('Beta'))

    expect(screen.queryByRole('alert', { hidden: true })).toBeNull()
  })

  it('keeps the alert and the apply error in one slot', async () => {
    await openLibrary([ALPHA, BETA])
    apply.mockRejectedValueOnce(new Error('offline'))
    remove.mockResolvedValueOnce({ status: 'forbidden' })

    fireEvent.click(screen.getByRole('button', { name: 'Apply template' }))
    await screen.findByRole('alert')
    fireEvent.click(deleteButton('Beta'))
    await screen.findByRole('dialog', { name: 'Delete “Beta”?' })
    expect(screen.getAllByRole('alert', { hidden: true })).toHaveLength(1)
    fireEvent.click(confirmButton())

    await waitFor(() =>
      expect(screen.getByRole('alert', { hidden: true }).textContent).toContain(
        'Only the person',
      ),
    )
    expect(screen.getAllByRole('alert', { hidden: true })).toHaveLength(1)
  })
})

describe('the capture', () => {
  it('reports no console error or warning through a delete', async () => {
    await openLibrary([ALPHA, BETA])
    remove.mockResolvedValueOnce({ status: 'deleted', templateId: 't-a' })
    load.mockResolvedValueOnce([BETA])

    fireEvent.click(deleteButton('Alpha'))
    await screen.findByRole('dialog', { name: 'Delete “Alpha”?' })
    fireEvent.click(confirmButton())
    await waitFor(() => expect(status().textContent).toBe('Deleted “Alpha”.'))

    expect(consoleError).not.toHaveBeenCalled()
    expect(consoleWarn).not.toHaveBeenCalled()
  })
})

const renameButton = (name: string) =>
  screen.getByRole<HTMLButtonElement>('button', { name: `Rename “${name}”` })

const nameField = () =>
  screen.getByRole<HTMLInputElement>('textbox', { name: /Template name/u })

const submitRename = () =>
  screen.getByRole<HTMLButtonElement>('button', { name: 'Rename template' })

const renameDialog = () =>
  screen.queryByRole('dialog', { name: 'Rename template' })

async function openRename(name: string) {
  fireEvent.click(renameButton(name))
  await screen.findByRole('dialog', { name: 'Rename template' })
}

function typeName(value: string) {
  fireEvent.change(nameField(), { target: { value } })
}

const renamed = (templateId: string, name: string): RenameTemplateResult => ({
  status: 'renamed',
  templateId,
  name,
})

describe('the library’s Rename button', () => {
  it('is drawn exactly where Delete is, beside the select button, never inside it', async () => {
    await openLibrary([ALPHA, option('t-b', 'Beta', { canDelete: false })])

    const button = renameButton('Alpha')
    expect(screen.queryByRole('button', { name: 'Rename “Beta”' })).toBeNull()
    expect(button.closest('li')).toBe(selectButton('Alpha').closest('li'))
    expect(selectButton('Alpha').contains(button)).toBe(false)
    expect(button.getAttribute('data-part')).toBe('template-rename')
  })

  it('opens a dialog with the name prefilled and focused', async () => {
    await openLibrary([ALPHA, BETA])

    await openRename('Beta')

    expect(nameField().value).toBe('Beta')
    await waitFor(() => expect(document.activeElement).toBe(nameField()))
  })
})

describe('renaming', () => {
  it.each([
    ['empty', ''],
    ['blank', '   '],
    ['over 120 characters', 'x'.repeat(121)],
  ])('does not submit a name that is %s', async (_, value) => {
    await openLibrary([ALPHA])
    await openRename('Alpha')

    typeName(value)

    expect(submitRename().disabled).toBe(true)
    fireEvent.submit(nameField().closest('form') as HTMLFormElement)
    expect(rename).not.toHaveBeenCalled()
    expect(nameField().getAttribute('maxlength')).toBe('120')
  })

  it('shows the new name in place, then moves focus to the row’s Rename button and announces it', async () => {
    await openLibrary([ALPHA, BETA])
    rename.mockResolvedValueOnce(renamed('t-a', 'Zulu'))
    // The re-read never answers: the new name must not wait for it.
    load.mockReturnValueOnce(new Promise(() => {}))
    await openRename('Alpha')

    typeName('  Zulu  ')
    fireEvent.click(submitRename())

    await waitFor(() => expect(renameDialog()).toBeNull())
    expect(rename).toHaveBeenCalledWith({
      data: { templateId: 't-a', name: 'Zulu' },
    })
    await waitFor(() =>
      expect(document.activeElement).toBe(renameButton('Zulu')),
    )
    expect(status().textContent).toBe('Renamed to “Zulu”.')
    expect(document.querySelector('[aria-busy="true"]')).toBeNull()
    expect(load).toHaveBeenCalledTimes(2)
    // In the order the server will answer with, so the re-read moves nothing.
    expect(
      [...document.querySelectorAll('li > button[aria-pressed]')].map((node) =>
        node.getAttribute('data-template-id'),
      ),
    ).toEqual(['t-b', 't-a'])
    expect(success).not.toHaveBeenCalled()
    expect(invalidate).not.toHaveBeenCalled()
  })

  it('keeps focus on the Rename button once the re-read has answered', async () => {
    await openLibrary([ALPHA, BETA])
    rename.mockResolvedValueOnce(renamed('t-a', 'Zulu'))
    load.mockResolvedValueOnce([BETA, { ...ALPHA, name: 'Zulu' }])
    await openRename('Alpha')

    typeName('Zulu')
    fireEvent.click(submitRename())

    await waitFor(() => expect(status().textContent).toBe('Renamed to “Zulu”.'))
    expect(document.activeElement).toBe(renameButton('Zulu'))
  })

  it('keeps the dialog open on a taken name and says so, until the name is edited', async () => {
    await openLibrary([ALPHA, BETA])
    rename.mockResolvedValueOnce({ status: 'conflict', name: 'beta' })
    await openRename('Alpha')

    typeName('beta')
    fireEvent.click(submitRename())

    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toContain(
      'Your workspace already has a template called “beta”',
    )
    expect(nameField().getAttribute('aria-invalid')).toBe('true')
    expect(document.activeElement).toBe(nameField())

    typeName('beta 2')
    expect(screen.queryByRole('alert')).toBeNull()
  })

  it('words a refusal in its own copy', async () => {
    await openLibrary([ALPHA])
    rename.mockResolvedValueOnce({ status: 'forbidden' })
    await openRename('Alpha')

    typeName('Zulu')
    fireEvent.click(submitRename())

    expect((await screen.findByRole('alert')).textContent).toContain(
      'Only the person who saved it, or a workspace admin, can rename this template.',
    )
    expect(renameDialog()).not.toBeNull()
  })

  it('shows the dedicated copy for a thrown failure', async () => {
    await openLibrary([ALPHA])
    rename.mockRejectedValueOnce(new Error('boom'))
    await openRename('Alpha')

    typeName('Zulu')
    fireEvent.click(submitRename())

    expect((await screen.findByRole('alert')).textContent).toContain(
      'The template was not renamed.',
    )
    expect(failure).toHaveBeenCalledTimes(1)
  })

  it('cancelling renames nothing, announces nothing and returns focus', async () => {
    await openLibrary([ALPHA])
    await openRename('Alpha')

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))

    await waitFor(() => expect(renameDialog()).toBeNull())
    await waitFor(() =>
      expect(document.activeElement).toBe(renameButton('Alpha')),
    )
    expect(rename).not.toHaveBeenCalled()
    expect(status().textContent).toBe('')
  })

  it('reports no console error or warning', async () => {
    await openLibrary([ALPHA])
    rename.mockResolvedValueOnce(renamed('t-a', 'Zulu'))
    load.mockResolvedValueOnce([{ ...ALPHA, name: 'Zulu' }])
    await openRename('Alpha')

    typeName('Zulu')
    fireEvent.click(submitRename())
    await waitFor(() => expect(status().textContent).toBe('Renamed to “Zulu”.'))

    expect(consoleError).not.toHaveBeenCalled()
    expect(consoleWarn).not.toHaveBeenCalled()
  })
})
