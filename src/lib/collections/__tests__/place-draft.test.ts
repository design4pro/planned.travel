import { describe, expect, it } from 'vitest'
import {
  blankDraft,
  draftOf,
  isDirty,
  pastePositionInto,
  validateDraft,
} from '../place-draft'

const filled = { ...blankDraft(), name: 'Cafe' }

describe('validateDraft', () => {
  it('accepts a name alone and gives back the values the server takes', () => {
    const result = validateDraft(filled, 'en')
    expect(result.errors).toEqual({})
    expect(result.values).toMatchObject({
      name: 'Cafe',
      priceMinor: null,
      lat: null,
      lng: null,
    })
  })

  it('gives every field its own error', () => {
    const result = validateDraft(
      {
        ...blankDraft(),
        name: '   ',
        price: 'abc',
        website: 'ftp://nope',
        lat: '95',
        lng: '200',
      },
      'en',
    )
    expect(result.values).toBeNull()
    expect(result.errors).toEqual({
      name: 'add.name.required',
      price: 'add.price.invalid',
      website: 'add.website.invalid',
      lat: 'add.latitude.range',
      lng: 'add.longitude.range',
    })
  })

  it('refuses a name past 200 characters', () => {
    expect(
      validateDraft({ ...filled, name: 'x'.repeat(201) }, 'en').errors,
    ).toEqual({
      name: 'add.name.tooLong',
    })
  })

  it('asks for a currency beside a price, and reads the price in the reader’s locale', () => {
    expect(validateDraft({ ...filled, price: '12,50' }, 'de').errors).toEqual({
      currency: 'add.currency.required',
    })
    const result = validateDraft(
      { ...filled, price: '12,50', currency: 'EUR' },
      'de',
    )
    expect(result.values).toMatchObject({ priceMinor: 1250, currency: 'EUR' })
  })

  it('takes a position as a pair', () => {
    expect(validateDraft({ ...filled, lat: '35.01' }, 'en').errors).toEqual({
      lng: 'add.position.pair',
    })
    expect(validateDraft({ ...filled, lng: '135.7' }, 'en').errors).toEqual({
      lat: 'add.position.pair',
    })
    expect(
      validateDraft({ ...filled, lat: '35.01', lng: '135.7' }, 'en').values,
    ).toMatchObject({
      lat: 35.01,
      lng: 135.7,
    })
  })

  it('reads a decimal comma in a coordinate', () => {
    expect(
      validateDraft({ ...filled, lat: '35,01', lng: '135,7' }, 'de').values,
    ).toMatchObject({
      lat: 35.01,
      lng: 135.7,
    })
  })
})

describe('pastePositionInto', () => {
  it('fills both fields from a pasted position', () => {
    expect(pastePositionInto(filled, '35.0116, 135.7681')).toMatchObject({
      lat: '35.0116',
      lng: '135.7681',
    })
  })
  it('leaves the draft alone for text that is not a position', () => {
    expect(pastePositionInto(filled, 'a cafe')).toBeNull()
  })
})

describe('isDirty and draftOf', () => {
  it('is clean until something changes', () => {
    const base = draftOf({
      name: 'Cafe',
      city: 'Kyoto',
      countryCode: 'JP',
      address: null,
      website: null,
      phone: null,
      notes: null,
      priceMinor: 1250,
      currency: 'EUR',
      lat: 35.01,
      lng: 135.7,
    })
    expect(base).toMatchObject({
      price: '12.50',
      lat: '35.01',
      lng: '135.7',
      address: '',
    })
    expect(isDirty(base, base)).toBe(false)
    expect(isDirty({ ...base, notes: 'x' }, base)).toBe(true)
  })
})
