import crypto from 'node:crypto'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { AiError } from '@/lib/ai/provider'
import { applySite, cleanBrief, proposeLogged } from '@/lib/ai/siteRun'
import { siteSecret, tenant } from '@/lib/tenant'

export const dynamic = 'force-dynamic'
export const maxDuration = 300

/** Called by the platform right after sign-up: build the first site from the brief and publish it. HMAC-signed (secret derived from PAYLOAD_SECRET). */
export async function POST(req: Request) {
  const [ts, sig] = String(req.headers.get('x-wb-sig') || '').split('.')
  const raw = await req.text()
  const want = crypto.createHmac('sha256', siteSecret('ops')).update(`${ts}.${raw}`).digest('hex')
  if (!ts || !sig || Math.abs(Date.now() / 1000 - Number(ts)) > 120 || sig.length !== want.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(want))) return new NextResponse(null, { status: 401 })
  const brief = cleanBrief(JSON.parse(raw || '{}').brief)
  if (!brief) return NextResponse.json({ error: 'No brief.' }, { status: 400 })
  const payload = await getPayload({ config })
  try {
    const proposal = await proposeLogged(payload, brief, { email: tenant.ownerEmail || 'signup' })
    const r = await applySite(payload, proposal, { publish: true })
    return NextResponse.json({ ok: true, ...r, warnings: proposal.warnings })
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'failed' }, { status: e instanceof AiError ? e.status : 500 })
  }
}
