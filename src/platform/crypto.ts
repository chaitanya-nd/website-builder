import crypto from 'node:crypto'

/** Secrets for tenants (their PAYLOAD_SECRET, temporary owner password …) are stored AES-256-GCM encrypted with PLATFORM_SECRET. */
const key = () => {
  const s = process.env.PLATFORM_SECRET
  if (!s || s.length < 24) throw new Error('PLATFORM_SECRET is not set (min 24 chars).')
  return crypto.createHash('sha256').update('wb-platform:' + s).digest()
}

export function encrypt(plain: string): string {
  const iv = crypto.randomBytes(12)
  const c = crypto.createCipheriv('aes-256-gcm', key(), iv)
  const data = Buffer.concat([c.update(plain, 'utf8'), c.final()])
  return [iv, c.getAuthTag(), data].map((b) => b.toString('base64url')).join('.')
}

export function decrypt(token: string): string {
  const [iv, tag, data] = token.split('.').map((p) => Buffer.from(p, 'base64url'))
  const d = crypto.createDecipheriv('aes-256-gcm', key(), iv)
  d.setAuthTag(tag)
  return Buffer.concat([d.update(data), d.final()]).toString('utf8')
}

export const randomSecret = (bytes = 32) => crypto.randomBytes(bytes).toString('hex')
/** Readable one-time password (no look-alike characters). */
export function tempPassword(len = 14) {
  const a = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789'
  return Array.from(crypto.randomBytes(len), (b) => a[b % a.length]).join('')
}

export function hashPassword(pw: string): string {
  const salt = crypto.randomBytes(16)
  const h = crypto.scryptSync(pw, salt, 64, { N: 16384, r: 8, p: 1 })
  return `scrypt$${salt.toString('base64url')}$${h.toString('base64url')}`
}
export function verifyPassword(pw: string, stored: string): boolean {
  const [alg, s, h] = stored.split('$')
  if (alg !== 'scrypt' || !s || !h) return false
  const expect = Buffer.from(h, 'base64url')
  const got = crypto.scryptSync(pw, Buffer.from(s, 'base64url'), expect.length, { N: 16384, r: 8, p: 1 })
  return got.length === expect.length && crypto.timingSafeEqual(got, expect)
}
