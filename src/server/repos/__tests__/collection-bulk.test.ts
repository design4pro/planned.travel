import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { MAX_LABELS_PER_PLACE } from '#/lib/collections/labels'
import {
  BulkLabelFullError,
  addCollectionPlace,
  addLabelToCollectionPlaces,
  collectionPlaceLabelsAccess,
  copyPlacesToCollections,
  createCollection,
  createLabel,
  deleteCollectionPlaces,
  listCollectionPlaces,
  setCollectionPlaceLabels,
  setCollectionPlacesStatus,
  setCollectionSharing,
} from '../collections'
import { ForbiddenError, NotFoundError } from '../context'
import { captureError, createHarness } from './harness'
import type { Harness, SeededTenant } from './harness'

let harness: Harness
let tenant: SeededTenant
beforeEach(async () => {
  harness = await createHarness()
  tenant = await harness.seedTenant('bulk')
})
afterEach(() => harness.close())

async function saved(collectionId: string, count: number, prefix = 'Place') {
  const ids: Array<string> = []
  for (let index = 0; index < count; index += 1) {
    const place = await addCollectionPlace(tenant.scope, {
      collectionId,
      name: `${prefix} ${index}`,
    })
    ids.push(place.id)
  }
  return ids
}

const rowsOf = (collectionId: string, scope = tenant.scope) =>
  listCollectionPlaces(scope, { collectionId })

describe('setting the status of a selection', () => {
  it('changes every place at the cap in one call, each statement under the parameter ceiling', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Big' })
    const ids = await saved(collection.id, 100)
    harness.statements.length = 0
    expect(
      await setCollectionPlacesStatus(tenant.scope, { ids, status: 'visited' }),
    ).toEqual({ updated: 100 })
    // The harness refuses a statement with more than 100 bound parameters, as D1 does.
    const updates = harness.statements.filter((statement) =>
      statement.startsWith('update "collection_places"'),
    )
    expect(updates).toHaveLength(2)
    for (const statement of updates) {
      expect(statement).toContain('"organization_id"')
      expect(statement).toContain('"visibility"')
    }
    expect(
      (await rowsOf(collection.id)).every((row) => row.status === 'visited'),
    ).toBe(true)
  })

  it('is not found, and changes nothing, when one id is unknown', async () => {
    const collection = await createCollection(tenant.scope, { name: 'A' })
    const ids = await saved(collection.id, 2)
    const error = await captureError(() =>
      setCollectionPlacesStatus(tenant.scope, {
        ids: [...ids, 'nope'],
        status: 'planned',
      }),
    )
    expect(error).toBeInstanceOf(NotFoundError)
    expect(
      (await rowsOf(collection.id)).every((row) => row.status === 'idea'),
    ).toBe(true)
  })

  it('writes nothing when a statement of the batch fails', async () => {
    const collection = await createCollection(tenant.scope, { name: 'A' })
    const ids = await saved(collection.id, 90)
    harness.sqlite.exec(
      `create trigger refuse_late before update on collection_places
       when new.name = 'Place 85' begin select raise(abort, 'forced failure'); end`,
    )
    const error = await captureError(() =>
      setCollectionPlacesStatus(tenant.scope, { ids, status: 'visited' }),
    )
    expect(String(error)).toContain('forced failure')
    expect(
      (await rowsOf(collection.id)).every((row) => row.status === 'idea'),
    ).toBe(true)
  })

  it('refuses 101 ids', async () => {
    const error = await captureError(() =>
      setCollectionPlacesStatus(tenant.scope, {
        ids: Array.from({ length: 101 }, (_, index) => `id-${index}`),
        status: 'visited',
      }),
    )
    expect(error).toBeTruthy()
    expect(error).not.toBeInstanceOf(NotFoundError)
  })
})

