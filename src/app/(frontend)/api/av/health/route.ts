import config from '@payload-config'
import { getPayload } from 'payload'

export const dynamic = 'force-dynamic'

/** Liveness + database check for the platform, the reverse proxy and monitoring. */
export async function GET() {
  try {
    const payload = await getPayload({ config })
    await payload.count({ collection: 'users', overrideAccess: true })
    return Response.json({ ok: true, tenant: process.env.TENANT_ID || null, version: process.env.APP_VERSION || null, idleSeconds: Math.round((Date.now() - ((globalThis as any).__wbLastHit || Date.now() - 1000)) / 1000) }, { headers: { 'cache-control': 'no-store' } })
  } catch {
    return Response.json({ ok: false }, { status: 503, headers: { 'cache-control': 'no-store' } })
  }
}
