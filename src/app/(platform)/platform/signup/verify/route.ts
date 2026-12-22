import { NextResponse } from 'next/server'
import { platformEnabled } from '@/platform/db'
import { signupEnabled, verifySignup } from '@/platform/signup'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  if (!platformEnabled() || !signupEnabled()) return new NextResponse(null, { status: 404 })
  const url = new URL(req.url); const token = url.searchParams.get('token') || ''
  const base = process.env.PLATFORM_PUBLIC_URL || url.origin
  if (!/^[A-Za-z0-9_-]{16,80}$/.test(token)) return NextResponse.redirect(`${base}/platform/signup?error=link`, 303)
  const r = await verifySignup(token)
  if ('error' in r) return new NextResponse(`<!doctype html><meta charset="utf-8"><title>Link problem</title><body style="font:18px system-ui;display:grid;place-items:center;height:100vh;margin:0"><div style="text-align:center"><h2>${r.error.replace(/[<>&]/g, '')}</h2><p><a href="/platform/signup">Start again</a></p></div>`, { status: 400, headers: { 'content-type': 'text/html; charset=utf-8' } })
  return NextResponse.redirect(`${base}/platform/signup/status/${token}`, 303)
}
