'use server'
import { redirect } from 'next/navigation'
import { audit, q, q1 } from '@/platform/db'
import { hashPassword, tempPassword } from '@/platform/crypto'
import { clientIp, login, logout, requireSuper } from '@/platform/auth'
import { archiveTenant, clearOwnerPassword, createTenant, destroyTenant, resetOwnerPassword, restartTenant, resumeTenant, suspendTenant, provision } from '@/platform/provisioner'
import { domainError, emailOk, getTenant } from '@/platform/tenants'

const s = (f: FormData, k: string) => String(f.get(k) ?? '').trim()
const back = (id: number, msg?: string, err?: string): never => redirect(`/platform/tenants/${id}${msg ? `?msg=${encodeURIComponent(msg)}` : err ? `?error=${encodeURIComponent(err)}` : ''}`)

export async function loginAction(_: { error?: string } | undefined, f: FormData) {
  const err = await login(s(f, 'email'), String(f.get('password') ?? ''))
  if (err) return { error: err }
  redirect('/platform')
}
export async function logoutAction() { await logout(); redirect('/platform/login') }

export async function createTenantAction(_: { error?: string } | undefined, f: FormData) {
  const me = await requireSuper(['support'])
  const r = await createTenant({
    name: s(f, 'name'), slug: s(f, 'slug'), ownerEmail: s(f, 'ownerEmail'), ownerName: s(f, 'ownerName'), planId: Number(f.get('planId')) || null,
    domain: s(f, 'domain'), env: s(f, 'env') === 'production' ? 'production' : 'staging', notes: s(f, 'notes'),
  }, me)
  if ('error' in r) return { error: r.error }
  redirect(`/platform/tenants/${r.id}`)
}

export async function tenantAction(f: FormData) {
  const me = await requireSuper(['support']); const id = Number(f.get('id')); const op = s(f, 'op')
  const t = await getTenant(id); if (!t) redirect('/platform/tenants')
  let msg = 'Working on it — the status updates automatically.'
  try {
    if (op === 'suspend') { await suspendTenant(id, me); msg = 'Site suspended.' }
    else if (op === 'archive') { await archiveTenant(id, me); msg = 'Client archived.' }
    else if (op === 'resume' || op === 'restore') void resumeTenant(id, me)
    else if (op === 'restart') void restartTenant(id, me)
    else if (op === 'retry') { await audit(me, 'tenant.retry', t.slug); void provision(id) }
    else if (op === 'reset-owner') { await resetOwnerPassword(id, me); msg = 'A new one-time password was created for the owner.' }
    else if (op === 'ack-password') { await clearOwnerPassword(id); msg = 'Password hidden. Share it with the owner securely.' }
  } catch (e: any) { return back(id, undefined, String(e?.message || e).slice(0, 300)) }
  back(id, msg)
}

export async function destroyAction(f: FormData) {
  const me = await requireSuper([]); const id = Number(f.get('id')); const t = await getTenant(id)
  if (!t) redirect('/platform/tenants')
  if (s(f, 'confirm') !== t.slug) return back(id, undefined, 'Type the client address exactly to confirm.')
  const e = await destroyTenant(id, me)
  if (e) return back(id, undefined, e)
  redirect('/platform/tenants?msg=' + encodeURIComponent(`${t.name} was deleted permanently.`))
}

export async function updateTenantAction(f: FormData) {
  const me = await requireSuper(['support']); const id = Number(f.get('id')); const t = await getTenant(id)
  if (!t) redirect('/platform/tenants')
  const domain = s(f, 'domain').toLowerCase()
  if (domain && domainError(domain)) return back(id, undefined, domainError(domain)!)
  if (domain && (await q1('select 1 from tenants where domain=$1 and id<>$2', [domain, id]))) return back(id, undefined, 'That domain is used by another client.')
  if (!emailOk(s(f, 'ownerEmail'))) return back(id, undefined, 'Enter a valid owner email.')
  await q('update tenants set name=$2, plan_id=$3, notes=$4, domain=$5, env=$6, owner_name=$7, owner_email=$8, updated_at=now() where id=$1',
    [id, s(f, 'name') || t.name, Number(f.get('planId')) || null, s(f, 'notes'), domain || null, s(f, 'env') === 'production' ? 'production' : 'staging', s(f, 'ownerName'), s(f, 'ownerEmail').toLowerCase()])
  await audit(me, 'tenant.update', t.slug, { domain, plan: f.get('planId') })
  const changed = (Number(f.get('planId')) || null) !== t.plan_id || domain !== (t.domain ?? '') || s(f, 'env') !== t.env || s(f, 'name') !== t.name
  if (changed && t.status === 'active') { void restartTenant(id, me); return back(id, 'Saved. Restarting the site to apply the new plan, domain or name…') }
  back(id, 'Saved.')
}

export async function savePlanAction(f: FormData) {
  const me = await requireSuper(['billing']); const id = Number(f.get('id'))
  const n = (k: string) => (s(f, k) === '' ? null : Number(s(f, k)))
  const vals = [s(f, 'name'), Number(s(f, 'price')) || 0, n('maxPages'), n('storage'), n('seats'), n('ai'), f.get('customDomain') === 'on', f.get('whiteLabel') === 'on']
  if (id) await q('update plans set name=$2, price_month=$3, max_pages=$4, storage_gb=$5, seats=$6, ai_credits=$7, custom_domain=$8, white_label=$9 where id=$1', [id, ...vals])
  else {
    const slug = s(f, 'name').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    if (!slug) redirect('/platform/plans?error=Enter+a+plan+name.')
    await q('insert into plans (slug, name, price_month, max_pages, storage_gb, seats, ai_credits, custom_domain, white_label, sort) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,(select coalesce(max(sort),0)+1 from plans)) on conflict (slug) do nothing', [slug, ...vals])
  }
  await audit(me, id ? 'plan.update' : 'plan.create', s(f, 'name'))
  redirect('/platform/plans?msg=Saved.')
}

