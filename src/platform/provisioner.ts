import crypto from 'node:crypto'
import net from 'node:net'
import pg from 'pg'
import { deriveSecret, signToken } from '../lib/tenantSecret'
import { decrypt, encrypt, randomSecret, tempPassword } from './crypto'
import { audit, q, q1 } from './db'
import { backupTenant, restoreDump, restoreMedia } from './ops'
import { createBucket, removeBucket, s3Configured, type S3Creds } from './storage'
import { caddySync, dockerDriver } from './drivers/docker'
import { processDriver } from './drivers/process'
import type { Driver } from './drivers/types'
import { domainError, emailOk, getTenant, logEvent, publicUrl, slugError, type Plan, type Tenant } from './tenants'

type Actor = { id: number; email: string }
const OUTSIDE = 'This site runs outside the platform. Start, stop and deploy it the way you run the main app; the platform only watches it, backs it up and signs you in.'
const externalDriver: Driver = {
  name: 'process',
  async init() { throw new Error(OUTSIDE) }, async start() { throw new Error(OUTSIDE) }, async stop() { throw new Error(OUTSIDE) }, async remove() { throw new Error(OUTSIDE) },
  async running(t) { try { return (await fetch(`http://127.0.0.1:${t.port}/api/av/health`, { signal: AbortSignal.timeout(5000), cache: 'no-store' })).ok } catch { return false } },
  async logs() { return OUTSIDE },
}
const driverFor = (name: string, t?: { external?: boolean }): Driver => (t?.external ? externalDriver : name === 'docker' ? dockerDriver : processDriver)
const guardExternal = (t: { external?: boolean } | null | undefined) => { if (t?.external) throw new Error(OUTSIDE) }
export const defaultDriver = () => (process.env.PLATFORM_DRIVER === 'docker' ? 'docker' : 'process')

const ident = (s: string) => { if (!/^[a-z0-9_]+$/.test(s)) throw new Error('bad identifier'); return `"${s}"` }
const dbNames = (slug: string) => { const b = 't_' + slug.replace(/-/g, '_'); return { db: b, user: b } }

async function adminClient() {
  const c = new pg.Client({ connectionString: process.env.PLATFORM_PG_ADMIN_URL })
  await c.connect(); return c
}
function tenantDbUrl(user: string, pw: string, db: string) {
  const a = new URL(process.env.PLATFORM_PG_ADMIN_URL!)
  const host = process.env.PLATFORM_TENANT_DB_HOST || a.hostname, port = process.env.PLATFORM_TENANT_DB_PORT || a.port || '5432'
  return `postgres://${user}:${pw}@${host}:${port}/${db}`
}

const planOf = async (t: Tenant) => (t.plan_id ? ((await q1<Plan>('select * from plans where id=$1', [t.plan_id])) ?? null) : null)
type Secrets = { dbPassword: string; payloadSecret: string; revalidateSecret: string; s3?: S3Creds }
export const secretsOf = (t: Tenant): Secrets => JSON.parse(decrypt(t.secrets_enc!))

