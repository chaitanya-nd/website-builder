import config from '@payload-config'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import { ConfigError, mergeProviders, PROVIDER_KINDS, publicProviders } from '@/lib/ai/providers'

export const dynamic = 'force-dynamic'

async function admin(req: Request) {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: req.headers })
  return { payload, ok: (user as any)?.role === 'admin' }
}
const view = (s: any) => ({ defaultProvider: s?.defaultProvider || '', providers: publicProviders(Array.isArray(s?.providers) ? s.providers : []) })

/** Providers for Settings → AI assistant (administrators only). API keys are never returned, only a hint. */
export async function GET(req: Request) {
  const { payload, ok } = await admin(req)
  if (!ok) return NextResponse.json({ error: 'Administrators only.' }, { status: 403 })
  const s = await payload.findGlobal({ slug: 'ai-settings' as any, depth: 0, overrideAccess: true }).catch(() => ({}))
  return NextResponse.json({ ...view(s), kinds: PROVIDER_KINDS })
}

export async function PUT(req: Request) {
  const { payload, ok } = await admin(req)
  if (!ok) return NextResponse.json({ error: 'Administrators only.' }, { status: 403 })
  const body: any = await req.json().catch(() => ({}))
  const cur: any = await payload.findGlobal({ slug: 'ai-settings' as any, depth: 0, overrideAccess: true }).catch(() => ({}))
  try {
    const providers = mergeProviders(Array.isArray(cur?.providers) ? cur.providers : [], body.providers)
    // "defaultProvider" may name a provider that was just added (its id is only known after merge): match by position.
    const idx = Array.isArray(body.providers) ? body.providers.findIndex((p: any) => p?.id === body.defaultProvider) : -1
    const defaultProvider = providers[idx]?.id ?? providers[0]?.id ?? ''
    const saved: any = await payload.updateGlobal({ slug: 'ai-settings' as any, data: { providers, defaultProvider } as any, overrideAccess: true })
    return NextResponse.json({ ...view({ ...saved, providers, defaultProvider }), kinds: PROVIDER_KINDS })
  } catch (e) {
    if (e instanceof ConfigError) return NextResponse.json({ error: e.message }, { status: e.status })
    console.error('[ai/settings]', e)
    return NextResponse.json({ error: 'Could not save the AI settings.' }, { status: 500 })
  }
}
