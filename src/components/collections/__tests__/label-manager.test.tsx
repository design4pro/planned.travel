import '#/components/ui/__tests__/test-env'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import type { ComponentProps, ReactNode } from 'react'
import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Modules from '#/lib/i18n/messages/en/modules'
import Ui from '#/lib/i18n/messages/en/ui'
import { LabelManager } from '../label-manager'

const messages = {
  ...namespaceCatalogue('modules', Modules),
  ...namespaceCatalogue('ui', Ui),
}
function wrap(children: ReactNode) {
  return (
    <I18nProvider locale="en" messages={messages}>
      {children}
    </I18nProvider>
  )
}
afterEach(cleanup)

const label = (id: string, name = id) => ({ id, name, colour: '#123456' })
const food = label('food', 'Food')
const rain = label('rain', 'Rain')
const focused = () => document.activeElement
const button = (name: string) => screen.getByRole('button', { name })
const fields = () =>
  screen.getAllByRole<HTMLInputElement>('textbox', { name: 'Label name' })
/** The add form is the last one; a rename opens above it. */
const field = () => fields().at(-1)!

type ManagerProps = ComponentProps<typeof LabelManager>
const never = () => new Promise<never>(() => undefined)
/** The listed names, top to bottom. */
const names = () =>
  screen
    .getAllByRole('button', { name: /^Rename / })
    .map((node) => node.getAttribute('aria-label')!.slice('Rename '.length))

/** The manager over a list that changes the way the screen's reload would change it. */
function Manager({
  start,
  props,
}: {
  start: ManagerProps['labels']
  props: Partial<ManagerProps>
}) {
  const [labels, setLabels] = useState(start)
  return (
    <LabelManager
      collectionId="collection"
      labels={labels}
      placeCounts={new Map([['food', 2]])}
      create={vi.fn()}
      update={vi.fn()}
      onChanged={async () => undefined}
      onClose={vi.fn()}
      returnFocus={vi.fn()}
      {...props}
      remove={async (input) => {
        await props.remove?.(input)
        setLabels((rows) => rows.filter((row) => row.id !== input.labelId))
      }}
    />
  )
}
function manager(
  props: Partial<ManagerProps> = {},
  start: ManagerProps['labels'] = [food, rain],
) {
  render(wrap(<Manager start={start} props={props} />))
  return userEvent.setup()
}