export async function addStaffAction(f: FormData) {
  const me = await requireSuper([]); const email = s(f, 'email').toLowerCase()
  if (!emailOk(email)) redirect('/platform/team?error=Enter+a+valid+email.')
  if (await q1('select 1 from platform_users where email=$1', [email])) redirect('/platform/team?error=That+email+already+exists.')
  const pw = tempPassword(12); const role = ['owner', 'support', 'billing'].includes(s(f, 'role')) ? s(f, 'role') : 'support'
  await q('insert into platform_users (email, name, role, password_hash) values ($1,$2,$3,$4)', [email, s(f, 'name'), role, hashPassword(pw)])
  await audit(me, 'staff.create', email, { role })
  redirect(`/platform/team?msg=${encodeURIComponent(`Created ${email}. One-time password: ${pw}`)}`)
}
export async function staffAction(f: FormData) {
  const me = await requireSuper([]); const id = Number(f.get('id')); const op = s(f, 'op')
  const u = await q1<any>('select * from platform_users where id=$1', [id]); if (!u) redirect('/platform/team')
  if (u.id === me.id && op === 'toggle') redirect('/platform/team?error=You+cannot+disable+your+own+account.')
  if (op === 'toggle') { await q('update platform_users set active=not active where id=$1', [id]); await q('delete from platform_sessions where user_id=$1', [id]); await audit(me, u.active ? 'staff.disable' : 'staff.enable', u.email) }
  if (op === 'reset') { const pw = tempPassword(12); await q('update platform_users set password_hash=$2, failed_logins=0, locked_until=null where id=$1', [id, hashPassword(pw)]); await q('delete from platform_sessions where user_id=$1', [id]); await audit(me, 'staff.reset-password', u.email); redirect(`/platform/team?msg=${encodeURIComponent(`New one-time password for ${u.email}: ${pw}`)}`) }
  redirect('/platform/team?msg=Updated.')
}
export async function changeOwnPasswordAction(f: FormData) {
  const me = await requireSuper(); const pw = String(f.get('password') ?? '')
  if (pw.length < 12) redirect('/platform/team?error=Use+at+least+12+characters.')
  await q('update platform_users set password_hash=$2 where id=$1', [me.id, hashPassword(pw)])
  await q('delete from platform_sessions where user_id=$1', [me.id]); await audit(me, 'staff.change-password', me.email)
  redirect('/platform/login')
}
void clientIp

/* ---------- operations: backups, staging, rollouts, sleep ---------- */
import { backupTenant, cloneTenant, promoteStaging } from '@/platform/ops'
import { sleepTenant, startRollout } from '@/platform/provisioner'

export async function opsAction(f: FormData) {
  const me = await requireSuper(['support']); const id = Number(f.get('id')); const op = s(f, 'op'); const t = await getTenant(id)
  if (!t) redirect('/platform/tenants')
  let msg = 'Done.'
  try {
    if (op === 'backup') { await backupTenant(id, 'manual', me); msg = 'Backup created.' }
    else if (op === 'staging') { const r = await cloneTenant(id, 'staging', me); if ('error' in r) return back(id, undefined, r.error); redirect(`/platform/tenants/${r.id}?msg=${encodeURIComponent('Staging copy is being created.')}`) }
    else if (op === 'promote') { await promoteStaging(id, me); msg = 'Staging content is now live on the main site.' }
    else if (op === 'sleep') { await sleepTenant(id, me); msg = 'Site put to sleep.' }
    else if (op === 'canary') { await q('update tenants set canary=not canary where id=$1', [id]); msg = 'Canary setting changed.' }
    else if (op === 'sleep-after') { const h = Number(f.get('hours')) || null; await q('update tenants set sleep_after_hours=$2 where id=$1', [id, h]); msg = h ? `Will sleep after ${h} h without visitors.` : 'Auto-sleep is off.' }
  } catch (e: any) { if (String(e?.digest || '').startsWith('NEXT_REDIRECT')) throw e; return back(id, undefined, String(e?.message || e).slice(0, 300)) }
  back(id, msg)
}
export async function restoreBackupAction(f: FormData) {
  const me = await requireSuper(['support']); const bid = Number(f.get('backup')); const slug = s(f, 'slug').toLowerCase()
  const b = await q1<any>('select b.*, t.name, t.owner_email, t.owner_name, t.plan_id from backups b join tenants t on t.id=b.tenant_id where b.id=$1', [bid])
  if (!b) redirect('/platform/backups?error=Backup+not+found.')
  const { createTenant: ct } = await import('@/platform/provisioner')
  const r = await ct({ name: `${b.name} (restored)`, slug, ownerEmail: b.owner_email, ownerName: b.owner_name, planId: b.plan_id, domain: '', env: 'staging', notes: `Restored from backup #${bid}`, restoreFile: `${b.file}${b.media_file ? '|' + b.media_file : ''}` }, me)
  if ('error' in r) redirect('/platform/backups?error=' + encodeURIComponent(r.error))
  redirect(`/platform/tenants/${r.id}`)
}
export async function startRolloutAction(f: FormData) {
  const me = await requireSuper(['support']); const r = await startRollout(s(f, 'version'), Number(f.get('batch')) || 10, me)
  if ('error' in r) redirect('/platform/rollout?error=' + encodeURIComponent(r.error))
  redirect('/platform/rollout?msg=Rollout+started.')
}
