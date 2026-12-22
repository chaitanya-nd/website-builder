import Link from 'next/link'
import { AutoRefresh } from '@/components/platform/Bits'
import { Status, when } from '@/components/platform/Status'
import { reconcile } from '@/platform/provisioner'
import { listTenants } from '@/platform/tenants'

export default async function Tenants({ searchParams }: { searchParams: Promise<{ q?: string; status?: string; msg?: string }> }) {
  const sp = await searchParams
  const all = await listTenants(); await reconcile(all)
  const term = (sp.q || '').toLowerCase()
  const list = all.filter((t) => (sp.status ? t.status === sp.status : t.status !== 'archived' || sp.status === 'archived') && (!term || `${t.name} ${t.slug} ${t.owner_email} ${t.domain || ''}`.toLowerCase().includes(term)))
  return (
    <>
      <AutoRefresh on={all.some((t) => t.status === 'provisioning')} />
      {sp.msg && <div className="d-msg">{sp.msg}</div>}
      <div className="d-h1"><h1>Clients</h1><span className="sub">{all.filter((t) => t.status !== 'archived').length} active clients — each has its own site, database and CMS.</span><span className="sp" /><Link className="d-btn pri" href="/platform/tenants/new">+ New client</Link></div>
      <form className="d-toolbar" method="get">
        <input className="d-in" name="q" defaultValue={sp.q} placeholder="Search name, address, owner or domain…" style={{ minWidth: 280 }} />
        <select className="d-in" name="status" defaultValue={sp.status || ''}><option value="">All (not archived)</option>{['active', 'provisioning', 'suspended', 'failed', 'archived'].map((s) => <option key={s} value={s}>{s}</option>)}</select>
        <button className="d-btn">Filter</button>
      </form>
      {list.length === 0 ? <div className="d-card d-empty">No clients match. <Link href="/platform/tenants/new">Create one →</Link></div> : (
        <table className="d-tbl"><thead><tr><th>Client</th><th>Status</th><th>Plan</th><th>Owner</th><th>Address</th><th>Created</th><th /></tr></thead><tbody>
          {list.map((t) => (
            <tr key={t.id}>
              <td><Link className="t" href={`/platform/tenants/${t.id}`}>{t.name}</Link><br /><small>{t.slug}</small></td>
              <td><Status s={t.status} /></td><td>{t.plan_name || '—'}</td><td>{t.owner_email}</td>
              <td>{t.site_url ? <a className="p-url" href={t.site_url} target="_blank" rel="noreferrer">{t.domain || t.site_url.replace(/^https?:\/\//, '')}</a> : '—'}</td>
              <td>{when(t.created_at)}</td>
              <td>{t.status === 'active' && t.site_url && <a className="d-btn" href={`${t.site_url}/admin`} target="_blank" rel="noreferrer">Open CMS ↗</a>}</td>
            </tr>))}
        </tbody></table>)}
    </>
  )
}
