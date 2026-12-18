/**
 * After `pnpm import:wp`: rewrite absolute asset URLs of the source WordPress site
 * (https://<WP_SOURCE_HOST>/wp-content/…) to local root-relative ones (/wp-content/…) in every text/json column.
 *   pnpm localize:urls
 */
import pg from 'pg'

const host = process.env.WP_SOURCE_HOST
if (!host || !process.env.DATABASE_URL) throw new Error('WP_SOURCE_HOST and DATABASE_URL are required')
const re = `https?://(www\\.)?${host.replace(/\./g, '\\.')}/wp-content`

const client = new pg.Client({ connectionString: process.env.DATABASE_URL })
await client.connect()
const { rows } = await client.query(
  `select c.table_name, c.column_name, c.data_type from information_schema.columns c
   join information_schema.tables t on t.table_schema = c.table_schema and t.table_name = c.table_name and t.table_type = 'BASE TABLE'
   where c.table_schema = 'public' and c.data_type in ('text', 'character varying', 'jsonb')`,
)
let touched = 0
for (const r of rows) {
  const t = `"${r.table_name}"`, col = `"${r.column_name}"`
  const expr = r.data_type === 'jsonb' ? `regexp_replace(${col}::text, $1, '/wp-content', 'g')::jsonb` : `regexp_replace(${col}, $1, '/wp-content', 'g')`
  const test = r.data_type === 'jsonb' ? `${col}::text ~ $1` : `${col} ~ $1`
  const res = await client.query(`update ${t} set ${col} = ${expr} where ${test}`, [re])
  if (res.rowCount) { touched += res.rowCount; console.log(`${r.table_name}.${r.column_name}: ${res.rowCount}`) }
}
console.log(`done — ${touched} rows updated`)
await client.end()
