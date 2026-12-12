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

type Props = React.ComponentProps<typeof EntryComposer>

function compose(
  onSave: Props['onSave'],
  photos: Partial<
    Pick<Props, 'entryId' | 'savedPhotos' | 'onUploadPhoto' | 'onRemovePhoto'>
  > = {},
) {
  const onClose = vi.fn()
  const user = userEvent.setup({ applyAccept: false })
  render(
    <I18nProvider locale="en" messages={EN}>
      <EntryComposer
        mode="create"
        initial={BLANK}
        moods={[{ id: 'm1', key: 'calm', label: 'Calm', emoji: '🌿' }]}
        entryId={null}
        onSave={onSave}
        savedPhotos={() => []}
        onUploadPhoto={async () => {}}
        onRemovePhoto={async () => {}}
        onStored={() => {}}
        {...photos}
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
    const onSave = vi.fn().mockResolvedValue('e1')
    const { user, onClose } = compose(onSave)

    await user.click(screen.getByRole('button', { name: 'Save entry' }))

    expect(onSave).toHaveBeenCalledWith(BLANK, null)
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

const picture = (name: string, type = 'image/jpeg') =>
  new File(['x'], name, { type })
const picker = () => screen.getByLabelText<HTMLInputElement>('Add photos')
const save = () => screen.getByRole('button', { name: 'Save entry' })

describe('EntryComposer photos', () => {
  it('refuses an unsupported format on picking it, naming what works', async () => {
    const onUploadPhoto = vi.fn()
    const { user } = compose(vi.fn().mockResolvedValue('e1'), { onUploadPhoto })

    await user.upload(picker(), picture('clip.svg', 'image/svg+xml'))

    await screen.findByText(
      'clip.svg cannot be added. Use JPEG, PNG, WebP, AVIF or GIF.',
    )
    await user.click(save())
    expect(onUploadPhoto).not.toHaveBeenCalled()
  })

  it('uploads nothing until Save, then each photo to the saved entry', async () => {
    const onUploadPhoto = vi.fn().mockResolvedValue(undefined)
    const { user, onClose } = compose(vi.fn().mockResolvedValue('e1'), {
      onUploadPhoto,
    })
    const [first, second] = [picture('a.jpg'), picture('b.jpg')]

    await user.upload(picker(), [first, second])
    expect(onUploadPhoto).not.toHaveBeenCalled()
    await user.click(save())

    await waitFor(() => expect(onClose).toHaveBeenCalled())
    expect(onUploadPhoto.mock.calls).toEqual([
      ['e1', first],
      ['e1', second],
    ])
  })

  it('keeps the saved entry, names the failed file and retries only it', async () => {
    const onSave = vi.fn().mockResolvedValue('e1')
    const onUploadPhoto = vi
      .fn()
      .mockRejectedValueOnce(new Error('No room.'))
      .mockResolvedValue(undefined)
    const { user, onClose } = compose(onSave, { onUploadPhoto })

    await user.upload(picker(), [picture('a.jpg'), picture('b.jpg')])
    await user.click(save())

    await screen.findByText(/Not uploaded: a\.jpg\./)
    expect(screen.getByText(/No room\./)).toBeTruthy()
    expect(onClose).not.toHaveBeenCalled()

    await user.click(save())
    await waitFor(() => expect(onClose).toHaveBeenCalled())
    expect(onSave).toHaveBeenLastCalledWith(BLANK, 'e1')
    expect(onUploadPhoto).toHaveBeenCalledTimes(3)
  })

  it('removes a stored photo at once, without saving', async () => {
    const onSave = vi.fn()
    const onRemovePhoto = vi.fn().mockResolvedValue(undefined)
    const { user } = compose(onSave, {
      entryId: 'e1',
      savedPhotos: () => [{ id: 'p1', caption: 'Harbour' }],
      onRemovePhoto,
    })

    await user.click(screen.getByRole('button', { name: 'Remove Harbour' }))

    expect(onRemovePhoto).toHaveBeenCalledWith('p1')
    await waitFor(() =>
      expect(
        screen.queryByRole('button', { name: 'Remove Harbour' }),
      ).toBeNull(),
    )
    expect(onSave).not.toHaveBeenCalled()
  })

  it('asks before dropping a picked photo', async () => {
    const { user, onClose } = compose(vi.fn())
    await user.upload(picker(), picture('a.jpg'))
    await user.click(screen.getByRole('button', { name: 'Cancel' }))
    await screen.findByText('Discard your changes?')
    expect(onClose).not.toHaveBeenCalled()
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
