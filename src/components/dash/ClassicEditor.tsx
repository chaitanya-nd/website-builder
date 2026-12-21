'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { MediaPicker } from '@/components/admin/builder/Builder'
import { BUILDER_CSS } from '@/components/admin/builder/styles'

const api = async (u: string, init?: RequestInit) => {
  const r = await fetch(u, { credentials: 'include', ...init, headers: init?.body ? { 'content-type': 'application/json' } : undefined })
  const d = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(d?.errors?.[0]?.message || d?.message || 'Could not save.')
  return d
}
/** Pretty-print between block-level tags only; a paragraph / heading / list item stays on one line and inline tags are never touched. */
const BOX = 'address|article|aside|blockquote|div|dl|figure|footer|header|main|nav|ol|section|table|thead|tbody|tr|ul'
const LEAF = 'dt|dd|figcaption|h[1-6]|li|p|td|th'
const prettyBlocks = (h: string) => {
  let depth = 0
  const src = h
    .replace(new RegExp(`\\s*(</?(?:${BOX})\\b[^>]*>)\\s*`, 'gi'), '\n$1\n')
    .replace(new RegExp(`\\s*(<(?:${LEAF})\\b[^>]*>)`, 'gi'), '\n$1')
    .replace(new RegExp(`(</(?:${LEAF})>)\\s*`, 'gi'), '$1\n')
    .replace(/\s*(<hr\b[^>]*>)\s*/gi, '\n$1\n')
  return src.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
    const close = new RegExp(`^</(?:${BOX})>`, 'i').test(l)
    if (close) depth = Math.max(0, depth - 1)
    const out = '  '.repeat(depth) + l
    if (new RegExp(`^<(?:${BOX})\\b`, 'i').test(l) && !/\/>$/.test(l)) depth++
    return out
  }).join('\n')
}
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
const fmtDate = (d?: string) => (d ? new Date(d).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : '—')

/**
 * WordPress-style editor: title, permalink, Visual / Text (HTML) editing and a Publish box.
 * `view="code"` shows only the HTML source editor (line numbers, format, copy).
 */
