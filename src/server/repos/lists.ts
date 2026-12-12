/**
 * Lists — packing, to-do, shopping and document checklists, plus the reusable templates they are
 * built from.
 *
 * A list belongs to a trip and optionally to one traveller (`ownerUserId`); a template belongs to the
 * tenant and is copied into a trip by {@link applyTemplateToTrip}, which writes the list, its groups
 * and its items in one batch, so a failed copy leaves nothing behind.
 *
 * The heading an item sits under is a group record in `packing_categories`. `packing_items.category`
 * is kept as a mirror of the group's name (invariant I1): a row is on a record (id and name), loose
 * (neither) or legacy (a string and no id), and no writer here produces a legacy row.
 */

import {
  and,
  asc,
  count,
  desc,
  eq,
  inArray,
  isNotNull,
  isNull,
  lte,
  ne,
  sql,
  sum,
} from 'drizzle-orm'
import { z } from 'zod'
import {
  GROUP_NAME_MAX,
  HEADING_NAME_MAX,
  MAX_CATEGORIES_PER_LIST,
  MAX_ITEMS_PER_LIST,
  canAddGroup,
  canAdoptHeadings,
  foldGroupName,
  headingName,
} from '#/lib/lists/limits'
import {
  ITEM_PRIORITIES,
  LIST_KINDS,
  newId,
  packingCategories,
  packingCategoryMembers,
  packingItems,
  packingLists,
  packingTemplateItems,
  packingTemplates,
} from '#/server/db/schema'
import { allOf, createTenantRepository, tenantFilter } from './base'
import { boundParametersPerRow, chunkFor, runBatch } from './batch'
import { ForbiddenError, NotFoundError, RepositoryError } from './context'
import { listTripMembers, registerTripCopier, requireTrip } from './trips'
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
import type { CopierReport } from './trips'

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
/** A group's people. Nothing reads them yet; the handle keeps the table behind the tenant scope. */
export const packingCategoryMembersRepository = createTenantRepository(
  packingCategoryMembers,
  'list category member',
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
  /** Absent leaves the group alone, `null` clears it. The heading string is never a caller's to set. */
  categoryId: idSchema.nullish(),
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

/** The most templates one workspace keeps. A repository ceiling, not a plan quota: no metric behind it. */
export const MAX_TEMPLATES_PER_WORKSPACE = 100

/** The most items one template holds. */
export const MAX_TEMPLATE_ITEMS = 500

/**
 * Thrown when a save would pass {@link MAX_TEMPLATES_PER_WORKSPACE} or {@link MAX_TEMPLATE_ITEMS}.
 * Read-then-write, so simultaneous saves can overshoot the template count by their number, as
 * `TripGuestLimitError` does. Deliberately not a `QuotaExceededError`: no usage metric stands behind it.
 */
export class TemplateLimitError extends RepositoryError {
  constructor(
    readonly limit: 'templates' | 'items',
    readonly max: number,
  ) {
    super(
      limit === 'templates'
        ? `A workspace keeps at most ${max} templates.`
        : `A template holds at most ${max} items.`,
      'TEMPLATE_LIMIT',
    )
  }
}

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
    .max(MAX_TEMPLATE_ITEMS)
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

/** Every group of a trip's lists in one read, in display order. */
export async function listTripCategories(
  scope: TenantScope,
  tripId: string,
): Promise<Array<PackingCategory>> {
  return packingCategoriesRepository.findMany(scope, {
    where: eq(packingCategories.tripId, tripId),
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

/** UI entry point: checks the list belongs to the authorised trip before adopting its headings. */
export async function adoptListCategories(
  scope: TenantScope,
  tripId: string,
  listId: string,
): Promise<number> {
  const list = await requireTripList(scope, tripId, listId)
  return adoptStringCategories(scope, list)
}

/**
 * The distinct legacy headings of a list, in the order of their first row. An empty or whitespace
 * heading is not a heading.
 */
async function pendingHeadings(
  scope: TenantScope,
  listId: string,
): Promise<Array<string>> {
  const rows = await scope.db
    .select({ name: sql<string>`trim(${packingItems.category})` })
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
  return [
    ...new Set(
      rows
        .filter((row) => row.name.trim().length > 0)
        .map((row) => row.name.slice(0, HEADING_NAME_MAX)),
    ),
  ]
}

function groupLimit(): RepositoryError {
  return new RepositoryError(
    `A list can hold at most ${MAX_CATEGORIES_PER_LIST} groups`,
    'LIST_LIMIT',
  )
}

function itemLimit(): RepositoryError {
  return new RepositoryError(
    `A list can hold at most ${MAX_ITEMS_PER_LIST} items`,
    'LIST_LIMIT',
  )
}

/**
 * Turns the legacy string headings of a list into group rows and links their items. This is the only
 * code that creates a group from a string. Returns the number of groups created; a list with no
 * string headings writes nothing. Overlapping calls converge on the same rows via the unique index.
 */
async function adoptStringCategories(
  scope: TenantScope,
  list: PackingList,
): Promise<number> {
  const headings = await pendingHeadings(scope, list.id)
  if (headings.length === 0) {
    return 0
  }
  const organizationId = scope.ctx.organizationId
  const existing = await listPackingCategories(scope, list.id)
  const taken = new Set(existing.map((group) => group.name))
  const missing = headings.filter((name) => !taken.has(name))
  if (!canAdoptHeadings(existing.length, missing.length)) {
    throw groupLimit()
  }
  const base = (existing.at(-1)?.sortOrder ?? -1) + 1

  const rows = missing.map((name, rank) => ({
    id: newId(),
    organizationId,
    tripId: list.tripId,
    listId: list.id,
    name,
    sortOrder: base + rank,
  }))
  const statements: Array<BatchStatement> = []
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
        categoryId: sql`(select ${packingCategories.id} from ${packingCategories} where ${packingCategories.listId} = ${packingItems.listId} and ${packingCategories.name} = substr(trim(${packingItems.category}), 1, ${HEADING_NAME_MAX}) and ${packingCategories.organizationId} = ${organizationId} limit 1)`,
        // I1: the string is the record's name, so surrounding space or an over-long tail goes.
        category: sql`substr(trim(${packingItems.category}), 1, ${HEADING_NAME_MAX})`,
      })
      .where(
        tenantFilter(
          scope,
          packingItems,
          eq(packingItems.listId, list.id),
          isNotNull(packingItems.category),
          isNull(packingItems.categoryId),
          sql`trim(${packingItems.category}) <> ''`,
        ),
      ),
  )
  await runBatch(scope, statements)

  return rows.length
}

/**
 * Creates one group at the end of the list, adopting its legacy headings first so a new name can
 * never collide with an old one. A refused name or ceiling writes nothing.
 */
export async function createListCategory(
  scope: TenantScope,
  tripId: string,
  listId: string,
  name: string,
): Promise<PackingCategory> {
  const list = await requireTripList(scope, tripId, listId)
  const trimmed = name.trim()
  if (trimmed.length === 0 || trimmed.length > GROUP_NAME_MAX) {
    throw new RepositoryError(
      `Group name must be 1 to ${GROUP_NAME_MAX} characters`,
      'INVALID',
    )
  }
  const existing = await listPackingCategories(scope, listId)
  const headings = await pendingHeadings(scope, listId)
  const wanted = foldGroupName(trimmed)
  if (
    [...existing.map((group) => group.name), ...headings].some(
      (taken) => foldGroupName(taken) === wanted,
    )
  ) {
    throw new RepositoryError(
      'A group with this name already exists',
      'INVALID',
    )
  }
  if (!canAddGroup(existing.length, headings.length)) {
    throw groupLimit()
  }
  await adoptStringCategories(scope, list)
  const last = (await listPackingCategories(scope, listId)).at(-1)
  return packingCategoriesRepository.insert(scope, {
    tripId: list.tripId,
    listId,
    name: trimmed,
    sortOrder: (last?.sortOrder ?? -1) + 1,
  })
}

export interface StarterGroupInput {
  readonly name: string
  readonly items: ReadonlyArray<{
    readonly name: string
    readonly quantity: number
  }>
}

/**
 * Seeds an empty packing list with groups and the rows on them, in one batch. Refuses a list that is
 * not a packing list and a list that already has a group or an item, and counts both ceilings before
 * it writes. Two overlapping calls can both pass the emptiness check: the group insert ignores a name
 * that is already taken, so the loser's rows then point at ids that were never written and its whole
 * batch rolls back on the foreign key, leaving the winner's set alone.
 */
export async function seedStarterCategories(
  scope: TenantScope,
  tripId: string,
  listId: string,
  groups: ReadonlyArray<StarterGroupInput>,
): Promise<{ readonly categories: number; readonly items: number }> {
  const list = await requireTripList(scope, tripId, listId)
  if (list.kind !== 'packing') {
    throw new RepositoryError(
      'The starter set is for packing lists only',
      'INVALID',
    )
  }
  const names = groups.map((group) => group.name.trim())
  if (
    names.some((name) => name.length === 0 || name.length > GROUP_NAME_MAX) ||
    new Set(names.map(foldGroupName)).size !== names.length
  ) {
    throw new RepositoryError(
      `Group names must be distinct and 1 to ${GROUP_NAME_MAX} characters`,
      'INVALID',
    )
  }
  const total = groups.reduce((sum, group) => sum + group.items.length, 0)
  if (groups.length > MAX_CATEGORIES_PER_LIST) {
    throw groupLimit()
  }
  if (total > MAX_ITEMS_PER_LIST) {
    throw itemLimit()
  }
  const heldGroups = await packingCategoriesRepository.count(
    scope,
    eq(packingCategories.listId, listId),
  )
  const heldItems = await packingItemsRepository.count(
    scope,
    eq(packingItems.listId, listId),
  )
  if (heldGroups > 0 || heldItems > 0) {
    throw new RepositoryError('The list is not empty', 'INVALID')
  }

  const organizationId = scope.ctx.organizationId
  const categoryRows = groups.map((group, index) => ({
    id: newId(),
    organizationId,
    tripId,
    listId,
    name: names[index] ?? group.name,
    sortOrder: index,
  }))
  let rank = 0
  const itemRows = groups.flatMap((group, index) =>
    group.items.map((item) => ({
      organizationId,
      tripId,
      listId,
      name: titleSchema.parse(item.name),
      quantity: z.number().int().min(1).max(10_000).parse(item.quantity),
      categoryId: categoryRows[index]?.id ?? null,
      category: categoryRows[index]?.name ?? null,
      sortOrder: rank++,
    })),
  )

  const statements: Array<BatchStatement> = []
  const categorySize = chunkFor(boundParametersPerRow(packingCategories))
  for (let start = 0; start < categoryRows.length; start += categorySize) {
    statements.push(
      scope.db
        .insert(packingCategories)
        .values(categoryRows.slice(start, start + categorySize))
        .onConflictDoNothing({
          target: [packingCategories.listId, packingCategories.name],
        }),
    )
  }
  const itemSize = chunkFor(boundParametersPerRow(packingItems))
  for (let start = 0; start < itemRows.length; start += itemSize) {
    statements.push(
      scope.db
        .insert(packingItems)
        .values(itemRows.slice(start, start + itemSize)),
    )
  }
  await runBatch(scope, statements)

  return { categories: categoryRows.length, items: itemRows.length }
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
  if (trimmed.length === 0 || trimmed.length > GROUP_NAME_MAX) {
    throw new RepositoryError(
      `Group name must be 1 to ${GROUP_NAME_MAX} characters`,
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

/** The most people one group can be for. */
export const CATEGORY_ASSIGNEES_MAX = 50

/** One sentence for every refused id: it never says whether the id exists in the workspace. */
const ASSIGNEE_REFUSAL = 'Choose people who are on this trip'

/**
 * Says who a group is for: the stored people are replaced in one batch and the ids that were
 * **added** come back, so the caller notifies exactly those and no diff is re-derived at the call
 * site. The group is tied to the authorised trip before the membership is read; an empty
 * membership is "not your trip"; any id that is not a member of that trip rejects the whole call
 * (a silently dropped person is indistinguishable from a saved one). Ids are de-duplicated and
 * capped at {@link CATEGORY_ASSIGNEES_MAX}. Guests are not assignable here.
 */
export async function setCategoryAssignees(
  scope: TenantScope,
  tripId: string,
  categoryId: string,
  userIds: ReadonlyArray<string>,
): Promise<Array<string>> {
  await requireCategoryForTrip(scope, tripId, categoryId)
  const wanted = [...new Set(userIds.map((id) => idSchema.parse(id)))]
  const members = new Set(
    (await listTripMembers(scope, tripId)).map((row) => row.userId),
  )
  if (members.size === 0) {
    throw new NotFoundError('list category', categoryId)
  }
  if (
    wanted.length > CATEGORY_ASSIGNEES_MAX ||
    wanted.some((id) => !members.has(id))
  ) {
    throw new RepositoryError(ASSIGNEE_REFUSAL, 'INVALID')
  }

  const current = await scope.db
    .select({ userId: packingCategoryMembers.userId })
    .from(packingCategoryMembers)
    .where(
      tenantFilter(
        scope,
        packingCategoryMembers,
        eq(packingCategoryMembers.categoryId, categoryId),
      ),
    )
  const before = new Set(current.map((row) => row.userId))
  const added = wanted.filter((id) => !before.has(id))

  const statements: Array<BatchStatement> = [
    scope.db
      .delete(packingCategoryMembers)
      .where(
        tenantFilter(
          scope,
          packingCategoryMembers,
          eq(packingCategoryMembers.categoryId, categoryId),
        ),
      ),
  ]
  if (wanted.length > 0) {
    statements.push(
      scope.db.insert(packingCategoryMembers).values(
        wanted.map((userId) => ({
          organizationId: scope.ctx.organizationId,
          categoryId,
          userId,
        })),
      ),
    )
  }
  await runBatch(scope, statements)
  return added
}

/**
 * The people each group of a trip is for, by group id. Only people who are still on the trip are
 * shown: a stale row of someone who left is harmless and comes back if they rejoin, until the
 * group's people are next saved.
 */
export async function listCategoryAssignees(
  scope: TenantScope,
  tripId: string,
): Promise<Map<string, Array<string>>> {
  const groups = await listTripCategories(scope, tripId)
  const result = new Map<string, Array<string>>()
  if (groups.length === 0) {
    return result
  }
  const members = new Set(
    (await listTripMembers(scope, tripId)).map((row) => row.userId),
  )
  const rows = await scope.db
    .select({
      categoryId: packingCategoryMembers.categoryId,
      userId: packingCategoryMembers.userId,
    })
    .from(packingCategoryMembers)
    .where(
      tenantFilter(
        scope,
        packingCategoryMembers,
        inArray(
          packingCategoryMembers.categoryId,
          groups.map((group) => group.id),
        ),
      ),
    )
    .orderBy(
      asc(packingCategoryMembers.createdAt),
      asc(packingCategoryMembers.id),
    )
  for (const row of rows) {
    // A person whose account is gone keeps no user id; there is nobody to show.
    if (row.userId !== null && members.has(row.userId)) {
      result.set(row.categoryId, [
        ...(result.get(row.categoryId) ?? []),
        row.userId,
      ])
    }
  }
  return result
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

/**
 * The array order becomes the sort order of one list's groups, in one batch. The ids must be exactly
 * the list's groups: a partial or stale set would leave two groups sharing a place.
 */
export async function reorderListCategories(
  scope: TenantScope,
  tripId: string,
  listId: string,
  categoryIds: ReadonlyArray<string>,
): Promise<void> {
  await requireTripList(scope, tripId, listId)
  const held = await listPackingCategories(scope, listId)
  const named = new Set(categoryIds)
  if (
    categoryIds.length !== held.length ||
    !held.every((group) => named.has(group.id))
  ) {
    throw new NotFoundError('list category', listId)
  }
  await runBatch(
    scope,
    categoryIds.map((categoryId, index) =>
      scope.db
        .update(packingCategories)
        .set({ sortOrder: index })
        .where(
          tenantFilter(
            scope,
            packingCategories,
            eq(packingCategories.id, categoryId),
          ),
        ),
    ),
  )
}

/** The two heading columns for a group id, refusing a group that is not on the item's list. */
async function headingColumns(
  scope: TenantScope,
  listId: string,
  categoryId: string | null,
): Promise<{ categoryId: string | null; category: string | null }> {
  if (categoryId === null) {
    return { categoryId: null, category: null }
  }
  const group = await packingCategoriesRepository.requireById(scope, categoryId)
  if (group.listId !== listId) {
    throw new NotFoundError('list category', categoryId)
  }
  return { categoryId: group.id, category: group.name }
}

/**
 * Appends an item to a list. Without an explicit `sortOrder` the item goes to the end: two items added
 * in the same millisecond would otherwise share `sort_order` 0 and the list order would depend on the
 * random half of their ids.
 */
export async function createListItem(
  scope: TenantScope,
  tripId: string,
  input: CreateListItemInput,
): Promise<PackingItem> {
  const { listId, categoryId, ...values } = createListItemInput.parse(input)
  await requireTripList(scope, tripId, listId)
  const held = await packingItemsRepository.count(
    scope,
    eq(packingItems.listId, listId),
  )
  if (held >= MAX_ITEMS_PER_LIST) {
    throw itemLimit()
  }
  return packingItemsRepository.insert(scope, {
    ...values,
    ...(await headingColumns(scope, listId, categoryId ?? null)),
    listId,
    tripId,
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
  tripId: string,
  itemId: string,
  input: UpdateListItemInput,
): Promise<PackingItem> {
  const { categoryId, ...values } = updateListItemInput.parse(input)
  const item = await packingItemsRepository.requireById(scope, itemId)
  if (item.tripId !== tripId) {
    throw new NotFoundError('list item', itemId)
  }
  return packingItemsRepository.requireUpdate(scope, itemId, {
    ...definedOnly(values),
    ...(categoryId === undefined
      ? {}
      : await headingColumns(scope, item.listId, categoryId)),
  })
}

/**
 * Files an item under an existing group of its own list, or under none. It converts no heading and
 * counts nothing, so a plain move cannot be refused by the group ceiling.
 */
export async function assignItemToCategory(
  scope: TenantScope,
  tripId: string,
  itemId: string,
  categoryId: string | null,
): Promise<void> {
  const item = await packingItemsRepository.requireById(scope, itemId)
  if (item.tripId !== tripId) {
    throw new NotFoundError('list item', itemId)
  }
  await packingItemsRepository.requireUpdate(
    scope,
    itemId,
    await headingColumns(scope, item.listId, categoryId),
  )
}

/** The array order becomes the sort order of one list's items, in one batch. */
export async function reorderListItems(
  scope: TenantScope,
  tripId: string,
  listId: string,
  itemIds: ReadonlyArray<string>,
): Promise<void> {
  await requireTripList(scope, tripId, listId)
  await requireTripItems(scope, tripId, itemIds, listId)
  await runBatch(
    scope,
    itemIds.map((itemId, index) =>
      scope.db
        .update(packingItems)
        .set({ sortOrder: index })
        .where(tenantFilter(scope, packingItems, eq(packingItems.id, itemId))),
    ),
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

/** How many item names the template library shows under each template. */
export const TEMPLATE_SAMPLE_SIZE = 4

export interface TemplateSummary {
  readonly template: PackingTemplate
  readonly itemCount: number
  /** The first {@link TEMPLATE_SAMPLE_SIZE} item names, in the order the template lists them. */
  readonly sample: ReadonlyArray<string>
}

/**
 * What the template library shows: every template by name, with its item count and first few
 * items. Two statements however many templates there are; the database ranks the items and sends
 * back only the sample rows, each carrying its template's total.
 */
export async function listTemplateSummaries(
  scope: TenantScope,
): Promise<Array<TemplateSummary>> {
  const ranked = scope.db
    .select({
      templateId: packingTemplateItems.templateId,
      name: packingTemplateItems.name,
      position:
        sql<number>`row_number() over (partition by ${packingTemplateItems.templateId} order by ${packingTemplateItems.sortOrder}, ${packingTemplateItems.id})`.as(
          'position',
        ),
      total:
        sql<number>`count(*) over (partition by ${packingTemplateItems.templateId})`.as(
          'total',
        ),
    })
    .from(packingTemplateItems)
    .where(tenantFilter(scope, packingTemplateItems))
    .as('ranked')

  const [templates, rows] = await Promise.all([
    listTemplates(scope),
    scope.db
      .select()
      .from(ranked)
      .where(lte(ranked.position, TEMPLATE_SAMPLE_SIZE))
      .orderBy(asc(ranked.templateId), asc(ranked.position)),
  ])

  const byTemplate = new Map<string, { total: number; sample: Array<string> }>()
  for (const row of rows) {
    const entry = byTemplate.get(row.templateId)
    if (entry) {
      entry.sample.push(row.name)
    } else {
      byTemplate.set(row.templateId, { total: row.total, sample: [row.name] })
    }
  }

  return templates.map((template) => ({
    template,
    itemCount: byTemplate.get(template.id)?.total ?? 0,
    sample: byTemplate.get(template.id)?.sample ?? [],
  }))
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
  return writeTemplate(scope, input, null)
}

/**
 * The one writer behind {@link createTemplate} and {@link replaceTemplate}. With `replacedId` the
 * old template's delete is the first statement of the same batch, so the count does not change and
 * a failing statement rolls the delete back with the rest; the item cascade removes the old items.
 * The delete is scoped to the workspace like every raw statement here.
 */
async function writeTemplate(
  scope: TenantScope,
  input: CreateTemplateInput,
  replacedId: string | null,
): Promise<PackingTemplate> {
  if ((input.items?.length ?? 0) > MAX_TEMPLATE_ITEMS) {
    throw new TemplateLimitError('items', MAX_TEMPLATE_ITEMS)
  }
  const { items, ...values } = createTemplateInput.parse(input)
  if (
    replacedId === null &&
    (await packingTemplatesRepository.count(scope)) >=
      MAX_TEMPLATES_PER_WORKSPACE
  ) {
    throw new TemplateLimitError('templates', MAX_TEMPLATES_PER_WORKSPACE)
  }
  const organizationId = scope.ctx.organizationId
  const templateId = newId()

  const statements: Array<BatchStatement> = []
  if (replacedId !== null) {
    statements.push(
      scope.db
        .delete(packingTemplates)
        .where(
          and(
            eq(packingTemplates.id, replacedId),
            eq(packingTemplates.organizationId, organizationId),
          ),
        ),
    )
  }
  statements.push(
    scope.db.insert(packingTemplates).values({
      ...values,
      id: templateId,
      organizationId,
      createdBy: scope.ctx.userId,
    }),
  )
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

/**
 * Removes a template and, by cascade, its items. The author rule lives here rather than in a handler
 * so it holds for the next caller: a plain member removes only what they saved, while an `owner` or
 * `admin` removes any, including a template whose author has left (`created_by` is a plain user id).
 * A foreign workspace's id is `NotFoundError`.
 */
export async function deleteTemplate(
  scope: TenantScope,
  templateId: string,
): Promise<void> {
  await requireTemplateAuthority(scope, templateId)
  await packingTemplatesRepository.requireRemove(scope, templateId)
}

/** The longest name a rename accepts: the ceiling Save holds names to. */
const renamedTemplateName = titleSchema.pipe(z.string().max(120))

/**
 * Renames a template, and only that: items and visibility are untouched. The delete rule applies
 * (author, admin or owner, else `ForbiddenError`; a foreign or missing id is `NotFoundError`). A
 * name another template of the workspace holds exactly is refused by the unique index.
 */
export async function renameTemplate(
  scope: TenantScope,
  templateId: string,
  name: string,
): Promise<PackingTemplate> {
  const parsed = renamedTemplateName.parse(name)
  await requireTemplateAuthority(scope, templateId)
  return packingTemplatesRepository.requireUpdate(scope, templateId, {
    name: parsed,
  })
}

/** The author rule shared by delete, replace and rename: a member touches only what they saved. */
async function requireTemplateAuthority(
  scope: TenantScope,
  templateId: string,
): Promise<PackingTemplate> {
  const template = await packingTemplatesRepository.requireById(
    scope,
    templateId,
  )
  if (scope.ctx.role === 'member' && template.createdBy !== scope.ctx.userId) {
    throw new ForbiddenError('change another traveller’s template', [
      'owner',
      'admin',
    ])
  }
  return template
}

/**
 * Swaps a template for a new one in one batch: the old template is deleted and the new template and
 * its chunked items written, so the workspace never holds neither. The delete rule applies (author,
 * admin or owner, else `ForbiddenError`; a foreign or missing id is `NotFoundError`); the template
 * ceiling does not, since the count is unchanged, but the item ceiling does.
 */
export async function replaceTemplate(
  scope: TenantScope,
  templateId: string,
  input: CreateTemplateInput,
): Promise<PackingTemplate> {
  await requireTemplateAuthority(scope, templateId)
  return writeTemplate(scope, input, templateId)
}

export interface AppliedTemplate {
  readonly list: PackingList
  readonly items: ReadonlyArray<PackingItem>
}

/**
 * Copies a template into a trip as a new list. Both ids are re-read inside the tenant first. The
 * template's headings become groups in the order they first appear, and the list, groups and items
 * are one batch. A template past either ceiling creates nothing.
 */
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

  const headingOf = (item: PackingTemplateItem) =>
    headingName(item.category)?.slice(0, HEADING_NAME_MAX) ?? null
  const headings = [
    ...new Set(templateItems.map(headingOf).filter((name) => name !== null)),
  ]
  if (templateItems.length > MAX_ITEMS_PER_LIST) {
    throw itemLimit()
  }
  if (headings.length > MAX_CATEGORIES_PER_LIST) {
    throw groupLimit()
  }

  const organizationId = scope.ctx.organizationId
  const listId = newId()
  const groups = headings.map((name, index) => ({
    id: newId(),
    organizationId,
    tripId,
    listId,
    name,
    sortOrder: index,
  }))
  const groupIds = new Map(groups.map((group) => [group.name, group.id]))
  const rows = templateItems.map((item, index) => {
    const heading = headingOf(item)
    return {
      organizationId,
      tripId,
      listId,
      name: item.name,
      category: heading,
      categoryId: heading === null ? null : (groupIds.get(heading) ?? null),
      quantity: item.quantity,
      sortOrder: item.sortOrder === 0 ? index : item.sortOrder,
    }
  })

  const statements: Array<BatchStatement> = [
    scope.db.insert(packingLists).values({
      id: listId,
      organizationId,
      tripId,
      name: input.name ? titleSchema.parse(input.name) : template.name,
      kind: template.kind,
      icon: template.icon,
    }),
  ]
  const groupSize = chunkFor(boundParametersPerRow(packingCategories))
  for (let start = 0; start < groups.length; start += groupSize) {
    statements.push(
      scope.db
        .insert(packingCategories)
        .values(groups.slice(start, start + groupSize)),
    )
  }
  const itemSize = chunkFor(boundParametersPerRow(packingItems))
  for (let start = 0; start < rows.length; start += itemSize) {
    statements.push(
      scope.db.insert(packingItems).values(rows.slice(start, start + itemSize)),
    )
  }
  await runBatch(scope, statements)

  return {
    list: await packingListsRepository.requireById(scope, listId),
    items: await listItems(scope, listId),
  }
}

async function templateInputFromList(
  scope: TenantScope,
  listId: string,
  name?: string,
): Promise<CreateTemplateInput> {
  const list = await packingListsRepository.requireById(scope, listId)
  const items = await listItems(scope, listId)
  const groups = await listPackingCategories(scope, listId)
  const groupNames = new Map(groups.map((group) => [group.id, group.name]))
  return {
    name: name ? titleSchema.parse(name) : list.name,
    kind: listKindSchema.catch('packing').parse(list.kind),
    icon: list.icon,
    items: items.map((item, index) => ({
      name: item.name,
      category:
        item.categoryId === null
          ? item.category
          : (groupNames.get(item.categoryId) ?? item.category),
      quantity: item.quantity,
      sortOrder: index,
    })),
  }
}

/** Turns an existing trip list into a reusable template. */
export async function createTemplateFromList(
  scope: TenantScope,
  listId: string,
  name?: string,
): Promise<PackingTemplate> {
  return createTemplate(scope, await templateInputFromList(scope, listId, name))
}

/** Replaces a template with a trip list, atomically: see {@link replaceTemplate}. */
export async function replaceTemplateFromList(
  scope: TenantScope,
  templateId: string,
  listId: string,
  name?: string,
): Promise<PackingTemplate> {
  return replaceTemplate(
    scope,
    templateId,
    await templateInputFromList(scope, listId, name),
  )
}

/* -------------------------------------------------------------------------------------------------
 * Trip copy
 * ---------------------------------------------------------------------------------------------- */

/** Ids that sort in the order handed out: lists and rows that share a `sort_order` fall back to it. */
function orderedIds(length: number): Array<string> {
  return Array.from({ length }, () => newId()).sort()
}

function byList<TRow extends { listId: string }>(
  rows: ReadonlyArray<TRow>,
): Map<string, Array<TRow>> {
  const grouped = new Map<string, Array<TRow>>()
  for (const row of rows) {
    const bucket = grouped.get(row.listId)
    if (bucket === undefined) {
      grouped.set(row.listId, [row])
    } else {
      bucket.push(row)
    }
  }
  return grouped
}

/**
 * Carries every list but the to-do ones to a copied trip, with its groups and items, one batch per
 * list. A copy is a plan for a journey nobody has packed for, so nothing is ticked and no person
 * comes across: no item assignee, no group people, no list owner (who may not be on the target).
 *
 * The target's own lists of those kinds are cleared first, because the queue may deliver twice. Its
 * items and groups go with them by cascade.
 */
async function copyTripLists(
  scope: TenantScope,
  sourceTripId: string,
  targetTripId: string,
): Promise<CopierReport> {
  await packingListsRepository.removeWhere(
    scope,
    allOf(eq(packingLists.tripId, targetTripId), ne(packingLists.kind, 'todo')),
  )

  const [lists, groups, items] = await Promise.all([
    packingListsRepository.findMany(scope, {
      where: allOf(
        eq(packingLists.tripId, sourceTripId),
        ne(packingLists.kind, 'todo'),
      ),
      orderBy: [asc(packingLists.sortOrder), asc(packingLists.id)],
    }),
    listTripCategories(scope, sourceTripId),
    packingItemsRepository.findMany(scope, {
      where: eq(packingItems.tripId, sourceTripId),
      orderBy: [asc(packingItems.sortOrder), asc(packingItems.id)],
    }),
  ])
  const groupsByList = byList(groups)
  const itemsByList = byList(items)

  const organizationId = scope.ctx.organizationId
  const listIds = orderedIds(lists.length)
  let written = 0

  for (const [index, list] of lists.entries()) {
    const listId = listIds[index]!
    const sourceGroups = groupsByList.get(list.id) ?? []
    const sourceItems = itemsByList.get(list.id) ?? []

    const groupIds = orderedIds(sourceGroups.length)
    const groupIdFor = new Map(
      sourceGroups.map((group, rank) => [group.id, groupIds[rank]!]),
    )
    const groupRows = sourceGroups.map((group, rank) => ({
      id: groupIds[rank]!,
      organizationId,
      tripId: targetTripId,
      listId,
      name: group.name,
      sortOrder: group.sortOrder,
    }))

    const itemIds = orderedIds(sourceItems.length)
    const itemRows = sourceItems.map((item, rank) => {
      const categoryId =
        item.categoryId === null
          ? null
          : (groupIdFor.get(item.categoryId) ?? null)
      // An id with no group on this list leaves the item loose; a legacy string stays as it is.
      const isDangling = item.categoryId !== null && categoryId === null
      return {
        id: itemIds[rank]!,
        organizationId,
        tripId: targetTripId,
        listId,
        name: item.name,
        category: isDangling ? null : item.category,
        categoryId,
        description: item.description,
        quantity: item.quantity,
        weightGrams: item.weightGrams,
        dueDate: item.dueDate,
        priority: item.priority,
        sortOrder: item.sortOrder,
      }
    })

    const statements: Array<BatchStatement> = [
      scope.db.insert(packingLists).values({
        id: listId,
        organizationId,
        tripId: targetTripId,
        name: list.name,
        kind: list.kind,
        colour: list.colour,
        icon: list.icon,
        weightLimitGrams: list.weightLimitGrams,
        sortOrder: list.sortOrder,
      }),
    ]
    const groupSize = chunkFor(boundParametersPerRow(packingCategories))
    for (let start = 0; start < groupRows.length; start += groupSize) {
      statements.push(
        scope.db
          .insert(packingCategories)
          .values(groupRows.slice(start, start + groupSize)),
      )
    }
    const itemSize = chunkFor(boundParametersPerRow(packingItems))
    for (let start = 0; start < itemRows.length; start += itemSize) {
      statements.push(
        scope.db
          .insert(packingItems)
          .values(itemRows.slice(start, start + itemSize)),
      )
    }
    await runBatch(scope, statements)
    written += 1 + groupRows.length + itemRows.length
  }

  return { name: 'packing', rows: written }
}

registerTripCopier('packing', copyTripLists)
