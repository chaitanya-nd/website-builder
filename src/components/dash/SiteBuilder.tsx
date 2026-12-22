'use client'
import { useState } from 'react'

type Proposal = { reply: string; siteName?: string; tagline?: string; design?: Record<string, string>; menu: { label: string; slug: string }[]; pages: { title: string; slug: string; sections: { blockType: string; heading?: string; blockName?: string }[] }[]; warnings: string[] }

export function SiteBuilder() {
  const [f, setF] = useState({ business: '', audience: '', goal: '', tone: '', pages: '' })
  const [busy, setBusy] = useState<'' | 'plan' | 'apply'>(''); const [err, setErr] = useState(''); const [p, setP] = useState<Proposal | null>(null); const [done, setDone] = useState<string | null>(null)
  const post = async (body: unknown) => {
    const r = await fetch('/api/av/ai/site', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
    const d = await r.json().catch(() => ({})); if (!r.ok) throw new Error(d.error || 'Something went wrong.'); return d
  }
  const plan = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy('plan'); setErr(''); setP(null); setDone(null)
    try { const d = await post({ action: 'plan', brief: { ...f, pages: f.pages.split(',').map((s) => s.trim()).filter(Boolean) } }); setP(d.proposal) } catch (x: any) { setErr(x.message) }
    setBusy('')
  }
  const apply = async (publish: boolean) => {
    setBusy('apply'); setErr('')
    try { const d = await post({ action: 'apply', proposal: p, publish }); setDone(`${publish ? 'Published' : 'Saved as drafts'}: ${[...d.updated, ...d.created].join(', ') || 'nothing new'}.${publish ? '' : ' Review them under Pages, then publish.'}`) } catch (x: any) { setErr(x.message) }
    setBusy('')
  }
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<any>) => setF({ ...f, [k]: e.target.value })
  return (
    <div style={{ display: 'grid', gap: 22 }}>
      <form onSubmit={plan} className="d-card" style={{ display: 'grid', gap: 12 }}>
        <label>About the business<textarea className="d-in" required minLength={10} rows={4} value={f.business} onChange={set('business')} placeholder="e.g. Maple Bakery is a family bakery in Pune making sourdough, cakes and custom wedding cakes. We deliver across the city." /></label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <label>Who are the customers?<input className="d-in" value={f.audience} onChange={set('audience')} placeholder="Families, offices, wedding planners" /></label>
          <label>Main goal of the site<input className="d-in" value={f.goal} onChange={set('goal')} placeholder="Get cake orders by phone" /></label>
          <label>Tone<input className="d-in" value={f.tone} onChange={set('tone')} placeholder="Warm and friendly" /></label>
          <label>Pages you want (optional)<input className="d-in" value={f.pages} onChange={set('pages')} placeholder="Home, Menu, About, Contact" /></label>
        </div>
        <div><button className="d-btn pri" disabled={!!busy}>{busy === 'plan' ? 'Designing your site… (up to a minute)' : p ? 'Design again' : 'Design my site'}</button></div>
      </form>
      {err && <div className="d-msg err">{err}</div>}
      {done && <div className="d-msg">{done}</div>}
      {p && (
        <div className="d-card" style={{ display: 'grid', gap: 14 }}>
          <div><b>{p.siteName}</b>{p.tagline && <> — {p.tagline}</>}<br /><span style={{ color: 'var(--d-dim)' }}>{p.reply}</span></div>
          {p.design?.brandColor && <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}><i style={{ width: 22, height: 22, borderRadius: 6, background: p.design.brandColor, display: 'inline-block' }} /> {p.design.brandColor} · {p.design.headingFont || 'Inter'} / {p.design.bodyFont || 'Inter'}</div>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 12 }}>
            {p.pages.map((pg) => (
              <div key={pg.slug} style={{ border: '1px solid var(--d-line,#e6e6ee)', borderRadius: 10, padding: 12 }}>
                <b>{pg.title}</b> <small style={{ color: 'var(--d-dim)' }}>/{pg.slug === 'home' ? '' : pg.slug + '/'}</small>
                <ol style={{ margin: '8px 0 0', paddingLeft: 18, fontSize: 13 }}>{pg.sections.map((s, i) => <li key={i}>{s.blockType}{s.heading ? `: ${s.heading}` : ''}</li>)}</ol>
              </div>))}
          </div>
          {p.warnings.length > 0 && <small style={{ color: 'var(--d-dim)' }}>Notes: {[...new Set(p.warnings)].slice(0, 4).join(' · ')}</small>}
          {!done && <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="d-btn" disabled={!!busy} onClick={() => apply(false)}>Save as drafts</button>
            <button className="d-btn pri" disabled={!!busy} onClick={() => apply(true)}>{busy === 'apply' ? 'Saving…' : 'Publish this site (also sets the menu)'}</button>
          </div>}
        </div>
      )}
    </div>
  )
}
