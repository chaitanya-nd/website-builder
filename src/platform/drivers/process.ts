import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import type { Driver, RunCtx } from './types'

const ROOT = process.cwd()
export const tenantDir = (slug: string) => path.join(ROOT, '.platform', 'tenants', slug)

function run(cmd: string, args: string[], env: Record<string, string>, log: RunCtx['log']) {
  return new Promise<void>((resolve, reject) => {
    const c = spawn(cmd, args, { cwd: ROOT, env: env as any })
    let tail = ''
    const onData = (b: Buffer) => { tail = (tail + b.toString()).slice(-4000) }
    c.stdout.on('data', onData); c.stderr.on('data', onData)
    c.on('error', reject)
    c.on('close', async (code) => {
      const clean = tail.replace(/\x1B\[[0-9;]*[A-Za-z]/g, '').replace(/[\u2800-\u28FF]/g, '')
      const lines = clean.trim().split('\n').slice(-6).join(' | ')
      const done = clean.split('\n').filter((l) => /owner|starter content/i.test(l)).map((l) => l.trim()).join(', ')
      if (code === 0) { await log(`Setup finished${done ? ': ' + done : ''}.`); resolve() } else reject(new Error(`init failed (exit ${code}): ${lines.slice(-600)}`))
    })
  })
}

const alive = (pid?: number | null) => { if (!pid) return false; try { process.kill(pid, 0); return true } catch { return false } }

export const processDriver: Driver = {
  name: 'process',
  async init(ctx, opts) {
    const args = ['exec', 'tsx', 'scripts/tenant-init.ts', ...(opts?.resetOwner ? ['--reset-owner'] : [])]
    await run('pnpm', args, ctx.env, ctx.log)
  },
  async start(ctx) {
    const dir = tenantDir(ctx.tenant.slug); fs.mkdirSync(dir, { recursive: true })
    const out = fs.openSync(path.join(dir, 'site.log'), 'a')
    const c = spawn('pnpm', ['exec', 'next', 'dev', '-p', ctx.env.PORT, '-H', '127.0.0.1'], { cwd: ROOT, env: ctx.env as any, detached: true, stdio: ['ignore', out, out] })
    c.unref()
    return { pid: c.pid }
  },
  async stop(t) {
    if (!t.pid) return
    try { process.kill(-t.pid, 'SIGTERM') } catch { try { process.kill(t.pid, 'SIGTERM') } catch { /* already gone */ } }
    for (let i = 0; i < 20 && alive(t.pid); i++) await new Promise((r) => setTimeout(r, 250))
    if (alive(t.pid)) { try { process.kill(-t.pid, 'SIGKILL') } catch { /* gone */ } }
  },
  async running(t) { return alive(t.pid) },
  async remove(t) {
    await this.stop(t)
    fs.rmSync(tenantDir(t.slug), { recursive: true, force: true })
    fs.rmSync(path.join(ROOT, '.next-tenants', t.slug), { recursive: true, force: true })
  },
  async logs(t, lines = 80) {
    try { return fs.readFileSync(path.join(tenantDir(t.slug), 'site.log'), 'utf8').split('\n').slice(-lines).join('\n') } catch { return '' }
  },
}
