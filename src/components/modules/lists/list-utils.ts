/**
 * How a checklist is read, before any of it is drawn.
 *
 * Grouping, filtering and progress are the three things the lists screen has to
 * get right and the three things a screenshot cannot prove, so they live here as
 * plain functions over plain data.
 *
 * What a kind is *called* is copy, so the table holds message keys and the
 * screen resolves them. That keeps this file pure and free of English.
 */

import { MAX_TICK_IDS, headingName } from '#/lib/lists/limits'
import { formatWeight } from '#/lib/format'
import type { Locale, MessageKey } from '#/lib/i18n'

export interface ListItemLike {
  readonly id: string
  readonly name: string
  readonly category: string | null
  readonly categoryId: string | null
  readonly quantity: number
  readonly weightGrams: number | null
  readonly isDone: boolean
  readonly assignedTo: string | null
  readonly priority: string
}

export const LIST_KINDS = ['packing', 'todo', 'shopping', 'documents'] as const
export type ListKind = (typeof LIST_KINDS)[number]

export function isListKind(value: string): value is ListKind {
  return (LIST_KINDS as ReadonlyArray<string>).includes(value)
}

export const LIST_KIND_LABELS: { readonly [K in ListKind]: MessageKey } = {
  packing: 'modules.lists.kind.packing',
  todo: 'modules.lists.kind.todo',
  shopping: 'modules.lists.kind.shopping',
  documents: 'modules.lists.kind.documents',
}

export function listKindLabel(kind: string): MessageKey {
  return isListKind(kind)
    ? LIST_KIND_LABELS[kind]
    : 'modules.lists.kind.fallback'
}

export const ITEM_PRIORITIES = ['low', 'normal', 'high'] as const
export type ItemPriority = (typeof ITEM_PRIORITIES)[number]

export function isItemPriority(value: string): value is ItemPriority {
  return (ITEM_PRIORITIES as ReadonlyArray<string>).includes(value)
}

/* ---------------------------------------------------------------- filtering */

export type ListFilter = 'all' | 'open' | 'done'

/**
 * The state a row must be in to survive the filter. Takes the *rendered* done
 * state, not the stored one, so an optimistically ticked row does not vanish and
 * reappear as the write settles.
 */
export function matchesFilter(isDone: boolean, filter: ListFilter): boolean {
  if (filter === 'open') {
    return !isDone
  }
  if (filter === 'done') {
    return isDone
  }
  return true
}

export type OwnerFilter = 'everyone' | 'shared' | 'mine'

export function matchesOwner(
  ownerUserId: string | null,
  viewerUserId: string,
  filter: OwnerFilter,
): boolean {
  if (filter === 'shared') {
    return ownerUserId === null
  }
  if (filter === 'mine') {
    return ownerUserId === viewerUserId
  }
  return true
}

/* ----------------------------------------------------------------- grouping */

/** What an item needs for the board to know which heading it sits under. */
export interface Headed {
  readonly category: string | null
  readonly categoryId: string | null
}

export interface ItemGroup<T> {
  /**
   * `record` is a stored group; `legacy` is a string heading no writer has converted yet, drawn
   * read-only; `loose` collects the rows under neither.
   */
  readonly kind: 'record' | 'legacy' | 'loose'
  /** Unique within a list, for React keys. */
  readonly key: string
  readonly id: string | null
  /** `null` only for the loose group. */
  readonly name: string | null
  readonly items: ReadonlyArray<T>
}

/** The old string heading of a row that is on no record, or `null`. */
export function legacyHeadingOf(item: Headed): string | null {
  return item.categoryId === null ? headingName(item.category) : null
}

/** The distinct legacy headings of a list, in the order their first rows are in. */
export function legacyHeadings(items: ReadonlyArray<Headed>): Array<string> {
  return [
    ...new Set(
      items.map(legacyHeadingOf).filter((heading) => heading !== null),
    ),
  ]
}

/**
 * A list's rows under their headings: every record group in its own order, empty ones included,
 * then the legacy headings in the order of their first rows, then the loose rows. Rows keep the
 * traveller's drag-and-drop order inside each.
 */
