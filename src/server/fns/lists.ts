/**
 * Write paths for the trip's checklists.
 *
 * Every writer passes {@link writableListsTrip} and then ties each list and item
 * id it was sent to that trip, before it writes anything. Every input is parsed by Zod here *and* again inside the repository, so a
 * hand-rolled request cannot smuggle a field past the form.
 */
import { hasVisibleCharacter } from '#/lib/workspace-name'
import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

import {
  GROUP_NAME_MAX,
  MAX_CATEGORIES_PER_LIST,
  MAX_ITEMS_PER_LIST,
  MAX_TICK_IDS,
} from '#/lib/lists/limits'
import { ITEM_PRIORITIES, LIST_KINDS } from '#/server/db/schema'
import {
  adoptListCategories,
  applyTemplateToTrip,
  assignItemToCategory,
  createList,
  createListCategory,
  createListItem,
  deleteList,
  deleteListCategory,
  deleteListItem,
  listTemplateItems,
  listTripCategories,
  listTripLists,
  NotFoundError,
  listTemplates,
  renameListCategory,
  reorderListCategories,
  reorderListItems,
  TRIP_WRITE_ROLES,
  assertTripRole,
  requireTrip,
  requireTripItems,
  requireTripList,
  requireWritableTrip,
  resetList,
  seedStarterCategories,
  setCategoryAssignees,
  setListItemDone,
  updateList,
  updateListItem,
} from '#/server/repos'

import { dispatchQuietly } from '#/server/notifications/dispatch'
import {
  appScope,
  mirrorToRoom,
  notificationDeps,
  orNull,
  patch,
  tombstone,
} from './context'
import { canDeleteTemplate } from './list-template-writes'

import type { TenantScope } from '#/server/repos'

/* ------------------------------------------------------------------ inputs */

const tripId = z.string().trim().min(1).max(64)
const rowId = z.string().trim().min(1).max(64)
const name = z
  .string()
  .trim()
  .min(1)
  .max(120)
  .refine(hasVisibleCharacter, { message: 'shell.validation.visibleName' })

const listKind = z.enum(LIST_KINDS)
const priority = z.enum(ITEM_PRIORITIES)
const groupName = name.pipe(z.string().max(GROUP_NAME_MAX))

/** A hex colour, or `''` for "no colour" — the shape a radio group produces. */
const colour = z
  .string()
  .trim()
  .max(9)
  .refine(
    (value) =>
      value === '' || /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value),
    'must be a hex colour',
  )

const listFields = {
  name,
  kind: listKind,
  colour,
  /** `''` means the list is shared with everyone on the trip. */
  ownerUserId: z.string().trim().max(64),
  weightLimitGrams: z.number().int().min(0).max(500_000),
}

const itemFields = {
  name,
  /**
   * Absent leaves the group alone and `''` clears it. Optional because a tab loaded before this
   * field existed still saves; its old `category` string is stripped by the schema and ignored.
   */
  categoryId: z.string().trim().max(64).optional(),
  quantity: z.number().int().min(1).max(999),
  weightGrams: z.number().int().min(0).max(200_000),
  assignedTo: z.string().trim().max(64),
  priority,
}

export const createListInputSchema = z.object({ tripId, ...listFields })
export const updateListInputSchema = z.object({
  tripId,
  listId: rowId,
  ...listFields,
})
export const createListCategoryInputSchema = z.strictObject({
  tripId,
  listId: rowId,
  name: groupName,
})
export const renameListCategoryInputSchema = z.strictObject({
  tripId,
  categoryId: rowId,
  name: groupName,
})
export const createListItemInputSchema = z.object({
  tripId,
  listId: rowId,
  ...itemFields,
})
export const updateListItemInputSchema = z.object({
  tripId,
  itemId: rowId,
  ...itemFields,
})

/* ------------------------------------------------------------------- guard */

/**
 * The one guard of every list writer: the trip is visible, then not archived, then the caller is its
 * owner or an editor. It authorises the trip only; a child id still needs `requireTripList` or
 * `requireTripItems`.
 */
