'use client'
import { useState } from 'react'

export function InviteForm() {
  const [email, setEmail] = useState(''); const [name, setName] = useState(''); const [role, setRole] = useState('editor')
  const [busy, setBusy] = useState(false); const [msg, setMsg] = useState<{ ok: boolean; text: string; link?: string } | null>(null)
  const send = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setMsg(null)
    const r = await fetch('/api/av/team/invite', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, name, role }) })
    const d = await r.json().catch(() => ({}))
    setBusy(false)
    if (!r.ok) return setMsg({ ok: false, text: d.error || 'Could not send the invite.' })
    setMsg({ ok: true, text: d.emailed ? `Invitation emailed to ${email}.` : `Account created for ${email}. Email is not set up, so share this link with them:`, link: d.emailed ? undefined : d.link })
    setEmail(''); setName('')
  }
  return (
    <form onSubmit={send} style={{ display: 'grid', gap: 12 }}>
      {msg && <div className={'d-msg' + (msg.ok ? '' : ' err')} style={{ wordBreak: 'break-all' }}>{msg.text}{msg.link && <><br /><code>{msg.link}</code></>}</div>}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 180px', gap: 10 }}>
        <input className="d-in" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="d-in" type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <select className="d-in" value={role} onChange={(e) => setRole(e.target.value)}><option value="editor">Editor</option><option value="seo">SEO manager</option><option value="author">Author</option><option value="contributor">Contributor</option><option value="admin">Administrator</option></select>
      </div>
      <div><button className="d-btn pri" disabled={busy}>{busy ? 'Sending…' : 'Send invite'}</button></div>
    </form>
  )
}
