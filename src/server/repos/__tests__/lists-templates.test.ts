/**
 * Writing a Template, at the repository seam.
 *
 * `createTemplate` writes the template and all of its items in one batch, the items in chunks
 * sized to D1's bound-parameter ceiling, which the harness enforces. A list past that ceiling
 * (12 items at nine columns a row) and a failure between the two statements are the two ways the
 * old two-statement writer broke, so both are real cases here: the failure is a trigger that
 * aborts an insert inside the real batch, not a stubbed one.
 *
 * The cross-workspace cases are asserted in `tenant-isolation.test.ts`, as for every writer.
 */

import { beforeEach, describe, expect, it } from 'vitest'

import {
  applyTemplateToTrip,
  deleteTemplate,
  createListCategory,
  createTemplate,
  createTemplateFromList,
  createList,
  createListItem,
  listPackingCategories,
  listTemplateItems,
  listTemplates,
  MAX_TEMPLATES_PER_WORKSPACE,
  MAX_TEMPLATE_ITEMS,
  TemplateLimitError,
} from '../lists'
import { ForbiddenError, NotFoundError } from '../context'
import { packingItems } from '#/server/db/schema'
import { createTrip } from '../trips'
import { captureError, createHarness } from './harness'
import type { Harness, SeededTenant } from './harness'

const SENTINEL = 'ABORT-THIS-ITEM'

function itemsNamed(count: number): Array<{ name: string }> {
  return Array.from({ length: count }, (_, index) => ({
    name: `Item ${String(index).padStart(4, '0')}`,
  }))
}

function tableCount(harness: Harness, table: string): number {
  const statement = harness.sqlite.prepare(`select count(*) as n from ${table}`)
  return Number((statement.get() as { n: number | bigint }).n)
}

describe('writing a template', () => {
  let harness: Harness
  let tenant: SeededTenant

  beforeEach(async () => {
    harness = await createHarness()
    tenant = await harness.seedTenant('templates')
  })

  describe.each([11, 12, 30, 500])('from %i items', (count) => {
    it('holds exactly that many items, in order', async () => {
      const items = itemsNamed(count)

      const template = await createTemplate(tenant.scope, {
        name: `Template of ${count}`,
        items,
      })

      const stored = await listTemplateItems(tenant.scope, template.id)
      expect(stored.map((item) => item.name)).toEqual(
        items.map((item) => item.name),
      )
      expect(stored.map((item) => item.sortOrder)).toEqual(
        items.map((_, index) => index),
      )
    })
  })

  it('returns the stored template', async () => {
    const template = await createTemplate(tenant.scope, {
      name: 'Beach',
      kind: 'packing',
      items: itemsNamed(12),
    })

    expect(template.organizationId).toBe(tenant.organizationId)
    expect(template.createdBy).toBe(tenant.ownerUserId)
    expect(await listTemplates(tenant.scope)).toEqual([template])
  })

  it('writes a template with no items', async () => {
    const empty = await createTemplate(tenant.scope, { name: 'Empty' })
    const listed = await createTemplate(tenant.scope, {
      name: 'Listed',
      items: [],
    })

    expect(await listTemplateItems(tenant.scope, empty.id)).toEqual([])
    expect(await listTemplateItems(tenant.scope, listed.id)).toEqual([])
  })

  it('keeps the sort order a caller names, and numbers the rest by position', async () => {
    const template = await createTemplate(tenant.scope, {
      name: 'Pinned',
      items: [
        { name: 'Last', sortOrder: 9 },
        { name: 'First', sortOrder: 1 },
        { name: 'Unpinned' },
      ],
    })

    const stored = await listTemplateItems(tenant.scope, template.id)
    expect(stored.map((item) => item.name)).toEqual([
      'First',
      'Unpinned',
      'Last',
    ])
  })

  it('saves a trip list of 12 items as a template', async () => {
    const trip = await createTrip(tenant.scope, { title: 'Lisbon' })
    const list = await createList(tenant.scope, {
      tripId: trip.id,
      name: 'Weekend bag',
    })
    for (const item of itemsNamed(12)) {
      await createListItem(tenant.scope, trip.id, {
        listId: list.id,
        name: item.name,
      })
    }

    const template = await createTemplateFromList(tenant.scope, list.id)

    const stored = await listTemplateItems(tenant.scope, template.id)
    expect(stored.map((item) => item.name)).toEqual(
      itemsNamed(12).map((item) => item.name),
    )
  })

  describe('when a statement fails halfway through the batch', () => {
    beforeEach(() => {
      harness.sqlite.exec(`
        create trigger abort_sentinel_item
        before insert on packing_template_items
        when new.name = '${SENTINEL}'
        begin
          select raise(abort, 'sentinel item refused');
        end
      `)
    })

    it('leaves no template and no item', async () => {
      // 30 items are three chunks; the sentinel sits in the last, so the template row and the
      // first two chunks have already run when the batch fails.
      const items = itemsNamed(30)
      items[25] = { name: SENTINEL }

      const error = await captureError(() =>
        createTemplate(tenant.scope, { name: 'Doomed', items }),
      )

      expect(error.message).toBeTruthy()
      expect(tableCount(harness, 'packing_templates')).toBe(0)
      expect(tableCount(harness, 'packing_template_items')).toBe(0)
    })

    it('leaves the workspace able to write the template again', async () => {
      const items = itemsNamed(12)
      items[11] = { name: SENTINEL }
      await captureError(() =>
        createTemplate(tenant.scope, { name: 'Retried', items }),
      )

      const retried = await createTemplate(tenant.scope, {
        name: 'Retried',
        items: itemsNamed(12),
      })

      expect(await listTemplateItems(tenant.scope, retried.id)).toHaveLength(12)
      expect(tableCount(harness, 'packing_templates')).toBe(1)
    })
  })
})