async function writableListsTrip(
  scope: TenantScope,
  id: string,
): Promise<void> {
  await requireWritableTrip(scope, id)
  await assertTripRole(scope, id, TRIP_WRITE_ROLES)
}

/* -------------------------------------------------------------------- lists */

export const createListFn = createServerFn({ method: 'POST' })
  .validator(createListInputSchema)
  .handler(async ({ data }): Promise<{ readonly listId: string }> => {
    const scope = await appScope()
    await writableListsTrip(scope, data.tripId)

    const list = await createList(scope, {
      tripId: data.tripId,
      name: data.name,
      kind: data.kind,
      colour: orNull(data.colour),
      ownerUserId: orNull(data.ownerUserId),
      weightLimitGrams:
        data.weightLimitGrams === 0 ? null : data.weightLimitGrams,
    })

    await mirrorToRoom(scope, data.tripId, [
      patch('trip', data.tripId, { listsChangedAt: Date.now() }),
    ])
    return { listId: list.id }
  })

export const updateListFn = createServerFn({ method: 'POST' })
  .validator(updateListInputSchema)
  .handler(async ({ data }): Promise<{ readonly listId: string }> => {
    const scope = await appScope()
    await writableListsTrip(scope, data.tripId)
    await requireTripList(scope, data.tripId, data.listId)

    await updateList(scope, data.listId, {
      name: data.name,
      kind: data.kind,
      colour: orNull(data.colour),
      ownerUserId: orNull(data.ownerUserId),
      weightLimitGrams:
        data.weightLimitGrams === 0 ? null : data.weightLimitGrams,
    })

    await mirrorToRoom(scope, data.tripId, [
      patch('trip', data.tripId, { listsChangedAt: Date.now() }),
    ])
    return { listId: data.listId }
  })

export const deleteListFn = createServerFn({ method: 'POST' })
  .validator(z.object({ tripId, listId: rowId }))
  .handler(async ({ data }): Promise<{ readonly deleted: true }> => {
    const scope = await appScope()
    await writableListsTrip(scope, data.tripId)
    await requireTripList(scope, data.tripId, data.listId)
    await deleteList(scope, data.listId)

    await mirrorToRoom(scope, data.tripId, [
      patch('trip', data.tripId, { listsChangedAt: Date.now() }),
    ])
    return { deleted: true }
  })

/** Unticks every item on a list — "reset for the next trip". */
export const resetListFn = createServerFn({ method: 'POST' })
  .validator(z.object({ tripId, listId: rowId }))
  .handler(async ({ data }): Promise<{ readonly cleared: number }> => {
    const scope = await appScope()
    await writableListsTrip(scope, data.tripId)
    await requireTripList(scope, data.tripId, data.listId)
    const cleared = await resetList(scope, data.listId)

    await mirrorToRoom(scope, data.tripId, [
      patch('trip', data.tripId, { listsChangedAt: Date.now() }),
    ])
    return { cleared }
  })

/* ------------------------------------------------------------------- groups */

export const createListCategoryFn = createServerFn({ method: 'POST' })
  .validator(createListCategoryInputSchema)
  .handler(async ({ data }): Promise<{ readonly categoryId: string }> => {
    const scope = await appScope()
    await writableListsTrip(scope, data.tripId)

    const group = await createListCategory(
      scope,
      data.tripId,
      data.listId,
      data.name,
    )

    await mirrorToRoom(scope, data.tripId, [
      patch('trip', data.tripId, { listsChangedAt: Date.now() }),
    ])
    return { categoryId: group.id }
  })

export const renameListCategoryFn = createServerFn({ method: 'POST' })
  .validator(renameListCategoryInputSchema)
  .handler(async ({ data }): Promise<{ readonly categoryId: string }> => {
    const scope = await appScope()
    await writableListsTrip(scope, data.tripId)
    // Ties the group to the authorised trip before it writes.
    await renameListCategory(scope, data.tripId, data.categoryId, data.name)

    await mirrorToRoom(scope, data.tripId, [
      patch('trip', data.tripId, { listsChangedAt: Date.now() }),
    ])
    return { categoryId: data.categoryId }
  })

