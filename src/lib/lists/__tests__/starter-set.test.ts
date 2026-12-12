import { describe, expect, it } from 'vitest'

import { LOCALE_TAGS } from '#/lib/i18n/locales'
import { createCatalogueLoader } from '#/lib/i18n/catalogue'
import { MAX_ITEMS_PER_LIST } from '../limits'
import {
  STARTER_ITEM_COUNT,
  STARTER_SET,
  resolveStarterSet,
  starterKeys,
} from '../starter-set'

describe('the starter set', () => {
  it('has five groups of four rows, each with a positive integer quantity', () => {
    expect(STARTER_SET).toHaveLength(5)
    for (const entry of STARTER_SET) {
      expect(entry.rows).toHaveLength(4)
      for (const row of entry.rows) {
        expect(Number.isInteger(row.quantity)).toBe(true)
        expect(row.quantity).toBeGreaterThan(0)
      }
    }
    expect(STARTER_ITEM_COUNT).toBe(20)
    expect(STARTER_ITEM_COUNT).toBeLessThan(MAX_ITEMS_PER_LIST)
  })

  it('names 25 distinct catalogue keys', () => {
    const keys = starterKeys()
    expect(keys).toHaveLength(25)
    expect(new Set(keys).size).toBe(25)
  })

  it('resolves into the shape the server function takes', () => {
    const resolved = resolveStarterSet((key) => `<${key}>`)
    expect(resolved).toHaveLength(5)
    expect(resolved[0]?.name).toBe('<modules.lists.starter.group.documents>')
    expect(resolved[0]?.items[0]).toEqual({
      name: '<modules.lists.starter.item.passport>',
      quantity: 1,
    })
  })
})

describe('the starter set in the catalogue', () => {
  const loader = createCatalogueLoader()

  it('has the 29 keys in every locale', { timeout: 60_000 }, async () => {
    const keys = [
      ...starterKeys(),
      'modules.lists.starter.action',
      'modules.lists.starter.preview',
      'modules.lists.starter.toast',
      'modules.lists.starter.failed',
    ]
    expect(keys).toHaveLength(29)
    for (const locale of LOCALE_TAGS) {
      const catalogue = await loader.loadCatalogue(locale)
      for (const key of keys) {
        expect(catalogue[key], `${locale} ${key}`).toBeTruthy()
      }
    }
  })

  it(
    'names the five groups differently in every locale',
    { timeout: 60_000 },
    async () => {
      for (const locale of LOCALE_TAGS) {
        const catalogue = await loader.loadCatalogue(locale)
        const names = STARTER_SET.map((entry) =>
          String(catalogue[entry.key]).trim().toLowerCase(),
        )
        expect(new Set(names).size, locale).toBe(5)
      }
    },
  )
})
