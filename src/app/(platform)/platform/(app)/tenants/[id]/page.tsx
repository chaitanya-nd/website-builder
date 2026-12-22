import Link from 'next/link'
import { notFound } from 'next/navigation'
import { AutoRefresh, Confirm, Copy } from '@/components/platform/Bits'
import { Status, when } from '@/components/platform/Status'
import { destroyAction, opsAction, tenantAction, updateTenantAction } from '../../../actions'
import { requireSuper } from '@/platform/auth'
import { fetchUsage, reconcile, revealOwnerPassword, siteLogs, usageSweep } from '@/platform/provisioner'
import { getTenant, listPlans, tenantEvents } from '@/platform/tenants'

export default async function TenantPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ msg?: string; error?: string }> }) {
  const me = await requireSuper(); const { id } = await params; const sp = await searchParams
  const t = await getTenant(Number(id)); if (!t) notFound()
  await reconcile([t])
  const [events, plans, logs, usage] = await Promise.all([tenantEvents(t.id), listPlans(), siteLogs(t), fetchUsage(t)])
  void usageSweep([t], true)
  const plan = plans.find((p) => p.id === t.plan_id)
  const pw = revealOwnerPassword(t)
  const canOps = me.role !== 'billing'; const live = t.status === 'active'
  const Op = ({ op, children, cls = 'd-btn', confirm }: { op: string; children: React.ReactNode; cls?: string; confirm?: string }) => (
    <form action={tenantAction}><input type="hidden" name="id" value={t.id} /><input type="hidden" name="op" value={op} />{confirm ? <Confirm message={confirm} className={cls}>{children}</Confirm> : <button className={cls}>{children}</button>}</form>)
  return (
    <>
      <AutoRefresh on={t.status === 'provisioning'} />
      {sp.msg && <div className="d-msg">{sp.msg}</div>}{sp.error && <div className="d-msg err">{sp.error}</div>}
      <div className="d-h1">
        <div><div className="d-crumb"><Link href="/platform/tenants">Clients</Link> / {t.slug}</div><h1>{t.name}</h1></div><Status s={t.status} /><span className="sp" />
        {live && t.site_url && <><a className="d-btn" href={t.site_url} target="_blank" rel="noreferrer">View site ↗</a><a className="d-btn" href={`${t.site_url}/admin`} target="_blank" rel="noreferrer">Open client CMS ↗</a>{me.role !== 'billing' && <a className="d-btn pri" href={`/platform/tenants/${t.id}/support`} target="_blank" rel="noreferrer">Open as support ↗</a>}</>}
      </div>
      {t.status === 'provisioning' && <div className="d-msg">Setting up this client — creating the database, preparing the CMS and starting the site. This page updates by itself (first start can take a minute or two).</div>}

      {pw && (
        <div className="d-card p-cred" style={{ marginBottom: 18 }}>
          <h3>Owner login — shown once</h3>
          <div>Send these to <b>{t.owner_email}</b> through a secure channel. They should change the password after signing in.</div>
          <div className="p-row"><span>CMS address: <a className="p-url" href={`${t.site_url}/admin`} target="_blank" rel="noreferrer">{t.site_url}/admin</a></span><Copy text={`${t.site_url}/admin`} label="Copy link" /></div>
          <div className="p-row"><span>Email: <b>{t.owner_email}</b></span></div>
          <div className="p-row"><span className="pw">{pw}</span><Copy text={pw} label="Copy password" /></div>
          {canOps && <form action={tenantAction}><input type="hidden" name="id" value={t.id} /><input type="hidden" name="op" value="ack-password" /><button className="d-btn">I&rsquo;ve shared it — hide the password</button></form>}
        </div>)}

      <div className="p-grid2">
        <div style={{ display: 'grid', gap: 18 }}>
          {t.external && <div className="d-card"><h3>Client #1: runs outside the platform</h3><p style={{ color: 'var(--d-dim)', margin: 0 }}>The platform monitors AI Vastra, shows its usage, backs up its database and signs you in with “Open as support”. It never starts, stops, upgrades or deletes it: you run it as the main app.</p></div>}
          {canOps && !t.external && (
            <div className="d-card"><h3>Actions</h3><div className="p-row">
              {live && <Op op="restart">Restart site</Op>}
              {live && <Op op="suspend" confirm={`Suspend ${t.name}? The site goes offline until you resume it.`}>Suspend</Op>}
              {(t.status === 'suspended' || t.status === 'failed') && <Op op="resume" cls="d-btn pri">{t.status === 'failed' ? 'Try to start again' : 'Resume site'}</Op>}
              {t.status === 'failed' && <Op op="retry">Re-run setup</Op>}
              {t.status === 'archived' && <Op op="restore" cls="d-btn pri">Restore client</Op>}
              {live && <Op op="reset-owner" confirm="Create a new one-time password for the owner? The old one stops working.">Reset owner password</Op>}
              {t.status !== 'archived' && t.status !== 'provisioning' && <Op op="archive" confirm={`Archive ${t.name}? The site stops; data is kept for 30 days.`} cls="d-btn bad">Archive</Op>}
            </div></div>)}
          {canOps && ['active', 'sleeping', 'suspended'].includes(t.status) && (
            <div className="d-card"><h3>Safety &amp; environments</h3>
              <div className="p-row">
                {[['backup', 'Back up now'], ...(live && !t.external ? [['staging', 'Create staging copy'], ['sleep', 'Put to sleep'], ['canary', t.canary ? 'Remove canary flag' : 'Mark as canary']] : []), ...(t.parent_id ? [['promote', 'Publish this copy to the main site']] : [])].map(([op, label]) => (
                  <form key={op} action={opsAction}><input type="hidden" name="id" value={t.id} /><input type="hidden" name="op" value={op} />{op === 'promote' ? <Confirm message="Replace the main site's content with this copy? The main site is backed up first." className="d-btn bad">{label}</Confirm> : <button className="d-btn">{label}</button>}</form>))}
              </div>
              <form action={opsAction} className="p-row" style={{ marginTop: 12 }}><input type="hidden" name="id" value={t.id} /><input type="hidden" name="op" value="sleep-after" />Sleep after <input className="d-in" name="hours" type="number" min="0" defaultValue={t.sleep_after_hours ?? ''} placeholder="off" style={{ width: 90 }} /> hours without visitors <button className="d-btn">Save</button></form>
              <small>Last backup: {t.last_backup_at ? when(t.last_backup_at) : 'never'} · A sleeping site wakes on the next visit.</small>
            </div>)}
          <form action={updateTenantAction} className="d-card p-form"><h3>Client details</h3><input type="hidden" name="id" value={t.id} />
            <div className="p-two"><label>Name<input className="d-in" name="name" defaultValue={t.name} /></label><label>Plan<select className="d-in" name="planId" defaultValue={t.plan_id ?? ''}>{plans.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label></div>
            <div className="p-two"><label>Owner name<input className="d-in" name="ownerName" defaultValue={t.owner_name} /></label><label>Owner email<input className="d-in" name="ownerEmail" defaultValue={t.owner_email} /></label></div>
            <div className="p-two"><label>Custom domain<input className="d-in" name="domain" defaultValue={t.domain ?? ''} placeholder="www.client.com" /></label><label>Environment<select className="d-in" name="env" defaultValue={t.env}><option value="staging">Staging (noindex)</option><option value="production">Production</option></select></label></div>
            <label>Internal notes<textarea className="d-in" name="notes" rows={3} defaultValue={t.notes} style={{ height: 'auto', padding: 10 }} /></label>
            {canOps && <div className="p-actions"><button className="d-btn pri">Save changes</button></div>}
          </form>
          <details className="d-card"><summary style={{ cursor: 'pointer', fontWeight: 700 }}>Site log (last lines)</summary><pre className="p-log">{logs || 'No log output yet.'}</pre></details>
          {me.role === 'owner' && !t.external && ['archived', 'failed', 'suspended'].includes(t.status) && (
            <form action={destroyAction} className="d-card p-danger"><h3>Delete permanently</h3><p>Removes the site, its database and its files. This cannot be undone. Type <b>{t.slug}</b> to confirm.</p>
              <input type="hidden" name="id" value={t.id} /><div className="p-row"><input className="d-in" name="confirm" placeholder={t.slug} autoComplete="off" /><Confirm message="Delete this client and all of its data forever?" className="d-btn bad">Delete forever</Confirm></div></form>)}
        </div>
        <div style={{ display: 'grid', gap: 18 }}>
          <div className="d-card"><h3>Details</h3><dl className="p-kv">
            <dt>Address</dt><dd>{t.site_url ? <a className="p-url" href={t.site_url} target="_blank" rel="noreferrer">{t.site_url}</a> : '—'}</dd>
            <dt>Plan</dt><dd>{t.plan_name || '—'}</dd><dt>Owner</dt><dd>{t.owner_email}</dd><dt>Environment</dt><dd>{t.env}</dd>
            <dt>Database</dt><dd><code>{t.db_name}</code></dd><dt>Runs as</dt><dd>{t.driver}{t.container ? ` · ${t.container}` : t.pid ? ` · pid ${t.pid}` : ''}{t.port ? ` · :${t.port}` : ''}</dd>
            <dt>Version</dt><dd>{t.version || '—'}</dd><dt>Created</dt><dd>{when(t.created_at)}</dd>{t.delete_after && <><dt>Deletable after</dt><dd>{when(t.delete_after)}</dd></>}
          </dl></div>
          {usage && plan && (
            <div className="d-card"><h3>Usage vs plan</h3>
              {([['Pages & posts', (usage.pages || 0) + (usage.posts || 0), plan.max_pages, ''], ['Team members', usage.staff || 0, plan.seats, ''], ['Media', Math.round((usage.mediaBytes || 0) / 1048576), plan.storage_gb != null ? plan.storage_gb * 1024 : null, ' MB'], ['AI requests (month)', usage.aiRequests || 0, plan.ai_credits, '']] as [string, number, number | null, string][]).map(([l, u, m, unit]) => (
                <div key={l} style={{ marginBottom: 12 }}><div className="p-row" style={{ justifyContent: 'space-between' }}><span>{l}</span><b>{u.toLocaleString()}{unit} / {m == null ? '∞' : m.toLocaleString() + unit}</b></div><div className="p-meter"><i style={{ width: `${m ? Math.min(100, (u / m) * 100) : 3}%` }} /></div></div>))}
              <small>AI cost this month: ${Number(usage.aiCostUsd || 0).toFixed(2)} · version {usage.version || '—'}</small>
            </div>)}
          <div className="d-card"><h3>Activity</h3><ul className="p-events">{events.map((e) => <li key={e.id} className={e.level}><time>{when(e.created_at)}</time><span>{e.message}</span></li>)}</ul></div>
        </div>
      </div>
    </>
  )
}
