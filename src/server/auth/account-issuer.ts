/**
 * `account.issuer` is NOT NULL and half of the account table's unique index, but Better Auth
 * stopped writing it in 1.7.3. These are the values 1.7.1 wrote, so old and new rows share one
 * namespace and a Worker still on 1.7.1 finds the accounts a newer one created. 1.7.7 looks an
 * account up by `providerId` + `accountId`; one issuer per provider keeps the unique index
 * enforcing exactly that pair.
 */
const ISSUERS = new Map([
  ['credential', 'local:credential'],
  ['google', 'https://accounts.google.com'],
  ['apple', 'https://appleid.apple.com'],
])

export function accountIssuer(providerId: string): string {
  const issuer = ISSUERS.get(providerId)
  // Refuse rather than invent a namespace: a new provider must be added here first.
  if (!issuer)
    throw new Error(`No account issuer for provider "${providerId}".`)
  return issuer
}

export const accountIssuerField = {
  issuer: { type: 'string', required: false, input: false, returned: false },
} as const

export function stampAccountIssuer<T extends { providerId: string }>(
  account: T,
): Promise<{ data: T & { issuer: string } }> {
  return Promise.resolve({
    data: { ...account, issuer: accountIssuer(account.providerId) },
  })
}
