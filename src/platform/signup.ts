import crypto from 'node:crypto'
import nodemailer from 'nodemailer'
import { decrypt, encrypt, randomSecret } from './crypto'
import { audit, q, q1 } from './db'
import { clearOwnerPassword, createTenant, secretsOf } from './provisioner'
import { deriveSecret } from '@/lib/tenantSecret'
import { domainError, emailOk, getTenant, logEvent, slugError } from './tenants'

/* ------------------------------------------------------------------ self-service sign-up */

export const signupEnabled = () => process.env.PLATFORM_SIGNUP === 'true'
const hash = (t: string) => crypto.createHash('sha256').update(t).digest('hex')
const SYSTEM = { id: 0, email: 'self-service signup' }
export const baseUrl = () => (process.env.PLATFORM_PUBLIC_URL || `http://localhost:${process.env.PORT || 3100}`).replace(/\/$/, '')

export type SignupInput = { name: string; email: string; password: string; business: string; slug: string; about: string; ip: string; honeypot: string; startedAt: number }

export async function sendMail(to: string, subject: string, text: string): Promise<boolean> {
  const host = process.env.PLATFORM_SMTP_HOST
  if (!host) { console.log(`[platform mail → ${to}] ${subject}\n${text}`); return false }
  const tr = nodemailer.createTransport({ host, port: Number(process.env.PLATFORM_SMTP_PORT || 587), secure: process.env.PLATFORM_SMTP_SECURE === 'true', auth: process.env.PLATFORM_SMTP_USER ? { user: process.env.PLATFORM_SMTP_USER, pass: process.env.PLATFORM_SMTP_PASS } : undefined })
  await tr.sendMail({ from: process.env.PLATFORM_SMTP_FROM || 'Website Builder <no-reply@localhost>', to, subject, text })
  return true
}

/** Step 1: store the request and email a verification link. Nothing is provisioned until the link is opened. */
export async function createSignup(i: SignupInput): Promise<{ error: string } | { token: string; emailed: boolean }> {
  // bots: a hidden field humans never fill, and a form that is submitted instantly
  if (i.honeypot || Date.now() - i.startedAt < 2500) return { error: 'Something went wrong. Please try again.' }
  const slug = i.slug.trim().toLowerCase(); const email = i.email.trim().toLowerCase()
  const err = !i.name.trim() ? 'Enter your name.' : !emailOk(email) ? 'Enter a valid email address.' : i.password.length < 10 ? 'Choose a password of at least 10 characters.'
    : !i.business.trim() ? 'Enter your business or site name.' : slugError(slug) || null
  if (err) return { error: err }
  // limits: per address, per IP and platform-wide
  const [perIp, perEmail, total] = await Promise.all([
    q1<{ n: number }>("select count(*)::int n from signups where ip=$1 and created_at > now() - interval '1 hour'", [i.ip]),
    q1<{ n: number }>("select count(*)::int n from signups where email=$1 and created_at > now() - interval '1 day'", [email]),
    q1<{ n: number }>("select count(*)::int n from signups where created_at > now() - interval '1 hour'"),
  ])
  if ((perIp?.n ?? 0) >= 5 || (perEmail?.n ?? 0) >= 3) return { error: 'Too many sign-up attempts. Please try again later.' }
  if ((total?.n ?? 0) >= Number(process.env.PLATFORM_SIGNUP_MAX_PER_HOUR || 60)) return { error: 'Sign-ups are very busy right now. Please try again in a little while.' }
  if (await q1('select 1 from tenants where slug=$1 union select 1 from signups where slug=$1 and status in (\'pending\',\'verified\',\'building\') and created_at > now() - interval \'1 day\'', [slug])) return { error: `The address "${slug}" is already taken. Try another.` }
  if (await q1("select 1 from tenants where lower(owner_email)=$1 and source='self'", [email]) && process.env.PLATFORM_SIGNUP_ALLOW_REPEAT !== 'true') return { error: 'There is already a site for this email address. Sign in to it, or contact support.' }
  const token = randomSecret(24)
  const brief = i.about.trim().length >= 10 ? { business: `${i.business.trim()}. ${i.about.trim()}`.slice(0, 1500) } : null
  await q('insert into signups (token_hash, email, owner_name, business_name, slug, brief, password_enc, ip) values ($1,$2,$3,$4,$5,$6,$7,$8)', [hash(token), email, i.name.trim().slice(0, 120), i.business.trim().slice(0, 120), slug, brief ? JSON.stringify(brief) : null, encrypt(i.password), i.ip])
  const link = `${baseUrl()}/platform/signup/verify?token=${token}`
  const emailed = await sendMail(email, 'Confirm your email to create your site', `Hi ${i.name.trim()},\n\nConfirm your email to create ${i.business.trim()}:\n\n${link}\n\nThe link works for 24 hours. If you did not ask for this, ignore this message.\n`).catch((e) => { console.error('signup mail failed', e?.message); return false })
  return { token, emailed }
}