function tenantEnv(t: Tenant, s: Secrets, extra: Record<string, string> = {}, plan?: Plan | null): Record<string, string> {
  const docker = t.driver === 'docker'
  const { db, user } = dbNames(t.slug)
  const url = t.site_url || publicUrl(t)
  const env: Record<string, string> = {
    ...(docker ? {} : { PATH: process.env.PATH || '', HOME: process.env.HOME || '/root', LANG: process.env.LANG || 'C.UTF-8' }),
    // The control plane is invisible to client sites and none of its credentials are passed on.
    APP_MODE: 'site', PLATFORM_ENABLED: 'false', PLATFORM_DATABASE_URL: '', PLATFORM_PG_ADMIN_URL: '', PLATFORM_SECRET: '', PLATFORM_ADMIN_EMAIL: '', PLATFORM_ADMIN_PASSWORD: '',
    DATABASE_URL: tenantDbUrl(user, s.dbPassword, db), PAYLOAD_SECRET: s.payloadSecret, REVALIDATE_SECRET: s.revalidateSecret,
    NEXT_PUBLIC_SITE_URL: url, SITE_URL: url, SITE_ENV: t.env, INDEXABLE_HOSTS: t.env === 'production' && t.domain ? `${t.domain}` : '',
    TENANT_THEME: 'starter', TENANT_ID: String(t.id), TENANT_SLUG: t.slug, TENANT_NAME: t.name, TENANT_OWNER_EMAIL: t.owner_email,
    PORT: docker ? '3100' : String(t.port), HOSTNAME: docker ? '0.0.0.0' : '127.0.0.1',
    ...(s.s3 ? { STORAGE_DRIVER: 's3', S3_BUCKET: s.s3.bucket, S3_ACCESS_KEY: s.s3.accessKey, S3_SECRET_KEY: s.s3.secretKey, S3_ENDPOINT: docker && process.env.PLATFORM_S3_ENDPOINT_INTERNAL ? process.env.PLATFORM_S3_ENDPOINT_INTERNAL : process.env.PLATFORM_S3_ENDPOINT! } : { STORAGE_DRIVER: 'local' }),
    MEDIA_DIR: docker ? '/app/media' : `.platform/tenants/${t.slug}/media`,
    JOBS_AUTORUN: 'true', AI_ENABLED: 'true', ALLOW_OUTBOUND: 'false', TEST_MAIL_TO: '', EMAIL_FROM: `no-reply@${t.domain || 'example.com'}`,
    APP_VERSION: t.version || '',
    ...(plan ? { TENANT_PLAN: plan.name, ...(plan.max_pages != null && { TENANT_MAX_PAGES: String(plan.max_pages) }), ...(plan.seats != null && { TENANT_MAX_SEATS: String(plan.seats) }), ...(plan.storage_gb != null && { TENANT_STORAGE_GB: String(plan.storage_gb) }), ...(plan.ai_credits != null && { TENANT_AI_CREDITS: String(plan.ai_credits) }), TENANT_CUSTOM_DOMAIN: String(plan.custom_domain) } : {}),
    ...(process.env.PLATFORM_AI_KIND ? { AI_PLATFORM_KIND: process.env.PLATFORM_AI_KIND, AI_PLATFORM_MODEL: process.env.PLATFORM_AI_MODEL || '', AI_PLATFORM_BASE_URL: process.env.PLATFORM_AI_BASE_URL || '', AI_PLATFORM_KEY: process.env.PLATFORM_AI_KEY || '' } : {}),
    ...(process.env.PLATFORM_SMTP_HOST ? { SMTP_HOST: process.env.PLATFORM_SMTP_HOST, SMTP_PORT: process.env.PLATFORM_SMTP_PORT || '587', SMTP_SECURE: process.env.PLATFORM_SMTP_SECURE || 'false', SMTP_USER: process.env.PLATFORM_SMTP_USER || '', SMTP_PASS: process.env.PLATFORM_SMTP_PASS || '', EMAIL_FROM: process.env.PLATFORM_EMAIL_FROM || `no-reply@${t.domain || 'example.com'}` } : {}),
    ...(docker ? { NODE_ENV: 'production' } : { NEXT_DIST_DIR: `.next-tenants/${t.slug}` }),
    ...extra,
  }
  return env
}

async function freePort(): Promise<number> {
  const start = Number(process.env.PLATFORM_PORT_START || 3200)
  let p = Number((await q1<{ m: number }>('select coalesce(max(port), $1) + 1 as m from tenants', [start - 1]))!.m)
  for (; p < 65000; p++) {
    const ok = await new Promise<boolean>((res) => { const s = net.createServer(); s.once('error', () => res(false)); s.once('listening', () => s.close(() => res(true))); s.listen(p, '127.0.0.1') })
    if (ok) return p
  }
  throw new Error('no free port')
}

async function waitHealthy(t: Tenant, ms: number) {
  const end = Date.now() + ms
  while (Date.now() < end) {
    try {
      const r = await fetch(`http://127.0.0.1:${t.port}/api/av/health`, { signal: AbortSignal.timeout(20_000) })
      if (r.ok && (await r.json()).ok) return
    } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 2500))
  }
  throw new Error('the site did not become healthy in time (see site log)')
}

const hostsOf = (t: Tenant) => [t.domain, process.env.PLATFORM_BASE_DOMAIN ? `${t.slug}.${process.env.PLATFORM_BASE_DOMAIN}` : null].filter(Boolean) as string[]

export type NewTenant = { name: string; slug: string; ownerEmail: string; ownerName: string; planId: number | null; domain: string; env: 'staging' | 'production'; notes: string; restoreFile?: string | null; parentId?: number | null; ownerPassword?: string; source?: 'agency' | 'self' }

