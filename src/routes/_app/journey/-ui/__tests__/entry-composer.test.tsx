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
    Pick<
      Props,
      | 'entryId'
      | 'savedPhotos'
      | 'onUploadPhoto'
      | 'onRemovePhoto'
      | 'onArrangePhotos'
    >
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
        onUploadPhoto={async (_id, file) => file.name}
        onArrangePhotos={async () => {}}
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
      'clip.svg cannot be added. Use JPEG, PNG, WebP, AVIF, HEIC or GIF.',
    )
    await user.click(save())
    expect(onUploadPhoto).not.toHaveBeenCalled()
  })

  it('takes a HEIC photo, holding its place with no preview', async () => {
    const onUploadPhoto = vi.fn().mockResolvedValue('p9')
    const { user } = compose(vi.fn().mockResolvedValue('e1'), { onUploadPhoto })
    const heic = picture('IMG_1.HEIC', '')

    await user.upload(picker(), heic)

    // Few browsers can draw a HEIC file, so none is asked to.
    const tile = screen.getByRole('img', { name: 'IMG_1.HEIC' })
    expect(tile.getAttribute('src')).toBeNull()
    await user.click(save())
    await waitFor(() => expect(onUploadPhoto).toHaveBeenCalledWith('e1', heic))
  })

  it('uploads nothing until Save, then each photo to the saved entry', async () => {
    const onUploadPhoto = vi.fn().mockResolvedValue('p9')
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

describe('EntryComposer captions and order', () => {
  const two = {
    entryId: 'e1',
    savedPhotos: () => [
      { id: 'p1', caption: 'Harbour' },
      { id: 'p2', caption: null },
    ],
  }
  const caption = (position: number) =>
    screen.getByLabelText<HTMLInputElement>(`Caption for photo ${position}`)
  const button = (name: string) =>
    screen.getByRole<HTMLButtonElement>('button', { name })

  it('saves the captions typed, with the order shown', async () => {
    const onArrangePhotos = vi.fn().mockResolvedValue(undefined)
    const { user, onClose } = compose(vi.fn().mockResolvedValue('e1'), {
      ...two,
      onArrangePhotos,
    })

    await user.type(caption(2), 'Tram 28')
    await user.click(save())

    await waitFor(() => expect(onClose).toHaveBeenCalled())
    expect(onArrangePhotos).toHaveBeenCalledWith('e1', [
      { id: 'p1', caption: 'Harbour' },
      { id: 'p2', caption: 'Tram 28' },
    ])
  })

  it('leaves the photographs alone when neither was touched', async () => {
    const onArrangePhotos = vi.fn()
    const { user, onClose } = compose(vi.fn().mockResolvedValue('e1'), {
      ...two,
      onArrangePhotos,
    })
    await user.click(save())
    await waitFor(() => expect(onClose).toHaveBeenCalled())
    expect(onArrangePhotos).not.toHaveBeenCalled()
  })

  it('moves a photo by keyboard, announces where it went and keeps the focus on it', async () => {
    const onArrangePhotos = vi.fn().mockResolvedValue(undefined)
    const { user } = compose(vi.fn().mockResolvedValue('e1'), {
      ...two,
      onArrangePhotos,
    })

    button('Move Photo 2 earlier').focus()
    await user.keyboard('{Enter}')

    expect(screen.getByRole('status').textContent).toBe(
      'Photo 2 moved to position 1 of 2.',
    )
    expect(caption(2).value).toBe('Harbour')
    // First now, so "earlier" is spent and the keyboard stays on the same photo.
    await waitFor(() =>
      expect(document.activeElement).toBe(button('Move Photo 1 later')),
    )
    await user.click(save())
    expect(onArrangePhotos).toHaveBeenCalledWith('e1', [
      { id: 'p2', caption: '' },
      { id: 'p1', caption: 'Harbour' },
    ])
  })

  it('orders and captions photos before they are uploaded', async () => {
    const onArrangePhotos = vi.fn().mockResolvedValue(undefined)
    const onUploadPhoto = vi
      .fn()
      .mockImplementation(async (_id: string, file: File) => `id-${file.name}`)
    const { user } = compose(vi.fn().mockResolvedValue('e1'), {
      onUploadPhoto,
      onArrangePhotos,
    })

    await user.upload(picker(), [picture('a.jpg'), picture('b.jpg')])
    await user.type(caption(2), 'Sea')
    await user.click(button('Move Sea earlier'))
    await user.click(save())

    await waitFor(() =>
      expect(onArrangePhotos).toHaveBeenCalledWith('e1', [
        { id: 'id-b.jpg', caption: 'Sea' },
        { id: 'id-a.jpg', caption: '' },
      ]),
    )
  })

  it('keeps what was typed when the captions are not saved', async () => {
    const onArrangePhotos = vi.fn().mockRejectedValue(new Error('Offline.'))
    const { user, onClose } = compose(vi.fn().mockResolvedValue('e1'), {
      ...two,
      onArrangePhotos,
    })

    await user.type(caption(1), ' wall')
    await user.click(save())

    await screen.findByText('The captions and photo order were not saved')
    expect(onClose).not.toHaveBeenCalled()
    expect(caption(1).value).toBe('Harbour wall')
    await user.click(button('Cancel'))
    await screen.findByText('Discard your changes?')
  })
})

describe('EntryDeleteDialog', () => {
  it('says that a written place stays in the journal', () => {
    render(
      <I18nProvider locale="en" messages={EN}>
        <EntryDeleteDialog
          keepsPlace
          onDelete={async () => {}}
          onClose={() => {}}
        />
      </I18nProvider>,
    )

    expect(screen.getByRole('dialog').textContent).toContain(
      'The place stays in the journal.',
    )
  })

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
