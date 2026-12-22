import { execFile } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { promisify } from 'node:util'
import pg from 'pg'
import { decrypt } from './crypto'
import { audit, q, q1 } from './db'
import { bucketToDir, dirToBucket } from './storage'
import { tenantDir } from './drivers/process'
import { imageFor } from './drivers/docker'
import { getTenant, logEvent, type Tenant } from './tenants'

const exec = promisify(execFile)
const run = async (cmd: string, args: string[], timeout = 900_000) => {
  try { return await exec(cmd, args, { timeout, maxBuffer: 16 << 20 }) }
  catch (e: any) { throw Object.assign(new Error(`${cmd} failed: ${String(e.stderr || e.message).split('\n').filter(Boolean).slice(-4).join(' | ').slice(-400)}`), { stderr: String(e.stderr || '') }) }
}
export const backupRoot = () => path.resolve(process.env.PLATFORM_BACKUP_DIR || path.join(process.cwd(), '.platform', 'backups'))
const dbUrl = (db: string) => { const u = new URL(process.env.PLATFORM_PG_ADMIN_URL!); u.pathname = '/' + db; return u.toString() }
const ts = () => new Date().toISOString().replace(/[-:]/g, '').replace(/\..+/, '')
const ident = (s: string) => { if (!/^[a-z0-9_]+$/.test(s)) throw new Error('bad identifier'); return s }

/** Empties a client database by re-creating it (a "drop schema cascade" would need thousands of locks for the CMS's many tables). */
export async function resetSchema(db: string, user: string) {
  const c = new pg.Client({ connectionString: process.env.PLATFORM_PG_ADMIN_URL }); await c.connect()
  try {
    await c.query('select pg_terminate_backend(pid) from pg_stat_activity where datname=$1 and pid<>pg_backend_pid()', [db])
    await c.query(`drop database if exists "${ident(db)}" with (force)`)
    await c.query(`create database "${ident(db)}" owner "${ident(user)}"`)
    await c.query(`revoke connect on database "${ident(db)}" from public`)
  } finally { await c.end() }
}
export async function restoreDump(db: string, user: string, file: string) {
  await resetSchema(db, user)
  try { await run('pg_restore', ['--no-owner', '--no-privileges', `--role=${ident(user)}`, '-d', dbUrl(ident(db)), file]) }
  catch (e: any) {
    // A newer pg_dump than the server writes harmless "SET <new setting>" lines the older server rejects; everything else must succeed.
    const errs = String(e.stderr || '').split('\n').filter((l) => /pg_restore: error:/.test(l))
    if (!errs.length || !errs.every((l) => /unrecognized configuration parameter/.test(l))) throw e
  }
}

const mediaVolume = (t: Pick<Tenant, 'slug'>) => `wb-media-${t.slug}`
const processMedia = (t: Pick<Tenant, 'slug'>) => path.join(tenantDir(t.slug), 'media')

const usesS3 = (t: Tenant) => { try { return Boolean(JSON.parse(decrypt(t.secrets_enc!)).s3) } catch { return false } }

async function backupMedia(t: Tenant, dest: string): Promise<string | null> {
  const f = `${dest}.media.tgz`
  if (t.external) return null // AI Vastra's media lives in the main app's media folder / storage; back that up with the main app
  if (usesS3(t)) {
    const tmp = fs.mkdtempSync(path.join(path.dirname(f), 'm-'))
    try { await bucketToDir(t.slug, tmp); await run('tar', ['czf', f, '-C', tmp, '.']) } finally { fs.rmSync(tmp, { recursive: true, force: true }) }
    return f
  }
  if (t.driver === 'docker') {
    // local volume (S3 buckets are protected by the storage provider's own durability; mirror them with PLATFORM_BACKUP_MC_TARGET)
    const vols = (await run('docker', ['volume', 'ls', '-q', '--filter', `name=^${mediaVolume(t)}$`])).stdout.trim()
    if (!vols) return null
    await run('docker', ['run', '--rm', '-u', `${process.getuid?.() ?? 0}:${process.getgid?.() ?? 0}`, '-v', `${mediaVolume(t)}:/m:ro`, '-v', `${path.dirname(f)}:/b`, 'alpine', 'tar', 'czf', `/b/${path.basename(f)}`, '-C', '/m', '.'])
    return f
  }
  const dir = processMedia(t); if (!fs.existsSync(dir)) return null
  await run('tar', ['czf', f, '-C', dir, '.']); return f
}

export async function restoreMedia(t: Tenant, file: string) {
  if (!fs.existsSync(file)) return
  if (usesS3(t)) {
    const tmp = fs.mkdtempSync(path.join(path.dirname(file), 'r-'))
    try { await run('tar', ['xzf', file, '-C', tmp]); await dirToBucket(tmp, t.slug) } finally { fs.rmSync(tmp, { recursive: true, force: true }) }
    return
  }
  if (t.driver === 'docker') await run('docker', ['run', '--rm', '-v', `${mediaVolume(t)}:/m`, '-v', `${path.dirname(file)}:/b:ro`, 'alpine', 'sh', '-c', `tar xzf /b/${path.basename(file)} -C /m`])
  else { fs.mkdirSync(processMedia(t), { recursive: true }); await run('tar', ['xzf', file, '-C', processMedia(t)]) }
}

