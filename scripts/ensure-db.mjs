// Dev helper (run by `make dev`): if the database is brand new (no Payload tables yet), apply the committed
// migrations so `next dev` can start immediately. A database that already has tables is never touched.
//   node --env-file=.env scripts/ensure-db.mjs
import { spawnSync } from 'node:child_process'
import pg from 'pg'

const url = process.env.DATABASE_URL
if (!url) {
  console.error('[ensure-db] DATABASE_URL is not set (copy .env.example to .env)')
  process.exit(1)
}

const client = new pg.Client({ connectionString: url })
await client.connect()
const { rows } = await client.query("select count(*)::int as n from information_schema.tables where table_schema = 'public'")
await client.end()

if (rows[0].n > 0) {
  console.log(`[ensure-db] database already has ${rows[0].n} tables - leaving it alone`)
  process.exit(0)
}

console.log('[ensure-db] empty database - applying the committed migrations (a few seconds)...')
const r = spawnSync('pnpm', ['migrate'], { stdio: 'inherit', env: { ...process.env, NODE_ENV: 'production' } })
if (r.status !== 0) process.exit(r.status ?? 1)
console.log('[ensure-db] done. Load demo content with:  pnpm seed')
