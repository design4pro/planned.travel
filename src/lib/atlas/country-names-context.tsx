import { createContext, useContext, useMemo } from 'react'

import {
  SOURCE_COUNTRY_NAMES,
  createCountryNames,
} from './localised-country-names'

import type { ReactNode } from 'react'
import type { CountryNames } from './localised-country-names'

const CountryNamesContext = createContext<CountryNames>(SOURCE_COUNTRY_NAMES)

/** Mounted by the `_app` shell over the table its loader resolved. */
export function CountryNamesProvider({
  table,
  children,
}: {
  readonly table: string | null
  readonly children: ReactNode
}) {
  const names = useMemo(() => createCountryNames(table), [table])
  return (
    <CountryNamesContext.Provider value={names}>
      {children}
    </CountryNamesContext.Provider>
  )
}

/** The reader's country names; English where no provider is mounted. */
export function useCountryNames(): CountryNames {
  return useContext(CountryNamesContext)
}
