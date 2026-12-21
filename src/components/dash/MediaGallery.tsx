'use client'
import { useCallback, useEffect, useRef, useState } from 'react'

type M = { id: number | string; alt?: string; title?: string; caption?: string; description?: string; filename?: string; mimeType?: string; filesize?: number; width?: number; height?: number; url?: string; thumbnailURL?: string; externalUrl?: string; createdAt?: string; sizes?: any }
const PER = 60
const thumb = (m: M) => (m.sizes?.thumbnail?.url || m.thumbnailURL || m.url || '') as string
const isImg = (m: M) => String(m.mimeType || '').startsWith('image/')
const size = (n?: number) => (!n ? '—' : n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`)
const when = (d?: string) => (d ? new Date(d).toLocaleString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '—')
const api = async (u: string, init?: RequestInit) => { const r = await fetch(u, { credentials: 'include', ...init, headers: { ...(init?.body && !(init.body instanceof FormData) ? { 'content-type': 'application/json' } : {}) } }); const d = await r.json().catch(() => ({})); if (!r.ok) throw new Error(d?.errors?.[0]?.message || d?.message || 'Something went wrong.'); return d }

/** WordPress-style media library: a grid of everything at once, search and filters, drag-and-drop upload, bulk select and an attachment-details panel. */
export function MediaGallery({ canDelete }: { canDelete: boolean }) {
  const [docs, setDocs] = useState<M[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [more, setMore] = useState(false)
  const [q, setQ] = useState('')
  const [type, setType] = useState('')
  const [month, setMonth] = useState('')
  const [sort, setSort] = useState('-createdAt')
  const [loading, setLoading] = useState(true)
  const [bulk, setBulk] = useState(false)
  const [picked, setPicked] = useState<Set<string>>(new Set())
  const [open, setOpen] = useState<number | null>(null)
  const [msg, setMsg] = useState<{ t: string; err?: boolean } | null>(null)
  const [drag, setDrag] = useState(false)
  const [up, setUp] = useState<string | null>(null)
  const fileIn = useRef<HTMLInputElement>(null)

  const where = useCallback(() => {
    const p = new URLSearchParams()
    let i = 0
    if (q.trim()) ['alt', 'filename', 'title', 'caption'].forEach((f, n) => p.set(`where[or][${n}][${f}][like]`, q.trim()))
    if (type === 'image') p.set('where[and][0][mimeType][contains]', 'image/')
    else if (type === 'video') p.set('where[and][0][mimeType][contains]', 'video/')
    else if (type === 'doc') p.set('where[and][0][mimeType][contains]', 'application/')
    if (month) { const [y, m] = month.split('-').map(Number); p.set('where[and][1][createdAt][greater_than_equal]', new Date(Date.UTC(y!, m! - 1, 1)).toISOString()); p.set('where[and][2][createdAt][less_than]', new Date(Date.UTC(y!, m!, 1)).toISOString()) }
    void i
    return p.toString()
  }, [q, type, month])

  const load = useCallback(async (reset = true, pg = 1) => {
    if (reset) setLoading(true)
    try {
      const d = await api(`/api/media?limit=${PER}&page=${pg}&depth=0&sort=${sort}&${where()}`)
      setDocs((o) => (reset ? d.docs : [...o, ...d.docs])); setTotal(d.totalDocs); setMore(d.hasNextPage); setPage(pg)
    } catch (e: any) { setMsg({ t: e.message, err: true }) }
    setLoading(false)
  }, [sort, where])
  useEffect(() => { const t = setTimeout(() => load(true, 1), 250); return () => clearTimeout(t) }, [load])

  const upload = async (files: FileList | File[] | null) => {
    const list = Array.from(files || []); if (!list.length) return
    let ok = 0
    for (let i = 0; i < list.length; i++) {
      setUp(`Uploading ${i + 1} of ${list.length}…`)
      try { const fd = new FormData(); fd.append('file', list[i]!); fd.append('_payload', JSON.stringify({ alt: list[i]!.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ') })); await api('/api/media', { method: 'POST', body: fd }); ok++ } catch (e: any) { setMsg({ t: `${list[i]!.name}: ${e.message}`, err: true }) }
    }
    setUp(null); if (ok) { setMsg({ t: `${ok} file${ok === 1 ? '' : 's'} uploaded.` }); load(true, 1) }
  }
  const months = (() => { const out: { v: string; l: string }[] = []; const d = new Date(); for (let i = 0; i < 24; i++) { out.push({ v: `${d.getFullYear()}-${d.getMonth() + 1}`, l: d.toLocaleString('en-US', { month: 'long', year: 'numeric' }) }); d.setMonth(d.getMonth() - 1) } return out })()
  const delMany = async () => {
    if (!picked.size || !confirm(`Permanently delete ${picked.size} file${picked.size === 1 ? '' : 's'}? This cannot be undone.`)) return
    let n = 0; for (const id of picked) { try { await api(`/api/media/${id}`, { method: 'DELETE' }); n++ } catch { /* skip */ } }
    setPicked(new Set()); setBulk(false); setMsg({ t: `${n} deleted.` }); load(true, 1)
  }
  const cur = open !== null ? docs[open] : null

  return (
    <div onDragOver={(e) => { e.preventDefault(); setDrag(true) }} onDragLeave={(e) => { if (e.currentTarget === e.target) setDrag(false) }} onDrop={(e) => { e.preventDefault(); setDrag(false); upload(e.dataTransfer.files) }}>
      <style>{CSS}</style>
      <div className="d-h1"><h1>Media Library</h1><span className="sp" />
        <input ref={fileIn} type="file" multiple hidden onChange={(e) => { upload(e.target.files); e.target.value = '' }} />
        <button className="d-btn pri" onClick={() => fileIn.current?.click()}>+ Add media file</button>
      </div>
      <div className="mg-bar">
        <select className="d-in" value={type} onChange={(e) => setType(e.target.value)}><option value="">All media items</option><option value="image">Images</option><option value="video">Video</option><option value="doc">Documents</option></select>
        <select className="d-in" value={month} onChange={(e) => setMonth(e.target.value)}><option value="">All dates</option>{months.map((m) => <option key={m.v} value={m.v}>{m.l}</option>)}</select>
        <select className="d-in" value={sort} onChange={(e) => setSort(e.target.value)}><option value="-createdAt">Newest first</option><option value="createdAt">Oldest first</option><option value="filename">Name A–Z</option><option value="-filesize">Largest first</option></select>
        <button className={`d-btn ${bulk ? 'pri' : ''}`} onClick={() => { setBulk(!bulk); setPicked(new Set()) }}>{bulk ? 'Cancel selection' : 'Bulk select'}</button>
        {bulk && canDelete && <button className="d-btn bad" disabled={!picked.size} onClick={delMany}>Delete permanently{picked.size ? ` (${picked.size})` : ''}</button>}
        <span style={{ flex: 1 }} />
        <input className="d-in" placeholder="Search media items…" value={q} onChange={(e) => setQ(e.target.value)} style={{ width: 260 }} />
      </div>
      {msg && <div className={`d-msg ${msg.err ? 'err' : 'ok'}`} onClick={() => setMsg(null)}>{msg.t}</div>}
      {up && <div className="d-msg ok">{up}</div>}
      <div className="mg-count">{loading ? 'Loading…' : `Showing ${docs.length.toLocaleString()} of ${total.toLocaleString()} media items`}</div>
      <div className={`mg-drop ${drag ? 'on' : ''}`}>
        {!loading && !docs.length && <div className="d-empty">No media found. Drop files here to upload.</div>}
        <div className="mg-grid">
          {docs.map((m, i) => {
            const on = picked.has(String(m.id))
            return (
              <button key={m.id} className={`mg-it ${on ? 'on' : ''}`} title={m.filename} onClick={() => (bulk ? setPicked((s) => { const n = new Set(s); n.has(String(m.id)) ? n.delete(String(m.id)) : n.add(String(m.id)); return n }) : setOpen(i))}>
                {isImg(m) ? <img src={thumb(m)} alt={m.alt || ''} loading="lazy" /> : <span className="mg-file"><b>{(m.filename || '').split('.').pop()?.toUpperCase()}</b><small>{m.filename}</small></span>}
                {bulk && <i className="mg-chk">{on ? '✓' : ''}</i>}
              </button>
            )
          })}
        </div>
        {more && <div style={{ textAlign: 'center', margin: '22px 0 8px' }}><button className="d-btn" onClick={() => load(false, page + 1)}>Load more</button></div>}
        {drag && <div className="mg-over">Drop files to upload</div>}
      </div>
      {cur && open !== null && <Details key={cur.id} m={cur} canDelete={canDelete} hasPrev={open > 0} hasNext={open < docs.length - 1} onPrev={() => setOpen(open - 1)} onNext={() => setOpen(open + 1)} onClose={() => setOpen(null)}
        onSaved={(n) => setDocs((o) => o.map((x) => (x.id === n.id ? { ...x, ...n } : x)))} onDeleted={() => { setDocs((o) => o.filter((x) => x.id !== cur.id)); setTotal((t) => t - 1); setOpen(null); setMsg({ t: 'File deleted.' }) }} />}
    </div>
  )
}

function Details({ m, canDelete, hasPrev, hasNext, onPrev, onNext, onClose, onSaved, onDeleted }: { m: M; canDelete: boolean; hasPrev: boolean; hasNext: boolean; onPrev: () => void; onNext: () => void; onClose: () => void; onSaved: (m: M) => void; onDeleted: () => void }) {
  const [f, setF] = useState({ alt: m.alt || '', title: m.title || '', caption: m.caption || '', description: m.description || '' })
  const [state, setState] = useState<'' | 'saving' | 'saved' | 'err'>('')
  const [err, setErr] = useState('')
  const [copied, setCopied] = useState(false)
  const [dim, setDim] = useState<[number, number] | null>(null)
  const url = m.externalUrl || m.url || ''
  const abs = typeof window !== 'undefined' ? new URL(url, window.location.origin).href : url
  const dirty = f.alt !== (m.alt || '') || f.title !== (m.title || '') || f.caption !== (m.caption || '') || f.description !== (m.description || '')
  const save = async () => {
    setState('saving'); setErr('')
    try { const d = await api(`/api/media/${m.id}`, { method: 'PATCH', body: JSON.stringify(f) }); onSaved({ id: m.id, ...(d.doc || f) }); setState('saved') } catch (e: any) { setErr(e.message); setState('err') }
  }
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); const t = (e.target as HTMLElement).tagName; if (t === 'INPUT' || t === 'TEXTAREA') return; if (e.key === 'ArrowLeft' && hasPrev) onPrev(); if (e.key === 'ArrowRight' && hasNext) onNext() }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  })
  const del = async () => { if (!confirm('You are about to permanently delete this file. This cannot be undone.')) return; try { await api(`/api/media/${m.id}`, { method: 'DELETE' }); onDeleted() } catch (e: any) { setErr(e.message); setState('err') } }
  const ft = (m.mimeType || '').split('/')
  return (
    <div className="mg-modal" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="mg-card">
        <div className="mg-head"><b>Attachment details</b><span style={{ flex: 1 }} />
          <button className="mg-nav" disabled={!hasPrev} onClick={onPrev} aria-label="Previous">‹</button><button className="mg-nav" disabled={!hasNext} onClick={onNext} aria-label="Next">›</button>
          <button className="mg-nav" onClick={onClose} aria-label="Close">✕</button></div>
        <div className="mg-body">
          <div className="mg-prev">{isImg(m) ? <img src={url} alt={f.alt} onLoad={(e) => setDim([e.currentTarget.naturalWidth, e.currentTarget.naturalHeight])} /> : <div className="mg-file big"><b>{(m.filename || '').split('.').pop()?.toUpperCase()}</b></div>}</div>
          <div className="mg-side">
            <div className="mg-meta">
              <div><b>Uploaded on:</b> {when(m.createdAt)}</div>
              <div><b>File name:</b> {m.filename}</div>
              <div><b>File type:</b> {ft[0] === 'image' ? ft[1]?.toUpperCase() : m.mimeType}</div>
              <div><b>File size:</b> {size(m.filesize)}</div>
              {isImg(m) && (m.width || dim) ? <div><b>Dimensions:</b> {m.width || dim?.[0]} by {m.height || dim?.[1]} pixels</div> : null}
            </div>
            <label>Alternative Text<input className="d-in" value={f.alt} onChange={(e) => setF({ ...f, alt: e.target.value })} /></label>
            <small><a href="https://www.w3.org/WAI/tutorials/images/decision-tree/" target="_blank" rel="noreferrer">Describe the purpose of the image</a>. Leave empty if the image is purely decorative.</small>
            <label>Title<input className="d-in" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></label>
            <label>Caption<textarea className="d-in" rows={2} value={f.caption} onChange={(e) => setF({ ...f, caption: e.target.value })} /></label>
            <label>Description<textarea className="d-in" rows={3} value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></label>
            <label>File URL<input className="d-in" readOnly value={abs} onFocus={(e) => e.currentTarget.select()} /></label>
            <div className="mg-row"><button className="d-btn" onClick={() => { navigator.clipboard?.writeText(abs); setCopied(true); setTimeout(() => setCopied(false), 1500) }}>{copied ? 'Copied ✓' : 'Copy URL to clipboard'}</button>
              <a className="d-btn" href={url} target="_blank" rel="noreferrer">View media file</a>
              <a className="d-btn" href={url} download={m.filename}>Download file</a></div>
            <div className="mg-row" style={{ marginTop: 6 }}>
              <button className="d-btn pri" disabled={!dirty || state === 'saving'} onClick={save}>{state === 'saving' ? 'Saving…' : 'Save changes'}</button>
              {state === 'saved' && !dirty && <span className="mg-ok">Saved ✓</span>}
              {canDelete && <button className="mg-del" onClick={del}>Delete permanently</button>}
            </div>
            {state === 'err' && <div className="d-msg err">{err}</div>}
          </div>
        </div>
      </div>
    </div>
  )
}

const CSS = `
.mg-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 14px;padding:12px;background:#fff;border:1px solid var(--d-line);border-radius:14px;box-shadow:var(--d-sh)}
.mg-bar .d-in{height:38px}
.mg-count{color:var(--d-dim);font-size:13.5px;margin:0 2px 10px}
.mg-drop{position:relative;min-height:300px;border:2px dashed transparent;border-radius:14px;padding:2px}.mg-drop.on{border-color:var(--d-acc);background:var(--d-acc-soft)}
.mg-over{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700;color:var(--d-acc);background:#eef0ff99;border-radius:12px}
.mg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.mg-it{position:relative;aspect-ratio:1;border:0;padding:0;border-radius:12px;overflow:hidden;background:#e9ebf4;cursor:pointer;box-shadow:0 1px 3px #1018281a;transition:transform .12s,box-shadow .12s}
.mg-it:hover{transform:translateY(-2px);box-shadow:0 8px 20px #10182826}
.mg-it img{width:100%;height:100%;object-fit:cover;display:block}
.mg-it.on{outline:3px solid var(--d-acc);outline-offset:-3px}
.mg-chk{position:absolute;top:8px;right:8px;width:24px;height:24px;border-radius:7px;background:#fff;border:2px solid #cfd3e6;color:#fff;font-style:normal;font-weight:700;display:flex;align-items:center;justify-content:center}
.mg-it.on .mg-chk{background:var(--d-acc);border-color:var(--d-acc)}
.mg-file{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;height:100%;padding:10px;color:#667085;text-align:center}.mg-file b{font-size:22px;color:#475467}.mg-file small{font-size:11px;word-break:break-all;max-height:3.2em;overflow:hidden}
.mg-file.big{background:#eef0f7;border-radius:12px;height:100%;min-height:260px}
.mg-modal{position:fixed;inset:0;z-index:80;background:#0b0d1ecc;display:flex;align-items:center;justify-content:center;padding:28px}
.mg-card{background:#fff;border-radius:16px;width:min(1180px,100%);max-height:calc(100vh - 56px);display:flex;flex-direction:column;overflow:hidden;box-shadow:0 30px 80px #0008}
.mg-head{display:flex;align-items:center;gap:6px;padding:12px 18px;border-bottom:1px solid var(--d-line)}
.mg-nav{width:36px;height:36px;border-radius:9px;border:1px solid var(--d-line);background:#fff;font-size:18px;cursor:pointer;color:var(--d-ink)}.mg-nav:disabled{opacity:.35;cursor:default}.mg-nav:hover:not(:disabled){background:#f4f5fb}
.mg-body{display:grid;grid-template-columns:minmax(0,1fr) 360px;min-height:0;overflow:hidden}
.mg-prev{background:#f1f2f8;display:flex;align-items:center;justify-content:center;padding:22px;min-height:0;overflow:auto}.mg-prev img{max-width:100%;max-height:calc(100vh - 170px);object-fit:contain;border-radius:8px;background:repeating-conic-gradient(#e6e8f2 0 25%,#f6f7fb 0 50%) 0 0/16px 16px}
.mg-side{padding:18px 20px;overflow:auto;display:grid;gap:10px;align-content:start;border-left:1px solid var(--d-line)}
.mg-side label{display:grid;gap:5px;font-weight:600;font-size:13px;color:#344054}.mg-side .d-in{font-weight:400;width:100%}
.mg-side small{color:var(--d-dim);font-size:12.5px;margin-top:-4px}.mg-side small a{color:var(--d-acc)}
.mg-meta{display:grid;gap:3px;font-size:13px;color:#475467;padding-bottom:10px;border-bottom:1px solid var(--d-line)}.mg-meta b{color:#101828}
.mg-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.mg-row .d-btn{height:34px;font-size:13px}
.mg-ok{color:#12a150;font-weight:600;font-size:13px}
.mg-del{margin-left:auto;background:none;border:0;color:#d92d20;font:inherit;font-size:13px;cursor:pointer;text-decoration:underline}
@media(max-width:900px){.mg-body{grid-template-columns:1fr;overflow:auto}.mg-side{border-left:0;border-top:1px solid var(--d-line)}}
`
