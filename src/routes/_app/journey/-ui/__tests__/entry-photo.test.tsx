import '#/components/ui/__tests__/test-env'

import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'

import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Journal from '#/lib/i18n/messages/en/journal'
import { EntryPhoto } from '../entry-photo'

afterEach(cleanup)

const show = (caption: string | null) =>
  render(
    <I18nProvider locale="en" messages={namespaceCatalogue('journal', Journal)}>
      <EntryPhoto id="p1" caption={caption} />
    </I18nProvider>,
  )

describe('EntryPhoto', () => {
  it('shows the caption and uses it as the text alternative, read once', () => {
    show('Harbour')
    expect(screen.getByRole('img').getAttribute('alt')).toBe('Harbour')
    expect(screen.getByText('Harbour').getAttribute('aria-hidden')).toBe('true')
  })

  it('shows no caption where none was written', () => {
    const { container } = show(null)
    expect(screen.getByRole('img').getAttribute('alt')).toBe(
      'Untitled photograph',
    )
    expect(container.querySelector('figcaption')).toBeNull()
  })

  it('names a photograph that cannot be fetched', () => {
    const { container } = show('Harbour')
    fireEvent.error(screen.getByRole('img'))
    expect(screen.getByText('Harbour').getAttribute('aria-hidden')).toBeNull()
    expect(container.querySelector('figcaption')).toBeNull()
  })
})
