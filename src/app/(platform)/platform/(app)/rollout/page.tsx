import { when } from '@/components/platform/Status'
import { AutoRefresh } from '@/components/platform/Bits'
import { requireSuper } from '@/platform/auth'
import { q } from '@/platform/db'
import { startRolloutAction } from '../../actions'

export default async function Rollout({ searchParams }: { searchParams: Promise<{ msg?: string; error?: string }> }) {
  const me = await requireSuper(); const sp = await searchParams
  const runs = await q<any>('select * from rollouts order by id desc limit 20')
  const versions = await q<any>("select coalesce(version,'dev') v, count(*)::int n from tenants where status<>'archived' group by 1 order by 2 desc")
  return (
    <>
      <AutoRefresh on={runs.some((r: any) => r.status === 'running')} />
      {sp.msg && <div className="d-msg">{sp.msg}</div>}{sp.error && <div className="d-msg err">{sp.error}</div>}
      <div className="d-h1"><h1>Upgrades</h1><span className="sub">Roll a new version out safely: canary clients first, then batches. Every client is backed up before it is upgraded; if one fails its health check it is rolled back automatically and the rollout stops.</span></div>
      <div className="p-grid2">
        <div className="d-card"><h3>Versions in use</h3>{versions.map((v: any) => <div key={v.v} className="p-row" style={{ justifyContent: 'space-between' }}><span>{v.v}</span><b>{v.n} clients</b></div>)}</div>
        {me.role !== 'billing' && <form action={startRolloutAction} className="d-card p-form"><h3>Roll out a version</h3>
          <label>Version / image tag<input className="d-in" name="version" required placeholder="2026.12.2" /></label>
          <small>Build and tag it first: <code>docker build -t website-builder:&lt;version&gt; .</code> Clients marked as canary go first.</small>
          <label>Batch size<input className="d-in" type="number" name="batch" defaultValue={10} min={1} max={50} /></label>
          <div className="p-actions"><button className="d-btn pri">Start rollout</button></div></form>}
      </div>
      <h3 style={{ margin: '26px 0 12px' }}>History</h3>
      <table className="d-tbl"><thead><tr><th>Version</th><th>Status</th><th>Started</th><th>By</th><th>Result</th></tr></thead><tbody>
        {runs.map((r: any) => <tr key={r.id}><td><b>{r.version}</b></td><td><span className={'d-badge ' + (r.status === 'done' ? 'ok' : r.status === 'running' ? 'info' : 'err')}>{r.status}</span></td><td>{when(r.started_at)}</td><td>{r.started_by}</td>
          <td>{(r.results as any[]).map((x) => <span key={x.slug} className={'d-badge ' + (x.ok ? 'ok' : 'err')} title={x.error || ''} style={{ marginRight: 6 }}>{x.slug}{x.rolledBack ? ' ↩' : ''}</span>)}</td></tr>)}
      </tbody></table>
    </>
  )
}