describe('adding a label to a selection', () => {
  it('labels every place, and a repeat adds nothing', async () => {
    const collection = await createCollection(tenant.scope, { name: 'A' })
    const ids = await saved(collection.id, 60)
    const label = await createLabel(tenant.scope, {
      collectionId: collection.id,
      name: 'Brunch',
      colour: '#112233',
    })
    harness.statements.length = 0
    expect(
      await addLabelToCollectionPlaces(tenant.scope, {
        ids,
        labelId: label.id,
      }),
    ).toEqual({ added: 60 })
    // 4 columns a row: 25 rows a statement.
    expect(
      harness.statements.filter((statement) =>
        statement.startsWith('insert into "collection_place_labels"'),
      ),
    ).toHaveLength(3)
    expect(
      await addLabelToCollectionPlaces(tenant.scope, {
        ids,
        labelId: label.id,
      }),
    ).toEqual({ added: 0 })
    expect(
      await collectionPlaceLabelsAccess.findMany(tenant.scope, {}),
    ).toHaveLength(60)
  })

  it('refuses the whole call when one place already holds the most labels', async () => {
    const collection = await createCollection(tenant.scope, { name: 'A' })
    const [first, second] = await saved(collection.id, 2)
    const labelIds: Array<string> = []
    for (let index = 0; index <= MAX_LABELS_PER_PLACE; index += 1) {
      labelIds.push(
        (
          await createLabel(tenant.scope, {
            collectionId: collection.id,
            name: `L${index}`,
            colour: '#112233',
          })
        ).id,
      )
    }
    await setCollectionPlaceLabels(
      tenant.scope,
      first!,
      labelIds.slice(0, MAX_LABELS_PER_PLACE),
    )
    const error = await captureError(() =>
      addLabelToCollectionPlaces(tenant.scope, {
        ids: [first!, second!],
        labelId: labelIds[MAX_LABELS_PER_PLACE]!,
      }),
    )
    expect(error).toBeInstanceOf(BulkLabelFullError)
    expect((error as BulkLabelFullError).places).toBe(1)
    const held = await collectionPlaceLabelsAccess.findMany(tenant.scope, {})
    expect(held).toHaveLength(MAX_LABELS_PER_PLACE)
  })

  it('is not found when the label belongs to another collection than any selected place', async () => {
    const a = await createCollection(tenant.scope, { name: 'A' })
    const b = await createCollection(tenant.scope, { name: 'B' })
    const [inA] = await saved(a.id, 1)
    const [inB] = await saved(b.id, 1)
    const label = await createLabel(tenant.scope, {
      collectionId: a.id,
      name: 'Only A',
      colour: '#112233',
    })
    const error = await captureError(() =>
      addLabelToCollectionPlaces(tenant.scope, {
        ids: [inA!, inB!],
        labelId: label.id,
      }),
    )
    expect(error).toBeInstanceOf(NotFoundError)
    expect(
      await collectionPlaceLabelsAccess.findMany(tenant.scope, {}),
    ).toEqual([])
  })
})

describe('removing a selection', () => {
  it('removes at the cap and returns the count per collection', async () => {
    const a = await createCollection(tenant.scope, { name: 'A' })
    const b = await createCollection(tenant.scope, { name: 'B' })
    const idsA = await saved(a.id, 60, 'A')
    const idsB = await saved(b.id, 40, 'B')
    harness.statements.length = 0
    const removed = await deleteCollectionPlaces(tenant.scope, {
      ids: [...idsA, ...idsB],
    })
    expect(removed).toEqual(
      expect.arrayContaining([
        { collectionId: a.id, count: 60 },
        { collectionId: b.id, count: 40 },
      ]),
    )
    for (const statement of harness.statements.filter((s) =>
      s.startsWith('delete from "collection_places"'),
    )) {
      expect(statement).toContain('"organization_id"')
      expect(statement).toContain('"visibility"')
    }
    expect(await rowsOf(a.id)).toEqual([])
    expect(await rowsOf(b.id)).toEqual([])
  })

  it('refuses a plain member from the writer itself, and removes nothing', async () => {
    const collection = await createCollection(tenant.scope, { name: 'A' })
    const ids = await saved(collection.id, 2)
    const member = tenant.scopeFor(await tenant.addUser('Member'), 'member')
    const error = await captureError(() =>
      deleteCollectionPlaces(member, { ids }),
    )
    expect(error).toBeInstanceOf(ForbiddenError)
    expect(await rowsOf(collection.id)).toHaveLength(2)
  })

  it('refuses the whole call when the caller owns only some of the collections', async () => {
    const member = tenant.scopeFor(await tenant.addUser('Member'), 'member')
    const mine = await createCollection(member, { name: 'Mine' })
    const theirs = await createCollection(tenant.scope, { name: 'Theirs' })
    const own = await addCollectionPlace(member, {
      collectionId: mine.id,
      name: 'Own',
    })
    const [other] = await saved(theirs.id, 1)
    const error = await captureError(() =>
      deleteCollectionPlaces(member, { ids: [own.id, other!] }),
    )
    expect(error).toBeInstanceOf(ForbiddenError)
    expect(await rowsOf(mine.id, member)).toHaveLength(1)
    expect(await rowsOf(theirs.id)).toHaveLength(1)
  })

  it('lets an admin remove from a collection shared with the workspace', async () => {
    const collection = await createCollection(tenant.scope, { name: 'A' })
    const ids = await saved(collection.id, 2)
    const admin = tenant.scopeFor(
      await tenant.addUser('Admin', 'admin'),
      'admin',
    )
    expect(await deleteCollectionPlaces(admin, { ids })).toEqual([
      { collectionId: collection.id, count: 2 },
    ])
  })
})

