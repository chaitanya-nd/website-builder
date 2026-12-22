import { platformEnabled } from '@/platform/db'
import { wakeTenant } from '@/platform/provisioner'

export const dynamic = 'force-dynamic'
const woken = new Map<string, number>()

/** A sleeping client's domain points here: start the site, show a short "waking up" page that reloads itself. */
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  if (!platformEnabled()) return new Response('no', { status: 404 })
  const { slug } = await params
  if (!/^[a-z0-9-]+$/.test(slug)) return new Response('no', { status: 404 })
  if ((woken.get(slug) || 0) < Date.now() - 60_000) { woken.set(slug, Date.now()); void wakeTenant(slug) }
  return new Response('<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="4"><meta name="robots" content="noindex"><title>Waking up…</title><body style="font:18px system-ui;display:grid;place-items:center;height:100vh;margin:0;color:#444"><div style="text-align:center"><h2>Just a moment…</h2><p>This site is waking up. It will load automatically.</p></div>', { status: 503, headers: { 'content-type': 'text/html; charset=utf-8', 'retry-after': '5', 'cache-control': 'no-store' } })
}
