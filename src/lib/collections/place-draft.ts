/**
 * The add and edit forms of a saved place, without the screen: what a draft holds, what makes it
 * dirty, how a pasted position fills it and which of its fields are wrong.
 *
 * Errors are catalogue keys under `modules.collections.`, never sentences, so the form translates
 * them and this module stays free of text.
 */

import { formatCoordinate, parsePosition } from '#/lib/geo/position'
import { parseMoney, toAmountInput } from '#/lib/money'
import { hasVisibleCharacter } from '#/lib/workspace-name'
import type { Locale } from '#/lib/i18n'

export const MAX_PLACE_NAME_LENGTH = 200

export interface PlaceDraft {
  readonly name: string
  readonly city: string
  readonly countryCode: string
  readonly address: string
  readonly website: string
  readonly phone: string
  readonly notes: string
  readonly price: string
  readonly currency: string
  readonly lat: string
  readonly lng: string
}

export type DraftField = keyof PlaceDraft

/** What the server functions take: blank text clears, `null` clears a number. */
export interface PlaceValues {
  readonly name: string
  readonly city: string
  readonly countryCode: string
  readonly address: string
  readonly website: string
  readonly phone: string
  readonly notes: string
  readonly priceMinor: number | null
  readonly currency: string
  readonly lat: number | null
  readonly lng: number | null
}

export type DraftErrors = Partial<Record<DraftField, ErrorKey>>
export type ErrorKey =
  | 'add.name.required'
  | 'add.name.tooLong'
  | 'add.price.invalid'
  | 'add.currency.required'
  | 'add.website.invalid'
  | 'add.latitude.range'
  | 'add.longitude.range'
  | 'add.position.pair'

export function blankDraft(): PlaceDraft {
  return {
    name: '',
    city: '',
    countryCode: '',
    address: '',
    website: '',
    phone: '',
    notes: '',
    price: '',
    currency: '',
    lat: '',
    lng: '',
  }
}

interface StoredPlace {
  readonly name: string
  readonly city: string | null
  readonly countryCode: string | null
  readonly address: string | null
  readonly website: string | null
  readonly phone: string | null
  readonly notes: string | null
  readonly priceMinor: number | null
  readonly currency: string | null
  readonly lat: number | null
  readonly lng: number | null
}

/** The draft a stored place opens the edit form with. */
export function draftOf(place: StoredPlace): PlaceDraft {
  return {
    name: place.name,
    city: place.city ?? '',
    countryCode: place.countryCode ?? '',
    address: place.address ?? '',
    website: place.website ?? '',
    phone: place.phone ?? '',
    notes: place.notes ?? '',
    price:
      place.priceMinor === null
        ? ''
        : toAmountInput(place.priceMinor, place.currency ?? 'EUR'),
    currency: place.currency ?? '',
    lat: place.lat === null ? '' : formatCoordinate(place.lat),
    lng: place.lng === null ? '' : formatCoordinate(place.lng),
  }
}

export function isDirty(draft: PlaceDraft, baseline: PlaceDraft): boolean {
  return (Object.keys(draft) as Array<DraftField>).some(
    (field) => draft[field] !== baseline[field],
  )
}

/** A pasted position fills both halves; `null` when the text is not one, so the paste goes through. */
export function pastePositionInto(
  draft: PlaceDraft,
  text: string,
): PlaceDraft | null {
  const position = parsePosition(text)
  if (position === null) return null
  return {
    ...draft,
    lat: formatCoordinate(position.lat),
    lng: formatCoordinate(position.lng),
  }
}

function coordinate(text: string): number | null {
  const figure = Number(text.trim().replace(',', '.'))
  return Number.isFinite(figure) ? figure : Number.NaN
}

export function validateDraft(
  draft: PlaceDraft,
  locale: Locale,
): { values: PlaceValues | null; errors: DraftErrors } {
  const errors: { -readonly [K in DraftField]?: ErrorKey } = {}
  const name = draft.name.trim()
  if (!hasVisibleCharacter(name)) errors.name = 'add.name.required'
  else if (name.length > MAX_PLACE_NAME_LENGTH) errors.name = 'add.name.tooLong'

  let priceMinor: number | null = null
  if (draft.price.trim() !== '') {
    priceMinor = parseMoney(draft.price, draft.currency || null, locale)
    if (priceMinor === null) errors.price = 'add.price.invalid'
    else if (draft.currency === '') errors.currency = 'add.currency.required'
  }

  const website = draft.website.trim()
  if (website !== '' && !/^https?:\/\/\S+$/.test(website)) {
    errors.website = 'add.website.invalid'
  } else if (website.length > 2000) {
    errors.website = 'add.website.invalid'
  }

  const lat = draft.lat.trim() === '' ? null : coordinate(draft.lat)
  const lng = draft.lng.trim() === '' ? null : coordinate(draft.lng)
  if (lat !== null && !(Math.abs(lat) <= 90)) errors.lat = 'add.latitude.range'
  if (lng !== null && !(Math.abs(lng) <= 180))
    errors.lng = 'add.longitude.range'
  if (errors.lat === undefined && errors.lng === undefined) {
    if (lat === null && lng !== null) errors.lat = 'add.position.pair'
    if (lng === null && lat !== null) errors.lng = 'add.position.pair'
  }

  if (Object.keys(errors).length > 0) return { values: null, errors }
  return {
    errors,
    values: {
      name,
      city: draft.city.trim(),
      countryCode: draft.countryCode,
      address: draft.address.trim(),
      website,
      phone: draft.phone.trim(),
      notes: draft.notes.trim(),
      priceMinor,
      currency: priceMinor === null ? '' : draft.currency,
      lat,
      lng,
    },
  }
}
