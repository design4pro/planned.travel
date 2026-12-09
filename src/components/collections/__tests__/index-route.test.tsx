import '#/components/ui/__tests__/test-env'
import type { ComponentType, ReactNode } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render } from '@testing-library/react'
import { I18nProvider, loadCatalogue } from '#/lib/i18n'
import { Route } from '#/routes/_app/collections/index'

const state = vi.hoisted(() => ({
  collections: [] as Array<{
    id: string
    name: string
    description: null
    colour: string
    placeCount: number
    visibility: string
  }>,
  byCountry: [] as Array<{ countryCode: string; value: number }>,
}))
vi.mock('@tanstack/react-router', () => ({
  createFileRoute: () => (options: object) => ({
    options,
    useLoaderData: () => state,
  }),
  useRouter: () => ({ invalidate: vi.fn() }),
  Link: ({ children }: { children: ReactNode }) => <a>{children}</a>,
}))
vi.mock('#/components/layout/app-frame', () => ({
  AppFrame: ({ children }: { children: ReactNode }) => <main>{children}</main>,
  AppSections: ({ children }: { children: ReactNode }) => <>{children}</>,
}))
vi.mock('#/components/layout/error-state', () => ({
  ErrorPanel: ({ title }: { title?: string }) => <h2>{title}</h2>,
}))
vi.mock('#/routes/_app/-server/library', () => ({ loadCollections: vi.fn() }))
vi.mock('#/routes/_app/-ui/create-dialogs', () => ({
  NewCollectionDialog: () => null,
}))

const polish = await loadCatalogue('pl')

function text(Screen: unknown): string {
  const Component = Screen as ComponentType<{ error: Error }>
  const view = render(
    <I18nProvider locale="pl" messages={polish}>
      <Component error={new Error()} />
    </I18nProvider>,
  )
  const found = view.container.textContent
  cleanup()
  return found
}

function collections(...placeCounts: Array<number>) {
  state.collections = placeCounts.map((placeCount, index) => ({
    id: `collection-${index}`,
    name: `Kolekcja ${index}`,
    description: null,
    colour: '#2F6F5E',
    placeCount,
    visibility: 'workspace',
  }))
}

afterEach(() => {
  state.collections = []
  state.byCountry = []
})

describe('collections index in Polish', () => {
  it('words the header and the empty state', () => {
    const page = text(Route.options.component)
    expect(page).toContain('Zapisane miejsca')
    expect(page).toContain('Kolekcje')
    expect(page).toContain(
      'Zachowuj znalezione miejsca, zanim wiesz, do której podróży należą',
    )
    expect(page).toContain('Nie masz jeszcze kolekcji')
    expect(page).toContain('Kolekcje przechowają to wszystko')
  })

  it.each([
    [[0], '1 kolekcja · 0 zapisanych miejsc', ['0 miejsc']],
    [[1, 1], '2 kolekcje · 2 zapisane miejsca', ['1 miejsce']],
    [
      [2, 5, 0, 0, 15],
      '5 kolekcji · 22 zapisane miejsca',
      ['2 miejsca', '5 miejsc', '15 miejsc'],
    ],
    [[1], '1 kolekcja · 1 zapisane miejsce', ['1 miejsce']],
  ])('agrees the counts for %j', (counts, summary, cards) => {
    collections(...counts)
    const page = text(Route.options.component)
    expect(page).toContain(summary)
    for (const card of cards) expect(page).toContain(card)
  })

  it('words the empty countries panel', () => {
    collections(0)
    const page = text(Route.options.component)
    expect(page).toContain('Gdzie się znajdują')
    expect(page).toContain('Nie ma jeszcze krajów')
    expect(page).toContain(
      'Tutaj pojawią się zapisane miejsca z przypisanym krajem',
    )
  })

  it('words the load error', () => {
    expect(text(Route.options.errorComponent)).toBe(
      'Nie udało się wczytać Twoich kolekcji',
    )
  })
})
