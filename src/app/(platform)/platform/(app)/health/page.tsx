import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { AutoRefresh } from '@/components/platform/Bits'
import { Status, when } from '@/components/platform/Status'
import { requireSuper } from '@/platform/auth'
import { q } from '@/platform/db'

const exec = promisify(execFile)
export const dynamic = 'force-dynamic'

export default async function Health() {
  await requireSuper()
  const rows = await q<any>("select t.*, (select pg_database_size(t.db_name)) as db_bytes from tenants t where t.status<>'archived' order by t.id")
  let mem: Record<string, string> = {}
  try { const o = (await exec('docker', ['stats', '--no-stream', '--format', '{{.Name}}|{{.MemUsage}}|{{.CPUPerc}}'], { timeout: 20_000 })).stdout; for (const l of o.trim().split('\n')) { const [n, m, c] = l.split('|'); mem[n] = `${m?.split('/')[0].trim()} · ${c}` } } catch { /* docker not reachable */ }
  let disk = ''
  try { disk = (await exec('df', ['-h', '--output=size,used,avail,pcent', '.'])).stdout.trim().split('\n')[1].trim().replace(/\s+/g, ' · ') } catch { /* */ }
  return (
    <>
      <AutoRefresh on ms={15000} />
      <div className="d-h1"><h1>Health</h1><span className="sub">Live state of every site. The platform restarts a crashed site once by itself, and sends an alert to <code>PLATFORM_ALERT_WEBHOOK</code> if it cannot.</span></div>
      <div className="d-grid d-kpis"><div className="d-kpi"><div><b style={{ fontSize: 16 }}>{disk || 'n/a'}</b><span>Disk (size · used · free · %)</span></div></div>
        <div className="d-kpi"><div><b>{rows.filter((r: any) => r.status === 'active').length}/{rows.length}</b><span>Sites live</span></div></div></div>
      <table className="d-tbl"><thead><tr><th>Client</th><th>Status</th><th>Version</th><th>Memory · CPU</th><th>Database</th><th>Last backup</th></tr></thead><tbody>
        {rows.map((r: any) => {
          const old = !r.last_backup_at || Date.now() - new Date(r.last_backup_at).getTime() > 36 * 3600_000
          return <tr key={r.id}><td><a className="t" href={`/platform/tenants/${r.id}`}>{r.name}</a><br /><small>{r.slug}</small></td><td><Status s={r.status} /></td><td>{r.version || '—'}</td><td>{mem[`wb-site-${r.slug}`] || (r.driver === 'process' ? 'dev process' : '—')}</td><td>{r.db_bytes ? (r.db_bytes / 1048576).toFixed(1) + ' MB' : '—'}</td><td><span className={'d-badge ' + (old ? 'warn' : 'ok')}>{r.last_backup_at ? when(r.last_backup_at) : 'never'}</span></td></tr>
        })}
      </tbody></table>
    </>
  )
}
