import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { CountriesList } from '#/components/atlas/countries-list'
import { LOCALE_TAGS } from '#/lib/i18n'
import { CountryNamesProvider } from '../country-names-context'
import { COUNTRY_NAMES } from '../country-names'
import { countryFacts } from '../country-facts'
import { countrySearchEntries, searchCountries } from '../country-search'
import {
  createCountryNames,
  loadCountryNames,
} from '../localised-country-names'

import type { CountryNames } from '../localised-country-names'

const CODES = Object.keys(COUNTRY_NAMES)
const TRANSLATED = LOCALE_TAGS.filter((locale) => locale !== 'en')

async function namesFor(locale: string): Promise<CountryNames> {
  const table = await loadCountryNames(locale)
  expect(table).not.toBeNull()
  return createCountryNames(table)
}

const found = (names: CountryNames, query: string): string | undefined =>
  searchCountries(countrySearchEntries([], names), query).matches[0]?.entry.code

describe('the generated tables', () => {
  it.each(TRANSLATED)('names every code exactly once in %s', async (locale) => {
    const table = (await loadCountryNames(locale)) ?? ''
    const lines = table.trim().split('\n')

    expect(lines.map((line) => line.slice(0, 2)).sort()).toEqual(
      [...CODES].sort(),
    )
    expect(lines.filter((line) => !/^[A-Z]{2} \S/.test(line))).toEqual([])
  })

  it('answers English, and a locale it does not have, with no table', async () => {
    expect(await loadCountryNames('en')).toBeNull()
    expect(await loadCountryNames('xx')).toBeNull()
    expect(await loadCountryNames(undefined)).toBeNull()
    expect(createCountryNames(null).name('jp')).toBe('Japan')
  })
})

describe('localised names', () => {
  it('names a country in the reader’s language, and an unknown code as itself', async () => {
    const polish = await namesFor('pl')

    expect(polish.name(' jp ')).toBe('Japonia')
    expect(polish.name('PT')).toBe('Portugalia')
    expect(polish.name('ZZ')).toBe('ZZ')
    expect((await namesFor('ja')).name('HK')).toBe('香港')
    expect(
      countryFacts(
        {
          countryCode: 'JP',
          tripCount: 0,
          placeCount: 0,
          firstTripOn: null,
          lastTripOn: null,
        },
        polish,
      ).name,
    ).toBe('Japonia')
  })

  it('orders by the locale’s alphabet, unknown codes last', async () => {
    const polish = await namesFor('pl')

    // Łotwa files between Luxemburg and Macedonia, not after Zimbabwe.
    expect(['ZZ', 'MK', 'ZW', 'LV', 'LU'].sort(polish.compare)).toEqual([
      'LU',
      'LV',
      'MK',
      'ZW',
      'ZZ',
    ])
    // Swedish files Ö (Österrike) after Z (Zimbabwe).
    expect(['AT', 'ZW'].sort((await namesFor('sv')).compare)).toEqual([
      'ZW',
      'AT',
    ])
  })

  it('searches the localised name, with or without its marks', async () => {
    const polish = await namesFor('pl')

    expect(found(polish, 'japo')).toBe('JP')
    expect(found(polish, 'lotwa')).toBe('LV')
    expect(found(polish, 'Łotwa')).toBe('LV')
    expect(found(polish, 'jp')).toBe('JP')
    expect(found(await namesFor('ja'), '日本')).toBe('JP')
    expect(found(await namesFor('ru'), 'япон')).toBe('JP')
    expect(found(await namesFor('tr'), 'ispanya')).toBe('ES')
    expect(found(await namesFor('vi'), 'an do')).toBe('IN')
  })

  it('prints, sorts and announces the list in the provided language', async () => {
    const table = await loadCountryNames('pl')
    const visit = (countryCode: string) => ({
      countryCode,
      continent: null,
      firstVisitedOn: null,
      lastVisitedOn: null,
      visitCount: 1,
      note: null,
      hasOutline: true,
    })

    render(
      <CountryNamesProvider table={table}>
        <CountriesList
          countries={[visit('PT'), visit('JP'), visit('DE')]}
          defaultSort="name"
        />
      </CountryNamesProvider>,
    )

    const rows = screen.getAllByRole('option')
    expect(rows.map((row) => row.getAttribute('data-country'))).toEqual([
      'JP',
      'DE',
      'PT',
    ])
    expect(rows[1]?.textContent).toContain('Niemcy')
  })
})
