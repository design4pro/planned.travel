/**
 * Saving a list as a template, at the plain-function seam: who may save, which list may be saved,
 * the name rules (clash, copy ordinals, the 120-character ceiling) and the ceilings.
 *
 * `saveListAsTemplate` is driven rather than `saveListAsTemplateFn`, because outside a Start build a
 * server function discards its answer. Everything else is real: a migrated SQLite database, real
 * repositories, real roles. The wrapper only validates and delegates, so it is checked for the one
 * thing it adds: that its input schema refuses what the plain function never sees.
 */
import { readFileSync } from 'node:fs'
import { beforeEach, describe, expect, it } from 'vitest'

import {
  MAX_TEMPLATES_PER_WORKSPACE,
  MAX_TEMPLATE_ITEMS,
  NotFoundError,
  addTripMember,
  archiveTrip,
  createList,
  createListItem,
  createTemplate,
  createTrip,
  deleteTemplate,
  listTemplateItems,
  listTemplates,
} from '#/server/repos'
import { packingItems } from '#/server/db/schema'
import { captureError, createHarness } from '#/server/repos/__tests__/harness'

import {
  canDeleteTemplate,
  deleteListTemplate,
  deleteTemplateInput,
  renameListTemplate,
  renameTemplateInput,
  saveListAsTemplate,
  saveTemplateInput,
} from '../list-template-writes'

import type { TenantScope } from '#/server/repos'
import type { Harness } from '#/server/repos/__tests__/harness'

let harness: Harness
let owner: TenantScope
let editor: TenantScope
let viewer: TenantScope
let member: TenantScope
let tripId: string
let listId: string

async function seedList(
  scope: TenantScope,
  trip: string,
  name: string,
  items: number,
): Promise<string> {
  const list = await createList(scope, { tripId: trip, name })
  for (let index = 0; index < items; index += 1) {
    await createListItem(scope, trip, {
      listId: list.id,
      name: `Item ${index}`,
    })
  }
  return list.id
}

const names = async (scope: TenantScope) =>
  (await listTemplates(scope)).map((template) => template.name)

beforeEach(async () => {
  harness = await createHarness()
  const tenant = await harness.seedTenant('save-template')
  owner = tenant.scope
  const editorId = await tenant.addUser('An editor')
  const viewerId = await tenant.addUser('A viewer')
  const memberId = await tenant.addUser('Not on the trip')
  tripId = (await createTrip(owner, { title: 'Lisbon' })).id
  await addTripMember(owner, { tripId, userId: editorId, role: 'editor' })
  await addTripMember(owner, { tripId, userId: viewerId, role: 'viewer' })
  editor = tenant.scopeFor(editorId)
  viewer = tenant.scopeFor(viewerId)
  member = tenant.scopeFor(memberId)
  listId = await seedList(owner, tripId, 'Ski kit', 3)
})

