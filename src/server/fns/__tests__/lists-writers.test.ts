/**
 * The list writers' guard, at the server-function seam (#865): who may write, which trips may be
 * written, and that an id of another trip is refused before anything is stored or broadcast.
 *
 * Every POST export of `../lists` must appear in {@link payloads}; the first case fails otherwise, so
 * a new writer cannot skip these refusals.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest'

import {
  TripArchivedError,
  TripRoleError,
  addTripMember,
  archiveTrip,
  createList,
  packingItemsRepository,
  createListItem,
  createTemplate,
  createTrip,
  createListCategory,
  listItems,
  listPackingCategories,
  listTripLists,
} from '#/server/repos'
import { NotFoundError, RepositoryError } from '#/server/repos/context'
import { captureError, createHarness } from '#/server/repos/__tests__/harness'

import type { TenantScope } from '#/server/repos'

const stubs = vi.hoisted(() => ({
  scope: undefined as TenantScope | undefined,
  mirror: vi.fn(async (): Promise<void> => undefined),
  dispatch: vi.fn(async (): Promise<unknown> => ({})),
}))

/** The shared dispatch, with its structural deps filled by a stub (a remote this repo owns). */
vi.mock('#/server/notifications/dispatch', () => ({
  dispatchQuietly: stubs.dispatch,
}))

/** `../context` imports `cloudflare:workers`. */
vi.mock('../context', () => ({
  appScope: async () => stubs.scope,
  mirrorToRoom: stubs.mirror,
  notificationDeps: () => ({ queue: null, appUrl: 'https://example.test' }),
  patch: (entity: string, id: string, data: object) => ({ entity, id, data }),
  tombstone: () => ({}),
  orNull: (value: string) => (value.trim() === '' ? null : value.trim()),
}))

/** The Start compiler normally supplies the RPC adapter. Keep its method, validator and handler. */
vi.mock('@tanstack/react-start', () => ({
  createServerFn: ({ method }: { method: string }) => ({
    validator: (schema: { parse: (input: unknown) => unknown }) => ({
      handler: (handler: (input: { data: unknown }) => Promise<unknown>) =>
        Object.assign(
          async (input: { data: unknown }) =>
            handler({ data: schema.parse(input.data) }),
          { method },
        ),
    }),
  }),
}))

const fns = (await import('../lists')) as unknown as Record<
  string,
  ((input: { data: unknown }) => Promise<unknown>) & { method: string }
>

interface Target {
  readonly tripId: string
  readonly listId: string
  readonly itemId: string
  readonly categoryId: string
  /** An empty packing list, the only kind the starter set may seed. */
  readonly starterListId: string
}

const listFields = {
  name: 'Renamed',
  kind: 'packing',
  colour: '',
  ownerUserId: '',
  weightLimitGrams: 0,
}
const itemFields = {
  name: 'Renamed',
  categoryId: '',
  quantity: 1,
  weightGrams: 0,
  assignedTo: '',
  priority: 'normal',
}

let templateId: string

const payloads: Record<string, (target: Target) => object> = {
  createListFn: ({ tripId }) => ({ tripId, ...listFields }),
  updateListFn: ({ tripId, listId }) => ({ tripId, listId, ...listFields }),
  deleteListFn: ({ tripId, listId }) => ({ tripId, listId }),
  resetListFn: ({ tripId, listId }) => ({ tripId, listId }),
  createListItemFn: ({ tripId, listId }) => ({
    tripId,
    listId,
    ...itemFields,
  }),
  updateListItemFn: ({ tripId, itemId }) => ({
    tripId,
    itemId,
    ...itemFields,
  }),
  deleteListItemFn: ({ tripId, itemId }) => ({ tripId, itemId }),
  moveItemToCategoryFn: ({ tripId, itemId, categoryId }) => ({
    tripId,
    itemId,
    categoryId,
  }),
  createListCategoryFn: ({ tripId, listId }) => ({
    tripId,
    listId,
    name: 'Toiletries',
  }),
  renameListCategoryFn: ({ tripId, categoryId }) => ({
    tripId,
    categoryId,
    name: 'Renamed',
  }),
  deleteListCategoryFn: ({ tripId, categoryId }) => ({ tripId, categoryId }),
  setCategoryAssigneesFn: ({ tripId, categoryId }) => ({
    tripId,
    categoryId,
    userIds: [],
  }),
  adoptListCategoriesFn: ({ tripId, listId }) => ({ tripId, listId }),
  seedStarterSetFn: ({ tripId, starterListId }) => ({
    tripId,
    listId: starterListId,
    groups: [
      { name: 'Documents', items: [{ name: 'Passport', quantity: 1 }] },
      { name: 'Tech', items: [{ name: 'Charger', quantity: 1 }] },
    ],
  }),
  reorderListCategoriesFn: ({ tripId, listId, categoryId }) => ({
    tripId,
    listId,
    categoryIds: [categoryId],
  }),
  setListItemsDoneFn: ({ tripId, itemId }) => ({
    tripId,
    itemIds: [itemId],
    isDone: false,
  }),
  reorderListItemsFn: ({ tripId, listId, itemId }) => ({
    tripId,
    listId,
    itemIds: [itemId],
  }),
  applyListTemplateFn: ({ tripId }) => ({ tripId, templateId, name: '' }),
}

