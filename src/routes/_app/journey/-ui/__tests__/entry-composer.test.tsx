import '#/components/ui/__tests__/test-env'

import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Journal from '#/lib/i18n/messages/en/journal'
import Ui from '#/lib/i18n/messages/en/ui'
import { EntryComposer, EntryDeleteDialog } from '../entry-composer'

import type { Catalogue } from '#/lib/i18n'
import type { EntryDraft } from '../entry-composer'

const EN: Catalogue = {
  ...namespaceCatalogue('journal', Journal),
  ...namespaceCatalogue('ui', Ui),
}

vi.mock('@tanstack/react-router', () => ({
  useBlocker: () => ({ status: 'idle' }),
}))

afterEach(cleanup)

const BLANK: EntryDraft = {
  entryDate: '2026-04-10',
  entryTime: '',
  title: '',
  body: '',
  moodId: '',
}

function compose(onSave: (draft: EntryDraft) => Promise<void>) {
  const onClose = vi.fn()
  const user = userEvent.setup()
  render(
    <I18nProvider locale="en" messages={EN}>
      <EntryComposer
        mode="create"
        initial={BLANK}
        moods={[{ id: 'm1', key: 'calm', label: 'Calm', emoji: '🌿' }]}
        onSave={onSave}
        onClose={onClose}
      />
    </I18nProvider>,
  )
  return { user, onClose }
}

const field = (name: RegExp) =>
  screen.getByLabelText<HTMLInputElement>(name, { selector: 'input, textarea' })

describe('EntryComposer', () => {
  it('saves an entry that has only its date', async () => {
    const onSave = vi.fn().mockResolvedValue(undefined)
    const { user, onClose } = compose(onSave)

    await user.click(screen.getByRole('button', { name: 'Save entry' }))

    expect(onSave).toHaveBeenCalledWith(BLANK)
    await waitFor(() => expect(onClose).toHaveBeenCalled())
  })

  it('will not save without a date', async () => {
    const { user } = compose(vi.fn())
    await user.clear(field(/^Date/))
    expect(
      screen.getByRole<HTMLButtonElement>('button', { name: 'Save entry' })
        .disabled,
    ).toBe(true)
  })

  it('closes at once when nothing was typed', async () => {
    const { user, onClose } = compose(vi.fn())
    await user.keyboard('{Escape}')
    expect(onClose).toHaveBeenCalled()
  })

  it('asks before dropping what was typed, and keeps it on request', async () => {
    const { user, onClose } = compose(vi.fn())
    await user.type(field(/^Title/), 'Harbour')
    await user.keyboard('{Escape}')

    await screen.findByText('Discard your changes?')
    await user.click(screen.getByRole('button', { name: 'Keep editing' }))
    expect(onClose).not.toHaveBeenCalled()
    expect(field(/^Title/).value).toBe('Harbour')

    await user.click(screen.getByRole('button', { name: 'Cancel' }))
    await user.click(
      await screen.findByRole('button', { name: 'Discard changes' }),
    )
    expect(onClose).toHaveBeenCalled()
  })

  it('keeps every field when the save fails', async () => {
    const onSave = vi.fn().mockRejectedValue(new Error('Offline.'))
    const { user, onClose } = compose(onSave)
    await user.type(field(/^Title/), 'Harbour')
    await user.type(field(/^Text/), 'Tarts, **twice**.')
    await user.click(screen.getByRole('radio', { name: 'Calm' }))
    await user.click(screen.getByRole('button', { name: 'Save entry' }))

    await screen.findByText('Offline.')
    expect(onClose).not.toHaveBeenCalled()
    expect(field(/^Title/).value).toBe('Harbour')
    expect(field(/^Text/).value).toBe('Tarts, **twice**.')
    expect(
      screen.getByRole('radio', { name: 'Calm' }).getAttribute('aria-checked'),
    ).toBe('true')
  })
})

describe('EntryDeleteDialog', () => {
  it('stays open and says why when the delete fails', async () => {
    const onClose = vi.fn()
    const user = userEvent.setup()
    render(
      <I18nProvider locale="en" messages={EN}>
        <EntryDeleteDialog
          onDelete={() => Promise.reject(new Error('Offline.'))}
          onClose={onClose}
        />
      </I18nProvider>,
    )

    await user.click(screen.getByRole('button', { name: 'Delete entry' }))

    await screen.findByText('Offline.')
    expect(onClose).not.toHaveBeenCalled()
  })
})