export async function createTenant(input: NewTenant, actor: Actor): Promise<{ id: number } | { error: string }> {
  const slug = input.slug.trim().toLowerCase(); const domain = input.domain.trim().toLowerCase()
  const err = !input.name.trim() ? 'Enter a client name.' : slugError(slug) || (!emailOk(input.ownerEmail) ? 'Enter a valid owner email.' : null) || (domain ? domainError(domain) : null)
  if (err) return { error: err }
  if (await q1('select 1 from tenants where slug=$1', [slug])) return { error: `The address "${slug}" is already taken.` }
  if (domain && (await q1('select 1 from tenants where domain=$1', [domain]))) return { error: 'That domain is already used by another client.' }
  const { db, user } = dbNames(slug)
  const secrets: Secrets = { dbPassword: randomSecret(16), payloadSecret: randomSecret(32), revalidateSecret: randomSecret(16) }
  const pw = input.ownerPassword || tempPassword()
  const port = await freePort()
  const t = await q1<{ id: number }>(
    `insert into tenants (slug, name, plan_id, owner_email, owner_name, domain, driver, port, db_name, db_user, secrets_enc, owner_temp_pw_enc, env, notes, created_by, version, site_url, restore_file, parent_id, source)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20) returning id`,
    [slug, input.name.trim(), input.planId, input.ownerEmail.trim().toLowerCase(), input.ownerName.trim(), domain || null, defaultDriver(), port, db, user, encrypt(JSON.stringify(secrets)), encrypt(pw), input.env, input.notes.trim(), actor.id || null, process.env.PLATFORM_IMAGE_VERSION || 'dev', publicUrl({ slug, domain: domain || null, port, driver: defaultDriver() }), input.restoreFile ?? null, input.parentId ?? null, input.source ?? 'agency'],
  )
  await audit(actor, 'tenant.create', slug, { name: input.name, plan: input.planId })
  await logEvent(t!.id, 'Client created. Provisioning started.')
  void provision(t!.id).catch(() => {})
  return { id: t!.id }
}

/** Create the client's database, run migrations + owner/starter content, start the site and wait until it answers. */
export async function provision(id: number) {
  let t = (await getTenant(id))!
  const step = async (m: string) => logEvent(id, m)
  try {
    await q("update tenants set status='provisioning', updated_at=now() where id=$1", [id])
    const s = secretsOf(t); const { db, user } = dbNames(t.slug)
    await step('Creating the client database…')
    const c = await adminClient()
    try {
      if (!(await c.query('select 1 from pg_roles where rolname=$1', [user])).rowCount) await c.query(`create role ${ident(user)} login password '${s.dbPassword}'`)
      else await c.query(`alter role ${ident(user)} password '${s.dbPassword}'`)
      if (!(await c.query('select 1 from pg_database where datname=$1', [db])).rowCount) {
        await c.query(`create database ${ident(db)} owner ${ident(user)}`)
        await c.query(`revoke connect on database ${ident(db)} from public`)
      }
    } finally { await c.end() }
    if (s3Configured() && !s.s3) {
      await step('Creating the client media bucket…')
      s.s3 = await createBucket(t.slug)
      await q('update tenants set secrets_enc=$2 where id=$1', [id, encrypt(JSON.stringify(s))])
    }
    t = (await getTenant(id))!
    const driver = driverFor(t.driver, t)
    const pw = decrypt(t.owner_temp_pw_enc!)
    if (t.restore_file) {
      const [dump, media] = t.restore_file.split('|')
      await step('Restoring the database from a backup…'); await restoreDump(db, user, dump)
      if (media) { await step('Restoring media files…'); await restoreMedia(t, media) }
    }
    await step(t.restore_file ? 'Applying migrations and resetting the owner login…' : 'Preparing the site (migrations, owner account, starter page)…')
    await driver.init({ tenant: t, env: tenantEnv(t, s, { TENANT_OWNER_EMAIL: t.owner_email, TENANT_OWNER_NAME: t.owner_name, TENANT_OWNER_PASSWORD: pw }, await planOf(t)), log: step }, t.restore_file ? { resetOwner: true } : undefined)
    await step('Starting the site…')
    const started = await driver.start({ tenant: t, env: tenantEnv(t, s, {}, await planOf(t)), log: step })
    const url = publicUrl(t)
    await q('update tenants set pid=$2, container=$3, site_url=$4, updated_at=now() where id=$1', [id, started.pid ?? null, started.container ?? null, url])
    if (t.driver === 'docker') await caddySync(t.slug, hostsOf(t))
    t = (await getTenant(id))!
    await waitHealthy(t, t.driver === 'docker' ? 600_000 : 300_000)
    await q("update tenants set status='active', updated_at=now() where id=$1", [id])
    await step(`Site is live at ${url}`)
  } catch (e: any) {
    await q("update tenants set status='failed', updated_at=now() where id=$1", [id])
    await logEvent(id, String(e?.message || e).slice(0, 800), 'error')
  }
}