describe('saving a list as a template', () => {
  it('saves, for an owner and for an editor', async () => {
    const first = await saveListAsTemplate(owner, {
      tripId,
      listId,
      name: 'Ski kit',
      mode: 'new',
    })
    const second = await saveListAsTemplate(editor, {
      tripId,
      listId,
      name: 'Ski kit, editor',
      mode: 'new',
    })

    expect(first).toMatchObject({ status: 'saved', name: 'Ski kit' })
    expect(second).toMatchObject({ status: 'saved' })
    if (first.status !== 'saved') throw new Error('not saved')
    expect(await listTemplateItems(owner, first.templateId)).toHaveLength(3)
  })

  it('saves under the trimmed name', async () => {
    const result = await saveListAsTemplate(owner, {
      tripId,
      listId,
      name: '  Ski kit  ',
      mode: 'new',
    })

    expect(result).toMatchObject({ status: 'saved', name: 'Ski kit' })
    expect(await names(owner)).toEqual(['Ski kit'])
  })

  it('answers a viewer with forbidden and writes nothing', async () => {
    const result = await saveListAsTemplate(viewer, {
      tripId,
      listId,
      name: 'Ski kit',
      mode: 'new',
    })

    expect(result).toEqual({ status: 'forbidden' })
    expect(await names(owner)).toEqual([])
  })

  it('refuses a list id of another trip as not found, writing nothing', async () => {
    const otherTrip = await createTrip(owner, { title: 'Porto' })
    const otherList = await seedList(owner, otherTrip.id, 'Porto bag', 2)

    const error = await captureError(() =>
      saveListAsTemplate(owner, {
        tripId,
        listId: otherList,
        name: 'Porto bag',
        mode: 'new',
      }),
    )

    expect(error).toBeInstanceOf(NotFoundError)
    expect(await names(owner)).toEqual([])
  })

  it('refuses a private trip’s list passed under a trip the caller can open', async () => {
    const secret = await createTrip(owner, {
      title: 'Surprise party',
      visibility: 'private',
    })
    const secretList = await seedList(owner, secret.id, 'Gifts', 2)
    // The member is an editor of T1 (so may save from it) but is not on T2 and cannot open it.
    await addTripMember(owner, {
      tripId,
      userId: member.ctx.userId,
      role: 'editor',
    })

    const error = await captureError(() =>
      saveListAsTemplate(member, {
        tripId,
        listId: secretList,
        name: 'Gifts',
        mode: 'new',
      }),
    )

    expect(error).toBeInstanceOf(NotFoundError)
    expect(await names(owner)).toEqual([])
  })

  it('refuses a trip the caller cannot open as not found', async () => {
    const secret = await createTrip(owner, {
      title: 'Surprise party',
      visibility: 'private',
    })
    const secretList = await seedList(owner, secret.id, 'Gifts', 2)

    const error = await captureError(() =>
      saveListAsTemplate(member, {
        tripId: secret.id,
        listId: secretList,
        name: 'Gifts',
        mode: 'new',
      }),
    )

    expect(error).toBeInstanceOf(NotFoundError)
    expect(await names(owner)).toEqual([])
  })

  it('still saves from an archived trip (the entry is hidden, the function is not the gate)', async () => {
    await archiveTrip(owner, tripId)

    const result = await saveListAsTemplate(owner, {
      tripId,
      listId,
      name: 'Ski kit',
      mode: 'new',
    })

    expect(result.status).toBe('saved')
  })
})

describe('the name', () => {
  const save = (name: string, mode: 'new' | 'copy' = 'new') =>
    saveListAsTemplate(owner, { tripId, listId, name, mode })

  it('answers a taken name with a conflict and a suggestion, writing nothing', async () => {
    await save('Ski kit')

    const result = await save('Ski kit')

    expect(result).toEqual({
      status: 'conflict',
      name: 'Ski kit',
      suggestedName: 'Ski kit 2',
      replaceTemplateId: expect.any(String),
    })
    expect(await names(owner)).toEqual(['Ski kit'])
  })

  it('does not let case or surrounding space evade a clash', async () => {
    await save('Ski kit')

    expect(await save('  SKI KIT ')).toMatchObject({ status: 'conflict' })
    expect(await save('ski kit')).toMatchObject({ status: 'conflict' })
    expect(await names(owner)).toEqual(['Ski kit'])
  })

  it('writes “<name> 2”, “<name> 3” in copy mode', async () => {
    await save('Ski kit')

    const second = await save('Ski kit', 'copy')
    const third = await save('Ski kit', 'copy')

    expect(second).toMatchObject({ status: 'saved', name: 'Ski kit 2' })
    expect(third).toMatchObject({ status: 'saved', name: 'Ski kit 3' })
    expect(await names(owner)).toEqual(['Ski kit', 'Ski kit 2', 'Ski kit 3'])
  })

  it('copy mode under a free name writes that name', async () => {
    expect(await save('Fresh', 'copy')).toMatchObject({
      status: 'saved',
      name: 'Fresh',
    })
  })

  it('treats another workspace’s template of the same name as no clash', async () => {
    const other = await harness.seedTenant('other-workspace')
    await createTemplate(other.scope, { name: 'Ski kit' })

    expect(await save('Ski kit')).toMatchObject({ status: 'saved' })
  })

  it('keeps a 120-character name within 120 with its suffix', async () => {
    const long = 'a'.repeat(120)
    await save(long)

    const result = await save(long)

    expect(result.status).toBe('conflict')
    if (result.status !== 'conflict') throw new Error('no conflict')
    expect(result.suggestedName).toHaveLength(120)
    expect(result.suggestedName.endsWith(' 2')).toBe(true)
    const copy = await save(long, 'copy')
    expect(copy).toMatchObject({ status: 'saved', name: result.suggestedName })
  })

  it('never lets the suffix follow a space left by the cut', async () => {
    const long = `${'a'.repeat(117)} bc`
    await save(long)

    const result = await save(long)

    if (result.status !== 'conflict') throw new Error('no conflict')
    expect(result.suggestedName).toBe(`${'a'.repeat(117)} 2`)
    expect(result.suggestedName.length).toBeLessThanOrEqual(120)
  })

  it('saves a list whose own name is 150 characters under a name cut to 120', async () => {
    const longList = await seedList(owner, tripId, 'b'.repeat(150), 1)

    const result = await saveListAsTemplate(owner, {
      tripId,
      listId: longList,
      name: 'b'.repeat(120),
      mode: 'new',
    })

    expect(result).toMatchObject({ status: 'saved' })
  })

  it('turns a concurrent same-name save into a conflict, not a thrown error', async () => {
    // Both read the library before either writes, so neither sees a clash; the unique index is
    // what turns the loser away.
    const results = await Promise.all([save('Race'), save('Race')])

    expect(results.map((result) => result.status).sort()).toEqual([
      'conflict',
      'saved',
    ])
    expect(await names(owner)).toEqual(['Race'])
  })
})

