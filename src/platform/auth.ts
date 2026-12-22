import crypto from 'node:crypto'
import { cookies, headers } from 'next/headers'
import { notFound, redirect } from 'next/navigation'
import { platformEnabled, q, q1 } from './db'
import { verifyPassword } from './crypto'

export const COOKIE = 'wb_platform'
const TTL_H = 12
export type PUser = { id: number; email: string; name: string; role: 'owner' | 'support' | 'billing' }

const sign = (id: string) => crypto.createHmac('sha256', process.env.PLATFORM_SECRET || '').update(id).digest('base64url')

export async function clientIp() {
  const h = await headers()
  return (h.get('x-forwarded-for') || '').split(',')[0].trim() || h.get('x-real-ip') || 'local'
}

/** Checks credentials with lock-out (5 wrong passwords → 15 minutes). Returns an error text or null and sets the session cookie. */
export async function login(email: string, password: string): Promise<string | null> {
  const u = await q1<any>('select * from platform_users where email=$1', [email.toLowerCase().trim()])
  const generic = 'Wrong email or password.'
  if (!u || !u.active) { verifyPassword(password, 'scrypt$AAAA$AAAA'); return generic }
  if (u.locked_until && new Date(u.locked_until) > new Date()) return 'Too many attempts. Try again in a few minutes.'
  if (!verifyPassword(password, u.password_hash)) {
    const n = u.failed_logins + 1
    await q('update platform_users set failed_logins=$2, locked_until=$3 where id=$1', [u.id, n >= 5 ? 0 : n, n >= 5 ? new Date(Date.now() + 15 * 60_000) : null])
    return generic
  }
  const sid = crypto.randomBytes(32).toString('base64url')
  const h = await headers()
  await q('insert into platform_sessions (id, user_id, expires_at, ip, ua) values ($1,$2,$3,$4,$5)', [sid, u.id, new Date(Date.now() + TTL_H * 3600_000), await clientIp(), (h.get('user-agent') || '').slice(0, 200)])
  await q('update platform_users set failed_logins=0, locked_until=null, last_login_at=now() where id=$1', [u.id])
  ;(await cookies()).set(COOKIE, `${sid}.${sign(sid)}`, { httpOnly: true, sameSite: 'lax', secure: h.get('x-forwarded-proto') === 'https', path: '/platform', maxAge: TTL_H * 3600 })
  return null
}

export async function logout() {
  const jar = await cookies(); const v = jar.get(COOKIE)?.value
  if (v) await q('delete from platform_sessions where id=$1', [v.split('.')[0]])
  jar.delete({ name: COOKIE, path: '/platform' })
}

export async function currentUser(): Promise<PUser | null> {
  const v = (await cookies()).get(COOKIE)?.value; if (!v) return null
  const [sid, mac] = v.split('.')
  if (!sid || !mac || mac.length !== sign(sid).length || !crypto.timingSafeEqual(Buffer.from(mac), Buffer.from(sign(sid)))) return null
  return (await q1<PUser>('select u.id, u.email, u.name, u.role from platform_sessions s join platform_users u on u.id=s.user_id where s.id=$1 and s.expires_at>now() and u.active', [sid])) ?? null
}

/** Gate for every platform page / action. `roles` limits it (owner always passes). */
export async function requireSuper(roles?: PUser['role'][]): Promise<PUser> {
  if (!platformEnabled()) notFound()
  const u = await currentUser()
  if (!u) redirect('/platform/login')
  if (roles && u.role !== 'owner' && !roles.includes(u.role)) redirect('/platform?error=' + encodeURIComponent('Your role cannot do that.'))
  return u
}
