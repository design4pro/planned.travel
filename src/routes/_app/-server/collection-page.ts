import type { COLLECTION_PLACE_STATUSES } from '#/server/db/schema'
import { listUserProfiles } from '#/server/repos'
import {
  getCollectionPlace,
  listCollectionPlaceProvenance,
  listCollectionPlacePage,
} from '#/server/repos/collections'
import { NotFoundError } from '#/server/repos/context'
import { savedPlaceRow } from './collection-rows'
import type { SavedPlaceRow } from './collection-rows'
import type { TenantScope } from '#/server/repos/base'

export interface PersonRef {
  readonly userId: string
  readonly name: string
  readonly image: string | null
}

export async function peopleFor(
  scope: TenantScope,
  userIds: ReadonlyArray<string>,
): Promise<Array<PersonRef>> {
  const unique = [...new Set(userIds)]
  if (unique.length === 0) {
    return []
  }
  const profiles = await listUserProfiles(scope, unique)
  const byUser = new Map(profiles.map((row) => [row.userId, row]))
  return unique.map((userId) => ({
    userId,
    name: byUser.get(userId)?.name ?? 'Removed traveller',
    image: byUser.get(userId)?.image ?? null,
  }))
}

export interface CollectionPageResult {
  readonly places: ReadonlyArray<SavedPlaceRow>
  readonly next: string | null
  /** The savers of this page's places, so "Show more" can merge new names in. */
  readonly people: ReadonlyArray<PersonRef>
}

/**
 * One page of a collection, readable collection resolved first (a foreign or private id is
 * not-found). The loader's first page and "Show more" both come through here, so there is one
 * implementation of what a page carries.
 */
export async function readCollectionPage(
  scope: TenantScope,
  input: {
    readonly collectionId: string
    readonly status?: (typeof COLLECTION_PLACE_STATUSES)[number]
    readonly labelIds?: ReadonlyArray<string>
    readonly cursor?: string
  },
): Promise<CollectionPageResult> {
  const page = await listCollectionPlacePage(scope, {
    collectionId: input.collectionId,
    status: input.status,
    labelIds: input.labelIds ? [...input.labelIds] : undefined,
    cursor: input.cursor,
  })
  const [people, provenance] = await Promise.all([
    peopleFor(
      scope,
      page.places.map((row) => row.savedBy),
    ),
    listCollectionPlaceProvenance(scope, page.places),
  ])
  return {
    places: page.places.map((row) =>
      savedPlaceRow(row, provenance.get(row.id) ?? null),
    ),
    next: page.next,
    people,
  }
}

/** One saved place the caller may read, with its saver: a pin may name a place no page has loaded. */
export async function readCollectionPlace(
  scope: TenantScope,
  collectionPlaceId: string,
): Promise<{ place: SavedPlaceRow; people: ReadonlyArray<PersonRef> }> {
  const row = await getCollectionPlace(scope, collectionPlaceId)
  if (row === null)
    throw new NotFoundError('collection place', collectionPlaceId)
  const [people, provenance] = await Promise.all([
    peopleFor(scope, [row.savedBy]),
    listCollectionPlaceProvenance(scope, [row]),
  ])
  return {
    place: savedPlaceRow(row, provenance.get(row.id) ?? null),
    people,
  }
}
