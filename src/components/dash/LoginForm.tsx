'use client'
import { useState } from 'react'

export function LoginForm({ next, initialError }: { next: string; initialError?: string }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState(initialError || '')
  const [busy, setBusy] = useState(false)
  const go = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setErr('')
    const r = await fetch('/api/av/admin-login', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, password, next }) })
    const d = await r.json().catch(() => ({}))
    if (!r.ok) { setErr(d.error || 'Could not sign in.'); setBusy(false); return }
    location.href = d.next || '/admin'
  }
  return (
    <form onSubmit={go}>
      {err && <div className="d-msg err" role="alert">{err}</div>}
      <label htmlFor="e">Email</label><input id="e" className="d-in" type="email" autoComplete="username" autoFocus required value={email} onChange={(e) => setEmail(e.target.value)} />
      <label htmlFor="p">Password</label><input id="p" className="d-in" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
      <button className="d-btn pri" style={{ width: '100%', height: 46, marginTop: 24, fontSize: 15 }} disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
    </form>
  )
}