async function start(t: Tenant) {
  const driver = driverFor(t.driver, t)
  const started = await driver.start({ tenant: t, env: tenantEnv(t, secretsOf(t), {}, await planOf(t)), log: (m) => logEvent(t.id, m) })
  await q('update tenants set pid=$2, container=$3, updated_at=now() where id=$1', [t.id, started.pid ?? null, started.container ?? null])
  if (t.driver === 'docker') await caddySync(t.slug, hostsOf(t))
  await waitHealthy({ ...t }, t.driver === 'docker' ? 180_000 : 240_000)
}

export async function suspendTenant(id: number, actor: Actor) {
  const t = (await getTenant(id))!
  guardExternal(t)
  await driverFor(t.driver, t).stop(t)
  if (t.driver === 'docker') await caddySync(t.slug, null)
  await q("update tenants set status='suspended', pid=null, updated_at=now() where id=$1", [id])
  await logEvent(id, 'Site suspended (stopped).'); await audit(actor, 'tenant.suspend', t.slug)
}

export async function resumeTenant(id: number, actor: Actor) {
  const t = (await getTenant(id))!
  guardExternal(t)
  await q("update tenants set status='provisioning', updated_at=now() where id=$1", [id]); await logEvent(id, 'Starting the site…')
  try { await start(t); await q("update tenants set status='active', archived_at=null, delete_after=null, updated_at=now() where id=$1", [id]); await logEvent(id, 'Site is running.') }
  catch (e: any) { await q("update tenants set status='failed', updated_at=now() where id=$1", [id]); await logEvent(id, String(e?.message || e).slice(0, 800), 'error') }
  await audit(actor, 'tenant.resume', t.slug)
}

export async function restartTenant(id: number, actor: Actor) {
  const t = (await getTenant(id))!
  guardExternal(t)
  await driverFor(t.driver, t).stop(t); await logEvent(id, 'Restarting…')
  await resumeTenant(id, actor)
}

export async function archiveTenant(id: number, actor: Actor) {
  const t = (await getTenant(id))!
  guardExternal(t)
  await driverFor(t.driver, t).stop(t); if (t.driver === 'docker') await caddySync(t.slug, null)
  await q("update tenants set status='archived', pid=null, archived_at=now(), delete_after=now() + interval '30 days', updated_at=now() where id=$1", [id])
  await logEvent(id, 'Archived. The data is kept for 30 days before it can be deleted for good.'); await audit(actor, 'tenant.archive', t.slug)
}

/** Permanent: removes the site, its database and files. Only archived / failed clients can be destroyed. */
export async function destroyTenant(id: number, actor: Actor): Promise<string | null> {
  const t = await getTenant(id); if (!t) return 'Not found.'
  if (t.external) return OUTSIDE
  if (!['archived', 'failed', 'suspended'].includes(t.status)) return 'Archive the client first.'
  await driverFor(t.driver, t).remove(t)
  try { const sec = secretsOf(t); if (sec.s3) await removeBucket(t.slug, sec.s3.accessKey) } catch { /* no bucket */ }
  const { db, user } = dbNames(t.slug)
  const c = await adminClient()
  try {
    await c.query(`select pg_terminate_backend(pid) from pg_stat_activity where datname=$1`, [db])
    await c.query(`drop database if exists ${ident(db)}`); await c.query(`drop role if exists ${ident(user)}`)
  } finally { await c.end() }
  await q('delete from tenants where id=$1', [id]); await audit(actor, 'tenant.destroy', t.slug, { name: t.name })
  return null
}