export const deleteListCategoryFn = createServerFn({ method: 'POST' })
  .validator(z.strictObject({ tripId, categoryId: rowId }))
  .handler(
    async ({
      data,
    }): Promise<{
      readonly categoryId: string
      readonly released: number
    }> => {
      const scope = await appScope()
      await writableListsTrip(scope, data.tripId)
      const released = await deleteListCategory(
        scope,
        data.tripId,
        data.categoryId,
      )

      await mirrorToRoom(scope, data.tripId, [
        patch('trip', data.tripId, { listsChangedAt: Date.now() }),
      ])
      return { categoryId: data.categoryId, released }
    },
  )

/**
 * Says who a group is for and tells the people it just added, once. The names the notice carries
 * are read before the write, so only the dispatch itself happens after it, and that one cannot fail
 * the save (`dispatchQuietly`). The actor is dropped from the audience by the dispatcher.
 */
export const setCategoryAssigneesFn = createServerFn({ method: 'POST' })
  .validator(
    z.strictObject({
      tripId,
      categoryId: rowId,
      // The repository de-duplicates and enforces the 50 cap; this only bounds the request.
      userIds: z.array(rowId).max(200),
    }),
  )
  .handler(
    async ({
      data,
    }): Promise<{ readonly categoryId: string; readonly added: number }> => {
      const scope = await appScope()
      await writableListsTrip(scope, data.tripId)

      const trip = await requireTrip(scope, data.tripId)
      const group = (await listTripCategories(scope, data.tripId)).find(
        (candidate) => candidate.id === data.categoryId,
      )
      if (group === undefined) {
        throw new NotFoundError('list category', data.categoryId)
      }
      const list = (await listTripLists(scope, data.tripId)).find(
        (candidate) => candidate.id === group.listId,
      )

      const added = await setCategoryAssignees(
        scope,
        data.tripId,
        data.categoryId,
        data.userIds,
      )

      await mirrorToRoom(scope, data.tripId, [
        patch('trip', data.tripId, { listsChangedAt: Date.now() }),
      ])
      if (added.length > 0) {
        await dispatchQuietly(
          scope,
          {
            kind: 'list.assigned',
            scope: 'trip',
            tripId: data.tripId,
            entityType: 'packing-category',
            entityId: data.categoryId,
            actorUserId: scope.ctx.userId,
            titleKey: 'list.category_assigned',
            bodyKey: 'list.category_assigned',
            audienceUserIds: added,
            titleParams: { categoryName: group.name },
            bodyParams: {
              categoryName: group.name,
              listName: list?.name ?? '',
              tripTitle: trip.title,
            },
            actionUrl: `/trips/${data.tripId}/lists`,
          },
          notificationDeps(),
        )
      }
      return { categoryId: data.categoryId, added: added.length }
    },
  )

/** Turns a list's old string headings into groups. */
export const adoptListCategoriesFn = createServerFn({ method: 'POST' })
  .validator(z.strictObject({ tripId, listId: rowId }))
  .handler(async ({ data }): Promise<{ readonly created: number }> => {
    const scope = await appScope()
    await writableListsTrip(scope, data.tripId)
    const created = await adoptListCategories(scope, data.tripId, data.listId)

    await mirrorToRoom(scope, data.tripId, [
      patch('trip', data.tripId, { listsChangedAt: Date.now() }),
    ])
    return { created }
  })

/**
 * Seeds an empty packing list with the starter set. The client resolves the set's catalogue keys in
 * the reader's language and sends names and quantities; Zod checks shape and length, the repository
 * refuses a list that is not an empty packing list.
 */
export const seedStarterSetFn = createServerFn({ method: 'POST' })
  .validator(
    z.strictObject({
      tripId,
      listId: rowId,
      groups: z
        .array(
          z.strictObject({
            name: groupName,
            items: z
              .array(
                z.strictObject({
                  name,
                  quantity: z.number().int().min(1).max(10_000),
                }),
              )
              .max(MAX_ITEMS_PER_LIST),
          }),
        )
        .min(1)
        .max(MAX_CATEGORIES_PER_LIST),
    }),
  )
  .handler(
    async ({
      data,
    }): Promise<{ readonly categories: number; readonly items: number }> => {
      const scope = await appScope()
      await writableListsTrip(scope, data.tripId)
      const seeded = await seedStarterCategories(
        scope,
        data.tripId,
        data.listId,
        data.groups,
      )

      await mirrorToRoom(scope, data.tripId, [
        patch('trip', data.tripId, { listsChangedAt: Date.now() }),
      ])
      return seeded
    },
  )

