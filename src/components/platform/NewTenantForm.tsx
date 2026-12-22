'use client'
import { useActionState, useState } from 'react'
import { createTenantAction } from '@/app/(platform)/platform/actions'

type Plan = { id: number; name: string; price_month: number }
const slugify = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30)

export function NewTenantForm({ plans, base }: { plans: Plan[]; base: string }) {
  const [state, act, pending] = useActionState(createTenantAction, undefined)
  const [name, setName] = useState(''); const [slug, setSlug] = useState(''); const [touched, setTouched] = useState(false)
  return (
    <form action={act} className="p-form">
      {state?.error && <div className="d-msg err" role="alert">{state.error}</div>}
      <div className="d-card">
        <h3>1 · The client</h3>
        <div className="p-two">
          <label>Business / site name<input className="d-in" name="name" required value={name} onChange={(e) => { setName(e.target.value); if (!touched) setSlug(slugify(e.target.value)) }} placeholder="Acme Furniture" /></label>
          <label>Site address<div className="p-addr"><input className="d-in" name="slug" required value={slug} onChange={(e) => { setTouched(true); setSlug(slugify(e.target.value)) }} placeholder="acme" /><span>{base ? `.${base}` : '(local port)'}</span></div></label>
        </div>
        <div className="p-two">
          <label>Owner name<input className="d-in" name="ownerName" placeholder="Jane Doe" /></label>
          <label>Owner email (their CMS login)<input className="d-in" type="email" name="ownerEmail" required placeholder="jane@acme.com" /></label>
        </div>
      </div>
      <details className="d-card">
        <summary style={{ cursor: 'pointer', fontWeight: 700 }}>Advanced (optional): plan, domain, environment, notes</summary>
        <p style={{ color: 'var(--d-dim)' }}>Not needed to get started. The plan only sets limits (pages, team seats, storage, AI requests) and can be changed any time; the first plan is used by default. Staging blocks search engines until you go live.</p>
        <div className="p-two">
          <label>Plan<select className="d-in" name="planId" defaultValue={plans[0]?.id}>{plans.map((p) => <option key={p.id} value={p.id}>{p.name} — ${p.price_month}/mo</option>)}</select></label>
          <label>Environment<select className="d-in" name="env" defaultValue="staging"><option value="staging">Staging — search engines blocked</option><option value="production">Production — can be indexed</option></select></label>
        </div>
        <label>Custom domain <small>(optional — they must point DNS here first)</small><input className="d-in" name="domain" placeholder="www.acme.com" /></label>
        <label>Internal notes<textarea className="d-in" name="notes" rows={3} style={{ height: 'auto', padding: 10 }} /></label>
      </details>
      <div className="p-actions">
        <button className="d-btn pri" disabled={pending}>{pending ? 'Creating…' : 'Create client & CMS'}</button>
        <small>Creates the client&rsquo;s own database and site, then a one-time owner password is shown on the next screen.</small>
      </div>
    </form>
  )
}