describe('LabelManager', () => {
  it('focuses the name field of an empty manager and creates a label', async () => {
    const create = vi.fn(async () => ({ ok: true as const, label: food }))
    const user = manager({ create }, [])
    expect(screen.getByText('No labels yet')).toBeTruthy()
    await waitFor(() => expect(focused()).toBe(field()))
    await user.type(field(), '  Food {Enter}')
    expect(create).toHaveBeenCalledWith({
      collectionId: 'collection',
      name: 'Food',
      colour: expect.stringMatching(/^#/),
    })
    await waitFor(() => expect(screen.getByText('Label saved')).toBeTruthy())
    expect(field().value).toBe('')
  })

  it('shows a duplicate as a field error with focus back on the name', async () => {
    const create = vi.fn(async () => ({
      ok: false as const,
      reason: 'duplicate' as const,
    }))
    const user = manager({ create })
    await user.type(field(), 'food')
    await user.click(button('Add label'))
    await waitFor(() =>
      expect(field().getAttribute('aria-invalid')).toBe('true'),
    )
    expect(
      screen.getByText(
        'A label with that name already exists in this collection.',
      ),
    ).toBeTruthy()
    expect(focused()).toBe(field())
    expect(field().value).toBe('food')
  })

  it('refuses an empty or over-long name before sending anything', async () => {
    const create = vi.fn()
    const user = manager({ create })
    await user.click(button('Add label'))
    expect(screen.getByText('Give the label a name.')).toBeTruthy()
    await user.type(field(), 'x'.repeat(41))
    await user.click(button('Add label'))
    expect(
      screen.getByText('A label name can have at most 40 characters.'),
    ).toBeTruthy()
    expect(create).not.toHaveBeenCalled()
  })

  it('replaces the add form with the limit line at thirty labels', () => {
    manager(
      {},
      Array.from({ length: 30 }, (_, index) => label(`label ${index}`)),
    )
    expect(
      screen.getByText(
        'This collection already has 30 labels, the most it can hold.',
      ),
    ).toBeTruthy()
    expect(screen.queryByRole('button', { name: 'Add label' })).toBeNull()
  })

  it('renames and recolours', async () => {
    const update = vi.fn(async () => ({ ok: true as const, label: food }))
    const user = manager({ update })
    await user.click(button('Rename Food'))
    await user.clear(fields()[0]!)
    await user.type(fields()[0]!, 'Eat{Enter}')
    expect(update).toHaveBeenCalledWith({
      collectionId: 'collection',
      labelId: 'food',
      name: 'Eat',
    })
    // This harness never reads the labels again, so the row keeps the name that was sent.
    await waitFor(() => expect(focused()).toBe(button('Rename Eat')))

    const swatches = screen.getByRole('group', { name: 'Colour of Rain' })
    await user.click(swatches.querySelectorAll('button')[1]!)
    expect(update).toHaveBeenLastCalledWith({
      collectionId: 'collection',
      labelId: 'rain',
      colour: expect.stringMatching(/^#/),
    })
  })

  it('cancels only the rename on Escape, then closes on the next', async () => {
    const onClose = vi.fn()
    const user = manager({ onClose })
    await user.click(button('Rename Food'))
    await user.keyboard('x{Escape}')
    expect(onClose).not.toHaveBeenCalled()
    await waitFor(() => expect(focused()).toBe(button('Rename Food')))
    await user.keyboard('{Escape}')
    expect(onClose).toHaveBeenCalledOnce()
  })

  it('names the places before deleting, and moves focus as it goes', async () => {
    const remove = vi.fn()
    const user = manager({ remove })
    await user.click(button('Delete Food'))
    expect(
      screen.getByText(
        'Food is on 2 saved places. Deleting it removes it from them; the places stay.',
      ),
    ).toBeTruthy()
    expect(focused()).toBe(button('Delete label'))
    await user.click(button('Keep label'))
    expect(focused()).toBe(button('Delete Food'))
    expect(remove).not.toHaveBeenCalled()

    await user.click(button('Delete Food'))
    await user.click(button('Delete label'))
    await waitFor(() => expect(focused()).toBe(button('Delete Rain')))

    // On no place: removed at once, and with no row left focus goes to the add field.
    await user.click(button('Delete Rain'))
    await waitFor(() => expect(focused()).toBe(field()))
    expect(screen.getByText('Label deleted')).toBeTruthy()
  })

  it('keeps the dialog open with a retry when a write fails', async () => {
    const create = vi
      .fn()
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValue({ ok: true, label: food })
    const user = manager({ create })
    await user.type(field(), 'View{Enter}')
    await waitFor(() => expect(button('Try again')).toBeTruthy())
    expect(field().value).toBe('View')
    await user.click(button('Try again'))
    await waitFor(() => expect(screen.getByText('Label saved')).toBeTruthy())
    expect(create).toHaveBeenCalledTimes(2)
  })

  it('drops a failed rename with its field, so Try again never submits another', async () => {
    const update = vi.fn().mockRejectedValue(new Error('offline'))
    const user = manager({ update })
    await user.click(button('Rename Food'))
    await user.type(fields()[0]!, 's{Enter}')
    await waitFor(() => expect(button('Try again')).toBeTruthy())
    await user.click(button('Cancel'))
    expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull()
  })

  it('moves focus to the new row when the thirtieth label takes the form away', async () => {
    const start = Array.from({ length: 29 }, (_, index) =>
      label(`label ${index}`),
    )
    const added = label('last', 'Last')
    function Growing() {
      const [labels, setLabels] = useState(start)
      return (
        <LabelManager
          collectionId="collection"
          labels={labels}
          placeCounts={new Map()}
          create={async () => ({ ok: true, label: added })}
          update={vi.fn()}
          remove={vi.fn()}
          onChanged={async () => setLabels([...start, added])}
          onClose={vi.fn()}
          returnFocus={vi.fn()}
        />
      )
    }
    render(wrap(<Growing />))
    const user = userEvent.setup()
    await user.type(field(), 'Last{Enter}')
    await waitFor(() => expect(focused()).toBe(button('Rename Last')))
  })

  // A write can answer long after the keystroke that sent it. Whatever it will change in the
  // layout is drawn at once, so nothing moves under the reader when the answer lands.
  it('draws a new label where it will be listed before the write answers', async () => {
    const onPreview = vi.fn()
    const user = manager({ create: () => never(), onPreview }, [
      { ...food, sortOrder: 1 },
      rain,
    ])
    await user.type(field(), 'View{Enter}')
    expect(names()).toEqual(['Rain', 'View', 'Food'])
    expect(onPreview).toHaveBeenLastCalledWith({
      change: {
        kind: 'create',
        name: 'View',
        colour: expect.stringMatching(/^#/),
      },
      base: expect.any(Array),
    })
  })

  // The router reports a reload done before the new labels have rendered.
  it('keeps the new label drawn until the stored labels arrive', async () => {
    const user = manager({
      create: async () => ({ ok: true, label: label('view', 'View') }),
    })
    await user.type(field(), 'View{Enter}')
    await waitFor(() => expect(screen.getByText('Label saved')).toBeTruthy())
    expect(names()).toEqual(['Food', 'Rain', 'View'])
  })

  it('closes the rename field before the write answers', async () => {
    const user = manager({ update: () => never() })
    await user.click(button('Rename Food'))
    await user.clear(fields()[0]!)
    await user.type(fields()[0]!, 'Zoo{Enter}')
    expect(fields()).toHaveLength(1)
    expect(names()).toEqual(['Rain', 'Zoo'])
    expect(focused()).toBe(button('Rename Zoo'))
  })

  it('takes a deleted row away before the write answers', async () => {
    const user = manager({ remove: () => never() })
    await user.click(button('Delete Food'))
    await user.click(button('Delete label'))
    expect(names()).toEqual(['Rain'])
    expect(focused()).toBe(button('Delete Rain'))
  })

  it('puts the rename field back, with what was typed, when the write is refused', async () => {
    const onPreview = vi.fn()
    const update = vi.fn().mockRejectedValue(new Error('offline'))
    const user = manager({ update, onPreview })
    await user.click(button('Rename Food'))
    await user.type(fields()[0]!, 's{Enter}')
    await waitFor(() => expect(button('Try again')).toBeTruthy())
    expect(fields()[0]!.value).toBe('Foods')
    expect(onPreview).toHaveBeenLastCalledWith(null)
  })

  it('withdraws the retry of a failed delete once the label is kept', async () => {
    const remove = vi.fn().mockRejectedValue(new Error('offline'))
    const user = manager({ remove })
    await user.click(button('Delete Food'))
    await user.click(button('Delete label'))
    await waitFor(() => expect(button('Try again')).toBeTruthy())
    await user.click(button('Keep label'))
    expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull()
    expect(remove).toHaveBeenCalledOnce()
  })
})
