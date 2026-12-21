'use client'
import { useEffect, useState } from 'react'

/** "Add new" for content types: make an empty draft and open it in the visual builder. */
export function NewContent({ slug }: { slug: string }) {
  const [err, setErr] = useState('')
  useEffect(() => {
    (async () => {
      const r = await fetch(`/api/${slug}?draft=true`, { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ title: 'Untitled', slug: `untitled-${Date.now().toString(36)}`, _status: 'draft', ...(slug === 'pages' ? { hideContactBand: true } : {}) }) })
      const d = await r.json().catch(() => ({}))
      const id = d?.doc?.id
      if (!r.ok || !id) { setErr(d?.errors?.[0]?.message || 'Could not create it. You may not have permission.'); return }
      location.replace(`/admin/builder?c=${slug}&id=${id}`)
    })()
  }, [slug])
  return err ? <div className="d-msg err">{err}</div> : <p style={{ color: '#667085' }}>Creating a draft…</p>
}