describe('the ceilings', () => {
  it('answers the 101st template with a limit result, writing nothing', async () => {
    for (let index = 0; index < MAX_TEMPLATES_PER_WORKSPACE; index += 1) {
      await createTemplate(owner, { name: `Filler ${index}` })
    }

    const result = await saveListAsTemplate(owner, {
      tripId,
      listId,
      name: 'One too many',
      mode: 'new',
    })

    expect(result).toEqual({ status: 'limit', limit: 'templates', max: 100 })
    expect(await listTemplates(owner)).toHaveLength(100)
  })
})

describe('the wrapper’s input', () => {
  it('refuses unknown fields, an empty name and an over-long name', () => {
    const valid = { tripId, listId, name: 'Ski kit' }

    expect(saveTemplateInput.parse(valid)).toMatchObject({ mode: 'new' })
    expect(() => saveTemplateInput.parse({ ...valid, extra: 1 })).toThrow()
    expect(() => saveTemplateInput.parse({ ...valid, name: '  ' })).toThrow()
    expect(() =>
      saveTemplateInput.parse({ ...valid, name: 'x'.repeat(121) }),
    ).toThrow()
  })
})

describe('deleting a template', () => {
  let admin: TenantScope
  let other: TenantScope
  let templateId: string

  beforeEach(async () => {
    const tenant = await harness.seedTenant('delete-template')
    admin = tenant.scope
    const authorId = await tenant.addUser('Author')
    const strangerId = await tenant.addUser('Stranger')
    other = tenant.scopeFor(strangerId)
    editor = tenant.scopeFor(authorId)
    templateId = (
      await createTemplate(editor, { name: 'Authored', items: [{ name: 'A' }] })
    ).id
  })

  it('deletes for the author and for an admin', async () => {
    expect(await deleteListTemplate(editor, { templateId })).toEqual({
      status: 'deleted',
      templateId,
    })
    expect(await listTemplates(admin)).toEqual([])

    const again = (await createTemplate(editor, { name: 'Again' })).id
    expect(await deleteListTemplate(admin, { templateId: again })).toEqual({
      status: 'deleted',
      templateId: again,
    })
  })

  it('answers forbidden for a member who is not the author, deleting nothing', async () => {
    expect(await deleteListTemplate(other, { templateId })).toEqual({
      status: 'forbidden',
    })
    expect(await listTemplates(admin)).toHaveLength(1)
    expect(await listTemplateItems(admin, templateId)).toHaveLength(1)
  })

  it('answers deleted for a template that is already gone, and again on a retry', async () => {
    await deleteTemplate(editor, templateId)

    for (let attempt = 0; attempt < 2; attempt += 1) {
      expect(await deleteListTemplate(editor, { templateId })).toEqual({
        status: 'deleted',
        templateId,
      })
    }
  })

  it('answers deleted for another workspace’s id, leaving that workspace’s rows', async () => {
    const foreign = await harness.seedTenant('foreign-workspace')
    const foreignTemplate = await createTemplate(foreign.scope, {
      name: 'Foreign',
      items: [{ name: 'X' }, { name: 'Y' }],
    })

    expect(
      await deleteListTemplate(admin, { templateId: foreignTemplate.id }),
    ).toEqual({ status: 'deleted', templateId: foreignTemplate.id })
    expect(await listTemplates(foreign.scope)).toHaveLength(1)
    expect(
      await listTemplateItems(foreign.scope, foreignTemplate.id),
    ).toHaveLength(2)
  })

  it('lets a failure other than the two expected ones propagate', async () => {
    const error = await captureError(() =>
      deleteListTemplate(admin, { templateId: undefined as unknown as string }),
    )

    expect(error).toBeDefined()
  })

  it('reports who may delete: the author and admins, not another member', async () => {
    const [row] = await listTemplates(admin)
    if (row === undefined) throw new Error('no template')

    expect(canDeleteTemplate(editor, row)).toBe(true)
    expect(canDeleteTemplate(admin, row)).toBe(true)
    expect(canDeleteTemplate(other, row)).toBe(false)
  })

  it('refuses unknown fields and an empty id', () => {
    expect(() => deleteTemplateInput.parse({ templateId: '' })).toThrow()
    expect(() =>
      deleteTemplateInput.parse({ templateId: 'a', extra: 1 }),
    ).toThrow()
  })
})

