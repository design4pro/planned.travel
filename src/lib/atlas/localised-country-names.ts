/**
 * Country names in the reader's language.
 *
 * English is the hand-edited table in `./country-names`. The other twenty-two
 * are generated files in `./country-name-tables`, one lazy chunk each, so a
 * reader downloads one locale and `Intl.DisplayNames` is never called at run
 * time (ADR 0054).
 *
 * A table's line order is its locale's collation order, fixed when it was
 * generated. Sorting by line number is therefore alphabetical for the reader and
 * identical on the Worker and in the browser, which `localeCompare` is not.
 */
import { COUNTRY_NAMES, countryName } from './country-names'
import { foldForSearch } from './fold'

export interface CountryNames {
  /** The printed name. An unknown code comes back as the code. */
  readonly name: (code: string) => string
  /** Name order for two codes, with the code as the tie-break. */
  readonly compare: (left: string, right: string) => number
}

function normalise(code: string): string {
  return code.trim().toUpperCase()
}

function compareText(left: string, right: string): number {
  if (left < right) return -1
  if (left > right) return 1
  return 0
}

/** English, ordered by folded name. */
export const SOURCE_COUNTRY_NAMES: CountryNames = Object.freeze({
  name: countryName,
  compare: (left: string, right: string) =>
    compareText(
      foldForSearch(countryName(left)),
      foldForSearch(countryName(right)),
    ) || compareText(normalise(left), normalise(right)),
})

/** Reads one generated table; `null` is English. */
export function createCountryNames(table: string | null): CountryNames {
  if (table === null) return SOURCE_COUNTRY_NAMES

  const rows = new Map<string, { name: string; rank: number }>()
  for (const line of table.trim().split('\n')) {
    const code = line.slice(0, 2)
    if (COUNTRY_NAMES[code] === undefined) continue
    rows.set(code, { name: line.slice(3), rank: rows.size })
  }

  const rank = (code: string): number => rows.get(code)?.rank ?? rows.size
  return {
    name: (code) => rows.get(normalise(code))?.name ?? countryName(code),
    compare: (left, right) => {
      const a = normalise(left)
      const b = normalise(right)
      return rank(a) - rank(b) || compareText(a, b)
    },
  }
}

const TABLES = import.meta.glob<string>('./country-name-tables/*.ts', {
  import: 'default',
})

/**
 * One locale's table, or `null` for English. A chunk that fails to load also
 * answers `null`: English names are better than a screen that does not open.
 */
export async function loadCountryNames(
  locale: string | undefined,
): Promise<string | null> {
  try {
    return (await TABLES[`./country-name-tables/${locale}.ts`]?.()) ?? null
  } catch {
    return null
  }
}
