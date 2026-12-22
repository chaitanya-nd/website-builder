import { NextResponse } from 'next/server'
import { audit } from '@/platform/db'
import { requireSuper } from '@/platform/auth'
import { supportLink } from '@/platform/provisioner'
import { getTenant } from '@/platform/tenants'

export const dynamic = 'force-dynamic'

/** Opens the client's CMS as "Platform support" (audited, single-use link, refused if the client switched support access off). */
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const me = await requireSuper(['support'])
  const t = await getTenant(Number((await params).id))
  if (!t || t.status !== 'active') return NextResponse.redirect(new URL('/platform/tenants', req.url), 303)
  await audit(me, 'support.open', t.slug)
  return NextResponse.redirect(supportLink(t, me.email), 303)
}