describe('applying a template, and saving a list back', () => {
  let harness: Harness
  let tenant: SeededTenant
  let tripId: string

  beforeEach(async () => {
    harness = await createHarness()
    tenant = await harness.seedTenant('apply')
    tripId = (await createTrip(tenant.scope, { title: 'Porto' })).id
  })

  const templateOf = async (headings: ReadonlyArray<string>, count: number) =>
    createTemplate(tenant.scope, {
      name: 'Headed',
      items: itemsNamed(count).map((item, index) => ({
        ...item,
        category: headings[index % headings.length],
      })),
    })

  it('makes one group per heading and files each item under it', async () => {
    const template = await templateOf(['Clothes', 'Tech', 'Papers'], 6)

    const { list, items } = await applyTemplateToTrip(tenant.scope, {
      templateId: template.id,
      tripId,
    })

    const groups = await listPackingCategories(tenant.scope, list.id)
    expect(groups.map((group) => group.name)).toEqual([
      'Clothes',
      'Tech',
      'Papers',
    ])
    for (const item of items) {
      expect(item.categoryId).toBe(
        groups.find((group) => group.name === item.category)?.id,
      )
    }
  })

  it('creates no list when the template has too many headings', async () => {
    const template = await templateOf(
      Array.from({ length: 41 }, (_, index) => `Heading ${index}`),
      41,
    )

    const error = await captureError(() =>
      applyTemplateToTrip(tenant.scope, { templateId: template.id, tripId }),
    )

    expect(error).toMatchObject({ code: 'LIST_LIMIT' })
    expect(tableCount(harness, 'packing_lists')).toBe(0)
  })

  it('creates no list when the template has too many items', async () => {
    const template = await templateOf(['Clothes'], 500)
    // `createTemplate` stops at 500, so the extra row is copied in underneath it.
    harness.sqlite.exec(`
      create temp table extra as select * from packing_template_items limit 1;
      update extra set id = 'one-too-many';
      insert into packing_template_items select * from extra;
    `)

    const error = await captureError(() =>
      applyTemplateToTrip(tenant.scope, { templateId: template.id, tripId }),
    )

    expect(error).toMatchObject({ code: 'LIST_LIMIT' })
    expect(tableCount(harness, 'packing_lists')).toBe(0)
  })

  it('applies 500 items without a statement per item', async () => {
    const template = await templateOf(['Clothes'], 500)
    const before = harness.statements.length

    await applyTemplateToTrip(tenant.scope, {
      templateId: template.id,
      tripId,
    })

    expect(harness.statements.length - before).toBeLessThanOrEqual(120)
  })

  it('saves the heading of a grouped item and of one not converted yet', async () => {
    const list = await createList(tenant.scope, { tripId, name: 'Bag' })
    const group = await createListCategory(
      tenant.scope,
      tripId,
      list.id,
      'Clothes',
    )
    await createListItem(tenant.scope, tripId, {
      listId: list.id,
      name: 'Socks',
      categoryId: group.id,
    })
    harness.sqlite.exec(
      `insert into packing_items (id, organization_id, trip_id, list_id, name, category, sort_order, is_done, created_at, updated_at)
       values ('legacy-1', '${tenant.organizationId}', '${tripId}', '${list.id}', 'Charger', 'Tech', 1, 0, 0, 0)`,
    )

    const template = await createTemplateFromList(tenant.scope, list.id)

    const saved = await listTemplateItems(tenant.scope, template.id)
    expect(saved.map((item) => [item.name, item.category])).toEqual([
      ['Socks', 'Clothes'],
      ['Charger', 'Tech'],
    ])
  })
})

