/**
 * Lists — packing, to-do, shopping and document checklists, plus the reusable templates they are
 * built from.
 *
 * A list belongs to a trip and optionally to one traveller (`ownerUserId`); a template belongs to the
 * tenant and is copied into a trip by {@link applyTemplateToTrip}, which inserts the list and its
 * items through `insertMany`, one statement per table, so a half-copied checklist is not visible
 * to readers only once the caller has finished. Category (group) records live in
 * `packing_categories` and are read by {@link listPackingCategories}.
 */

import {
  and,
  asc,
  count,
  desc,
  eq,
  isNotNull,
  isNull,
  ne,
  sql,
  sum,
} from 'drizzle-orm'
import { z } from 'zod'
import {
  ITEM_PRIORITIES,
  LIST_KINDS,
  newId,
  packingCategories,
  packingItems,
  packingLists,
  packingTemplateItems,
  packingTemplates,
} from '#/server/db/schema'
import { allOf, createTenantRepository, tenantFilter } from './base'
import { boundParametersPerRow, chunkFor, runBatch } from './batch'
import { NotFoundError, RepositoryError } from './context'
import {
  canAddGroup,
  canAdoptHeadings,
  MAX_CATEGORIES_PER_LIST,
} from './list-utils'
import { requireTrip } from './trips'
import {
  colourSchema,
  dateSchema,
  definedOnly,
  idSchema,
  longTextSchema,
  nonNegativeIntSchema,
  shortTextSchema,
  sortOrderSchema,
  titleSchema,
} from './validation'
import type {
  PackingCategory,
  PackingItem,
  PackingList,
  PackingTemplate,
  PackingTemplateItem,
} from '#/server/db/types'
import type { TenantScope } from './base'
import type { BatchStatement } from './batch'

export const packingListsRepository = createTenantRepository(
  packingLists,
  'list',
)
export const packingItemsRepository = createTenantRepository(
  packingItems,
  'list item',
)
export const packingCategoriesRepository = createTenantRepository(
  packingCategories,
  'list category',
)
export const packingTemplatesRepository = createTenantRepository(
  packingTemplates,
  'list template',
)
export const packingTemplateItemsRepository = createTenantRepository(
  packingTemplateItems,
  'list template item',
)

/* -------------------------------------------------------------------------------------------------
 * Inputs
 * ---------------------------------------------------------------------------------------------- */

const listKindSchema = z.enum(LIST_KINDS)
const prioritySchema = z.enum(ITEM_PRIORITIES)

export const createListInput = z.object({
  tripId: idSchema,
  name: titleSchema,
  kind: listKindSchema.optional(),
  colour: colourSchema.nullish(),
  icon: shortTextSchema.nullish(),
  ownerUserId: idSchema.nullish(),
  weightLimitGrams: nonNegativeIntSchema.nullish(),
  sortOrder: sortOrderSchema.optional(),
})
export type CreateListInput = z.infer<typeof createListInput>

export const updateListInput = z.object({
  name: titleSchema.optional(),
  kind: listKindSchema.optional(),
  colour: colourSchema.nullish(),
  icon: shortTextSchema.nullish(),
  ownerUserId: idSchema.nullish(),
  weightLimitGrams: nonNegativeIntSchema.nullish(),
  sortOrder: sortOrderSchema.optional(),
})
export type UpdateListInput = z.infer<typeof updateListInput>

const itemFields = {
  name: titleSchema,
  category: shortTextSchema.nullish(),
  description: longTextSchema.nullish(),
  quantity: nonNegativeIntSchema.max(10_000).optional(),
  weightGrams: nonNegativeIntSchema.nullish(),
  assignedTo: idSchema.nullish(),
  dueDate: dateSchema.nullish(),
  priority: prioritySchema.optional(),
  sortOrder: sortOrderSchema.optional(),
}

export const createListItemInput = z.object({ listId: idSchema, ...itemFields })
export type CreateListItemInput = z.infer<typeof createListItemInput>

export const updateListItemInput = z.object({
  ...itemFields,
  name: titleSchema.optional(),
})
export type UpdateListItemInput = z.infer<typeof updateListItemInput>