export function ClassicEditor({ slug, id, view, liveBase, format, onSaved }: { slug: string; id: string; view: 'editor' | 'code'; liveBase: string; format: (h: string) => string; onSaved?: () => void }) {
  const [doc, setDoc] = useState<any>(null)
  const [html, setHtml] = useState('')
  const [title, setTitle] = useState('')
  const [pslug, setPslug] = useState('')
  const [mode, setMode] = useState<'visual' | 'text'>('visual')
  const [cats, setCats] = useState<any[]>([])
  const [picked, setPicked] = useState<number[]>([])
  const [dirty, setDirty] = useState(false)
  const [busy, setBusy] = useState('')
  const [msg, setMsg] = useState<{ t: string; err?: boolean } | null>(null)
  const [media, setMedia] = useState(false)
  const [copied, setCopied] = useState(false)
  const [editSlug, setEditSlug] = useState(false)
  const vis = useRef<HTMLDivElement>(null)
  const saved = useRef('')

  useEffect(() => {
    (async () => {
      const [d, s] = await Promise.all([api(`/api/${slug}/${id}?depth=0&draft=true`), api(`/api/av/builder/schema?c=${slug}&id=${id}`)])
      const body = String(d.contentHtml || s.bodyHtml || '')
      setDoc({ ...d, hasBody: !!s.hasBody }); setHtml(body); setTitle(d.title || ''); setPslug(d.slug || ''); setPicked((d.categories || []).map((c: any) => (typeof c === 'object' ? c.id : c)))
      saved.current = JSON.stringify([d.title, d.slug, body, d.categories])
      if (slug === 'posts') api('/api/categories?limit=100&depth=0&sort=name').then((r) => setCats(r.docs || [])).catch(() => null)
    })().catch((e) => setMsg({ t: e.message, err: true }))
  }, [slug, id])

  // keep the visual surface in sync when switching modes / after load
  useEffect(() => { if (mode === 'visual' && vis.current && view === 'editor') vis.current.innerHTML = html }, [mode, view, doc]) // eslint-disable-line react-hooks/exhaustive-deps
  // the code view opens pretty-printed (stored HTML is often one long line)
  useEffect(() => { if (view === 'code' && doc?.hasBody && html && html.split('\n').length < 4) setHtml(prettyBlocks(html)) }, [view, doc]) // eslint-disable-line react-hooks/exhaustive-deps
  const mark = useCallback(() => setDirty(true), [])
  const fromVisual = () => { if (vis.current) { setHtml(vis.current.innerHTML); mark() } }
  const exec = (cmd: string, val?: string) => { vis.current?.focus(); document.execCommand(cmd, false, val); fromVisual() }
  const insertHtml = (h: string) => { vis.current?.focus(); document.execCommand('insertHTML', false, h); fromVisual() }

  const save = async (status?: 'draft' | 'published') => {
    setBusy(status || 'draft'); setMsg(null)
    try {
      const body: any = { title, slug: pslug, ...(doc?.hasBody ? { contentHtml: html } : {}), ...(slug === 'posts' ? { categories: picked } : {}) }
      if (status === 'published') { body._status = 'published'; await api(`/api/${slug}/${id}`, { method: 'PATCH', body: JSON.stringify(body) }) }
      else await api(`/api/${slug}/${id}?draft=true&autosave=false`, { method: 'PATCH', body: JSON.stringify(body) })
      const d = await api(`/api/${slug}/${id}?depth=0&draft=true`)
      setDoc((o: any) => ({ ...o, ...d })); setDirty(false); saved.current = JSON.stringify([title, pslug, html, picked])
      setMsg({ t: status === 'published' ? 'Published.' : 'Draft saved.' }); onSaved?.()
    } catch (e: any) { setMsg({ t: e.message, err: true }) }
    setBusy('')
  }
  const trash = async () => {
    if (!confirm('Move this to the trash?')) return
    try { await api(`/api/${slug}/${id}`, { method: 'DELETE' }); location.href = `/admin/collections/${slug}` } catch (e: any) { setMsg({ t: e.message, err: true }) }
  }
  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => { if (dirty) { e.preventDefault(); e.returnValue = '' } }
    window.addEventListener('beforeunload', h); return () => window.removeEventListener('beforeunload', h)
  }, [dirty])

  if (!doc) return <div className="d-card"><div className="d-empty">{msg?.err ? msg.t : 'Loading the editor…'}</div></div>
  const published = doc._status === 'published'
  const words = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
  const T = ({ c, t, title: tt, on }: { c?: string; t: React.ReactNode; title: string; on?: () => void }) => <button type="button" className="ce-tb" title={tt} onMouseDown={(e) => e.preventDefault()} onClick={on || (() => exec(c!))}>{t}</button>

  const status = msg && <div className={`d-msg ${msg.err ? 'err' : 'ok'}`} onClick={() => setMsg(null)}>{msg.t}</div>

  if (view === 'code') {
    const lines = html ? html.split('\n') : []
    return (
      <div className="d-card" style={{ padding: 0 }}>
        <style>{CSS}</style>
        <div className="ce-codebar">
          <b>{slug === 'pages' ? 'Page' : 'Post'} content — HTML</b><span className="ce-dim">{words} words · {html.length.toLocaleString()} characters</span><span style={{ flex: 1 }} />
          <button className="d-btn" style={{ height: 32 }} onClick={() => { setHtml(prettyBlocks(html)); mark() }}>Format</button>
          <button className="d-btn" style={{ height: 32 }} onClick={async () => { await navigator.clipboard.writeText(html).catch(() => null); setCopied(true); setTimeout(() => setCopied(false), 1400) }}>{copied ? 'Copied ✓' : 'Copy'}</button>
          <button className="d-btn pri" style={{ height: 32 }} disabled={!dirty || busy !== ''} onClick={() => save()}>{busy ? 'Saving…' : dirty ? 'Save draft' : 'Saved'}</button>
        </div>
        {status}
        {doc.hasBody ? (
          <div className="ce-code">
            <pre className="ce-gut" aria-hidden>{(lines.length ? lines : ['']).map((_, i) => i + 1).join('\n')}</pre>
            <textarea spellCheck={false} wrap="off" value={html} onChange={(e) => { setHtml(e.target.value); mark() }} placeholder="<p>Write or paste HTML…</p>" />
          </div>
        ) : <div className="d-empty">This content type has no body HTML. Use the builder or “Page data”.</div>}
      </div>
    )
  }

  return (
    <div className="ce">
      <style>{CSS}</style>
      <div className="ce-main">
        <input className="ce-title" value={title} placeholder="Add title" onChange={(e) => { setTitle(e.target.value); mark() }} />
        <div className="ce-perma"><b>Permalink:</b> <span>{(typeof window !== 'undefined' ? window.location.origin : '')}/</span>{editSlug ? <input value={pslug} onChange={(e) => { setPslug(slugify(e.target.value)); mark() }} onBlur={() => setEditSlug(false)} autoFocus /> : <strong>{pslug}</strong>}<button type="button" onClick={() => setEditSlug(!editSlug)}>{editSlug ? 'OK' : 'Edit'}</button></div>
        {status}
        {doc.hasBody ? (
          <div className="ce-box">
            <div className="ce-head">
              <button type="button" className="d-btn" style={{ height: 34 }} onClick={() => setMedia(true)}>🖼 Add media</button>
              <span style={{ flex: 1 }} />
              <div className="ce-modes"><button className={mode === 'visual' ? 'on' : ''} onClick={() => { if (mode === 'text') { /* html already current */ } setMode('visual') }}>Visual</button><button className={mode === 'text' ? 'on' : ''} onClick={() => { fromVisual(); setMode('text') }}>Text</button></div>
            </div>
            {mode === 'visual' ? (
              <>
                <div className="ce-bar">
                  <select className="ce-sel" defaultValue="" onChange={(e) => { if (e.target.value) exec('formatBlock', e.target.value); e.target.value = '' }}>
                    <option value="">Paragraph</option><option value="P">Paragraph</option><option value="H2">Heading 2</option><option value="H3">Heading 3</option><option value="H4">Heading 4</option><option value="PRE">Preformatted</option><option value="BLOCKQUOTE">Quote</option>
                  </select>
                  <T c="bold" title="Bold" t={<b>B</b>} /><T c="italic" title="Italic" t={<i>I</i>} /><T c="underline" title="Underline" t={<u>U</u>} /><T c="strikeThrough" title="Strikethrough" t={<s>S</s>} />
                  <i className="ce-sep" />
                  <T c="insertUnorderedList" title="Bulleted list" t="•≡" /><T c="insertOrderedList" title="Numbered list" t="1." /><T c="outdent" title="Outdent" t="⇤" /><T c="indent" title="Indent" t="⇥" />
                  <i className="ce-sep" />
                  <T c="justifyLeft" title="Align left" t="⬅" /><T c="justifyCenter" title="Centre" t="↔" /><T c="justifyRight" title="Align right" t="➡" />
                  <i className="ce-sep" />
                  <T title="Insert link" t="🔗" on={() => { const u = prompt('Link address (https://… or /page/)'); if (u) exec('createLink', u) }} /><T c="unlink" title="Remove link" t="⛓︎" />
                  <T title="Insert horizontal line" t="―" on={() => exec('insertHorizontalRule')} /><T c="removeFormat" title="Clear formatting" t="Tx" />
                  <i className="ce-sep" />
                  <T c="undo" title="Undo" t="↶" /><T c="redo" title="Redo" t="↷" />
                </div>
                <div ref={vis} className="ce-vis entry-content" contentEditable suppressContentEditableWarning onInput={fromVisual} />
              </>
            ) : <textarea className="ce-text" spellCheck={false} value={html} onChange={(e) => { setHtml(e.target.value); mark() }} />}
            <div className="ce-foot">Word count: {words.toLocaleString()}<span style={{ flex: 1 }} />{published ? 'Published' : 'Draft'} · Last edited {fmtDate(doc.updatedAt)}</div>
          </div>
        ) : <div className="d-card"><div className="d-empty">This content type has no main text. Open it in the builder to edit its sections.</div></div>}
      </div>

      <aside className="ce-side">
        <section className="ce-card">
          <h4><i />Publish</h4>
          <div className="ce-pub">
            <div className="ce-row"><button className="d-btn" disabled={busy !== '' || !dirty} onClick={() => save()}>{busy === 'draft' ? 'Saving…' : 'Save draft'}</button><a className="d-btn" href={`/admin/builder?c=${slug}&id=${id}`}>Visual builder</a></div>
            <div className="ce-meta"><span>Status</span><b>{published ? 'Published' : 'Draft'}</b></div>
            <div className="ce-meta"><span>Visibility</span><b>Public</b></div>
            <div className="ce-meta"><span>Revisions</span><b><a href={`/admin/collections/${slug}/${id}?tab=data`}>Browse</a></b></div>
            <div className="ce-meta"><span>Last modified</span><b>{fmtDate(doc.updatedAt)}</b></div>
          </div>
          <div className="ce-pubfoot"><button className="ce-trash" onClick={trash}>Move to Trash</button><button className="ce-publish" disabled={busy !== ''} onClick={() => save('published')}>{busy === 'published' ? 'Publishing…' : published ? 'Update' : 'Publish'}</button></div>
        </section>
        {slug === 'posts' && cats.length > 0 && (
          <section className="ce-card"><h4><i />Categories</h4>
            <div className="ce-cats">{cats.map((c) => <label key={c.id}><input type="checkbox" checked={picked.includes(c.id)} onChange={(e) => { setPicked((p) => (e.target.checked ? [...p, c.id] : p.filter((x) => x !== c.id))); mark() }} />{c.name || c.title}</label>)}</div>
          </section>
        )}
      </aside>
      {media && <div className="wb-root"><style>{BUILDER_CSS}</style><MediaPicker onClose={() => setMedia(false)} onPick={(m) => { setMedia(false); if (mode === 'visual') insertHtml(`<p><img src="${m.url}" alt="" /></p>`); else { setHtml((h) => `${h}\n<p><img src="${m.url}" alt="" /></p>`); mark() } }} /></div>}
    </div>
  )
}