describe('the live room', () => {
  it('is never woken by saving: neither module reaches the room mirror', () => {
    for (const file of ['../list-template-writes.ts', '../list-templates.ts']) {
      const source = readFileSync(new URL(file, import.meta.url), 'utf8')
      expect(source).not.toMatch(/mirrorToRoom|listsChangedAt/)
    }
  })
})

describe('replacing a template whose name is taken', () => {
  let admin: TenantScope
  let author: TenantScope
  let stranger: TenantScope
  let templateId: string
  let authorTrip: string
  let authorList: string

  beforeEach(async () => {
    const tenant = await harness.seedTenant('replace-template')
    admin = tenant.scope
    const authorId = await tenant.addUser('Author')
    const strangerId = await tenant.addUser('Stranger')
    author = tenant.scopeFor(authorId)
    stranger = tenant.scopeFor(strangerId)
    authorTrip = (await createTrip(admin, { title: 'Replace trip' })).id
    await addTripMember(admin, {
      tripId: authorTrip,
      userId: authorId,
      role: 'editor',
    })
    await addTripMember(admin, {
      tripId: authorTrip,
      userId: strangerId,
      role: 'editor',
    })
    authorList = await seedList(admin, authorTrip, 'Ski kit', 4)
    templateId = (
      await createTemplate(author, {
        name: 'Ski kit',
        items: [{ name: 'Old' }],
      })
    ).id
  })

  const replace = (
    scope: TenantScope,
    id: string,
    name = 'Ski kit',
    list = authorList,
  ) =>
    saveListAsTemplate(scope, {
      tripId: authorTrip,
      listId: list,
      name,
      mode: 'replace',
      replaceTemplateId: id,
    })

  it('offers Replace in the conflict to the author and to an admin, not to another member', async () => {
    const save = (scope: TenantScope) =>
      saveListAsTemplate(scope, {
        tripId: authorTrip,
        listId: authorList,
        name: 'ski KIT',
        mode: 'new',
      })

    expect(await save(author)).toMatchObject({
      status: 'conflict',
      replaceTemplateId: templateId,
    })
    expect(await save(admin)).toMatchObject({
      status: 'conflict',
      replaceTemplateId: templateId,
    })
    expect(await save(stranger)).toMatchObject({
      status: 'conflict',
      replaceTemplateId: null,
    })
  })

  it('swaps the template for the list’s items under the typed name', async () => {
    const result = await replace(author, templateId)

    expect(result.status).toBe('saved')
    const rows = await listTemplates(admin)
    expect(rows.map((row) => row.name)).toEqual(['Ski kit'])
    expect(rows[0]?.id).not.toBe(templateId)
    expect(await listTemplateItems(admin, rows[0]?.id ?? '')).toHaveLength(4)
  })

  it('lets an admin replace another traveller’s template', async () => {
    expect((await replace(admin, templateId)).status).toBe('saved')
    expect(await listTemplates(admin)).toHaveLength(1)
  })

  it('answers forbidden for another member, writing nothing', async () => {
    expect(await replace(stranger, templateId)).toEqual({ status: 'forbidden' })

    const rows = await listTemplates(admin)
    expect(rows.map((row) => row.id)).toEqual([templateId])
    expect(await listTemplateItems(admin, templateId)).toHaveLength(1)
  })

  it('can replace at the template limit', async () => {
    for (let index = 1; index < MAX_TEMPLATES_PER_WORKSPACE; index += 1) {
      await createTemplate(admin, { name: `Filler ${index}` })
    }

    expect((await replace(author, templateId)).status).toBe('saved')
    expect(await listTemplates(admin)).toHaveLength(MAX_TEMPLATES_PER_WORKSPACE)
  })

  it('refuses a list over the item limit as a limit result, writing nothing', async () => {
    const big = await createList(admin, { tripId: authorTrip, name: 'Big' })
    const organizationId = (await listTemplates(admin))[0]?.organizationId ?? ''
    const rows = Array.from({ length: MAX_TEMPLATE_ITEMS + 1 }, (_, index) => ({
      id: `big-${index}`,
      organizationId,
      tripId: authorTrip,
      listId: big.id,
      name: `Item ${index}`,
      sortOrder: index,
    }))
    for (let start = 0; start < rows.length; start += 8) {
      await admin.db.insert(packingItems).values(rows.slice(start, start + 8))
    }

    expect(await replace(author, templateId, 'Ski kit', big.id)).toEqual({
      status: 'limit',
      limit: 'items',
      max: MAX_TEMPLATE_ITEMS,
    })
    expect((await listTemplates(admin)).map((row) => row.id)).toEqual([
      templateId,
    ])
  })

  it('answers a conflict when the typed name belongs to a different template', async () => {
    await createTemplate(admin, { name: 'Other name' })

    const result = await replace(author, templateId, 'other NAME')

    expect(result).toMatchObject({ status: 'conflict', name: 'other NAME' })
    expect(await listTemplates(admin)).toHaveLength(2)
    expect(await listTemplateItems(admin, templateId)).toHaveLength(1)
  })

  it('does not find another workspace’s template id, leaving that workspace’s rows', async () => {
    const foreign = await harness.seedTenant('foreign-replace')
    const foreignTemplate = await createTemplate(foreign.scope, {
      name: 'Foreign',
      items: [{ name: 'X' }, { name: 'Y' }],
    })

    const error = await captureError(() => replace(admin, foreignTemplate.id))

    expect(error).toBeInstanceOf(NotFoundError)
    expect((await listTemplates(foreign.scope)).map((row) => row.id)).toEqual([
      foreignTemplate.id,
    ])
    expect(
      await listTemplateItems(foreign.scope, foreignTemplate.id),
    ).toHaveLength(2)
    expect(await listTemplates(admin)).toHaveLength(1)
  })

  it('requires the template id in replace mode', () => {
    expect(
      saveTemplateInput.safeParse({
        tripId: 't',
        listId: 'l',
        name: 'x',
        mode: 'replace',
      }).success,
    ).toBe(false)
  })
})