export const createTemplateInput = z.object({
  name: titleSchema,
  description: longTextSchema.nullish(),
  kind: listKindSchema.optional(),
  icon: shortTextSchema.nullish(),
  isShared: z.boolean().optional(),
  items: z
    .array(
      z.object({
        name: titleSchema,
        category: shortTextSchema.nullish(),
        quantity: nonNegativeIntSchema.max(10_000).optional(),
        sortOrder: sortOrderSchema.optional(),
      }),
    )
    .max(500)
    .optional(),
})
export type CreateTemplateInput = z.infer<typeof createTemplateInput>

/* -------------------------------------------------------------------------------------------------
 * Reads
 * ---------------------------------------------------------------------------------------------- */

export async function listTripLists(
  scope: TenantScope,
  tripId: string,
): Promise<Array<PackingList>> {
  return packingListsRepository.findMany(scope, {
    where: eq(packingLists.tripId, tripId),
    orderBy: [asc(packingLists.sortOrder), asc(packingLists.id)],
  })
}

/** Groups (category records) of one list, in display order. Read-only. */
export async function listPackingCategories(
  scope: TenantScope,
  listId: string,
): Promise<Array<PackingCategory>> {
  return packingCategoriesRepository.findMany(scope, {
    where: eq(packingCategories.listId, listId),
    orderBy: [asc(packingCategories.sortOrder), asc(packingCategories.id)],
  })
}

export async function listItems(
  scope: TenantScope,
  listId: string,
): Promise<Array<PackingItem>> {
  return packingItemsRepository.findMany(scope, {
    where: eq(packingItems.listId, listId),
    orderBy: [asc(packingItems.sortOrder), asc(packingItems.id)],
  })
}

export interface ListProgress extends PackingList {
  readonly itemCount: number
  readonly doneCount: number
  readonly weightGrams: number
}

/** Every list of a trip with its completion counts and packed weight — the lists screen. */
export async function listTripListsWithProgress(
  scope: TenantScope,
  tripId: string,
): Promise<Array<ListProgress>> {
  const [lists, totals, done, weights] = await Promise.all([
    listTripLists(scope, tripId),
    scope.db
      .select({ listId: packingItems.listId, value: count() })
      .from(packingItems)
      .where(tenantFilter(scope, packingItems, eq(packingItems.tripId, tripId)))
      .groupBy(packingItems.listId),
    scope.db
      .select({ listId: packingItems.listId, value: count() })
      .from(packingItems)
      .where(
        tenantFilter(
          scope,
          packingItems,
          and(eq(packingItems.tripId, tripId), eq(packingItems.isDone, true)),
        ),
      )
      .groupBy(packingItems.listId),
    scope.db
      .select({
        listId: packingItems.listId,
        value: sum(packingItems.weightGrams),
      })
      .from(packingItems)
      .where(tenantFilter(scope, packingItems, eq(packingItems.tripId, tripId)))
      .groupBy(packingItems.listId),
  ])

  const totalBy = new Map(totals.map((row) => [row.listId, row.value]))
  const doneBy = new Map(done.map((row) => [row.listId, row.value]))
  const weightBy = new Map(
    weights.map((row) => [row.listId, Number(row.value ?? 0)]),
  )

  return lists.map((list) => ({
    ...list,
    itemCount: totalBy.get(list.id) ?? 0,
    doneCount: doneBy.get(list.id) ?? 0,
    weightGrams: weightBy.get(list.id) ?? 0,
  }))
}

/** Items assigned to one traveller across a trip — "your packing" on the mobile lists screen. */
export async function listItemsAssignedTo(
  scope: TenantScope,
  tripId: string,
  userId: string,
): Promise<Array<PackingItem>> {
  return packingItemsRepository.findMany(scope, {
    where: and(
      eq(packingItems.tripId, tripId),
      eq(packingItems.assignedTo, userId),
    ),
    orderBy: [
      asc(packingItems.isDone),
      asc(packingItems.dueDate),
      asc(packingItems.sortOrder),
    ],
  })
}

/* -------------------------------------------------------------------------------------------------
 * Trip ownership of a child id
 *
 * `requireTrip` authorises the trip a caller names; nothing in it says that a list or item id sent
 * with it belongs to that trip. A writer that takes an id off the wire resolves it here first, and a
 * foreign id is answered exactly as a missing one.
 * ---------------------------------------------------------------------------------------------- */