describe('the template ceilings', () => {
  let harness: Harness
  let tenant: SeededTenant

  beforeEach(async () => {
    harness = await createHarness()
    tenant = await harness.seedTenant('ceilings')
  })

  const fill = async (scope: SeededTenant['scope'], count: number) => {
    for (let index = 0; index < count; index += 1) {
      await createTemplate(scope, { name: `Filler ${index}` })
    }
  }

  const listWith = async (count: number) => {
    const trip = await createTrip(tenant.scope, { title: 'Ceiling trip' })
    const list = await createList(tenant.scope, {
      tripId: trip.id,
      name: 'Big list',
    })
    const rows = Array.from({ length: count }, (_, index) => ({
      id: `item-${index}`,
      organizationId: tenant.organizationId,
      tripId: trip.id,
      listId: list.id,
      name: `Item ${index}`,
      sortOrder: index,
    }))
    for (let start = 0; start < rows.length; start += 8) {
      await tenant.scope.db
        .insert(packingItems)
        .values(rows.slice(start, start + 8))
    }
    return list
  }

  it('names the ceilings', () => {
    expect(MAX_TEMPLATES_PER_WORKSPACE).toBe(100)
    expect(MAX_TEMPLATE_ITEMS).toBe(500)
  })

  it('accepts the 100th template and refuses the 101st, writing nothing', async () => {
    await fill(tenant.scope, MAX_TEMPLATES_PER_WORKSPACE - 1)
    const trip = await createTrip(tenant.scope, { title: 'Last slot' })
    const list = await createList(tenant.scope, {
      tripId: trip.id,
      name: 'The 100th',
    })
    await createListItem(tenant.scope, trip.id, { listId: list.id, name: 'A' })

    await createTemplateFromList(tenant.scope, list.id)
    expect(tableCount(harness, 'packing_templates')).toBe(100)
    const items = tableCount(harness, 'packing_template_items')

    const error = await captureError(() =>
      createTemplateFromList(tenant.scope, list.id, 'The 101st'),
    )

    expect(error).toBeInstanceOf(TemplateLimitError)
    expect(error).toMatchObject({
      code: 'TEMPLATE_LIMIT',
      limit: 'templates',
      max: 100,
    })
    expect(tableCount(harness, 'packing_templates')).toBe(100)
    expect(tableCount(harness, 'packing_template_items')).toBe(items)
  })

  it('refuses a 501st item and accepts the 500th, writing nothing on a refusal', async () => {
    const ok = await listWith(MAX_TEMPLATE_ITEMS)
    const saved = await createTemplateFromList(tenant.scope, ok.id, 'Full')
    expect(await listTemplateItems(tenant.scope, saved.id)).toHaveLength(500)

    const before = tableCount(harness, 'packing_templates')
    const error = await captureError(() =>
      createTemplate(tenant.scope, {
        name: 'Over',
        items: itemsNamed(MAX_TEMPLATE_ITEMS + 1),
      }),
    )

    expect(error).toBeInstanceOf(TemplateLimitError)
    expect(error).toMatchObject({ limit: 'items', max: 500 })
    expect(tableCount(harness, 'packing_templates')).toBe(before)
  })

  it('does not count another workspace against the limit', async () => {
    const other = await harness.seedTenant('other-ceilings')
    await fill(other.scope, MAX_TEMPLATES_PER_WORKSPACE)

    await createTemplate(tenant.scope, { name: 'Mine' })

    expect(await listTemplates(tenant.scope)).toHaveLength(1)
  })
})

