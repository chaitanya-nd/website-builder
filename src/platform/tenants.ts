import { q, q1 } from './db'

export type Tenant = {
  id: number; slug: string; name: string; status: 'provisioning' | 'active' | 'suspended' | 'failed' | 'archived' | 'sleeping'
  plan_id: number | null; plan_name?: string | null; owner_email: string; owner_name: string
  domain: string | null; driver: string; port: number | null; container: string | null; pid: number | null
  db_name: string | null; db_user: string | null; site_url: string | null; version: string | null
  secrets_enc: string | null; owner_temp_pw_enc: string | null; env: 'staging' | 'production'; notes: string
  created_at: string; updated_at: string; archived_at: string | null; delete_after: string | null
  prev_version: string | null; last_backup_at: string | null; restore_file: string | null; parent_id: number | null; external: boolean; canary: boolean; sleep_after_hours: number | null; last_seen_at: string | null
}
export type Plan = { id: number; slug: string; name: string; price_month: number; max_pages: number | null; storage_gb: number | null; seats: number | null; ai_credits: number | null; custom_domain: boolean; white_label: boolean; active: boolean }

const RESERVED = new Set(['www', 'admin', 'api', 'app', 'platform', 'mail', 'smtp', 'ftp', 'root', 'dashboard', 'static', 'assets', 'cdn', 'db', 'postgres', 'staging', 'test', 'demo', 'support', 'billing', 'status', 'blog', 'docs'])
export function slugError(slug: string): string | null {
  if (!/^[a-z][a-z0-9-]{1,28}[a-z0-9]$/.test(slug)) return 'Use 3–30 characters: lowercase letters, numbers and dashes, starting with a letter.'
  if (RESERVED.has(slug)) return `"${slug}" is reserved.`
  return null
}
export const domainError = (d: string) => (/^(?=.{4,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/.test(d) ? null : 'Enter a valid domain such as www.example.com.')
export const emailOk = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)

export const listPlans = () => q<Plan>('select * from plans where active order by sort, id')
export const listTenants = () => q<Tenant>('select t.*, p.name as plan_name from tenants t left join plans p on p.id=t.plan_id order by t.created_at desc')
export const getTenant = (id: number) => q1<Tenant>('select t.*, p.name as plan_name from tenants t left join plans p on p.id=t.plan_id where t.id=$1', [id])
export const tenantEvents = (id: number, n = 60) => q<{ id: number; level: string; message: string; created_at: string }>('select id, level, message, created_at from tenant_events where tenant_id=$1 order by id desc limit $2', [id, n])
export const logEvent = (id: number, message: string, level: 'info' | 'warn' | 'error' = 'info') => q('insert into tenant_events (tenant_id, level, message) values ($1,$2,$3)', [id, level, message])

export function publicUrl(t: Pick<Tenant, 'slug' | 'domain' | 'port' | 'driver'>) {
  const base = process.env.PLATFORM_BASE_DOMAIN
  if (t.domain) return `https://${t.domain}`
  // A per-client hostname only works behind the reverse proxy (Caddy). Without PLATFORM_CADDY_DIR (local dev) use the published port.
  if (t.driver === 'docker' && base && process.env.PLATFORM_CADDY_DIR) return `https://${t.slug}.${base}`
  return `http://localhost:${t.port}`
}
