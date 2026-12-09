/**
 * The starter set of a new packing list: five groups of four rows, as catalogue keys and quantities.
 * The reader's language comes from resolving the keys on the client, so the preview and the insert are
 * one source and a Polish traveller's rows are Polish. Pure: no JSX and no server import.
 */

import { MAX_CATEGORIES_PER_LIST, MAX_ITEMS_PER_LIST } from './limits'

import type { MessageKey } from '#/lib/i18n'

export interface StarterRow {
  readonly key: MessageKey
  readonly quantity: number
}

export interface StarterGroup {
  readonly key: MessageKey
  readonly rows: ReadonlyArray<StarterRow>
}

function group(name: string, rows: ReadonlyArray<string>): StarterGroup {
  return {
    key: `modules.lists.starter.group.${name}` as MessageKey,
    rows: rows.map((row) => ({
      key: `modules.lists.starter.item.${row}` as MessageKey,
      quantity: 1,
    })),
  }
}

/** A count derived from nights would be wrong the moment the dates move, so every row is one. */
export const STARTER_SET: ReadonlyArray<StarterGroup> = [
  group('documents', ['passport', 'insurance', 'tickets', 'cards']),
  group('clothing', ['tshirts', 'underwear', 'jacket', 'shoes']),
  group('toiletries', ['toothbrush', 'shampoo', 'deodorant', 'sunscreen']),
  group('tech', ['charger', 'powerbank', 'adapter', 'headphones']),
  group('health', ['medication', 'firstAid', 'painkillers', 'sanitizer']),
]

/** How many rows the set adds: the `{count}` of its preview. */
export const STARTER_ITEM_COUNT = STARTER_SET.reduce(
  (total, { rows }) => total + rows.length,
  0,
)

/** Every catalogue key the set names, groups and rows. */
export function starterKeys(): ReadonlyArray<MessageKey> {
  return STARTER_SET.flatMap((entry) => [
    entry.key,
    ...entry.rows.map((row) => row.key),
  ])
}

/** The set in one language, in the shape `seedStarterSetFn` takes. */
export function resolveStarterSet(
  translate: (key: MessageKey) => string,
): Array<{
  name: string
  items: Array<{ name: string; quantity: number }>
}> {
  return STARTER_SET.map((entry) => ({
    name: translate(entry.key),
    items: entry.rows.map((row) => ({
      name: translate(row.key),
      quantity: row.quantity,
    })),
  }))
}

export const STARTER_GROUP_COUNT = STARTER_SET.length

if (
  STARTER_GROUP_COUNT > MAX_CATEGORIES_PER_LIST ||
  STARTER_ITEM_COUNT > MAX_ITEMS_PER_LIST
) {
  throw new Error('The starter set exceeds the list ceilings')
}