/** Step 2 (the link): create the client on the Starter plan, then (optionally) have the AI build the first site. */
export async function verifySignup(token: string): Promise<{ error: string } | { token: string }> {
  const s = await q1<any>('select * from signups where token_hash=$1', [hash(token)])
  if (!s) return { error: 'This link is not valid.' }
  if (s.status !== 'pending') return { token }       // already used: just show progress
  if (Date.now() - new Date(s.created_at).getTime() > 24 * 3600_000) { await q("update signups set status='expired' where id=$1", [s.id]); return { error: 'This link has expired. Please sign up again.' } }
  const plan = await q1<{ id: number }>("select id from plans where slug='starter' limit 1")
  const r = await createTenant({ name: s.business_name, slug: s.slug, ownerEmail: s.email, ownerName: s.owner_name, planId: plan?.id ?? null, domain: '', env: 'production', notes: 'Self-service signup', ownerPassword: decrypt(s.password_enc), source: 'self' }, SYSTEM)
  if ('error' in r) { await q("update signups set status='failed', note=$2 where id=$1", [s.id, r.error]); return { error: r.error } }
  await q("update signups set status='verified', verified_at=now(), tenant_id=$2, password_enc='' where id=$1", [s.id, r.id])
  void followUp(s.id, r.id, s.brief).catch((e) => console.error('signup follow-up failed', e?.message))
  return { token }
}

async function followUp(signupId: number, tenantId: number, brief: { business: string } | null) {
  const deadline = Date.now() + 15 * 60_000
  let t = await getTenant(tenantId)
  while (t && t.status === 'provisioning' && Date.now() < deadline) { await new Promise((r) => setTimeout(r, 3000)); t = await getTenant(tenantId) }
  await clearOwnerPassword(tenantId)                 // the owner chose this password; we never keep it
  if (!t || t.status !== 'active') { await q("update signups set status='failed', note='The site could not be started.' where id=$1", [signupId]); return }
  if (!brief) { await q("update signups set status='ready' where id=$1", [signupId]); return }
  await q("update signups set status='building' where id=$1", [signupId])
  await logEvent(tenantId, 'Building the first site with AI…')
  const res = await buildSite(t.id, brief)
  await logEvent(tenantId, res.ok ? 'The AI built and published the first site.' : `The AI could not build the site (${res.error}). The starter page is in place.`, res.ok ? 'info' : 'warn')
  await q("update signups set status='ready', note=$2 where id=$1", [signupId, res.ok ? null : `AI build skipped: ${res.error}`])
}

/** Asks a running client site to design + publish its first site (HMAC-signed, never reachable from browsers). */
export async function buildSite(tenantId: number, brief: { business: string }): Promise<{ ok: true } | { ok: false; error: string }> {
  const t = await getTenant(tenantId); if (!t?.port) return { ok: false, error: 'no site' }
  const body = JSON.stringify({ brief }); const ts = String(Math.floor(Date.now() / 1000))
  const sig = crypto.createHmac('sha256', deriveSecret(secretsOf(t).payloadSecret, 'ops')).update(`${ts}.${body}`).digest('hex')
  try {
    const r = await fetch(`http://127.0.0.1:${t.port}/api/av/ops/build-site`, { method: 'POST', headers: { 'x-wb-sig': `${ts}.${sig}`, 'content-type': 'application/json' }, body, signal: AbortSignal.timeout(280_000) })
    const j: any = await r.json().catch(() => ({}))
    return r.ok ? { ok: true } : { ok: false, error: String(j.error || r.status).slice(0, 200) }
  } catch (e: any) { return { ok: false, error: String(e?.message || e).slice(0, 200) } }
}

export async function signupStatus(token: string) {
  const s = await q1<any>('select s.status, s.note, s.business_name, s.email, t.status as tenant_status, t.site_url, t.slug from signups s left join tenants t on t.id=s.tenant_id where s.token_hash=$1', [hash(token)])
  return s as { status: string; note: string | null; business_name: string; email: string; tenant_status: string | null; site_url: string | null; slug: string } | null
}
