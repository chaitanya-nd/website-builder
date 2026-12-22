import crypto from 'node:crypto'

/**
 * Secrets shared between the platform and one client site are DERIVED from that client's PAYLOAD_SECRET,
 * so nothing extra has to be stored or distributed, and a leak of one client's secret never affects another.
 */
export const deriveSecret = (payloadSecret: string, purpose: string) => crypto.createHmac('sha256', payloadSecret).update('wb-tenant:' + purpose).digest('hex')

const mac = (secret: string, body: string) => crypto.createHmac('sha256', secret).update(body).digest('base64url')

/** Short-lived signed token: base64url(JSON).mac */
export function signToken(secret: string, claims: Record<string, unknown>, ttlSec: number) {
  const body = Buffer.from(JSON.stringify({ ...claims, exp: Math.floor(Date.now() / 1000) + ttlSec, jti: crypto.randomBytes(8).toString('hex') })).toString('base64url')
  return `${body}.${mac(secret, body)}`
}
export function verifyToken<T extends Record<string, any> = Record<string, any>>(secret: string, token: string): (T & { exp: number; jti: string }) | null {
  const [body, sig] = String(token || '').split('.')
  if (!body || !sig) return null
  const want = mac(secret, body)
  if (sig.length !== want.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(want))) return null
  try { const c = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')); return c.exp * 1000 > Date.now() ? c : null } catch { return null }
}