/** New one-time password for the client's owner account (shown once to the superadmin). */
export async function resetOwnerPassword(id: number, actor: Actor) {
  const t = (await getTenant(id))!
  guardExternal(t)
  const pw = tempPassword()
  const s = secretsOf(t)
  if (!(await driverFor(t.driver, t).running(t))) throw new Error('Start the site first.')
  await driverFor(t.driver, t).init({ tenant: t, env: tenantEnv(t, s, { TENANT_OWNER_EMAIL: t.owner_email, TENANT_OWNER_NAME: t.owner_name, TENANT_OWNER_PASSWORD: pw }, await planOf(t)), log: (m) => logEvent(id, m) }, { resetOwner: true })
  await q('update tenants set owner_temp_pw_enc=$2, updated_at=now() where id=$1', [id, encrypt(pw)])
  await logEvent(id, 'Owner password was reset.'); await audit(actor, 'tenant.reset-owner', t.slug)
}

export const revealOwnerPassword = (t: Tenant) => (t.owner_temp_pw_enc ? decrypt(t.owner_temp_pw_enc) : null)
export const clearOwnerPassword = (id: number) => q('update tenants set owner_temp_pw_enc=null where id=$1', [id])
export const siteLogs = (t: Tenant) => driverFor(t.driver, t).logs(t, 120)

/** Marks "active" clients whose site is no longer running (host reboot, crash) so the dashboard tells the truth. */
export async function reconcile(list: Tenant[]) {
  for (const t of list) {
    if (t.status !== 'active') continue
    if (!(await driverFor(t.driver, t).running(t))) {
      await q("update tenants set status='failed', updated_at=now() where id=$1 and status='active'", [t.id])
      await logEvent(t.id, 'The site is not running. Use Restart to bring it back.', 'warn'); t.status = 'failed'
    }
  }
}

/** Signed GET to the client's /api/av/usage. */
export async function fetchUsage(t: Tenant): Promise<Record<string, any> | null> {
  if (t.status !== 'active' || !t.port) return null
  try {
    const ts = String(Math.floor(Date.now() / 1000))
    const sig = crypto.createHmac('sha256', deriveSecret(secretsOf(t).payloadSecret, 'usage')).update(ts).digest('hex')
    const r = await fetch(`http://127.0.0.1:${t.port}/api/av/usage`, { headers: { 'x-wb-sig': `${ts}.${sig}` }, signal: AbortSignal.timeout(15_000), cache: 'no-store' })
    return r.ok ? await r.json() : null
  } catch { return null }
}

/** One-time link that signs the superadmin into the client's CMS as "Platform support" (2 minutes, single use). */
export function supportLink(t: Tenant, who: string) {
  const token = signToken(deriveSecret(secretsOf(t).payloadSecret, 'support'), { sub: who }, 120)
  return `${t.site_url || publicUrl(t)}/api/av/support-login?token=${encodeURIComponent(token)}`
}

/** Stores today's usage numbers for every live client (throttled: at most every 10 minutes). */
let lastSweep = 0
export async function usageSweep(list: Tenant[], force = false) {
  if (!force && Date.now() - lastSweep < 600_000) return
  lastSweep = Date.now()
  await Promise.all(list.filter((t) => t.status === 'active').map(async (t) => {
    const u = await fetchUsage(t); if (!u) return
    await q(`insert into usage_records (tenant_id, day, pages, staff, media_bytes, ai_requests, ai_cost_usd) values ($1, current_date, $2,$3,$4,$5,$6)
      on conflict (tenant_id, day) do update set pages=$2, staff=$3, media_bytes=$4, ai_requests=$5, ai_cost_usd=$6`,
      [t.id, (u.pages || 0) + (u.posts || 0), u.staff || 0, u.mediaBytes || 0, u.aiRequests || 0, u.aiCostUsd || 0])
  }))
}

/* ---------- lifecycle helpers used by rollouts, backups, sleep ---------- */
export async function stopSite(t: Tenant) { await driverFor(t.driver, t).stop(t); if (t.driver === 'docker') await caddySync(t.slug, null) }
/** Starts a client's site (no status change) and waits until it is healthy. */
export async function startSite(id: number) { const t = (await getTenant(id))!; await start(t) }

const alertWebhook = async (text: string) => { const u = process.env.PLATFORM_ALERT_WEBHOOK; if (u) await fetch(u, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text }) }).catch(() => {}) }
export const alert = alertWebhook

