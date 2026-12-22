import { platformEnabled, q1 } from '@/platform/db'

export const dynamic = 'force-dynamic'

/** Caddy on-demand TLS "ask" endpoint: 200 only for a host that belongs to a client that is not archived. */
export async function GET(req: Request) {
  if (!platformEnabled()) return new Response('no', { status: 404 })
  const host = (new URL(req.url).searchParams.get('domain') || '').toLowerCase().trim()
  const base = process.env.PLATFORM_BASE_DOMAIN
  if (!host || !/^[a-z0-9.-]+$/.test(host)) return new Response('no', { status: 404 })
  let slug: string | null = null
  if (base && host.endsWith('.' + base)) slug = host.slice(0, -(base.length + 1))
  const row = await q1('select 1 from tenants where status in (\'active\',\'provisioning\',\'suspended\') and (domain=$1 or ($2::text is not null and slug=$2))', [host, slug])
  return new Response(row ? 'ok' : 'no', { status: row ? 200 : 404 })
}
