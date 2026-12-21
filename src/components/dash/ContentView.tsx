'use client'
import Link from 'next/link'
import { ClassicEditor } from './ClassicEditor'
import { EditForm } from './EditForm'
import { useEffect, useRef, useState } from 'react'

type Tab = 'preview' | 'editor' | 'data' | 'code' | 'seo'
const clean = (t: unknown) => String(t || '').replace(/<[^>]+>/g, '').trim() || '(no title)'

/** Light HTML indenter for the Code tab (view only). */
function pretty(html: string): string {
  const VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/i
  let depth = 0
  return html.replace(/>\s*</g, '>\n<').split('\n').map((line) => {
    const t = line.trim()
    if (!t) return ''
    const closing = /^<\//.test(t)
    if (closing) depth = Math.max(0, depth - 1)
    const out = '  '.repeat(depth) + t
    const open = t.match(/^<([a-zA-Z][\w-]*)\b[^>]*[^/]>$/)
    if (!closing && open && !VOID.test(open[1]!) && !new RegExp(`</${open[1]}>$`, 'i').test(t)) depth++
    return out
  }).join('\n')
}

/** Shows one saved section on its own, rendered by the site itself (header, footer and everything else hidden). */
function SectionPreview({ slug, id, bid }: { slug: string; id: string; bid: string }) {
  const ref = useRef<HTMLIFrameElement>(null)
  const wrap = useRef<HTMLDivElement>(null)
  const [h, setH] = useState(200)
  const [miss, setMiss] = useState(false)
  const fit = () => {
    const f = ref.current, d = f?.contentDocument, w = wrap.current
    if (!f || !d || !w) return
    const root = d.getElementById('sp-target')
    const want = root?.getAttribute('data-want')
    const el = (want ? d.querySelector(`[data-acf="${want}"]`) : root) as HTMLElement | null
    if (!el) { f.style.display = 'none'; setH(110); return setMiss(true) }
    setMiss(false)
    let sized = 0, fw = 1440
    const apply = () => {
      if (!d.getElementById('sp-css')) { const st = d.createElement('style'); st.id = 'sp-css'; st.textContent = 'html,body{overflow:hidden!important;margin:0!important}nextjs-portal{display:none!important}*,*::before,*::after{transition:none!important}.av-slide:not(.is-on){display:none!important}[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}'; d.head.appendChild(st) }
      for (let n: HTMLElement | null = el; n && n !== d.body; n = n.parentElement) Array.from(n.parentElement!.children).forEach((c) => { if (c !== n && !/^(SCRIPT|STYLE|LINK|NEXTJS-PORTAL)$/.test(c.tagName)) (c as HTMLElement).style.setProperty('display', 'none', 'important') })
      const sc = w.clientWidth / fw
      // measure once with a fixed 900px viewport so sections sized in vh can't grow the frame forever
      f.style.height = '900px'; const m = Math.ceil(Math.max(el.getBoundingClientRect().height, el.scrollHeight, ...Array.from(el.querySelectorAll("*")).slice(0, 400).map((x) => x.getBoundingClientRect().bottom - el.getBoundingClientRect().top))); // scroll-pinned / horizontal-scroll sections are enormous on desktop; the site's own phone layout stacks them, which is what we can show statically
      if (fw === 1440 && m > 1800) { fw = 880; f.style.width = '880px'; sized = 0; return }
      if (m > 0) sized = Math.min(Math.max(m, 120), 4000); if (sized) f.style.height = `${sized}px`
      // the site's own page padding (room for its fixed header) would push the section down — shift the frame so the section sits at the top
      const top = Math.max(0, Math.round(el.getBoundingClientRect().top))
      f.style.transform = `translateY(${-top * sc}px) scale(${sc})`
      f.style.height = `${(sized || 120) + top}px`
      if (sized) setH(sized * sc)
    }
    apply()
    let k = 0; const t = setInterval(() => { apply(); if (++k > 16) clearInterval(t) }, 400)
  }
  return (
    <div ref={wrap} style={{ position: 'relative', height: h, overflow: 'hidden', contain: 'paint', borderRadius: 12, border: '1px solid var(--d-line)', background: '#fff' }}>
      <iframe ref={ref} src={`/section-preview?c=${slug}&id=${id}&bid=${encodeURIComponent(bid)}`} title="Section" onLoad={fit} style={{ width: 1440, border: 0, transformOrigin: '0 0', display: 'block', pointerEvents: 'none' }} />
      {miss && <div className="d-empty" style={{ position: 'absolute', inset: 0 }}>This section can’t be previewed — see “Section data” below, or open it in the builder.</div>}
    </div>
  )
}

