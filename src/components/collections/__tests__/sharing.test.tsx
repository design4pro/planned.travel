import '#/components/ui/__tests__/test-env'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { encodePublicFailure } from '#/lib/errors'
import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Modules from '#/lib/i18n/messages/en/modules'
import Ui from '#/lib/i18n/messages/en/ui'
import { CollectionAudience } from '../collection-audience'
import type { ComponentProps } from 'react'

const messages = {
  ...namespaceCatalogue('modules', Modules),
  ...namespaceCatalogue('ui', Ui),
}

function mount(props: Partial<ComponentProps<typeof CollectionAudience>> = {}) {
  const all: ComponentProps<typeof CollectionAudience> = {
    sharing: 'organization',
    isOwner: true,
    ownerName: 'Ada',
    load: vi.fn(async () => ({
      visibility: 'organization' as const,
      othersPlaces: 2,
    })),
    save: vi.fn(async () => undefined),
    onSaved: vi.fn(async () => undefined),
    onUnconfirmed: vi.fn(async () => undefined),
    ...props,
  }
  render(
    <I18nProvider locale="en" messages={messages}>
      <CollectionAudience {...all} />
    </I18nProvider>,
  )
  return all
}

async function openDialog() {
  const user = userEvent.setup()
  await user.click(
    screen.getByRole('button', { name: 'Everyone in this workspace' }),
  )
  await screen.findByRole('radio', { name: /Only you/ })
  return user
}

const save = () => screen.getByRole('button', { name: 'Save' })

afterEach(cleanup)

describe('collection audience', () => {
  it('names the owner’s button by its visible text and describes what it does', () => {
    mount()
    const button = screen.getByRole('button', {
      name: 'Everyone in this workspace',
    })
    const hint = document.getElementById(
      button.getAttribute('aria-describedby')!,
    )
    expect(hint?.textContent).toBe('Change who can see this collection')
    expect(screen.getByText('Owner: Ada')).toBeTruthy()
  })

  it('shows anyone else plain text and no control', () => {
    mount({ isOwner: false, ownerName: null })
    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.getByText('Everyone in this workspace')).toBeTruthy()
    expect(screen.getByText('Owner: a former member')).toBeTruthy()
  })

  it('warns with the server’s count before Save, then saves and closes', async () => {
    const props = mount()
    const user = await openDialog()
    expect(screen.queryByText(/will stop being visible/)).toBeNull()
    await user.click(screen.getByRole('radio', { name: /Only you/ }))
    const warning = screen.getByText(/2 places saved by other people/)
    expect(
      warning.closest(`[id="${save().getAttribute('aria-describedby')}"]`),
    ).not.toBeNull()
    expect(props.save).not.toHaveBeenCalled()
    await user.click(save())
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    expect(props.save).toHaveBeenCalledWith('private')
    expect(props.onSaved).toHaveBeenCalledOnce()
  })

  it('stays open with an alert and the stored choice when the server refuses', async () => {
    const props = mount({
      save: vi.fn(async () => {
        throw new Error(
          encodePublicFailure({ kind: 'refusal', message: 'Not allowed' }),
        )
      }),
    })
    const user = await openDialog()
    await user.click(screen.getByRole('radio', { name: /Only you/ }))
    await user.click(save())
    expect((await screen.findByRole('alert')).textContent).toContain(
      'Nothing was changed',
    )
    expect(
      screen
        .getByRole('radio', { name: /Everyone/ })
        .getAttribute('aria-checked'),
    ).toBe('true')
    expect(props.onSaved).not.toHaveBeenCalled()
  })

  it('re-reads before saying anything when the answer never arrived', async () => {
    const load = vi
      .fn()
      .mockResolvedValueOnce({ visibility: 'organization', othersPlaces: 0 })
      .mockResolvedValue({ visibility: 'private', othersPlaces: 0 })
    const props = mount({
      load,
      save: vi.fn(async () => {
        throw new TypeError('Failed to fetch')
      }),
    })
    const user = await openDialog()
    await user.click(screen.getByRole('radio', { name: /Only you/ }))
    await user.click(save())
    expect((await screen.findByRole('alert')).textContent).toContain(
      'could not confirm',
    )
    expect(load).toHaveBeenCalledTimes(2)
    expect(props.onUnconfirmed).toHaveBeenCalledOnce()
    expect(
      screen
        .getByRole('radio', { name: /Only you/ })
        .getAttribute('aria-checked'),
    ).toBe('true')
  })

  it('offers a retry when the settings do not load', async () => {
    const load = vi
      .fn()
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValue({ visibility: 'organization', othersPlaces: 0 })
    mount({ load })
    const user = userEvent.setup()
    await user.click(
      screen.getByRole('button', { name: 'Everyone in this workspace' }),
    )
    await user.click(await screen.findByRole('button', { name: 'Try again' }))
    expect(await screen.findByRole('radio', { name: /Only you/ })).toBeTruthy()
  })
})