/* ---------- rolling upgrades (canary → batches, automatic rollback) ---------- */
export async function startRollout(version: string, batchSize: number, actor: Actor): Promise<{ id: number } | { error: string }> {
  if (!/^[A-Za-z0-9._-]{1,40}$/.test(version)) return { error: 'Use letters, numbers, dots and dashes for the version.' }
  if (await q1("select 1 from rollouts where status='running'")) return { error: 'Another rollout is still running.' }
  if (defaultDriver() === 'docker') {
    const repo = (process.env.PLATFORM_IMAGE || 'website-builder:latest').split(':')[0]
    try { await import('node:child_process').then(({ execFileSync }) => execFileSync('docker', ['image', 'inspect', `${repo}:${version}`], { stdio: 'ignore' })) }
    catch { return { error: `Image ${repo}:${version} does not exist. Build it first: docker build -t ${repo}:${version} .` } }
  }
  const r = await q1<{ id: number }>('insert into rollouts (version, batch_size, started_by) values ($1,$2,$3) returning id', [version, Math.min(Math.max(batchSize, 1), 50), actor.email])
  await audit(actor, 'rollout.start', version, { batchSize })
  void runRollout(r!.id, version, Math.min(Math.max(batchSize, 1), 50)).catch(async (e) => { await q("update rollouts set status='failed', finished_at=now() where id=$1", [r!.id]); await alert(`Rollout ${version} crashed: ${e?.message}`) })
  return { id: r!.id }
}

async function runRollout(rid: number, version: string, batch: number) {
  const all = await q<Tenant>("select * from tenants where status='active' and not external order by canary desc, id")
  const results: any[] = []
  const save = (status = 'running') => q('update rollouts set results=$2, status=$3, finished_at=case when $3<>\'running\' then now() else null end where id=$1', [rid, JSON.stringify(results), status])
  const upgrade = async (t: Tenant) => {
    const prev = t.version
    try {
      const snap = await backupTenant(t.id, 'pre-upgrade')
      await q('update tenants set version=$2, prev_version=$3 where id=$1', [t.id, version, prev])
      await driverFor(t.driver, t).stop(t)
      try { await start((await getTenant(t.id))!) }
      catch (e: any) {
        await logEvent(t.id, `Upgrade to ${version} failed (${String(e?.message).slice(0, 200)}). Rolling back…`, 'error')
        await driverFor(t.driver, t).stop(t)
        await q('update tenants set version=$2 where id=$1', [t.id, prev])
        const { rollbackDb } = await import('./ops'); await rollbackDb(t, snap)
        await start((await getTenant(t.id))!)
        results.push({ slug: t.slug, ok: false, rolledBack: true, error: String(e?.message).slice(0, 200) }); return false
      }
      await logEvent(t.id, `Upgraded to ${version}.`); results.push({ slug: t.slug, ok: true }); return true
    } catch (e: any) { results.push({ slug: t.slug, ok: false, error: String(e?.message).slice(0, 200) }); return false }
  }
  const canaries = all.filter((t) => t.canary); const first = canaries.length ? canaries : all.slice(0, 1)
  const rest = all.filter((t) => !first.includes(t))
  for (const t of first) { if (!(await upgrade(t))) { await save('halted'); await alert(`Rollout ${version} halted on canary ${t.slug}.`); return } await save() }
  const wait = Number(process.env.PLATFORM_CANARY_WAIT_MIN || 0) * 60_000
  if (wait && rest.length) { await new Promise((r) => setTimeout(r, wait)); for (const t of first) if (!(await driverFor(t.driver, t).running(t))) { results.push({ slug: t.slug, ok: false, error: 'canary unhealthy after the watch period' }); await save('halted'); await alert(`Rollout ${version} halted: canary ${t.slug} unhealthy.`); return } }
  for (let i = 0; i < rest.length; i += batch) {
    const out = await Promise.all(rest.slice(i, i + batch).map(upgrade)); await save()
    if (out.includes(false)) { await save('halted'); await alert(`Rollout ${version} halted: a client failed to upgrade (rolled back).`); return }
  }
  await save('done')
}

/* ---------- sleeping sites ---------- */
export async function sleepTenant(id: number, actor?: Actor) {
  const t = (await getTenant(id))!; if (t.status !== 'active') return
  await driverFor(t.driver, t).stop(t)
  if (t.driver === 'docker') await caddySync(t.slug, hostsOf(t), 3100, `/platform/wake/${t.slug}`)
  await q("update tenants set status='sleeping', pid=null, updated_at=now() where id=$1", [id])
  await logEvent(id, 'Site is asleep (no visitors). It wakes on the next visit.')
  if (actor) await audit(actor, 'tenant.sleep', t.slug)
}
export async function wakeTenant(slug: string) {
  const t = await q1<Tenant>("select * from tenants where slug=$1 and status='sleeping'", [slug]); if (!t) return false
  await q("update tenants set status='provisioning' where id=$1", [t.id])
  try { await start(t); await q("update tenants set status='active', updated_at=now() where id=$1", [t.id]); await logEvent(t.id, 'Site woke up.') }
  catch (e: any) { await q("update tenants set status='failed' where id=$1", [t.id]); await logEvent(t.id, String(e?.message).slice(0, 300), 'error') }
  return true
}

