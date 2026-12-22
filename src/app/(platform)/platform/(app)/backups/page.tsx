import { when } from '@/components/platform/Status'
import { requireSuper } from '@/platform/auth'
import { listBackups } from '@/platform/ops'
import { restoreBackupAction } from '../../actions'

export default async function Backups({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const me = await requireSuper(); const sp = await searchParams; const rows = await listBackups()
  return (
    <>
      {sp.error && <div className="d-msg err">{sp.error}</div>}
      <div className="d-h1"><h1>Backups</h1><span className="sub">Each client&rsquo;s database and media are backed up nightly (and before every upgrade). Restoring always creates a NEW client, so nothing live is overwritten. Copies are kept in <code>{process.env.PLATFORM_BACKUP_DIR || '.platform/backups'}</code>{process.env.PLATFORM_BACKUP_MC_TARGET ? ' and mirrored off-site.' : '. Set PLATFORM_BACKUP_MC_TARGET to mirror them off-site.'}</span></div>
      <table className="d-tbl"><thead><tr><th>When</th><th>Client</th><th>Reason</th><th>Size</th><th>Restore as a new client</th></tr></thead><tbody>
        {rows.map((b: any) => (
          <tr key={b.id}><td>{when(b.created_at)}</td><td>{b.name}<br /><small>{b.slug}</small></td><td>{b.reason}</td><td>{(b.size_bytes / 1048576).toFixed(1)} MB</td>
            <td>{me.role !== 'billing' && <form action={restoreBackupAction} className="p-row"><input type="hidden" name="backup" value={b.id} /><input className="d-in" name="slug" placeholder="new-address" required pattern="[a-z][a-z0-9-]{1,28}[a-z0-9]" style={{ width: 170 }} /><button className="d-btn">Restore</button></form>}</td></tr>))}
      </tbody></table>
      {rows.length === 0 && <div className="d-card d-empty">No backups yet. Open a client and press “Back up now”.</div>}
    </>
  )
}