describe('deleting a template', () => {
  let harness: Harness
  let owner: SeededTenant
  let authorId: string
  let author: SeededTenant['scope']
  let otherMember: SeededTenant['scope']
  let admin: SeededTenant['scope']

  beforeEach(async () => {
    harness = await createHarness()
    owner = await harness.seedTenant('template-delete')
    authorId = await owner.addUser('Author')
    author = owner.scopeFor(authorId, 'member')
    otherMember = owner.scopeFor(await owner.addUser('Other'), 'member')
    admin = owner.scopeFor(await owner.addUser('Admin', 'admin'), 'admin')
  })

  const seed = (scope: SeededTenant['scope'], name: string) =>
    createTemplate(scope, { name, items: itemsNamed(3) })

  it('lets the author delete their own template, items included', async () => {
    const template = await seed(author, 'Mine')

    await deleteTemplate(author, template.id)

    expect(await listTemplates(owner.scope)).toEqual([])
    expect(tableCount(harness, 'packing_template_items')).toBe(0)
  })

  it.each(['owner', 'admin'] as const)(
    'lets a workspace %s delete a member’s template',
    async (who) => {
      const template = await seed(author, 'Theirs')

      await deleteTemplate(who === 'owner' ? owner.scope : admin, template.id)

      expect(await listTemplates(owner.scope)).toEqual([])
      expect(tableCount(harness, 'packing_template_items')).toBe(0)
    },
  )

  it('refuses a member deleting another member’s template, rows unchanged', async () => {
    const template = await seed(author, 'Theirs')

    const error = await captureError(() =>
      deleteTemplate(otherMember, template.id),
    )

    expect(error).toBeInstanceOf(ForbiddenError)
    expect((await listTemplates(owner.scope)).map((row) => row.id)).toEqual([
      template.id,
    ])
    expect(await listTemplateItems(owner.scope, template.id)).toHaveLength(3)
  })

  it('keeps a template whose author has left, for an admin to remove', async () => {
    const template = await seed(author, 'Orphan')
    harness.sqlite
      .prepare('update packing_templates set created_by = ? where id = ?')
      .run('user-who-left', template.id)

    expect(
      await captureError(() => deleteTemplate(otherMember, template.id)),
    ).toBeInstanceOf(ForbiddenError)
    await deleteTemplate(admin, template.id)

    expect(await listTemplates(owner.scope)).toEqual([])
  })

  it('does not find a template that is not there', async () => {
    const error = await captureError(() => deleteTemplate(owner.scope, 'nope'))

    expect(error).toBeInstanceOf(NotFoundError)
  })
})
