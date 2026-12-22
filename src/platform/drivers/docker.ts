import { execFile } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { promisify } from 'node:util'
import type { Driver, RunCtx } from './types'
import { tenantDir } from './process'

const exec = promisify(execFile)
const docker = async (args: string[], o: { timeout?: number } = {}) => {
  try { return await exec('docker', args, { timeout: o.timeout ?? 120_000, maxBuffer: 8 << 20 }) }
  catch (e: any) {
    const out = String(e.stderr || e.stdout || e.message || '').replace(/\x1B\[[0-9;]*[A-Za-z]/g, '').trim().split('\n').slice(-5).join(' | ')
    throw new Error(`docker ${args[0]} failed: ${out.slice(-500)}`)
  }
}
const REPO = () => (process.env.PLATFORM_IMAGE || 'website-builder:latest').split(':')[0]
/** The image tag a client runs: its own version (set by rollouts), else the platform default. */
export const imageFor = (t: { version: string | null }) => (t.version && !/^dev/.test(t.version) ? `${REPO()}:${t.version}` : process.env.PLATFORM_IMAGE || 'website-builder:latest')
const NAME = (slug: string) => `wb-site-${slug}`

/** Env file (mode 600) so secrets never appear in the process list. */
function envFile(ctx: RunCtx) {
  const dir = tenantDir(ctx.tenant.slug); fs.mkdirSync(dir, { recursive: true })
  const f = path.join(dir, 'run.env')
  fs.writeFileSync(f, Object.entries(ctx.env).filter(([k]) => /^[A-Z_][A-Z0-9_]*$/.test(k)).map(([k, v]) => `${k}=${String(v).replace(/\n/g, ' ')}`).join('\n'), { mode: 0o600 })
  return f
}
const netArgs = () => [...(process.env.PLATFORM_DOCKER_NETWORK ? ['--network', process.env.PLATFORM_DOCKER_NETWORK] : []), '--add-host', 'host.docker.internal:host-gateway']

/** Reverse proxy: one snippet per client in a folder Caddy imports; reloaded best-effort. */
export async function caddySync(slug: string, hosts: string[] | null, port = 3100, wakePath?: string) {
  const dir = process.env.PLATFORM_CADDY_DIR; if (!dir) return
  const f = path.join(dir, `${slug}.caddy`)
  if (!hosts?.length) fs.rmSync(f, { force: true })
  else fs.writeFileSync(f, wakePath ? `${hosts.join(', ')} {\n\trewrite * ${wakePath}\n\treverse_proxy platform:3100\n}\n` : `${hosts.join(', ')} {\n\treverse_proxy ${NAME(slug)}:${port}\n\tencode zstd gzip\n}\n`)
  if (process.env.PLATFORM_CADDY_CONTAINER) await docker(['exec', process.env.PLATFORM_CADDY_CONTAINER, 'caddy', 'reload', '--config', '/etc/caddy/Caddyfile']).catch(() => {})
}

export const dockerDriver: Driver = {
  name: 'docker',
  async init(ctx, opts) {
    const f = envFile(ctx)
    try {
      const cmd = `${opts?.resetOwner ? '' : 'pnpm migrate && '}pnpm tenant:init${opts?.resetOwner ? ' -- --reset-owner' : ''}`
      const r = await docker(['run', '--rm', '--env-file', f, ...netArgs(), '--entrypoint', 'sh', imageFor(ctx.tenant), '-c', cmd], { timeout: 600_000 })
      const out = (r.stdout + r.stderr).replace(/\x1B\[[0-9;]*[A-Za-z]/g, ''); await ctx.log(`Setup finished: ${out.split('\n').filter((l) => /owner|starter content/i.test(l)).map((l) => l.trim()).join(', ')}.`)
    } finally { fs.rmSync(f, { force: true }) }
  },
  async start(ctx) {
    const name = NAME(ctx.tenant.slug)
    await docker(['rm', '-f', name]).catch(() => {})
    const f = envFile(ctx)
    try {
      const r = await docker([
        'run', '-d', '--name', name, '--restart', 'unless-stopped', '--memory', process.env.PLATFORM_TENANT_MEMORY || '768m', '--cpus', process.env.PLATFORM_TENANT_CPUS || '1',
        '--label', 'wb.tenant=' + ctx.tenant.slug, '--env-file', f, ...netArgs(),
        '-p', `127.0.0.1:${ctx.tenant.port}:3100`, '-v', `wb-media-${ctx.tenant.slug}:/app/media`, imageFor(ctx.tenant),
      ])
      return { container: r.stdout.trim().slice(0, 12) }
    } finally { fs.rmSync(f, { force: true }) }
  },
  async stop(t) { await docker(['stop', '-t', '20', NAME(t.slug)]).catch(() => {}) },
  async running(t) {
    try { return (await docker(['inspect', '-f', '{{.State.Running}}', NAME(t.slug)])).stdout.trim() === 'true' } catch { return false }
  },
  async remove(t) {
    await docker(['rm', '-f', NAME(t.slug)]).catch(() => {})
    await docker(['volume', 'rm', '-f', `wb-media-${t.slug}`]).catch(() => {})
    await caddySync(t.slug, null)
    fs.rmSync(tenantDir(t.slug), { recursive: true, force: true })
  },
  async logs(t, lines = 80) {
    try { const r = await docker(['logs', '--tail', String(lines), NAME(t.slug)]); return r.stdout + r.stderr } catch { return '' }
  },
}
