'use client'
import { useDocumentInfo } from '@payloadcms/ui'
import { useEffect, useRef, useState } from 'react'

/** Makes the visual builder the default editor: opening a document (or "Add new") goes straight to it.
 *  `?classic=1` keeps the classic form. If a new draft can't be created (missing required fields), the classic form stays. */
export function BuilderRedirect() {
  const { id, collectionSlug } = useDocumentInfo() as any
  const [cover, setCover] = useState(false)
  const started = useRef(false)
  useEffect(() => {
    if (!collectionSlug || started.current) return
    if (new URLSearchParams(location.search).has('classic')) return
    if (/\/versions|\/api(\/|$)/.test(location.pathname)) return
    started.current = true
    setCover(true)
    if (id) { location.replace(`/admin/builder?c=${collectionSlug}&id=${id}`); return }
    fetch(`/api/${collectionSlug}?draft=true`, { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ title: 'Untitled', slug: `untitled-${Date.now().toString(36)}`, ...(collectionSlug === 'pages' ? { hideContactBand: true } : {}) }) })
      .then((r) => r.json().then((d) => ({ ok: r.ok, d })))
      .then(({ ok, d }) => { const nid = d?.doc?.id; if (ok && nid) location.replace(`/admin/builder?c=${collectionSlug}&id=${nid}`); else setCover(false) })
      .catch(() => setCover(false))
  }, [id, collectionSlug])
  return cover ? <div style={{ position: 'fixed', inset: 0, zIndex: 1900, background: '#fff', color: '#1e1e1e', display: 'flex', alignItems: 'center', justifyContent: 'center', font: '15px system-ui' }}>Opening the editor…</div> : null
}
