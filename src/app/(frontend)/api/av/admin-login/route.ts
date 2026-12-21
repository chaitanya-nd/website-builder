import { NextResponse } from 'next/server'
import { getClient } from '@/lib/data'
import { authCookie, clientIp, rateLimited } from '@/lib/membership'

export const dynamic = 'force-dynamic'

/** Sign-in for the dashboard (/admin/login). Staff only; returns where to go next. */
export async function POST(req: Request) {
  const body: any = await req.json().catch(() => ({}))
  const fail = (error: string, status = 401) => NextResponse.json({ error }, { status })
  if (rateLimited(`login:${clientIp(req)}`, 10)) return fail('Too many attempts. Please wait a few minutes.', 429)
  const email = String(body.email || '').trim().toLowerCase()
  const password = String(body.password || '')
  if (!email || !password) return fail('Enter your email and password.', 400)
  const payload = await getClient()
  try {
    const { token, user } = await payload.login({ collection: 'users', data: { email, password }, overrideAccess: true })
    const role = (user as any)?.role
    if (!role || role === 'subscriber') return fail('This account has no access to the dashboard.', 403)
    const next = typeof body.next === 'string' && /^\/admin(\/|$|\?)/.test(body.next) ? body.next : '/admin'
    const res = NextResponse.json({ ok: true, next: (user as any).totpEnabled ? `/mfa/?next=${encodeURIComponent(next)}` : next })
    if (token) { const c = authCookie(payload, token, new URL(req.url).protocol === 'https:'); res.cookies.set(c.name, c.value, c.options) }
    return res
  } catch {
    return fail('Unknown email address or incorrect password.')
  }
}
