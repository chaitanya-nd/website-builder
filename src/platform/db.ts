import pg from 'pg'
import { hashPassword } from './crypto'

/**
 * Platform (control plane) database: superadmins, plans, tenants, audit log.
 * Completely separate from every client's own database. Plain SQL, versioned migrations below.
 */
const MIGRATIONS: string[] = [
  /* 1 */ `
  create table platform_users (
    id serial primary key, email text unique not null, name text not null default '',
    role text not null default 'support' check (role in ('owner','support','billing')),
    password_hash text not null, active boolean not null default true,
    failed_logins int not null default 0, locked_until timestamptz, last_login_at timestamptz,
    created_at timestamptz not null default now());
  create table platform_sessions (
    id text primary key, user_id int not null references platform_users(id) on delete cascade,
    expires_at timestamptz not null, ip text, ua text, created_at timestamptz not null default now());
  create table plans (
    id serial primary key, slug text unique not null, name text not null, price_month int not null default 0,
    max_pages int, storage_gb int, seats int, ai_credits int,
    custom_domain boolean not null default false, white_label boolean not null default false,
    sort int not null default 0, active boolean not null default true);
  create table tenants (
    id serial primary key, slug text unique not null, name text not null,
    status text not null default 'provisioning' check (status in ('provisioning','active','suspended','failed','archived')),
    plan_id int references plans(id), owner_email text not null, owner_name text not null default '',
    domain text, driver text not null default 'process', port int, container text, pid int,
    db_name text, db_user text, site_url text, version text,
    secrets_enc text, owner_temp_pw_enc text, env text not null default 'staging', notes text not null default '',
    created_by int references platform_users(id) on delete set null,
    created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
    archived_at timestamptz, delete_after timestamptz);
  create table tenant_events (
    id bigserial primary key, tenant_id int not null references tenants(id) on delete cascade,
    level text not null default 'info', message text not null, created_at timestamptz not null default now());
  create index on tenant_events (tenant_id, id desc);
  create table audit_events (
    id bigserial primary key, actor_id int, actor_email text, action text not null, target text,
    meta jsonb, ip text, created_at timestamptz not null default now());
  create index on audit_events (created_at desc);
  insert into plans (slug, name, price_month, max_pages, storage_gb, seats, ai_credits, custom_domain, white_label, sort) values
    ('starter','Starter',0,50,2,2,50,false,false,1),
    ('business','Business',49,500,20,10,500,true,false,2),
    ('enterprise','Enterprise',199,null,200,null,5000,true,true,3);
  `,
  /* 2 */ `
  create table usage_records (
    tenant_id int not null references tenants(id) on delete cascade, day date not null,
    pages int not null default 0, staff int not null default 0, media_bytes bigint not null default 0,
    ai_requests int not null default 0, ai_cost_usd numeric(12,4) not null default 0,
    primary key (tenant_id, day));
  create table invoices (
    id serial primary key, tenant_id int not null references tenants(id) on delete cascade,
    period text not null, amount_usd int not null, status text not null default 'open' check (status in ('open','paid','void')),
    note text not null default '', issued_at timestamptz not null default now(), paid_at timestamptz,
    unique (tenant_id, period));
  alter table tenants add column prev_version text;
  alter table tenants add column last_backup_at timestamptz;
  `,
  /* 3 */ `
  alter table tenants drop constraint tenants_status_check;
  alter table tenants add constraint tenants_status_check check (status in ('provisioning','active','suspended','failed','archived','sleeping'));
  alter table tenants add column restore_file text, add column parent_id int references tenants(id) on delete set null,
    add column canary boolean not null default false, add column sleep_after_hours int, add column last_seen_at timestamptz;
  create table backups (
    id serial primary key, tenant_id int not null references tenants(id) on delete cascade, file text not null, media_file text,
    size_bytes bigint not null default 0, reason text not null default 'manual', created_at timestamptz not null default now());
  create index on backups (tenant_id, created_at desc);
  create table rollouts (
    id serial primary key, version text not null, status text not null default 'running', batch_size int not null default 10,
    results jsonb not null default '[]', started_by text, started_at timestamptz not null default now(), finished_at timestamptz);
  `,
  /* 4 */ `
  create table signups (
    id serial primary key, token_hash text not null unique, email text not null, owner_name text not null, business_name text not null,
    slug text not null, brief jsonb, password_enc text not null, ip text, status text not null default 'pending'
      check (status in ('pending','verified','building','ready','failed','expired')),
    tenant_id int references tenants(id) on delete set null, note text, created_at timestamptz not null default now(), verified_at timestamptz);
  create index on signups (email, created_at desc);
  create index on signups (ip, created_at desc);
  alter table tenants add column source text not null default 'agency';
  `,
  /* 5 */ `
  alter table tenants add column external boolean not null default false;
  `,
]