describe('a private collection and a foreign workspace', () => {
  it('is not found by every writer for a private collection, an admin included', async () => {
    const collection = await createCollection(tenant.scope, { name: 'Hidden' })
    const ids = await saved(collection.id, 1)
    await setCollectionSharing(tenant.scope, {
      collectionId: collection.id,
      visibility: 'private',
    })
    const label = await createLabel(tenant.scope, {
      collectionId: collection.id,
      name: 'L',
      colour: '#112233',
    })
    const admin = tenant.scopeFor(
      await tenant.addUser('Admin', 'admin'),
      'admin',
    )
    const other = await createCollection(admin, { name: 'Mine' })
    for (const attempt of [
      () => setCollectionPlacesStatus(admin, { ids, status: 'visited' }),
      () => addLabelToCollectionPlaces(admin, { ids, labelId: label.id }),
      () => deleteCollectionPlaces(admin, { ids }),
      () =>
        copyPlacesToCollections(admin, {
          fromIds: ids,
          toCollectionIds: [other.id],
        }),
    ]) {
      expect(await captureError(attempt)).toBeInstanceOf(NotFoundError)
    }
    expect((await rowsOf(collection.id))[0]!.status).toBe('idea')
  })

  it("rejects another workspace's ids and label, and changes nothing there", async () => {
    const other = await harness.seedTenant('other')
    const mine = await createCollection(tenant.scope, { name: 'Mine' })
    const theirs = await createCollection(other.scope, { name: 'Theirs' })
    const [myId] = await saved(mine.id, 1)
    const theirId = (
      await addCollectionPlace(other.scope, {
        collectionId: theirs.id,
        name: 'Theirs',
      })
    ).id
    const theirLabel = await createLabel(other.scope, {
      collectionId: theirs.id,
      name: 'L',
      colour: '#112233',
    })
    const myLabel = await createLabel(tenant.scope, {
      collectionId: mine.id,
      name: 'M',
      colour: '#112233',
    })
    for (const attempt of [
      () =>
        setCollectionPlacesStatus(tenant.scope, {
          ids: [myId!, theirId],
          status: 'visited',
        }),
      () => deleteCollectionPlaces(tenant.scope, { ids: [theirId] }),
      () =>
        addLabelToCollectionPlaces(tenant.scope, {
          ids: [myId!],
          labelId: theirLabel.id,
        }),
      () =>
        addLabelToCollectionPlaces(other.scope, {
          ids: [theirId],
          labelId: myLabel.id,
        }),
    ]) {
      expect(await captureError(attempt)).toBeInstanceOf(NotFoundError)
    }
    expect((await rowsOf(theirs.id, other.scope))[0]!.status).toBe('idea')
    expect((await rowsOf(mine.id))[0]!.status).toBe('idea')
  })
})
