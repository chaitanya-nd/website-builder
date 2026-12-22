import { platformEnabled, q } from '@/platform/db'

export const dynamic = 'force-dynamic'

/** Prometheus metrics. Needs `Authorization: Bearer $PLATFORM_METRICS_TOKEN`. */
export async function GET(req: Request) {
  const tok = process.env.PLATFORM_METRICS_TOKEN
  if (!platformEnabled() || !tok || req.headers.get('authorization') !== `Bearer ${tok}`) return new Response('no', { status: 404 })
  const by = await q<any>("select status, count(*)::int n from tenants group by status")
  const t = await q<any>("select slug, status, pg_database_size(db_name) as db, extract(epoch from now() - last_backup_at) as backup_age from tenants where status<>'archived' and db_name is not null")
  const u = await q<any>("select t.slug, u.pages, u.staff, u.media_bytes, u.ai_requests from tenants t join lateral (select * from usage_records where tenant_id=t.id order by day desc limit 1) u on true")
  const L: string[] = ['# TYPE wb_tenants gauge', ...by.map((r: any) => `wb_tenants{status="${r.status}"} ${r.n}`), '# TYPE wb_tenant_up gauge']
  for (const r of t) L.push(`wb_tenant_up{tenant="${r.slug}"} ${r.status === 'active' ? 1 : 0}`, `wb_tenant_db_bytes{tenant="${r.slug}"} ${r.db ?? 0}`, `wb_tenant_backup_age_seconds{tenant="${r.slug}"} ${Math.round(r.backup_age ?? -1)}`)
  for (const r of u) L.push(`wb_tenant_pages{tenant="${r.slug}"} ${r.pages}`, `wb_tenant_media_bytes{tenant="${r.slug}"} ${r.media_bytes}`, `wb_tenant_ai_requests{tenant="${r.slug}"} ${r.ai_requests}`)
  return new Response(L.join('\n') + '\n', { headers: { 'content-type': 'text/plain; version=0.0.4' } })
}
