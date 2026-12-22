import crypto from 'node:crypto'
import { NextResponse } from 'next/server'
import { getClient } from '@/lib/data'
import { isTenantOwner, tenant } from '@/lib/tenant'
import { SITE_URL } from '@/lib/urls'

export const dynamic = 'force-dynamic'
const ROLES = new Set(['admin', 'seo', 'editor', 'author', 'contributor'])

/** Admin invites a team member: creates the account (respecting the plan's seat limit) and emails a "set your password" link. */
export async function POST(req: Request) {
  const payload = await getClient()
  const { user } = await payload.auth({ headers: req.headers })
  if (!user || (user as any).role !== 'admin') return NextResponse.json({ error: 'Only an administrator can invite people.' }, { status: 403 })
  const b: any = await req.json().catch(() => ({}))
  const email = String(b.email || '').trim().toLowerCase(), role = String(b.role || 'editor')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 })
  if (!ROLES.has(role)) return NextResponse.json({ error: 'Choose a role.' }, { status: 400 })
  if (role === 'admin' && !isTenantOwner((user as any).email) && tenant.managed) return NextResponse.json({ error: 'Only the site owner can add another administrator.' }, { status: 403 })
  if ((await payload.count({ collection: 'users', where: { email: { equals: email } }, overrideAccess: true })).totalDocs) return NextResponse.json({ error: 'That email already has an account.' }, { status: 409 })
  try {
    await payload.create({ collection: 'users', data: { email, name: String(b.name || '').trim() || email.split('@')[0], role, password: crypto.randomBytes(18).toString('base64url'), emailVerified: true } as any, overrideAccess: true, req: { user } as any })
  } catch (e: any) {
    return NextResponse.json({ error: String(e?.message || 'Could not create the account.') }, { status: e?.status === 402 ? 402 : 400 })
  }
  const token: any = await payload.forgotPassword({ collection: 'users', data: { email }, disableEmail: true, overrideAccess: true } as any).catch(() => null)
  const link = token ? `${SITE_URL}/reset-password/?token=${encodeURIComponent(String(token))}` : null
  let emailed = false
  if (link && process.env.SMTP_HOST) {
    emailed = await payload.sendEmail({ to: email, subject: `You have been invited to ${tenant.name || 'the dashboard'}`, text: `Hello,\n\n${(user as any).name || 'An administrator'} invited you to ${tenant.name || 'this website'}. Set your password here (the link works once):\n${link}\n\nThen sign in at ${SITE_URL}/admin` }).then(() => true).catch(() => false)
  }
  return NextResponse.json({ ok: true, emailed, link })
}