export function ContentView({ slug, id, label, liveUrl }: { slug: string; id: string; label: string; liveUrl: string }) {
  const [tab, setTab] = useState<Tab>('preview')
  const [doc, setDoc] = useState<any>(null)
  const [previewPath, setPreviewPath] = useState('')
  const [code, setCode] = useState('')
  const [copied, setCopied] = useState('')
  const [openSec, setOpenSec] = useState('')
  const [codeSrc, setCodeSrc] = useState(false)
  const fr = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    fetch(`/api/${slug}/${id}?depth=0&draft=true`, { credentials: 'include' }).then((r) => r.json()).then(setDoc).catch(() => null)
    fetch(`/api/av/builder/schema?c=${slug}&id=${id}`, { credentials: 'include' }).then((r) => r.json()).then((d) => setPreviewPath(d.previewPath || '')).catch(() => null)
  }, [slug, id])

  const readCode = () => {
    const d = fr.current?.contentDocument
    if (!d) return
    const c = d.documentElement.cloneNode(true) as HTMLElement
    c.querySelectorAll('script,style,noscript,link[rel=preload],next-route-announcer').forEach((n) => n.remove())
    c.querySelectorAll('[data-bid],[data-btype]').forEach((n) => { n.removeAttribute('data-bid'); n.removeAttribute('data-btype') })
    setCode(pretty('<!doctype html>' + c.outerHTML))
  }
  const copy = async (what: string, text: string) => { await navigator.clipboard.writeText(text).catch(() => null); setCopied(what); setTimeout(() => setCopied(''), 1500) }

  const draft = doc?._status !== 'published'
  const json = doc ? JSON.stringify(Object.fromEntries(Object.entries(doc).filter(([k]) => !['contentHtml', 'content'].includes(k))), null, 2) : ''
  const sections: any[] = Array.isArray(doc?.aiSections) ? doc.aiSections : []
  const layout: any[] = Array.isArray(doc?.layout) ? doc.layout : []
  const secs: any[] = [...layout, ...sections]
  const fmt = (d?: string) => (d ? new Date(d).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : '—')
  const Row = ({ k, v }: { k: string; v: React.ReactNode }) => <div style={{ display: 'flex', gap: 16, padding: '10px 0', borderBottom: '1px solid var(--d-line2)' }}><span style={{ width: 150, color: 'var(--d-dim)', flex: 'none' }}>{k}</span><span style={{ minWidth: 0, wordBreak: 'break-word' }}>{v}</span></div>

  return (
    <>
      <div className="d-h1">
        <div style={{ flexBasis: '100%' }} className="d-crumb"><Link href={`/admin/collections/${slug}`}>← {label}</Link></div>
        <h1>{doc ? clean(doc.title) : 'Loading…'}</h1>
        {doc && <span className={`d-badge ${draft ? 'warn' : 'ok'}`}>{draft ? 'Draft' : 'Published'}</span>}
        <span className="sp" />
        {!draft && <a className="d-btn" href={liveUrl} target="_blank" rel="noreferrer">View live ↗</a>}
        <Link className="d-btn pri" href={`/admin/builder?c=${slug}&id=${id}`}>✎ Edit in builder</Link>
      </div>
      <div className="d-tabs">
        {([['preview', 'Preview'], ['editor', 'Editor'], ['seo', 'Settings & SEO'], ['data', 'Page data'], ['code', 'Code']] as [Tab, string][]).map(([t, l]) => (
          <button key={t} className={tab === t ? 'on' : ''} onClick={() => { setTab(t); if (t === 'code') readCode() }}>{l}</button>
        ))}
        <span style={{ flex: 1 }} />
        {tab === 'preview' && <span style={{ color: 'var(--d-dim)', fontSize: 13 }}>Read-only view. Click “Edit in builder” to change elements.</span>}
      </div>
      {tab === 'preview' && (
        <div className="d-frame">
          {previewPath ? <iframe ref={fr} src={previewPath} title="Preview" /> : <div className="d-empty">Loading preview…</div>}
        </div>
      )}
      {/* keep the iframe mounted for the Code tab */}
      {tab !== 'preview' && previewPath && <iframe ref={fr} src={previewPath} title="Source" style={{ position: 'absolute', width: 1, height: 1, opacity: 0, pointerEvents: 'none' }} onLoad={() => { if (tab === 'code') readCode() }} />}
      {tab === 'data' && doc && (
        <div className="d-cols">
          <div style={{ display: 'grid', gap: 18, alignContent: 'start', minWidth: 0 }}>
          {openSec && (
            <div className="d-card">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: 10 }}>{(secs.find((b) => String(b.id) === openSec) || {}).blockName || (secs.find((b) => String(b.id) === openSec) || {}).label || 'Section'}<span style={{ flex: 1 }} /><button className="d-btn" style={{ height: 32 }} onClick={() => setOpenSec('')}>Close</button><Link className="d-btn pri" style={{ height: 32 }} href={`/admin/builder?c=${slug}&id=${id}&block=${encodeURIComponent(openSec)}`}>✎ Edit in builder</Link></h3>
              <SectionPreview key={openSec} slug={slug} id={id} bid={openSec} />
              <details open style={{ marginTop: 12 }}><summary style={{ cursor: 'pointer', fontWeight: 600 }}>Section data</summary><pre className="d-code" style={{ marginTop: 8 }}>{JSON.stringify(Object.fromEntries(Object.entries(secs.find((b) => String(b.id) === openSec) || {}).filter(([k]) => !['_g'].includes(k))), null, 2)}</pre></details>
            </div>
          )}
          <div className="d-card">
            <h3>Details</h3>
            <Row k="Status" v={draft ? 'Draft' : 'Published'} />
            <Row k="Slug" v={<code>{doc.slug}</code>} />
            <Row k="Address" v={<a href={liveUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--d-acc)' }}>{liveUrl}</a>} />
            {doc.template && <Row k="Template" v={String(doc.template)} />}
            {doc.excerpt && <Row k="Excerpt" v={String(doc.excerpt)} />}
            <Row k="Published" v={fmt(doc.publishedAt)} />
            <Row k="Last modified" v={fmt(doc.updatedAt)} />
            <Row k="Created" v={fmt(doc.createdAt)} />
            {doc.meta?.title && <Row k="SEO title" v={String(doc.meta.title)} />}
            {doc.meta?.description && <Row k="SEO description" v={String(doc.meta.description)} />}
            <div style={{ marginTop: 22 }}>
              <h3 style={{ display: 'flex', alignItems: 'center' }}>All fields<span style={{ flex: 1 }} /><button className="d-btn" style={{ height: 32 }} onClick={() => copy('json', json)}>{copied === 'json' ? 'Copied ✓' : 'Copy JSON'}</button></h3>
              <pre className="d-code">{json}</pre>
            </div>
          </div>
          </div>
          <div className="d-card" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: 8, alignContent: 'start' }}>
            <h3>Sections ({sections.length + layout.length})</h3>
            {sections.length + layout.length === 0 && <p style={{ color: 'var(--d-dim)', margin: 0 }}>No builder sections. The content comes from the page template and body text.</p>}
            {sections.length + layout.length > 0 && <p style={{ color: 'var(--d-dim)', margin: '0 0 4px', fontSize: 13 }}>Click a section to see how it looks on the page.</p>}
            {[...layout.map((b) => ({ ...b, _g: 'Layout' })), ...sections.map((b) => ({ ...b, _g: 'AI section' }))].map((b, i) => {
              const key = String(b.id || i), on = openSec === key
              return (
                <div key={key} style={{ display: 'grid', gap: 6 }}>
                  <button type="button" className="d-tile" style={{ cursor: 'pointer', textAlign: 'left', font: 'inherit', borderColor: on ? 'var(--d-acc)' : undefined, background: on ? 'var(--d-acc-soft)' : undefined }} onClick={() => setOpenSec(on ? '' : key)}>
                    <i style={{ fontSize: 12, fontWeight: 700 }}>{i + 1}</i>
                    <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={b.blockName || b.label || b.blockType}>{b.blockName || b.label || b.blockType}</span>
                    <span className="d-badge plain">{b._g}</span>
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      )}
      {(tab === 'editor' || tab === 'code') && !codeSrc && <ClassicEditor slug={slug} id={id} view={tab} liveBase={liveUrl.replace(/\/[^/]*\/?$/, '')} format={pretty} onSaved={() => setCode('')} />}
      {tab === 'seo' && <EditForm slug={slug} id={id} label={label.replace(/s$/, '')} plural={label} seo />}
      {tab === 'code' && (
        <div style={{ marginTop: 14 }}>
          <button className="d-btn" style={{ height: 32 }} onClick={() => { setCodeSrc(!codeSrc); if (!codeSrc) readCode() }}>{codeSrc ? '← Back to the content editor' : 'View rendered page source'}</button>
          {codeSrc && (
            <div className="d-card" style={{ marginTop: 12 }}>
              <h3 style={{ display: 'flex', alignItems: 'center' }}>Rendered page source (read-only)<span style={{ flex: 1 }} /><button className="d-btn" style={{ height: 32 }} disabled={!code} onClick={() => copy('code', code)}>{copied === 'code' ? 'Copied ✓' : 'Copy code'}</button></h3>
              {code ? <pre className="d-code" style={{ maxHeight: '70vh' }}>{code}</pre> : <div className="d-empty">Reading the page…</div>}
            </div>
          )}
        </div>
      )}
    </>
  )
}