export const reorderListCategoriesFn = createServerFn({ method: 'POST' })
  .validator(
    z.strictObject({
      tripId,
      listId: rowId,
      categoryIds: z.array(rowId).min(1).max(MAX_CATEGORIES_PER_LIST),
    }),
  )
  .handler(async ({ data }): Promise<{ readonly listId: string }> => {
    const scope = await appScope()
    await writableListsTrip(scope, data.tripId)
    await reorderListCategories(
      scope,
      data.tripId,
      data.listId,
      data.categoryIds,
    )

    await mirrorToRoom(scope, data.tripId, [
      patch('trip', data.tripId, { listsChangedAt: Date.now() }),
    ])
    return { listId: data.listId }
  })

/* -------------------------------------------------------------------- items */

/** `''` clears the group, absent leaves it. */
function groupChoice(value: string | undefined): string | null | undefined {
  return value === undefined ? undefined : orNull(value)
}

export const createListItemFn = createServerFn({ method: 'POST' })
  .validator(createListItemInputSchema)
  .handler(async ({ data }): Promise<{ readonly itemId: string }> => {
    const scope = await appScope()
    await writableListsTrip(scope, data.tripId)

    const categoryId = groupChoice(data.categoryId)
    const item = await createListItem(scope, data.tripId, {
      listId: data.listId,
      name: data.name,
      categoryId,
      quantity: data.quantity,
      weightGrams: data.weightGrams === 0 ? null : data.weightGrams,
      assignedTo: orNull(data.assignedTo),
      priority: data.priority,
    })

    await mirrorToRoom(scope, data.tripId, [
      patch('packing-item', item.id, {
        listId: data.listId,
        name: data.name,
        isDone: false,
        categoryId: categoryId ?? null,
      }),
    ])
    return { itemId: item.id }
  })

export const updateListItemFn = createServerFn({ method: 'POST' })
  .validator(updateListItemInputSchema)
  .handler(async ({ data }): Promise<{ readonly itemId: string }> => {
    const scope = await appScope()
    await writableListsTrip(scope, data.tripId)
    await requireTripItems(scope, data.tripId, [data.itemId])

    const categoryId = groupChoice(data.categoryId)
    await updateListItem(scope, data.tripId, data.itemId, {
      name: data.name,
      categoryId,
      quantity: data.quantity,
      weightGrams: data.weightGrams === 0 ? null : data.weightGrams,
      assignedTo: orNull(data.assignedTo),
      priority: data.priority,
    })

    await mirrorToRoom(scope, data.tripId, [
      patch('packing-item', data.itemId, {
        name: data.name,
        ...(categoryId === undefined ? {} : { categoryId }),
      }),
    ])
    return { itemId: data.itemId }
  })

/** "Move to…": `''` takes the item out of its group. */
export const moveItemToCategoryFn = createServerFn({ method: 'POST' })
  .validator(
    z.strictObject({
      tripId,
      itemId: rowId,
      categoryId: z.string().trim().max(64),
    }),
  )
  .handler(
    async ({
      data,
    }): Promise<{
      readonly itemId: string
      readonly categoryId: string | null
    }> => {
      const scope = await appScope()
      await writableListsTrip(scope, data.tripId)
      const categoryId = orNull(data.categoryId)
      await assignItemToCategory(scope, data.tripId, data.itemId, categoryId)

      await mirrorToRoom(scope, data.tripId, [
        patch('packing-item', data.itemId, { categoryId }),
      ])
      return { itemId: data.itemId, categoryId }
    },
  )

