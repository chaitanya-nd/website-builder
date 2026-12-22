import crypto from 'node:crypto'
import { NextResponse } from 'next/server'
import { getClient } from '@/lib/data'
import { SUPPORT_EMAIL, siteSecret, tenant } from '@/lib/tenant'
import { mediaBytes } from '@/hooks/planLimits'

export const dynamic = 'force-dynamic'

/** Read by the platform (never by browsers): how much of the plan this site is using. Signed with a secret derived from PAYLOAD_SECRET. */
export async function GET(req: Request) {
  const [ts, sig] = String(req.headers.get('x-wb-sig') || '').split('.')
  const want = crypto.createHmac('sha256', siteSecret('usage')).update(String(ts)).digest('hex')
  if (!ts || !sig || Math.abs(Date.now() / 1000 - Number(ts)) > 120 || sig.length !== want.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(want)))
    return new NextResponse(null, { status: 401 })
  const p = await getClient()
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0)
  const [pages, posts, staff, media, ai] = await Promise.all([
    p.count({ collection: 'pages', overrideAccess: true }), p.count({ collection: 'posts', overrideAccess: true }),
    p.count({ collection: 'users', overrideAccess: true, where: { and: [{ role: { not_equals: 'subscriber' } }, { email: { not_equals: SUPPORT_EMAIL } }] } }),
    p.count({ collection: 'media', overrideAccess: true }),
    p.find({ collection: 'ai-sessions' as any, overrideAccess: true, pagination: false, depth: 0, select: { costUsd: true, inputTokens: true, outputTokens: true } as any, where: { createdAt: { greater_than_equal: start.toISOString() } } }),
  ])
  const docs = ai.docs as any[]
  return NextResponse.json({
    ok: true, tenant: tenant.slug, version: process.env.APP_VERSION || null,
    pages: pages.totalDocs, posts: posts.totalDocs, staff: staff.totalDocs, mediaFiles: media.totalDocs, mediaBytes: await mediaBytes(p, true),
    aiRequests: docs.length, aiCostUsd: Number(docs.reduce((n, d) => n + (Number(d.costUsd) || 0), 0).toFixed(4)),
    aiTokens: docs.reduce((n, d) => n + (Number(d.inputTokens) || 0) + (Number(d.outputTokens) || 0), 0),
  }, { headers: { 'cache-control': 'no-store' } })
}