export async function requireTripList(
  scope: TenantScope,
  tripId: string,
  listId: string,
): Promise<PackingList> {
  const list = await packingListsRepository.requireById(scope, listId)
  if (list.tripId !== tripId) {
    throw new NotFoundError('list', listId)
  }
  return list
}

/**
 * Every id, checked before the caller writes any of them. With `listId`, each item must also be on
 * that list. One read of the trip's items, so the check is not limited by D1's parameter ceiling.
 */
export async function requireTripItems(
  scope: TenantScope,
  tripId: string,
  itemIds: ReadonlyArray<string>,
  listId?: string,
): Promise<void> {
  const rows = await packingItemsRepository.findMany(scope, {
    where: allOf(
      eq(packingItems.tripId, tripId),
      listId === undefined ? undefined : eq(packingItems.listId, listId),
    ),
  })
  const known = new Set(rows.map((row) => row.id))
  const foreign = itemIds.find((itemId) => !known.has(itemId))
  if (foreign !== undefined) {
    throw new NotFoundError('list item', foreign)
  }
}

/* -------------------------------------------------------------------------------------------------
 * Writes
 * ---------------------------------------------------------------------------------------------- */

export async function createList(
  scope: TenantScope,
  input: CreateListInput,
): Promise<PackingList> {
  const values = createListInput.parse(input)
  await requireTrip(scope, values.tripId)
  return packingListsRepository.insert(scope, values)
}

export async function updateList(
  scope: TenantScope,
  listId: string,
  input: UpdateListInput,
): Promise<PackingList> {
  return packingListsRepository.requireUpdate(
    scope,
    listId,
    definedOnly(updateListInput.parse(input)),
  )
}

export async function deleteList(
  scope: TenantScope,
  listId: string,
): Promise<void> {
  await packingListsRepository.requireRemove(scope, listId)
}

const CATEGORY_NAME_MAX = 200
const CATEGORY_NAME_MAX_CREATE = 60

/** UI entry point: checks the list belongs to the authorised trip before adopting its headings. */
export async function adoptListCategories(
  scope: TenantScope,
  tripId: string,
  listId: string,
): Promise<number> {
  const list = await packingListsRepository.requireById(scope, listId)
  if (list.tripId !== tripId) {
    throw new NotFoundError('packing list', listId)
  }
  return adoptStringCategories(scope, list.id)
}

/**
 * Turns the legacy string headings of a list into group rows and links their items. This is the only
 * code that creates a group from a string. Returns the number of groups created; a list with no
 * string headings writes nothing. Overlapping calls converge on the same rows via the unique index.
 */
export async function adoptStringCategories(
  scope: TenantScope,
  listId: string,
): Promise<number> {
  const list = await packingListsRepository.requireById(scope, listId)
  const organizationId = scope.ctx.organizationId

  const headingRows = await scope.db
    .select({
      name: sql<string>`trim(${packingItems.category})`,
      firstSeen: sql<number>`min(${packingItems.sortOrder})`,
    })
    .from(packingItems)
    .where(
      tenantFilter(
        scope,
        packingItems,
        eq(packingItems.listId, listId),
        isNotNull(packingItems.category),
        isNull(packingItems.categoryId),
      ),
    )
    .groupBy(sql`trim(${packingItems.category})`)
    .orderBy(sql`min(${packingItems.sortOrder})`)

  const headings = headingRows
    .map((row) => row.name)
    .filter((name) => name.length > 0)
    .map((name) => name.slice(0, CATEGORY_NAME_MAX))
  const distinct = [...new Set(headings)]
  if (distinct.length === 0) {
    return 0
  }

  const existing = await packingCategoriesRepository.findMany(scope, {
    where: eq(packingCategories.listId, listId),
    orderBy: [desc(packingCategories.sortOrder)],
  })
  if (!canAdoptHeadings(existing.length, distinct.length)) {
    throw new RepositoryError(
      `A list can hold at most ${MAX_CATEGORIES_PER_LIST} groups`,
      'LIST_LIMIT',
    )
  }
  const base = (existing[0]?.sortOrder ?? -1) + 1

  const statements: Array<BatchStatement> = []
  const rows = distinct.map((name, rank) => ({
    id: newId(),
    organizationId,
    tripId: list.tripId,
    listId,
    name,
    sortOrder: base + rank,
  }))
  const size = chunkFor(boundParametersPerRow(packingCategories))
  for (let start = 0; start < rows.length; start += size) {
    statements.push(
      scope.db
        .insert(packingCategories)
        .values(rows.slice(start, start + size))
        .onConflictDoNothing({
          target: [packingCategories.listId, packingCategories.name],
        }),
    )
  }
  statements.push(
    scope.db
      .update(packingItems)
      .set({
        categoryId: sql`(select ${packingCategories.id} from ${packingCategories} where ${packingCategories.listId} = ${packingItems.listId} and ${packingCategories.name} = substr(trim(${packingItems.category}), 1, ${CATEGORY_NAME_MAX}) and ${packingCategories.organizationId} = ${organizationId} limit 1)`,
      })
      .where(
        tenantFilter(
          scope,
          packingItems,
          eq(packingItems.listId, listId),
          isNotNull(packingItems.category),
          isNull(packingItems.categoryId),
        ),
      ),
  )
  await runBatch(scope, statements)

  return rows.length
}