describe('renaming a template', () => {
  let templateId: string

  beforeEach(async () => {
    templateId = (await createTemplate(editor, { name: 'Ski kit' })).id
    await createTemplate(owner, { name: 'Beach' })
  })

  it('renames, trimmed, and says so', async () => {
    expect(
      await renameListTemplate(editor, { templateId, name: '  Snow  ' }),
    ).toEqual({ status: 'renamed', templateId, name: 'Snow' })
    expect(await names(owner)).toEqual(['Beach', 'Snow'])
  })

  it.each(['ski kit', 'SKI KIT', 'Ski kit'])(
    'lets a template keep its own name as %j',
    async (name) => {
      expect(await renameListTemplate(editor, { templateId, name })).toEqual({
        status: 'renamed',
        templateId,
        name,
      })
    },
  )

  it.each(['Beach', '  bEaCh  '])(
    'answers a conflict for the taken name %j, writing nothing',
    async (name) => {
      expect(await renameListTemplate(editor, { templateId, name })).toEqual({
        status: 'conflict',
        name: name.trim(),
      })
      expect(await names(owner)).toEqual(['Beach', 'Ski kit'])
    },
  )

  it('turns a concurrent rename to the same name into a conflict', async () => {
    const other = (await createTemplate(owner, { name: 'City' })).id

    const results = await Promise.all([
      renameListTemplate(owner, { templateId, name: 'Snow' }),
      renameListTemplate(owner, { templateId: other, name: 'Snow' }),
    ])

    expect(results.map((result) => result.status).sort()).toEqual([
      'conflict',
      'renamed',
    ])
    expect((await names(owner)).filter((name) => name === 'Snow')).toHaveLength(
      1,
    )
  })

  it('answers forbidden to a member renaming another’s template', async () => {
    expect(
      await renameListTemplate(member, { templateId, name: 'Taken over' }),
    ).toEqual({ status: 'forbidden' })
    expect(await names(owner)).toEqual(['Beach', 'Ski kit'])
  })

  it('does not find a template that has been deleted', async () => {
    await deleteTemplate(owner, templateId)

    const error = await captureError(() =>
      renameListTemplate(owner, { templateId, name: 'Snow' }),
    )

    expect(error).toBeInstanceOf(NotFoundError)
  })

  it('refuses an empty or over-long name, and any other field', () => {
    for (const input of [
      { templateId, name: '   ' },
      { templateId, name: 'x'.repeat(121) },
      { templateId, name: 'Fine', isShared: false },
    ]) {
      expect(renameTemplateInput.safeParse(input).success).toBe(false)
    }
  })
})