export function groupItems<T extends Headed>(
  categories: ReadonlyArray<{ readonly id: string; readonly name: string }>,
  items: ReadonlyArray<T>,
): Array<ItemGroup<T>> {
  const records = new Map<string, Array<T>>(
    categories.map((category) => [category.id, []]),
  )
  const legacy = new Map<string, Array<T>>()
  const loose: Array<T> = []

  for (const item of items) {
    const bucket =
      item.categoryId === null ? undefined : records.get(item.categoryId)
    if (bucket !== undefined) {
      bucket.push(item)
      continue
    }
    const heading = headingName(item.category)
    if (heading === null) {
      loose.push(item)
      continue
    }
    const known = legacy.get(heading)
    if (known === undefined) {
      legacy.set(heading, [item])
    } else {
      known.push(item)
    }
  }

  const groups: Array<ItemGroup<T>> = categories.map((category) => ({
    kind: 'record',
    key: category.id,
    id: category.id,
    name: category.name,
    items: records.get(category.id) ?? [],
  }))
  for (const [heading, rows] of legacy) {
    groups.push({
      kind: 'legacy',
      key: `legacy:${heading}`,
      id: null,
      name: heading,
      items: rows,
    })
  }
  if (loose.length > 0) {
    groups.push({
      kind: 'loose',
      key: 'loose',
      id: null,
      name: null,
      items: loose,
    })
  }
  return groups
}

/** True when there is no heading to draw: nothing, or only loose rows. */
export function isUngrouped<T>(groups: ReadonlyArray<ItemGroup<T>>): boolean {
  return groups.every((group) => group.kind === 'loose')
}

/* ----------------------------------------------------------------- progress */

export interface ListProgress {
  readonly total: number
  readonly done: number
  readonly open: number
  /** `0`–`1`. An empty list is `0`, never `NaN`. */
  readonly ratio: number
  readonly complete: boolean
  readonly weightGrams: number
}

/**
 * Progress over the *rendered* state of a set of items.
 *
 * Recomputed on the client rather than read from the loader's counts, because the
 * moment a row is ticked optimistically the loader's number is one behind and a
 * progress bar that lags the checkbox above it is worse than no progress bar.
 */
export function progressOf(
  items: ReadonlyArray<{
    readonly isDone: boolean
    readonly weightGrams: number | null
    readonly quantity: number
  }>,
): ListProgress {
  const total = items.length
  const done = items.filter((item) => item.isDone).length
  const weightGrams = items.reduce(
    (sum, item) => sum + (item.weightGrams ?? 0) * Math.max(item.quantity, 1),
    0,
  )
  return {
    total,
    done,
    open: total - done,
    ratio: total === 0 ? 0 : done / total,
    complete: total > 0 && done === total,
    weightGrams,
  }
}

/**
 * What the panel's select-all checkbox should show: every row ticked, none, or a
 * mix. `indeterminate` is what Radix wants for `aria-checked="mixed"`.
 */
export function selectAllState(
  items: ReadonlyArray<{ readonly isDone: boolean }>,
): boolean | 'indeterminate' {
  if (items.length === 0) {
    return false
  }
  const done = items.filter((item) => item.isDone).length
  if (done === 0) {
    return false
  }
  return done === items.length ? true : 'indeterminate'
}

/** The ids as the requests a bulk tick is sent in, none over the server's ceiling. */
export function tickSlices(
  itemIds: ReadonlyArray<string>,
): Array<Array<string>> {
  const slices: Array<Array<string>> = []
  for (let start = 0; start < itemIds.length; start += MAX_TICK_IDS) {
    slices.push(itemIds.slice(start, start + MAX_TICK_IDS))
  }
  return slices
}

/**
 * The weight line under a packing list: what is packed, and against which
 * limit if there is one. `null` means there is nothing to say yet: no weight
 * packed and no limit set.
 */
export function weightSummary(
  weightGrams: number,
  weightLimitGrams: number | null,
  locale: Locale,
): {
  readonly key: MessageKey
  readonly params: Record<string, string>
} | null {
  if (weightGrams === 0 && weightLimitGrams === null) {
    return null
  }
  const overLimit = weightLimitGrams !== null && weightGrams > weightLimitGrams
  const weight = formatWeight(weightGrams, locale)
  if (weightLimitGrams === null) {
    return {
      key: overLimit
        ? 'modules.lists.weight.packedOver'
        : 'modules.lists.weight.packed',
      params: { weight },
    }
  }
  return {
    key: overLimit
      ? 'modules.lists.weight.packedOfOver'
      : 'modules.lists.weight.packedOf',
    params: { weight, limit: formatWeight(weightLimitGrams, locale) },
  }
}
