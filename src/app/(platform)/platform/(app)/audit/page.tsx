import { when } from '@/components/platform/Status'
import { requireSuper } from '@/platform/auth'
import { q } from '@/platform/db'

export default async function Audit({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  await requireSuper(); const sp = await searchParams
  const rows = await q<any>('select * from audit_events where ($1::text is null or action ilike $1 or target ilike $1 or actor_email ilike $1) order by id desc limit 300', [sp.q ? `%${sp.q}%` : null])
  return (
    <>
      <div className="d-h1"><h1>Audit log</h1><span className="sub">Every superadmin action, who did it and when. Entries cannot be edited here.</span></div>
      <form className="d-toolbar"><input className="d-in" name="q" defaultValue={sp.q} placeholder="Filter by action, client or person…" style={{ minWidth: 300 }} /><button className="d-btn">Filter</button></form>
      <table className="d-tbl"><thead><tr><th>When</th><th>Who</th><th>Action</th><th>Target</th><th>Details</th></tr></thead><tbody>
        {rows.map((a: any) => <tr key={a.id}><td>{when(a.created_at)}</td><td>{a.actor_email || '—'}</td><td><b>{a.action}</b></td><td>{a.target}</td><td><code className="p-mono">{a.meta ? JSON.stringify(a.meta) : ''}</code></td></tr>)}
      </tbody></table>
      {rows.length === 0 && <div className="d-card d-empty">No matching entries.</div>}
    </>
  )
}
