import Link from 'next/link'
import { AutoRefresh } from '@/components/platform/Bits'
import { Status, when } from '@/components/platform/Status'
import { q } from '@/platform/db'
import { reconcile, usageSweep } from '@/platform/provisioner'
import { listTenants } from '@/platform/tenants'

export default async function Overview({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const sp = await searchParams
  const tenants = await listTenants(); await reconcile(tenants); void usageSweep(tenants)
  const n = (s: string) => tenants.filter((t) => t.status === s).length
  const audit = await q<any>('select * from audit_events order by id desc limit 8')
  const byPlan = await q<any>('select p.name, count(t.id)::int as n from plans p left join tenants t on t.plan_id=p.id and t.status<>\'archived\' group by p.id order by p.sort')
  const mrr = await q<any>("select coalesce(sum(p.price_month),0)::int as v from tenants t join plans p on p.id=t.plan_id where t.status in ('active','suspended')")
  const kpi = [
    ['Clients', tenants.filter((t) => t.status !== 'archived').length, 'All non-archived'], ['Live', n('active'), 'Sites running'],
    ['Setting up', n('provisioning'), 'Being created'], ['Need attention', n('failed') + n('suspended'), 'Failed or suspended'], ['Monthly recurring', `$${mrr[0].v}`, 'From plan prices'],
  ]
  return (
    <>
      <AutoRefresh on={n('provisioning') > 0} />
      {sp.error && <div className="d-msg err">{sp.error}</div>}
      <div className="d-h1"><h1>Platform overview</h1><span className="sub">Every client site, its status and what changed recently.</span></div>
      <div className="d-grid d-kpis">{kpi.map(([l, v, s]) => <div key={String(l)} className="d-kpi"><div><b>{v}</b><span>{l} · {s}</span></div></div>)}</div>
      <div className="p-grid2">
        <div className="d-card"><h3>Latest clients</h3>
          {tenants.length === 0 ? <div className="d-empty">No clients yet. <Link href="/platform/tenants/new">Create the first one →</Link></div> : (
            <table className="d-tbl"><thead><tr><th>Client</th><th>Status</th><th>Plan</th><th>Created</th></tr></thead><tbody>
              {tenants.slice(0, 8).map((t) => <tr key={t.id}><td><Link className="t" href={`/platform/tenants/${t.id}`}>{t.name}</Link><br /><small>{t.slug}</small></td><td><Status s={t.status} /></td><td>{t.plan_name || '—'}</td><td>{when(t.created_at)}</td></tr>)}
            </tbody></table>)}
        </div>
        <div style={{ display: 'grid', gap: 18 }}>
          <div className="d-card"><h3>Clients per plan</h3>
            {byPlan.map((p: any) => <div key={p.name} style={{ marginBottom: 12 }}><div className="p-row" style={{ justifyContent: 'space-between' }}><span>{p.name}</span><b>{p.n}</b></div><div className="p-meter"><i style={{ width: `${tenants.length ? (p.n / tenants.length) * 100 : 0}%` }} /></div></div>)}
          </div>
          <div className="d-card"><h3>Recent activity</h3>
            {audit.length === 0 ? <small>Nothing yet.</small> : <ul className="p-events">{audit.map((a: any) => <li key={a.id}><time>{when(a.created_at)}</time><span><b>{a.action}</b> {a.target} <small>· {a.actor_email}</small></span></li>)}</ul>}
            <p style={{ marginBottom: 0 }}><Link href="/platform/audit" className="p-url">Full audit log →</Link></p>
          </div>
        </div>
      </div>
    </>
  )
}
