import { z } from 'zod'
import { COLLECTION_PLACE_STATUSES } from '#/server/db/schema'
import { isoOfRequired } from '#/server/serialise'
import type {
  CollectionPlaceProvenance,
  CollectionPlaceWithLabels,
} from '#/server/repos/collections'

const statusSchema = z.enum(COLLECTION_PLACE_STATUSES)

/** A saved place as the collection screen and its sheet read it. */
export interface SavedPlaceRow {
  readonly id: string
  readonly name: string
  readonly description: string | null
  readonly notes: string | null
  readonly city: string | null
  readonly address: string | null
  readonly countryCode: string | null
  readonly lat: number | null
  readonly lng: number | null
  readonly status: (typeof COLLECTION_PLACE_STATUSES)[number]
  readonly priceMinor: number | null
  readonly currency: string | null
  readonly website: string | null
  readonly phone: string | null
  readonly imageUrl: string | null
  readonly labelIds: ReadonlyArray<string>
  readonly savedBy: string
  readonly createdAt: string
  /** `null` when the place was not saved from a trip. */
  readonly provenance: CollectionPlaceProvenance | null
}

export function savedPlaceRow(
  row: CollectionPlaceWithLabels,
  provenance: CollectionPlaceProvenance | null,
): SavedPlaceRow {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    notes: row.notes,
    city: row.city,
    address: row.address,
    countryCode: row.countryCode,
    lat: row.lat,
    lng: row.lng,
    status: statusSchema.parse(row.status),
    priceMinor: row.priceMinor,
    currency: row.currency,
    website: row.website,
    phone: row.phone,
    imageUrl: row.imageUrl,
    labelIds: row.labelIds,
    savedBy: row.savedBy,
    createdAt: isoOfRequired(row.createdAt),
    provenance,
  }
}