declare global { var __wbPlatformPool: pg.Pool | undefined; var __wbPlatformReady: { n: number; p: Promise<void> } | undefined }

export const platformConfigured = () => Boolean(process.env.PLATFORM_DATABASE_URL && process.env.PLATFORM_SECRET)
/** The control plane only runs when enabled, and never inside a client site (APP_MODE=site). */
export const platformEnabled = () => process.env.PLATFORM_ENABLED === 'true' && process.env.APP_MODE !== 'site' && platformConfigured()

function pool() {
  if (!globalThis.__wbPlatformPool) globalThis.__wbPlatformPool = new pg.Pool({ connectionString: process.env.PLATFORM_DATABASE_URL, max: 6 })
  return globalThis.__wbPlatformPool
}

async function migrate() {
  const p = pool()
  await p.query('create table if not exists schema_migrations (version int primary key, applied_at timestamptz not null default now())')
  const done = new Set((await p.query('select version from schema_migrations')).rows.map((r) => r.version as number))
  for (let i = 0; i < MIGRATIONS.length; i++) {
    const v = i + 1
    if (done.has(v)) continue
    const c = await p.connect()
    try {
      await c.query('begin'); await c.query('select pg_advisory_xact_lock(7701)')
      if (!(await c.query('select 1 from schema_migrations where version=$1', [v])).rowCount) {
        await c.query(MIGRATIONS[i]); await c.query('insert into schema_migrations (version) values ($1)', [v])
      }
      await c.query('commit')
    } catch (e) { await c.query('rollback'); throw e } finally { c.release() }
  }
  // First superadmin comes from the environment, only when there is none yet.
  const email = process.env.PLATFORM_ADMIN_EMAIL?.toLowerCase().trim(); const pw = process.env.PLATFORM_ADMIN_PASSWORD
  if (email && pw && !(await p.query('select 1 from platform_users limit 1')).rowCount) {
    await p.query("insert into platform_users (email, name, role, password_hash) values ($1,'Super admin','owner',$2)", [email, hashPassword(pw)])
  }
}

/** Query helper: makes sure the schema exists first. */
export async function q<T = any>(text: string, params: any[] = []): Promise<T[]> {
  if (globalThis.__wbPlatformReady?.n !== MIGRATIONS.length) globalThis.__wbPlatformReady = { n: MIGRATIONS.length, p: migrate().catch((e) => { globalThis.__wbPlatformReady = undefined; throw e }) }
  await globalThis.__wbPlatformReady!.p
  return (await pool().query(text, params)).rows as T[]
}
export const q1 = async <T = any>(text: string, params: any[] = []) => (await q<T>(text, params))[0] as T | undefined

export async function audit(actor: { id: number; email: string } | null, action: string, target?: string, meta?: unknown, ip?: string) {
  await q('insert into audit_events (actor_id, actor_email, action, target, meta, ip) values ($1,$2,$3,$4,$5,$6)', [actor?.id || null, actor?.email ?? null, action, target ?? null, meta ? JSON.stringify(meta) : null, ip ?? null])
}
