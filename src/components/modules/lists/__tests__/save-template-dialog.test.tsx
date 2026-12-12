// The dialog mounts Radix-backed primitives, which need the pointer-capture and scroll stubs jsdom
// does not implement.
import '#/components/ui/__tests__/test-env'

import { useRef, useState } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  act,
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
import { saveListAsTemplateFn } from '#/server/fns/list-templates'
import { SaveTemplateDialog } from '../save-template-dialog'

import type { Catalogue } from '#/lib/i18n'
import type { SaveTemplateResult } from '#/server/fns/list-templates'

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
vi.mock('@tanstack/react-router', () => ({
  useRouter: () => ({ invalidate: vi.fn() }),
}))

const save = vi.mocked(saveListAsTemplateFn)

/** The list menu's button, and the dialog it opens: the pair the panel mounts. */
function Harness({ listName = 'Ski kit' }: { listName?: string }) {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  return (
    <I18nProvider locale="en" messages={EN}>
      <button ref={button} type="button" onClick={() => setOpen(true)}>
        Actions for list
      </button>
      <SaveTemplateDialog
        tripId="trip-1"
        listId="list-1"
        listName={listName}
        open={open}
        onOpenChange={setOpen}
        triggerRef={button}
      />
    </I18nProvider>
  )
}

function openDialog(listName?: string): HTMLInputElement {
  render(<Harness listName={listName} />)
  fireEvent.click(screen.getByRole('button', { name: 'Actions for list' }))
  return screen.getByRole<HTMLInputElement>('textbox', {
    name: /Template name/u,
  })
}

const submit = () =>
  screen.getByRole<HTMLButtonElement>('button', {
    name: /^Save (template|as)/u,
  })

/** Resolves the next call of the server function from the test, to hold the dialog in `saving`. */
function deferred() {
  let resolve!: (result: SaveTemplateResult) => void
  const promise = new Promise<SaveTemplateResult>((done) => {
    resolve = done
  })
  save.mockReturnValueOnce(promise)
  return resolve
}

const CONFLICT: SaveTemplateResult = {
  status: 'conflict',
  name: 'Ski kit',
  suggestedName: 'Ski kit 2',
  replaceTemplateId: null,
}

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
  save.mockReset()
  vi.restoreAllMocks()
})

describe('the idle dialog', () => {
  it('prefills the list name, selected, and describes itself with the disclosure', () => {
    const input = openDialog()

    expect(input.value).toBe('Ski kit')
    expect(document.activeElement).toBe(input)
    expect(input.selectionStart).toBe(0)
    expect(input.selectionEnd).toBe('Ski kit'.length)
    expect(input.getAttribute('maxlength')).toBe('120')
    const dialog = screen.getByRole('dialog')
    expect(dialog.getAttribute('aria-describedby')).not.toBeNull()
    expect(
      document.getElementById(dialog.getAttribute('aria-describedby') ?? '')
        ?.textContent,
    ).toBe(
      'Everyone in your workspace will be able to see this template, including what is in it, and start a list from it.',
    )
  })

  it('logs no console warning or error when it opens', () => {
    openDialog()

    expect(consoleError).not.toHaveBeenCalled()
    expect(consoleWarn).not.toHaveBeenCalled()
  })

  it('cuts a 150-character list name to 120 for the prefill', () => {
    const input = openDialog('b'.repeat(150))

    expect(input.value).toBe('b'.repeat(120))
  })

  it('disables Save on an empty or blank name', () => {
    const input = openDialog()

    fireEvent.change(input, { target: { value: '   ' } })

    expect(submit().disabled).toBe(true)
    fireEvent.change(input, { target: { value: 'Beach' } })
    expect(submit().disabled).toBe(false)
  })

  it('submits on Enter, with the trimmed name in "new" mode', async () => {
    save.mockResolvedValueOnce({
      status: 'saved',
      templateId: 't-1',
      name: 'Beach',
    })
    const input = openDialog()
    fireEvent.change(input, { target: { value: '  Beach  ' } })

    fireEvent.submit(input.closest('form') as HTMLFormElement)

    await waitFor(() => expect(save).toHaveBeenCalledTimes(1))
    expect(save).toHaveBeenCalledWith({
      data: { tripId: 'trip-1', listId: 'list-1', name: 'Beach', mode: 'new' },
    })
  })
})