const CSS = `
.ce{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:22px;align-items:start}
.ce-main{display:grid;gap:12px;min-width:0}
.ce-title{width:100%;box-sizing:border-box;font:inherit;font-size:24px;font-weight:700;letter-spacing:-.02em;padding:14px 18px;border:1px solid var(--d-line);border-radius:14px;background:#fff;color:var(--d-ink)}.ce-title:focus{outline:2px solid #5b5ef033;border-color:var(--d-acc)}
.ce-perma{font-size:13px;color:#667085;display:flex;gap:6px;align-items:center;flex-wrap:wrap}.ce-perma span{color:var(--d-acc)}.ce-perma strong{color:var(--d-ink)}.ce-perma input{border:1px solid var(--d-line);border-radius:7px;padding:3px 8px;font:inherit;min-width:260px}.ce-perma button{border:1px solid var(--d-line);background:#fff;border-radius:7px;padding:2px 10px;font:inherit;font-size:12px;font-weight:600;cursor:pointer}
.ce-box{background:#fff;border:1px solid var(--d-line);border-radius:14px;overflow:hidden;box-shadow:var(--d-sh)}
.ce-head{display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid var(--d-line2);background:#fafbfe}
.ce-modes{display:flex;border:1px solid var(--d-line);border-radius:9px;overflow:hidden;background:#fff}.ce-modes button{border:0;background:none;padding:7px 16px;font:inherit;font-size:13px;font-weight:600;color:#667085;cursor:pointer}.ce-modes button.on{background:var(--d-ink);color:#fff}
.ce-bar{display:flex;flex-wrap:wrap;gap:3px;align-items:center;padding:8px 10px;border-bottom:1px solid var(--d-line2);background:#fff;position:sticky;top:0;z-index:2}
.ce-tb{min-width:32px;height:32px;border:0;border-radius:7px;background:none;font:inherit;font-size:14px;color:var(--d-ink);cursor:pointer;padding:0 7px}.ce-tb:hover{background:#eef0f8}
.ce-sel{height:32px;border:1px solid var(--d-line);border-radius:7px;padding:0 8px;font:inherit;font-size:13px;background:#fff;margin-right:4px}
.ce-sep{width:1px;height:20px;background:var(--d-line);margin:0 5px}
.ce-vis{min-height:460px;padding:26px 30px;outline:0;font-size:16.5px;line-height:1.75;color:#1d2330}
.ce-vis h2{font-size:26px;margin:1.3em 0 .5em}.ce-vis h3{font-size:21px;margin:1.2em 0 .4em}.ce-vis p{margin:0 0 1em}.ce-vis img{max-width:100%;height:auto;border-radius:8px}.ce-vis a{color:#2f6bff}.ce-vis blockquote{border-left:4px solid #d5d9e3;margin:1em 0;padding:.2em 1em;color:#475467}.ce-vis ul,.ce-vis ol{padding-left:1.4em}
.ce-text{display:block;width:100%;box-sizing:border-box;min-height:520px;border:0;outline:0;padding:20px 24px;font:13.5px/1.65 ui-monospace,Menlo,Consolas,monospace;color:#1d2330;resize:vertical;background:#fff}
.ce-foot{display:flex;padding:9px 16px;border-top:1px solid var(--d-line2);font-size:12.5px;color:#98a2b3;background:#fafbfe}
.ce-side{display:grid;gap:16px;position:sticky;top:84px}
.ce-card{background:#fff;border:1px solid var(--d-line);border-radius:14px;overflow:hidden;box-shadow:var(--d-sh)}
.ce-card h4{margin:0;padding:13px 16px;font-size:14px;display:flex;align-items:center;gap:9px;border-bottom:1px solid var(--d-line2)}.ce-card h4 i{width:4px;height:15px;border-radius:2px;background:var(--d-acc)}
.ce-pub{padding:14px 16px;display:grid;gap:8px}.ce-row{display:flex;gap:8px;flex-wrap:wrap}.ce-row .d-btn{height:34px;font-size:13px}
.ce-meta{display:flex;justify-content:space-between;padding:9px 12px;border-radius:10px;background:#f7f8fc;font-size:13px;color:#667085}.ce-meta b{color:var(--d-ink)}.ce-meta a{color:var(--d-acc)}
.ce-pubfoot{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-top:1px solid var(--d-line2)}
.ce-trash{background:none;border:0;color:#d33f4f;text-decoration:underline;font:inherit;font-size:13px;cursor:pointer}
.ce-publish{border:0;background:var(--d-ink);color:#fff;font:inherit;font-weight:650;border-radius:9px;padding:9px 22px;cursor:pointer}.ce-publish:hover{background:#2b3250}.ce-publish:disabled{opacity:.5}
.ce-cats{display:grid;gap:7px;padding:12px 16px;max-height:260px;overflow:auto}.ce-cats label{display:flex;gap:9px;align-items:center;font-size:13.5px;color:#344054}
.ce-codebar{display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid var(--d-line2)}.ce-dim{color:var(--d-dim);font-size:12.5px}
.ce-code{display:flex;background:#0f1224;border-radius:0 0 14px 14px;overflow:hidden}
.ce-gut{margin:0;padding:16px 12px 16px 16px;text-align:right;color:#4b5278;font:13px/1.65 ui-monospace,Menlo,monospace;user-select:none;min-width:34px;background:#0b0e1c}
.ce-code textarea{flex:1;min-width:0;min-height:62vh;border:0;outline:0;resize:vertical;background:transparent;color:#d9defa;font:13px/1.65 ui-monospace,Menlo,monospace;padding:16px;white-space:pre;overflow:auto}
@media(max-width:1100px){.ce{grid-template-columns:1fr}.ce-side{position:static}}
`
