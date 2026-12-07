import { describe, expect, it } from 'vitest'

import { accountIssuer, stampAccountIssuer } from '../account-issuer'

describe('account issuer', () => {
  it.each([
    ['credential', 'local:credential'],
    ['google', 'https://accounts.google.com'],
    ['apple', 'https://appleid.apple.com'],
  ])('keeps the value stored for %s accounts', async (providerId, issuer) => {
    await expect(stampAccountIssuer({ providerId })).resolves.toEqual({
      data: { providerId, issuer },
    })
  })

  it('refuses a provider with no known issuer', () => {
    expect(() => accountIssuer('github')).toThrow(/No account issuer/)
  })
})