/* ---------- background scheduler: self-healing, backups, usage, idle sleep ---------- */
declare global { var __wbSched: NodeJS.Timeout | undefined }
export function startScheduler() {
  if (globalThis.__wbSched || process.env.PLATFORM_SCHEDULER === 'off') return
  let tick = 0; const down = new Map<number, number>()
  globalThis.__wbSched = setInterval(async () => {
    tick++
    try {
      if (await q1("select 1 from rollouts where status='running'")) return // rollouts manage restarts themselves
      const list = await q<Tenant>("select t.* from tenants t where status in ('active','sleeping') and not external")
      for (const t of list.filter((x) => x.status === 'active')) {
        if (await driverFor(t.driver, t).running(t)) { down.delete(t.id); continue }
        const n = (down.get(t.id) || 0) + 1; down.set(t.id, n)
        if (n === 1) { await logEvent(t.id, 'Site stopped unexpectedly. Restarting it automatically…', 'warn'); try { await start(t); down.delete(t.id) } catch { await alert(`Site ${t.slug} is down and could not be restarted.`); await q("update tenants set status='failed' where id=$1", [t.id]) } }
      }
      if (tick % 10 === 0) { // every ~10 min
        await usageSweep(list.filter((x) => x.status === 'active'), true)
        for (const t of list.filter((x) => x.status === 'active')) {
          const due = !t.last_backup_at || Date.now() - new Date(t.last_backup_at).getTime() > 23 * 3600_000
          if (due && new Date().getHours() === Number(process.env.PLATFORM_BACKUP_HOUR ?? 2)) await backupTenant(t.id, 'scheduled').catch((e) => alert(`Backup of ${t.slug} failed: ${e?.message}`))
          if (t.sleep_after_hours) {
            try { const h: any = await (await fetch(`http://127.0.0.1:${t.port}/api/av/health`, { signal: AbortSignal.timeout(8000) })).json(); if ((h.idleSeconds || 0) > t.sleep_after_hours * 3600) await sleepTenant(t.id) } catch { /* ignore */ }
          }
        }
      }
    } catch { /* never crash the server */ }
  }, 60_000)
  globalThis.__wbSched.unref?.()
}

/** Optional: lists an existing site that runs outside the platform (set PLATFORM_HOME_SITE_NAME) so it appears in the console. The platform never starts, stops, upgrades or deletes it. */
export async function ensureHomeSite() {
  const name = process.env.PLATFORM_HOME_SITE_NAME?.trim()
  if (!name) return
  if (await q1('select 1 from tenants where external=true')) return
  const db = (() => { try { return new URL(process.env.DATABASE_URL || '').pathname.slice(1) } catch { return '' } })()
  const port = Number(process.env.PORT || 3100)
  const secrets: Secrets = { dbPassword: '', payloadSecret: process.env.PAYLOAD_SECRET || '', revalidateSecret: process.env.REVALIDATE_SECRET || '' }
  const plan = await q1<{ id: number }>("select id from plans where slug='enterprise' limit 1")
  const t = await q1<{ id: number }>(
    `insert into tenants (slug, name, plan_id, owner_email, owner_name, driver, port, db_name, db_user, site_url, version, secrets_enc, env, notes, status, external, source)
     values ($8,$9,$1,$2,$9,'process',$3,$4,'',$5,$6,$7,'production','External site, run outside the platform.','active',true,'agency')
     on conflict (slug) do nothing returning id`,
    [plan?.id ?? null, process.env.PLATFORM_ADMIN_EMAIL || 'admin@localhost', port, db || null, (process.env.NEXT_PUBLIC_SITE_URL || `http://localhost:${port}`).replace(/\/$/, ''), process.env.APP_VERSION || 'main', encrypt(JSON.stringify(secrets)), name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), name],
  )
  if (t) await logEvent(t.id, 'Registered as an external site. It runs outside the platform; the platform monitors it and can back it up.')
}