/** Creates one group, adopting the list's legacy headings in the same batch so the ceiling counts both. */
export async function createListCategory(
  scope: TenantScope,
  listId: string,
  name: string,
): Promise<PackingCategory> {
  const list = await packingListsRepository.requireById(scope, listId)
  const trimmed = name.trim()
  if (trimmed.length === 0 || trimmed.length > CATEGORY_NAME_MAX) {
    throw new RepositoryError(
      'Group name must be 1 to 200 characters',
      'INVALID',
    )
  }
  const existing = await packingCategoriesRepository.findMany(scope, {
    where: eq(packingCategories.listId, listId),
    orderBy: [desc(packingCategories.sortOrder)],
  })
  const pendingHeadings = await countPendingHeadings(scope, listId)
  if (!canAddGroup(existing.length, pendingHeadings)) {
    throw new RepositoryError(
      `A list can hold at most ${MAX_CATEGORIES_PER_LIST} groups`,
      'LIST_LIMIT',
    )
  }
  await adoptStringCategories(scope, list.id)
  return packingCategoriesRepository.insert(scope, {
    tripId: list.tripId,
    listId,
    name: trimmed,
    sortOrder: (existing[0]?.sortOrder ?? -1) + 1 + pendingHeadings,
  })
}

/** Resolves a group under the authorised trip (I2); the group must belong to that trip's list. */
async function requireCategoryForTrip(
  scope: TenantScope,
  tripId: string,
  categoryId: string,
): Promise<PackingCategory> {
  const category = await packingCategoriesRepository.requireById(
    scope,
    categoryId,
  )
  const list = await packingListsRepository.requireById(scope, category.listId)
  if (list.tripId !== tripId) {
    throw new NotFoundError('list category', categoryId)
  }
  return category
}

/**
 * Renames a group and rewrites the string mirror of its items in one batch (I1). Names are trimmed,
 * 1 to 60 characters, and unique within the list case-insensitively.
 */
export async function renameListCategory(
  scope: TenantScope,
  tripId: string,
  categoryId: string,
  name: string,
): Promise<PackingCategory> {
  const category = await requireCategoryForTrip(scope, tripId, categoryId)
  const trimmed = name.trim()
  if (trimmed.length === 0 || trimmed.length > CATEGORY_NAME_MAX_CREATE) {
    throw new RepositoryError(
      'Group name must be 1 to 60 characters',
      'INVALID',
    )
  }
  const clash = await scope.db
    .select({ id: packingCategories.id })
    .from(packingCategories)
    .where(
      tenantFilter(
        scope,
        packingCategories,
        and(
          eq(packingCategories.listId, category.listId),
          sql`lower(${packingCategories.name}) = lower(${trimmed})`,
          ne(packingCategories.id, categoryId),
        ),
      ),
    )
    .limit(1)
  if (clash.length > 0) {
    throw new RepositoryError(
      'A group with this name already exists',
      'INVALID',
    )
  }
  await runBatch(scope, [
    scope.db
      .update(packingCategories)
      .set({ name: trimmed })
      .where(
        tenantFilter(
          scope,
          packingCategories,
          eq(packingCategories.id, categoryId),
        ),
      ),
    scope.db
      .update(packingItems)
      .set({ category: trimmed })
      .where(
        tenantFilter(
          scope,
          packingItems,
          eq(packingItems.categoryId, categoryId),
        ),
      ),
  ])
  return { ...category, name: trimmed }
}