/** Database dump (custom format) + local media archive, stored under the backup folder; old ones are pruned. */
export async function backupTenant(id: number, reason = 'manual', actor?: { id: number; email: string }) {
  const t = (await getTenant(id))!
  if (!t.db_name) throw new Error('This client has no database yet.')
  const dir = path.join(backupRoot(), t.slug); fs.mkdirSync(dir, { recursive: true })
  const base = path.join(dir, `${t.slug}-${ts()}.dump`)
  await run('pg_dump', ['-Fc', '--no-owner', '--no-privileges', '-f', base, dbUrl(ident(t.db_name))])
  const media = await backupMedia(t, base).catch(() => null)
  const size = fs.statSync(base).size + (media ? fs.statSync(media).size : 0)
  await q('insert into backups (tenant_id, file, media_file, size_bytes, reason) values ($1,$2,$3,$4,$5)', [id, base, media, size, reason])
  await q('update tenants set last_backup_at=now() where id=$1', [id])
  await logEvent(id, `Backup created (${(size / 1048576).toFixed(1)} MB, ${reason}).`)
  if (actor) await audit(actor, 'tenant.backup', t.slug, { reason })
  await prune(id)
  void mirrorOffsite()
  return base
}

/** Keep the 14 newest, plus the newest of each of the last 6 months. */
async function prune(id: number) {
  const rows = await q<any>('select * from backups where tenant_id=$1 order by created_at desc', [id])
  const keep = new Set<number>(rows.slice(0, 14).map((r) => r.id)); const months = new Set<string>()
  for (const r of rows) { const m = new Date(r.created_at).toISOString().slice(0, 7); if (!months.has(m) && months.size < 6) { months.add(m); keep.add(r.id) } }
  for (const r of rows.filter((r) => !keep.has(r.id))) {
    fs.rmSync(r.file, { force: true }); if (r.media_file) fs.rmSync(r.media_file, { force: true }); await q('delete from backups where id=$1', [r.id])
  }
}

/** Optional off-site copy: PLATFORM_BACKUP_MC_TARGET="alias/bucket" with an `mc` alias configured, or any S3 via env. */
let mirroring = false
async function mirrorOffsite() {
  const target = process.env.PLATFORM_BACKUP_MC_TARGET; if (!target || mirroring) return
  mirroring = true
  try { await run('docker', ['run', '--rm', '--network', 'host', '-v', `${backupRoot()}:/src:ro`, '-v', `${process.env.HOME}/.mc:/root/.mc`, 'quay.io/minio/mc:latest', 'mirror', '--overwrite', '/src', target]) } catch { /* best effort */ } finally { mirroring = false }
}

export const listBackups = (id?: number) => q<any>(`select b.*, t.name, t.slug from backups b join tenants t on t.id=b.tenant_id ${id ? 'where b.tenant_id=$1' : ''} order by b.created_at desc limit 200`, id ? [id] : [])

/** "Staging" = a full copy of a client (database + media) as a separate client of its own, flagged non-indexable. */
export async function cloneTenant(id: number, suffix: string, actor: { id: number; email: string }): Promise<{ id: number } | { error: string }> {
  const t = (await getTenant(id))!
  const file = await backupTenant(id, 'clone', actor)
  const b = await q1<any>('select * from backups where file=$1', [file])
  const { createTenant } = await import('./provisioner')
  const slug = `${t.slug}-${suffix}`.slice(0, 30)
  return createTenant({ name: `${t.name} (${suffix})`, slug, ownerEmail: t.owner_email, ownerName: t.owner_name, planId: t.plan_id, domain: '', env: 'staging', notes: `Copy of ${t.slug}`, restoreFile: `${b.file}${b.media_file ? '|' + b.media_file : ''}`, parentId: id }, actor)
}

/** Replaces the live database with the staging copy's (after backing the live one up). Media is not copied. */
export async function promoteStaging(id: number, actor: { id: number; email: string }) {
  const stg = (await getTenant(id))!; const live = stg.parent_id ? await getTenant(stg.parent_id) : null
  if (!live) throw new Error('This client is not a copy of another client.')
  await backupTenant(live.id, 'before-promote', actor)
  const file = path.join(backupRoot(), stg.slug, `promote-${ts()}.dump`); fs.mkdirSync(path.dirname(file), { recursive: true })
  await run('pg_dump', ['-Fc', '--no-owner', '--no-privileges', '-f', file, dbUrl(ident(stg.db_name!))])
  const { stopSite, startSite } = await import('./provisioner')
  await stopSite(live)
  try {
    await restoreDump(live.db_name!, live.db_user!, file)
  } finally { await startSite(live.id) }
  await logEvent(live.id, `Content from ${stg.slug} was published to this site.`); await audit(actor, 'tenant.promote', stg.slug, { to: live.slug })
}

/** Dump file for a given tenant version (used by rollouts: snapshot before an upgrade). */
export async function snapshot(id: number) { return backupTenant(id, 'pre-upgrade') }
export async function rollbackDb(t: Tenant, file: string) {
  await restoreDump(t.db_name!, t.db_user!, file)
}
export const imageTag = (t: Tenant) => imageFor(t)
