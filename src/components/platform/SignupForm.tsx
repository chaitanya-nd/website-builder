'use client'
import { useActionState, useState } from 'react'
import { signupAction } from '@/app/(platform)/platform/signup/actions'

export function SignupForm() {
  const [st, act, pending] = useActionState(signupAction, undefined)
  const [started] = useState(() => Date.now())
  const [slug, setSlug] = useState(''); const [touched, setTouched] = useState(false)
  const auto = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 28)
  return (
    <form action={act}>
      {st?.error && <div className="d-msg err" role="alert">{st.error}</div>}
      <input type="hidden" name="started" value={started} />
      <div style={{ position: 'absolute', left: -9999 }} aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label htmlFor="n">Your name</label><input id="n" name="name" className="d-in" autoComplete="name" required />
      <label htmlFor="e">Email</label><input id="e" name="email" className="d-in" type="email" autoComplete="email" required />
      <label htmlFor="p">Password <small>(10+ characters)</small></label><input id="p" name="password" className="d-in" type="password" autoComplete="new-password" minLength={10} required />
      <label htmlFor="b">Business or site name</label>
      <input id="b" name="business" className="d-in" required onChange={(e) => { if (!touched) setSlug(auto(e.target.value)) }} />
      <label htmlFor="s">Your site address</label>
      <input id="s" name="slug" className="d-in" required pattern="[a-z][a-z0-9-]{1,28}[a-z0-9]" value={slug} onChange={(e) => { setTouched(true); setSlug(auto(e.target.value)) }} />
      <label htmlFor="a">Tell us about your business <small>(optional: the AI will build your first site from this)</small></label>
      <textarea id="a" name="about" className="d-in" rows={4} placeholder="What you do, where, and who your customers are." />
      <button className="d-btn pri" style={{ width: '100%', height: 46, marginTop: 22, fontSize: 15 }} disabled={pending}>{pending ? 'Creating…' : 'Create my site'}</button>
    </form>
  )
}