/**
 * Deletes a group. Its items stay on the list as loose items with the same ids: the UPDATE runs
 * before the DELETE because the foreign key has no cascade on D1. Returns the number of released items.
 */
export async function deleteListCategory(
  scope: TenantScope,
  tripId: string,
  categoryId: string,
): Promise<number> {
  await requireCategoryForTrip(scope, tripId, categoryId)
  const released = await scope.db
    .select({ id: packingItems.id })
    .from(packingItems)
    .where(
      tenantFilter(
        scope,
        packingItems,
        eq(packingItems.categoryId, categoryId),
      ),
    )
  await runBatch(scope, [
    scope.db
      .update(packingItems)
      .set({ categoryId: null, category: null })
      .where(
        tenantFilter(
          scope,
          packingItems,
          eq(packingItems.categoryId, categoryId),
        ),
      ),
    scope.db
      .delete(packingCategories)
      .where(
        tenantFilter(
          scope,
          packingCategories,
          eq(packingCategories.id, categoryId),
        ),
      ),
  ])
  return released.length
}

async function countPendingHeadings(
  scope: TenantScope,
  listId: string,
): Promise<number> {
  const rows = await scope.db
    .selectDistinct({ name: sql<string>`trim(${packingItems.category})` })
    .from(packingItems)
    .where(
      tenantFilter(
        scope,
        packingItems,
        eq(packingItems.listId, listId),
        isNotNull(packingItems.category),
        isNull(packingItems.categoryId),
      ),
    )
  return new Set(
    rows
      .map((row) => row.name.slice(0, CATEGORY_NAME_MAX))
      .filter((name) => name.length > 0),
  ).size
}

/**
 * Appends an item to a list. Without an explicit `sortOrder` the item goes to the end: two items added
 * in the same millisecond would otherwise share `sort_order` 0 and the list order would depend on the
 * random half of their ids.
 */
export async function createListItem(
  scope: TenantScope,
  input: CreateListItemInput,
): Promise<PackingItem> {
  const { listId, ...values } = createListItemInput.parse(input)
  const list = await packingListsRepository.requireById(scope, listId)
  return packingItemsRepository.insert(scope, {
    ...values,
    listId,
    tripId: list.tripId,
    sortOrder: values.sortOrder ?? (await nextItemSortOrder(scope, listId)),
  })
}

/** One past the highest `sort_order` currently in the list. */
async function nextItemSortOrder(
  scope: TenantScope,
  listId: string,
): Promise<number> {
  const rows = await packingItemsRepository.findMany(scope, {
    where: eq(packingItems.listId, listId),
    orderBy: [desc(packingItems.sortOrder)],
    limit: 1,
  })
  return (rows.at(0)?.sortOrder ?? -1) + 1
}

export async function updateListItem(
  scope: TenantScope,
  itemId: string,
  input: UpdateListItemInput,
): Promise<PackingItem> {
  return packingItemsRepository.requireUpdate(
    scope,
    itemId,
    definedOnly(updateListItemInput.parse(input)),
  )
}

/** Ticks or unticks an item, stamping `doneAt` so the UI can show when it was packed. */
export async function setListItemDone(
  scope: TenantScope,
  itemId: string,
  isDone: boolean,
): Promise<PackingItem> {
  return packingItemsRepository.requireUpdate(scope, itemId, {
    isDone,
    doneAt: isDone ? new Date() : null,
  })
}

export async function deleteListItem(
  scope: TenantScope,
  itemId: string,
): Promise<void> {
  await packingItemsRepository.requireRemove(scope, itemId)
}

/** Unticks every item of a list — "reset for the next trip". */
export async function resetList(
  scope: TenantScope,
  listId: string,
): Promise<number> {
  await packingListsRepository.requireById(scope, listId)
  const rows = await packingItemsRepository.updateWhere(
    scope,
    allOf(eq(packingItems.listId, listId), eq(packingItems.isDone, true)),
    { isDone: false, doneAt: null },
  )
  return rows.length
}