let owner: TenantScope
let ownerId: string
let editorId: string
let viewerId: string
let editor: TenantScope
let viewer: TenantScope
/** A trip the editor and the viewer are on. */
let mine: Target
/** A trip of the same workspace that only its owner is on. */
let other: Target

async function seedTrip(title: string): Promise<Target> {
  const trip = await createTrip(owner, {
    title,
    startDate: '2026-04-10',
    endDate: '2026-04-12',
    currency: 'EUR',
  })
  const list = await createList(owner, { tripId: trip.id, name: title })
  const item = await createListItem(owner, trip.id, {
    listId: list.id,
    name: title,
  })
  const group = await createListCategory(owner, trip.id, list.id, 'Seeded')
  const starter = await createList(owner, {
    tripId: trip.id,
    name: `${title} starter`,
  })
  // An old heading, so a refused conversion has something it could have written.
  await packingItemsRepository.requireUpdate(owner, item.id, {
    category: 'Old heading',
  })
  return {
    tripId: trip.id,
    listId: list.id,
    itemId: item.id,
    categoryId: group.id,
    starterListId: starter.id,
  }
}

/** Every stored list, group and item of both trips. */
async function stored() {
  return Promise.all(
    [mine, other].map(async ({ tripId }) => {
      const lists = await listTripLists(owner, tripId)
      return {
        lists,
        items: await Promise.all(lists.map(({ id }) => listItems(owner, id))),
        groups: await Promise.all(
          lists.map(({ id }) => listPackingCategories(owner, id)),
        ),
      }
    }),
  )
}

async function expectRefused(
  actor: TenantScope,
  name: string,
  data: object,
  error: new (...args: never[]) => Error,
): Promise<void> {
  const before = await stored()
  stubs.scope = actor
  const writer = fns[name]
  expect(await captureError(() => writer({ data }))).toBeInstanceOf(error)
  expect(await stored()).toEqual(before)
  expect(stubs.mirror).not.toHaveBeenCalled()
}

beforeEach(async () => {
  stubs.mirror.mockClear()
  stubs.dispatch.mockReset()
  stubs.dispatch.mockResolvedValue({})
  const harness = await createHarness()
  const tenant = await harness.seedTenant('list-writers')
  owner = tenant.scope
  mine = await seedTrip('Mine')
  other = await seedTrip('Other')
  ownerId = tenant.ownerUserId
  editorId = await tenant.addUser('An editor')
  viewerId = await tenant.addUser('A viewer')
  await addTripMember(owner, {
    tripId: mine.tripId,
    userId: editorId,
    role: 'editor',
  })
  await addTripMember(owner, {
    tripId: mine.tripId,
    userId: viewerId,
    role: 'viewer',
  })
  editor = tenant.scopeFor(editorId)
  viewer = tenant.scopeFor(viewerId)
  const template = await createTemplate(owner, {
    name: 'City break',
    items: [{ name: 'Passport' }],
  })
  templateId = template.id
})

const writers = Object.keys(payloads)