export const deleteListItemFn = createServerFn({ method: 'POST' })
  .validator(z.object({ tripId, itemId: rowId }))
  .handler(async ({ data }): Promise<{ readonly deleted: true }> => {
    const scope = await appScope()
    await writableListsTrip(scope, data.tripId)
    await requireTripItems(scope, data.tripId, [data.itemId])
    await deleteListItem(scope, data.itemId)

    await mirrorToRoom(scope, data.tripId, [
      tombstone('packing-item', data.itemId),
    ])
    return { deleted: true }
  })

/**
 * Ticks or unticks items. Takes a list rather than a single id because the row
 * checkbox and the "tick everything" bulk action are the same operation, and one
 * round trip keeps the optimistic state and the server in step.
 */
export const setListItemsDoneFn = createServerFn({ method: 'POST' })
  .validator(
    z.object({
      tripId,
      itemIds: z.array(rowId).min(1).max(MAX_TICK_IDS),
      isDone: z.boolean(),
    }),
  )
  .handler(async ({ data }): Promise<{ readonly changed: number }> => {
    const scope = await appScope()
    await writableListsTrip(scope, data.tripId)
    await requireTripItems(scope, data.tripId, data.itemIds)

    await Promise.all(
      data.itemIds.map((itemId) => setListItemDone(scope, itemId, data.isDone)),
    )

    await mirrorToRoom(
      scope,
      data.tripId,
      data.itemIds.map((itemId) =>
        patch('packing-item', itemId, { isDone: data.isDone }),
      ),
    )
    return { changed: data.itemIds.length }
  })

/** Persists a drag-and-drop reorder: the array order *is* the new sort order. */
export const reorderListItemsFn = createServerFn({ method: 'POST' })
  .validator(
    z.object({
      tripId,
      listId: rowId,
      itemIds: z.array(rowId).min(1).max(500),
    }),
  )
  .handler(async ({ data }): Promise<{ readonly ordered: number }> => {
    const scope = await appScope()
    await writableListsTrip(scope, data.tripId)
    await reorderListItems(scope, data.tripId, data.listId, data.itemIds)

    await mirrorToRoom(scope, data.tripId, [
      patch('trip', data.tripId, { listsChangedAt: Date.now() }),
    ])
    return { ordered: data.itemIds.length }
  })

/* ---------------------------------------------------------------- templates */

export interface ListTemplateOption {
  readonly id: string
  readonly name: string
  readonly kind: string
  readonly description: string | null
  readonly itemCount: number
  readonly sample: ReadonlyArray<string>
  /** True for the person who saved it and for a workspace admin or owner: the repository's rule. */
  readonly canDelete: boolean
}

/**
 * The templates the "start from a template" dialog offers, each with the first
 * few things it will add — a name alone is not enough to choose between two
 * packing lists.
 */
export const loadListTemplatesFn = createServerFn({ method: 'GET' })
  .validator(z.object({ tripId }))
  .handler(async ({ data }): Promise<ReadonlyArray<ListTemplateOption>> => {
    const scope = await appScope()
    await requireTrip(scope, data.tripId)

    const templates = await listTemplates(scope)
    const items = await Promise.all(
      templates.map((template) => listTemplateItems(scope, template.id)),
    )

    return templates.map((template, index) => {
      const rows = items[index] ?? []
      return {
        id: template.id,
        name: template.name,
        kind: template.kind,
        description: template.description,
        itemCount: rows.length,
        sample: rows.slice(0, 4).map((row) => row.name),
        canDelete: canDeleteTemplate(scope, template),
      }
    })
  })

export const applyListTemplateFn = createServerFn({ method: 'POST' })
  .validator(
    z.object({ tripId, templateId: rowId, name: name.or(z.literal('')) }),
  )
  .handler(
    async ({
      data,
    }): Promise<{ readonly listId: string; readonly itemCount: number }> => {
      const scope = await appScope()
      await writableListsTrip(scope, data.tripId)

      const applied = await applyTemplateToTrip(scope, {
        templateId: data.templateId,
        tripId: data.tripId,
        name: data.name === '' ? undefined : data.name,
      })

      await mirrorToRoom(scope, data.tripId, [
        patch('trip', data.tripId, { listsChangedAt: Date.now() }),
      ])
      return { listId: applied.list.id, itemCount: applied.items.length }
    },
  )