describe('saving', () => {
  it('blocks a second press and every way of closing, and keeps the field read-only', async () => {
    const resolve = deferred()
    const input = openDialog()

    fireEvent.click(submit())
    await waitFor(() => expect(input.readOnly).toBe(true))

    expect(input.disabled).toBe(false)
    expect(
      screen.getByRole<HTMLButtonElement>('button', { name: 'Cancel' })
        .disabled,
    ).toBe(true)
    fireEvent.click(submit())
    fireEvent.submit(input.closest('form') as HTMLFormElement)
    fireEvent.keyDown(input, { key: 'Escape' })
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(save).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('dialog')).not.toBeNull()

    await act(async () => {
      resolve({ status: 'saved', templateId: 't', name: 'Ski kit' })
    })
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  })
})

describe('a conflict', () => {
  async function conflicted(): Promise<HTMLInputElement> {
    save.mockResolvedValueOnce(CONFLICT)
    const input = openDialog()
    fireEvent.click(submit())
    await screen.findByRole('alert')
    return input
  }

  it('shows an assertive warning that describes the invalid field, and offers the suggested name', async () => {
    const input = await conflicted()

    const alert = screen.getByRole('alert')
    expect(alert.getAttribute('aria-live')).toBe('assertive')
    expect(alert.textContent).toContain(
      'Your workspace already has a template called “Ski kit”',
    )
    expect(input.getAttribute('aria-invalid')).toBe('true')
    expect(input.getAttribute('aria-describedby')).toContain(alert.id)
    expect(document.activeElement).toBe(input)
    const copy = submit()
    expect(copy.textContent).toBe('Save as “Ski kit 2”')
    expect(copy.className).toContain('whitespace-normal')
    expect(copy.className).toContain('[overflow-wrap:anywhere]')
  })

  it('saves the copy with mode "copy"', async () => {
    await conflicted()
    save.mockResolvedValueOnce({
      status: 'saved',
      templateId: 't-2',
      name: 'Ski kit 2',
    })

    fireEvent.click(submit())

    await waitFor(() => expect(save).toHaveBeenCalledTimes(2))
    expect(save).toHaveBeenLastCalledWith({
      data: {
        tripId: 'trip-1',
        listId: 'list-1',
        name: 'Ski kit',
        mode: 'copy',
      },
    })
  })

  it('clears when the name is edited, and the primary action returns', async () => {
    const input = await conflicted()

    fireEvent.change(input, { target: { value: 'Ski kit B' } })

    expect(screen.queryByRole('alert')).toBeNull()
    expect(input.getAttribute('aria-invalid')).toBeNull()
    expect(submit().textContent).toBe('Save template')
  })
})

describe('replacing the template whose name is taken', () => {
  const REPLACEABLE: SaveTemplateResult = {
    ...CONFLICT,
    replaceTemplateId: 't-1',
  }

  async function conflicted(): Promise<HTMLInputElement> {
    save.mockResolvedValueOnce(REPLACEABLE)
    const input = openDialog()
    fireEvent.click(submit())
    await screen.findByRole('alert')
    return input
  }

  const replaceAction = () =>
    screen.getByRole<HTMLButtonElement>('button', { name: 'Replace it' })
  const confirm = () =>
    screen.getByRole<HTMLButtonElement>('button', { name: 'Replace template' })

  it('offers no Replace when the reader may not delete the template', async () => {
    save.mockResolvedValueOnce(CONFLICT)
    openDialog()
    fireEvent.click(submit())
    await screen.findByRole('alert')

    expect(screen.queryByRole('button', { name: 'Replace it' })).toBeNull()
  })

  it('asks first: nothing is sent until the confirmation is confirmed', async () => {
    await conflicted()

    fireEvent.click(replaceAction())

    await screen.findByText('Replace “Ski kit”?')
    expect(save).toHaveBeenCalledTimes(1)
  })

  it('cancelling sends nothing and puts focus back on Replace', async () => {
    await conflicted()
    fireEvent.click(replaceAction())
    await screen.findByText('Replace “Ski kit”?')

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))

    await waitFor(() =>
      expect(screen.queryByText('Replace “Ski kit”?')).toBeNull(),
    )
    expect(save).toHaveBeenCalledTimes(1)
    expect(document.activeElement).toBe(replaceAction())
  })

  it('confirming replaces, then closes with the toast and focus only after the confirmation is gone', async () => {
    await conflicted()
    save.mockResolvedValueOnce({
      status: 'saved',
      templateId: 't-2',
      name: 'Ski kit',
    })
    fireEvent.click(replaceAction())
    await screen.findByText('Replace “Ski kit”?')
    // The toast is asserted at the moment it fires: nothing of the confirmation may be left.
    let confirmationLeft: boolean | null = null
    success.mockImplementation(() => {
      confirmationLeft = screen.queryByText('Replace “Ski kit”?') !== null
      return 1
    })

    fireEvent.click(confirm())

    await waitFor(() => expect(success).toHaveBeenCalledTimes(1))
    expect(confirmationLeft).toBe(false)
    expect(save).toHaveBeenLastCalledWith({
      data: {
        tripId: 'trip-1',
        listId: 'list-1',
        name: 'Ski kit',
        mode: 'replace',
        replaceTemplateId: 't-1',
      },
    })
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: 'Actions for list' }),
    )
  })

  it('a refusal shows only once the confirmation has closed, with focus on the field', async () => {
    const input = await conflicted()
    save.mockResolvedValueOnce({ status: 'forbidden' })
    fireEvent.click(replaceAction())
    await screen.findByText('Replace “Ski kit”?')

    fireEvent.click(confirm())

    await waitFor(() =>
      expect(screen.queryByText('Replace “Ski kit”?')).toBeNull(),
    )
    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toContain('Only the trip’s owner and editors')
    expect(document.activeElement).toBe(input)
    expect(success).not.toHaveBeenCalled()
  })
})