describe('list writers', () => {
  it('names every POST export of the module', () => {
    const posted = Object.keys(fns).filter(
      (name) => fns[name].method === 'POST',
    )
    expect(posted.sort()).toEqual([...writers].sort())
  })

  it.each(writers)('%s refuses a viewer', async (name) => {
    await expectRefused(viewer, name, payloads[name](mine), TripRoleError)
  })

  it.each(writers)('%s refuses an archived trip', async (name) => {
    await archiveTrip(owner, mine.tripId)
    await expectRefused(owner, name, payloads[name](mine), TripArchivedError)
  })

  it.each(writers)('%s lets an editor write', async (name) => {
    stubs.scope = editor
    await fns[name]({ data: payloads[name](mine) })
    expect(stubs.mirror).toHaveBeenCalled()
  })

  // `createListFn` and `applyListTemplateFn` take no child id: their foreign id is the trip itself.
  it.each(['createListFn', 'applyListTemplateFn'])(
    '%s refuses a trip of the same workspace the editor is not on',
    async (name) => {
      await expectRefused(editor, name, payloads[name](other), NotFoundError)
    },
  )

  it.each(
    writers.filter(
      (name) => name !== 'createListFn' && name !== 'applyListTemplateFn',
    ),
  )('%s refuses an id of another trip', async (name) => {
    const forged = { ...other, tripId: mine.tripId }
    await expectRefused(editor, name, payloads[name](forged), NotFoundError)
  })

  it('writes none of a bulk tick that carries one foreign item', async () => {
    await expectRefused(
      editor,
      'setListItemsDoneFn',
      {
        tripId: mine.tripId,
        itemIds: [mine.itemId, other.itemId],
        isDone: true,
      },
      NotFoundError,
    )
  })

  it('writes none of a reorder that carries one foreign item', async () => {
    await expectRefused(
      editor,
      'reorderListItemsFn',
      {
        tripId: mine.tripId,
        listId: mine.listId,
        itemIds: [mine.itemId, other.itemId],
      },
      NotFoundError,
    )
  })

  it('refuses to reorder an item of another list of the same trip', async () => {
    const second = await createList(owner, {
      tripId: mine.tripId,
      name: 'Second',
    })
    const item = await createListItem(owner, mine.tripId, {
      listId: second.id,
      name: 'Elsewhere',
    })
    await expectRefused(
      editor,
      'reorderListItemsFn',
      { tripId: mine.tripId, listId: mine.listId, itemIds: [item.id] },
      NotFoundError,
    )
  })

  it.each(['createListItemFn', 'updateListItemFn'])(
    '%s refuses a group of another trip',
    async (name) => {
      const group = await createListCategory(
        owner,
        other.tripId,
        other.listId,
        'Elsewhere',
      )
      await expectRefused(
        editor,
        name,
        { ...payloads[name](mine), categoryId: group.id },
        NotFoundError,
      )
    },
  )

  it('seeds an empty packing list once and tells the room', async () => {
    stubs.scope = editor
    const call = () =>
      fns.seedStarterSetFn({ data: payloads.seedStarterSetFn(mine) })

    expect(await call()).toEqual({ categories: 2, items: 2 })
    expect(stubs.mirror).toHaveBeenCalledTimes(1)
    expect(await listPackingCategories(owner, mine.starterListId)).toHaveLength(
      2,
    )
    expect(await listItems(owner, mine.starterListId)).toHaveLength(2)

    stubs.mirror.mockClear()
    expect(await captureError(call)).toBeInstanceOf(RepositoryError)
    expect(stubs.mirror).not.toHaveBeenCalled()
    expect(await listItems(owner, mine.starterListId)).toHaveLength(2)
  })

  it('refuses the starter set on a list that is not a packing list', async () => {
    const todo = await createList(owner, {
      tripId: mine.tripId,
      name: 'To do',
      kind: 'todo',
    })
    await expectRefused(
      editor,
      'seedStarterSetFn',
      { ...payloads.seedStarterSetFn(mine), listId: todo.id },
      RepositoryError,
    )
  })

  it('refuses the starter set with groups of the wrong shape', async () => {
    stubs.scope = editor
    const bad = (groups: unknown) =>
      captureError(() =>
        fns.seedStarterSetFn({
          data: { ...payloads.seedStarterSetFn(mine), groups },
        }),
      )
    expect(await bad([])).toBeInstanceOf(Error)
    expect(
      await bad([{ name: 'A', items: [{ name: 'B', quantity: 0 }] }]),
    ).toBeInstanceOf(Error)
    expect(await bad([{ name: 'A', items: [], extra: 1 }])).toBeInstanceOf(
      Error,
    )
    expect(await listItems(owner, mine.starterListId)).toEqual([])
  })

  it('files an item under a group, and an empty choice takes it out', async () => {
    const group = await createListCategory(
      owner,
      mine.tripId,
      mine.listId,
      'Clothing',
    )
    stubs.scope = editor
    const edit = async (extra: object) => {
      const { categoryId: _untouched, ...rest } = payloads.updateListItemFn(
        mine,
      ) as { categoryId: string }
      await fns.updateListItemFn({ data: { ...rest, ...extra } })
      const [item] = await listItems(owner, mine.listId)
      return { categoryId: item.categoryId, category: item.category }
    }
    const filed = { categoryId: group.id, category: 'Clothing' }

    expect(await edit({ categoryId: group.id })).toEqual(filed)
    // No choice sent, and the heading string an old client still posts, change nothing.
    expect(await edit({ category: 'Stale' })).toEqual(filed)
    expect(await edit({ categoryId: '' })).toEqual({
      categoryId: null,
      category: null,
    })
  })

  it('moves an item into a group and out of it, and tells the room which', async () => {
    const group = await createListCategory(
      owner,
      mine.tripId,
      mine.listId,
      'Clothing',
    )
    stubs.scope = editor
    const move = async (categoryId: string) => {
      stubs.mirror.mockClear()
      await fns.moveItemToCategoryFn({
        data: { tripId: mine.tripId, itemId: mine.itemId, categoryId },
      })
      const [item] = await listItems(owner, mine.listId)
      return { categoryId: item.categoryId, category: item.category }
    }
    const told = (categoryId: string | null) => [
      editor,
      mine.tripId,
      [{ entity: 'packing-item', id: mine.itemId, data: { categoryId } }],
    ]

    expect(await move(group.id)).toEqual({
      categoryId: group.id,
      category: 'Clothing',
    })
    expect(stubs.mirror.mock.lastCall).toEqual(told(group.id))
    expect(await move('')).toEqual({ categoryId: null, category: null })
    expect(stubs.mirror.mock.lastCall).toEqual(told(null))
  })

  it('refuses to move an item into a group of another list or another trip', async () => {
    const second = await createList(owner, {
      tripId: mine.tripId,
      name: 'Second',
    })
    for (const categoryId of [
      (await createListCategory(owner, mine.tripId, second.id, 'Elsewhere')).id,
      other.categoryId,
    ]) {
      await expectRefused(
        editor,
        'moveItemToCategoryFn',
        { tripId: mine.tripId, itemId: mine.itemId, categoryId },
        NotFoundError,
      )
    }
  })
})

