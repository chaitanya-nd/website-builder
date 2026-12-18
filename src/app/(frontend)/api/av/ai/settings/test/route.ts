import config from '@payload-config'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import { AiError, generate } from '@/lib/ai/provider'
import { ConfigError, providerProblem } from '@/lib/ai/providers'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

/** Sends one tiny request to a saved provider so an admin can check the key and model work. */
export async function POST(req: Request) {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: req.headers })
  if ((user as any)?.role !== 'admin') return NextResponse.json({ error: 'Administrators only.' }, { status: 403 })
  const { id } = (await req.json().catch(() => ({}))) as { id?: string }
  const s: any = await payload.findGlobal({ slug: 'ai-settings' as any, depth: 0, overrideAccess: true }).catch(() => ({}))
  const p = (Array.isArray(s?.providers) ? s.providers : []).find((x: any) => x.id === id)
  if (!p) return NextResponse.json({ error: 'Save the provider first, then test it.' }, { status: 404 })
  const problem = providerProblem(p)
  if (problem) return NextResponse.json({ error: problem }, { status: 400 })
  const t0 = Date.now()
  try {
    const g = await generate(p, 'Reply with a JSON object only: {"message":"ok"}', [{ role: 'user', content: 'Say ok.' }])
    return NextResponse.json({ ok: true, model: g.model, ms: Date.now() - t0, message: g.text.replace(/\s+/g, ' ').slice(0, 80) })
  } catch (e) {
    if (e instanceof AiError || e instanceof ConfigError) return NextResponse.json({ error: e.message }, { status: e.status })
    return NextResponse.json({ error: 'Could not reach the provider.' }, { status: 502 })
  }
}