/* -------------------------------------------------------------------------------------------------
 * Templates
 * ---------------------------------------------------------------------------------------------- */

export async function listTemplates(
  scope: TenantScope,
): Promise<Array<PackingTemplate>> {
  return packingTemplatesRepository.findMany(scope, {
    orderBy: [asc(packingTemplates.name)],
  })
}

export async function listTemplateItems(
  scope: TenantScope,
  templateId: string,
): Promise<Array<PackingTemplateItem>> {
  return packingTemplateItemsRepository.findMany(scope, {
    where: eq(packingTemplateItems.templateId, templateId),
    orderBy: [
      asc(packingTemplateItems.sortOrder),
      asc(packingTemplateItems.id),
    ],
  })
}

/**
 * Writes a template and all of its items in one batch, so a failure leaves neither. The raw inserts
 * stamp the workspace themselves, on the template and on every item; the items go in chunks sized to
 * D1's bound-parameter ceiling, which a list of 12 or more would exceed in one statement.
 */
export async function createTemplate(
  scope: TenantScope,
  input: CreateTemplateInput,
): Promise<PackingTemplate> {
  const { items, ...values } = createTemplateInput.parse(input)
  const organizationId = scope.ctx.organizationId
  const templateId = newId()

  const statements: Array<BatchStatement> = [
    scope.db.insert(packingTemplates).values({
      ...values,
      id: templateId,
      organizationId,
      createdBy: scope.ctx.userId,
    }),
  ]
  const rows = (items ?? []).map((item, index) => ({
    ...item,
    templateId,
    organizationId,
    sortOrder: item.sortOrder ?? index,
  }))
  const size = chunkFor(boundParametersPerRow(packingTemplateItems))
  for (let start = 0; start < rows.length; start += size) {
    statements.push(
      scope.db
        .insert(packingTemplateItems)
        .values(rows.slice(start, start + size)),
    )
  }
  await runBatch(scope, statements)

  return packingTemplatesRepository.requireById(scope, templateId)
}

export async function deleteTemplate(
  scope: TenantScope,
  templateId: string,
): Promise<void> {
  await packingTemplatesRepository.requireRemove(scope, templateId)
}

export interface AppliedTemplate {
  readonly list: PackingList
  readonly items: ReadonlyArray<PackingItem>
}

/** Copies a template into a trip as a new list. Both ids are re-read inside the tenant first. */
export async function applyTemplateToTrip(
  scope: TenantScope,
  input: {
    readonly templateId: string
    readonly tripId: string
    readonly name?: string
  },
): Promise<AppliedTemplate> {
  const templateId = idSchema.parse(input.templateId)
  const tripId = idSchema.parse(input.tripId)

  const template = await packingTemplatesRepository.requireById(
    scope,
    templateId,
  )
  await requireTrip(scope, tripId)
  const templateItems = await listTemplateItems(scope, templateId)

  const list = await packingListsRepository.insert(scope, {
    tripId,
    name: input.name ? titleSchema.parse(input.name) : template.name,
    kind: template.kind,
    icon: template.icon,
  })

  if (templateItems.length > 0) {
    await packingItemsRepository.insertMany(
      scope,
      templateItems.map((item, index) => ({
        tripId,
        listId: list.id,
        name: item.name,
        category: item.category,
        quantity: item.quantity,
        sortOrder: item.sortOrder === 0 ? index : item.sortOrder,
      })),
    )
  }

  // Re-read rather than trusting `RETURNING`, whose row order SQLite does not define.
  return { list, items: await listItems(scope, list.id) }
}

/** Turns an existing trip list into a reusable template. */
export async function createTemplateFromList(
  scope: TenantScope,
  listId: string,
  name?: string,
): Promise<PackingTemplate> {
  const list = await packingListsRepository.requireById(scope, listId)
  const items = await listItems(scope, listId)
  return createTemplate(scope, {
    name: name ? titleSchema.parse(name) : list.name,
    kind: listKindSchema.catch('packing').parse(list.kind),
    icon: list.icon,
    items: items.map((item, index) => ({
      name: item.name,
      category: item.category,
      quantity: item.quantity,
      sortOrder: index,
    })),
  })
}
