import { createHmac } from 'node:crypto'

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'

/** The RFC 6238 code (SHA-1, 6 digits, 30 s) for a base32 secret, as an authenticator app computes it. */
export function totpCode(secret: string, now = Date.now()): string {
  let bits = ''
  for (const char of secret.replaceAll(/\s/g, '').toUpperCase())
    bits += ALPHABET.indexOf(char).toString(2).padStart(5, '0')
  const key = Buffer.from(
    (bits.match(/.{8}/g) ?? []).map((byte) => Number.parseInt(byte, 2)),
  )
  const counter = Buffer.alloc(8)
  counter.writeBigUInt64BE(BigInt(Math.floor(now / 30_000)))
  const hash = createHmac('sha1', key).update(counter).digest()
  const offset = (hash.at(-1) ?? 0) & 15
  const view = new DataView(hash.buffer, hash.byteOffset, hash.byteLength)
  return String((view.getUint32(offset) & 0x7fffffff) % 1_000_000).padStart(
    6,
    '0',
  )
}

/** The base32 secret inside an `otpauth://` URI, which the setup screen links to. */
export function secretFromUri(uri: string): string {
  const secret = new URL(uri).searchParams.get('secret')
  if (!secret) throw new Error('The setup link carries no secret')
  return secret
}
