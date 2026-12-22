'use server'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { platformEnabled } from '@/platform/db'
import { createSignup, signupEnabled } from '@/platform/signup'

const s = (f: FormData, k: string) => String(f.get(k) ?? '')

export async function signupAction(_: { error?: string } | undefined, f: FormData) {
  if (!platformEnabled() || !signupEnabled()) return { error: 'Sign-up is not open.' }
  const h = await headers()
  const ip = (h.get('x-forwarded-for') || h.get('x-real-ip') || 'local').split(',')[0]!.trim().slice(0, 64)
  const r = await createSignup({ name: s(f, 'name'), email: s(f, 'email'), password: s(f, 'password'), business: s(f, 'business'), slug: s(f, 'slug'), about: s(f, 'about'), ip, honeypot: s(f, 'website'), startedAt: Number(s(f, 'started')) || Date.now() })
  if ('error' in r) return { error: r.error }
  // In local/dev (no SMTP) there is no inbox, so the check-email page can show the link itself.
  redirect(`/platform/signup/check?e=${encodeURIComponent(s(f, 'email'))}${!r.emailed && process.env.PLATFORM_SIGNUP_SHOW_LINK === 'true' ? `&t=${r.token}` : ''}`)
}
