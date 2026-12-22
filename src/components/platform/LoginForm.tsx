'use client'
import { useActionState } from 'react'
import { loginAction } from '@/app/(platform)/platform/actions'

export function LoginForm() {
  const [st, act, pending] = useActionState(loginAction, undefined)
  return (
    <form action={act}>
      {st?.error && <div className="d-msg err" role="alert">{st.error}</div>}
      <label htmlFor="e">Email</label><input id="e" name="email" className="d-in" type="email" autoComplete="username" autoFocus required />
      <label htmlFor="p">Password</label><input id="p" name="password" className="d-in" type="password" autoComplete="current-password" required />
      <button className="d-btn pri" style={{ width: '100%', height: 46, marginTop: 24, fontSize: 15 }} disabled={pending}>{pending ? 'Signing in…' : 'Sign in'}</button>
    </form>
  )
}