describe('setCategoryAssigneesFn', () => {
  const call = (userIds: Array<string>) => {
    stubs.scope = editor
    return fns.setCategoryAssigneesFn({
      data: { tripId: mine.tripId, categoryId: mine.categoryId, userIds },
    })
  }

  it('notifies exactly the people it added, once, with names and no email', async () => {
    await call([ownerId, viewerId])
    expect(stubs.dispatch).toHaveBeenCalledTimes(1)
    const [, event] = stubs.dispatch.mock.calls[0] as unknown as [
      unknown,
      Record<string, unknown>,
    ]
    expect(event).toMatchObject({
      kind: 'list.assigned',
      tripId: mine.tripId,
      entityType: 'packing-category',
      entityId: mine.categoryId,
      actorUserId: editorId,
      titleKey: 'list.category_assigned',
      bodyKey: 'list.category_assigned',
      audienceUserIds: [ownerId, viewerId],
      titleParams: { categoryName: 'Seeded' },
      bodyParams: { categoryName: 'Seeded', tripTitle: 'Mine' },
      actionUrl: `/trips/${mine.tripId}/lists`,
    })
    expect(stubs.mirror).toHaveBeenCalledTimes(1)
  })

  it('does not notify again for people who were already there', async () => {
    await call([ownerId])
    stubs.dispatch.mockClear()
    await call([ownerId, viewerId])
    const [, event] = stubs.dispatch.mock.calls[0] as unknown as [
      unknown,
      { audienceUserIds: Array<string> },
    ]
    expect(event.audienceUserIds).toEqual([viewerId])
  })

  it('sends nothing when nobody was added', async () => {
    await call([])
    expect(stubs.dispatch).not.toHaveBeenCalled()
  })

  it('refuses a non-member with one sentence and notifies nobody', async () => {
    const error = await captureError(() => call(['someone-else']))
    expect(error).toBeInstanceOf(RepositoryError)
    expect(stubs.dispatch).not.toHaveBeenCalled()
    expect(stubs.mirror).not.toHaveBeenCalled()
  })

  it('saves even when the dispatch fails', async () => {
    stubs.dispatch.mockResolvedValue(null)
    expect(await call([ownerId])).toEqual({
      categoryId: mine.categoryId,
      added: 1,
    })
  })
})
