import crypto from 'node:crypto'
import { NextResponse } from 'next/server'
import { getClient } from '@/lib/data'
import { authCookie } from '@/lib/membership'
import { SUPPORT_EMAIL, siteSecret } from '@/lib/tenant'
import { verifyToken } from '@/lib/tenantSecret'

export const dynamic = 'force-dynamic'
const used = new Map<string, number>()

/**
 * "Open client CMS as support": the platform sends a 2-minute, single-use signed link. It signs in a dedicated support
 * account for this browser only, is written to the activity log, and is refused when the client switched it off
 * (Settings → General → "Allow platform support to sign in").
 */
export async function GET(req: Request) {
  const url = new URL(req.url)
  const claims = verifyToken<{ sub: string }>(siteSecret('support'), url.searchParams.get('token') || '')
  const bad = (m: string, s = 403) => new NextResponse(`<!doctype html><meta charset="utf-8"><title>Support sign-in</title><body style="font:16px system-ui;padding:48px"><h2>Support sign-in refused</h2><p>${m}</p>`, { status: s, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } })
  if (!claims) return bad('This link is invalid or has expired. Open it again from the platform.')
  for (const [k, t] of used) if (t < Date.now()) used.delete(k)
  if (used.has(claims.jti)) return bad('This link was already used.')
  used.set(claims.jti, Date.now() + 5 * 60_000)

  const payload = await getClient()
  const settings: any = await payload.findGlobal({ slug: 'site-settings', depth: 0, overrideAccess: true }).catch(() => null)
  if (settings && settings.allowSupportAccess === false) return bad('The owner of this site has turned off support access.')

  const password = crypto.randomBytes(24).toString('base64url')
  const found = await payload.find({ collection: 'users', where: { email: { equals: SUPPORT_EMAIL } }, limit: 1, depth: 0, overrideAccess: true })
  if (found.docs[0]) await payload.update({ collection: 'users', id: found.docs[0].id, data: { password, role: 'admin', emailVerified: true, totpEnabled: false } as any, overrideAccess: true })
  else await payload.create({ collection: 'users', data: { email: SUPPORT_EMAIL, password, name: 'Platform support', role: 'admin', emailVerified: true } as any, overrideAccess: true })
  const { token } = await payload.login({ collection: 'users', data: { email: SUPPORT_EMAIL, password }, overrideAccess: true })
  await payload.create({ collection: 'activity-log', overrideAccess: true, context: { skipActivity: true }, data: { action: 'login', summary: `Platform support signed in (${claims.sub})`, target: 'support', userEmail: SUPPORT_EMAIL } as any }).catch(() => {})
  const res = new NextResponse(null, { status: 303, headers: { location: '/admin' } })
  if (token) { const c = authCookie(payload, token, url.protocol === 'https:'); res.cookies.set(c.name, c.value, { ...c.options, maxAge: 60 * 60 }) }
  res.headers.set('cache-control', 'no-store')
  return res
}