describe('the other results', () => {
  it.each([
    [
      { status: 'limit', limit: 'templates', max: 100 } as const,
      'Your workspace keeps at most 100 templates.',
    ],
    [
      { status: 'limit', limit: 'items', max: 500 } as const,
      'A template holds at most 500 items, and this list has more.',
    ],
    [
      { status: 'forbidden' } as const,
      'Only the trip’s owner and editors can save its lists as templates.',
    ],
  ])(
    '%j shows its message, keeps the dialog and focuses the field',
    async (result, text) => {
      save.mockResolvedValueOnce(result)
      const input = openDialog()

      fireEvent.click(submit())

      const alert = await screen.findByRole('alert')
      expect(alert.textContent).toContain(text)
      expect(screen.queryByRole('dialog')).not.toBeNull()
      expect(document.activeElement).toBe(input)
      expect(input.getAttribute('aria-describedby')).toContain(alert.id)
      expect(success).not.toHaveBeenCalled()
    },
  )

  it('a thrown error is "failed": the dialog stays open with the typed name, with dedicated toast copy', async () => {
    save.mockRejectedValueOnce(new Error('network down'))
    const input = openDialog()
    fireEvent.change(input, { target: { value: 'My typed name' } })

    fireEvent.click(submit())

    const alert = await screen.findByRole('alert')
    expect(alert.textContent).toContain(
      'The template was not saved. Check your connection and try again.',
    )
    expect(input.value).toBe('My typed name')
    expect(document.activeElement).toBe(input)
    expect(failure).toHaveBeenCalledWith('The template was not saved', {
      description:
        'The template was not saved. Check your connection and try again.',
    })
    expect(success).not.toHaveBeenCalled()
  })
})

describe('closing', () => {
  it('returns focus to the menu button after Cancel and after Escape, with no toast', async () => {
    openDialog()
    const button = screen.getByRole('button', {
      name: 'Actions for list',
      hidden: true,
    })

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(button))

    fireEvent.click(button)
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(button))
    expect(success).not.toHaveBeenCalled()
  })

  it('on saved: closes first, then focuses the menu button, then toasts once', async () => {
    let dialogOpenAtToast: boolean | undefined
    success.mockImplementation(() => {
      dialogOpenAtToast = document.querySelector('[role="dialog"]') !== null
      return 1
    })
    save.mockResolvedValueOnce({
      status: 'saved',
      templateId: 't-1',
      name: 'Ski kit',
    })
    openDialog()
    const button = screen.getByRole('button', {
      name: 'Actions for list',
      hidden: true,
    })

    fireEvent.click(submit())

    await waitFor(() => expect(success).toHaveBeenCalledTimes(1))
    expect(dialogOpenAtToast).toBe(false)
    expect(document.activeElement).toBe(button)
    expect(success).toHaveBeenCalledWith('Template saved', {
      description:
        'Saved as “Ski kit”. Start a list from it with “From a template” on any trip.',
    })
  })
})
