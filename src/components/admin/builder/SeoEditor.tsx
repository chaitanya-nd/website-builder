'use client'

import { useEffect, useMemo, useState } from 'react'
import { SITE_URL, getPath } from '@/lib/urls'
import { analyze, keywordCount, type Test } from '../seo/analyze'

/* Rank Math-style SEO box for the builder and the dashboard: score + checklist, Google preview, robots/canonical,
   schema type with its details, custom JSON-LD and social cards. Pure client component (no Payload UI). */

type FD = any
type MediaPick = (cb: ((m: { id: string | number; url: string }) => void) | null) => void
const GROUPS: Test['group'][] = ['Basic SEO', 'Additional', 'Title readability', 'Content readability']
const host = (() => { try { return new URL(SITE_URL).host } catch { return '' } })()
const cut = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s)
const SCHEMA_TYPES: [string, string][] = [['auto', 'Automatic (by content type)'], ['Article', 'Article'], ['BlogPosting', 'Blog post'], ['NewsArticle', 'News article'], ['WebPage', 'Web page'], ['FAQPage', 'FAQ page'], ['HowTo', 'How-to'], ['Product', 'Product'], ['SoftwareApplication', 'Software application'], ['Course', 'Course'], ['Event', 'Event'], ['VideoObject', 'Video'], ['none', 'None']]
const PRICE = ['price', 'currency', 'availability']
const RATING = ['ratingValue', 'reviewCount']
const SHOW: Record<string, string[]> = {
  HowTo: ['name', 'description', 'totalTime', 'steps'],
  Product: ['name', 'description', ...PRICE, 'brand', 'sku', ...RATING],
  SoftwareApplication: ['name', 'description', ...PRICE, 'applicationCategory', 'operatingSystem', ...RATING],
  Course: ['name', 'description', ...PRICE, 'provider', ...RATING],
  Event: ['name', 'description', ...PRICE, 'startDate', 'endDate', 'eventMode', 'location'],
}

const CSS = `
.seo-ed{border:1px solid #e0e0e0;border-radius:10px;overflow:hidden;background:#fff;color:#1e1e1e}
.seo-ed *{box-sizing:border-box}
.seo-top{display:flex;align-items:center;gap:14px;padding:14px 16px;border-bottom:1px solid #eee;background:#fafafa}
.seo-score{width:58px;height:58px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;flex:none;border:5px solid #d0d0d0;line-height:1}
.seo-score b{font-size:19px}.seo-score span{font-size:9px;color:#777;margin-top:2px}
.seo-score.good{border-color:#12a150;color:#0b7a3b}.seo-score.ok{border-color:#e6a100;color:#9a6a00}.seo-score.bad{border-color:#d63638;color:#b32d2e}
.seo-top strong{display:block;font-size:15px}.seo-top span.sub{font-size:12.5px;color:#6b6b6b}
.seo-tabs{display:flex;gap:2px;border-bottom:1px solid #e5e5e5;padding:0 8px;background:#fff;overflow:auto}
.seo-tabs button{background:none;border:0;border-bottom:2px solid transparent;padding:10px 12px;font:inherit;font-weight:600;color:#6b6b6b;cursor:pointer;white-space:nowrap}
.seo-tabs button.on{color:#3858e9;border-bottom-color:#3858e9}
.seo-body{padding:16px}
.seo-ed .f{margin:0 0 14px}.seo-ed label.l{display:block;font-weight:600;font-size:13px;margin:0 0 5px}
.seo-ed input[type=text],.seo-ed input:not([type]),.seo-ed select,.seo-ed textarea{width:100%;border:1px solid #cfcfcf;border-radius:8px;padding:8px 11px;font:inherit;background:#fff;color:#1e1e1e}
.seo-ed textarea{min-height:74px}.seo-ed .code{font-family:ui-monospace,Menlo,monospace;font-size:12.5px;min-height:150px}
.seo-ed small.h{display:block;color:#757575;font-size:12px;margin-top:4px}
.seo-ed .cnt{float:right;font-weight:400;color:#757575}.seo-ed .cnt.bad{color:#d63638}.seo-ed .cnt.good{color:#12a150}
.serp{border:1px solid #e5e5e5;border-radius:10px;padding:14px 16px;background:#fff;max-width:640px;margin-bottom:6px}
.serp.mobile{max-width:380px}
.serp-site{display:flex;align-items:center;gap:10px;margin-bottom:4px}.serp-fav{width:26px;height:26px;border-radius:50%;background:#eef0f4;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#555;flex:none}
.serp-site b{display:block;font-size:13.5px;font-weight:500;color:#202124;line-height:1.2}.serp-site small{color:#4d5156;font-size:12px}
.serp-title{display:block;color:#1a0dab;font-size:19px;line-height:1.3;margin:2px 0 3px;font-family:Arial,sans-serif}
.serp-desc{margin:0;color:#4d5156;font-size:13.5px;line-height:1.55;font-family:Arial,sans-serif}
.seo-dev{display:inline-flex;border:1px solid #d6d6d6;border-radius:8px;overflow:hidden;margin-bottom:10px}.seo-dev button{background:#fff;border:0;padding:5px 12px;font:inherit;font-size:12.5px;cursor:pointer}.seo-dev button.on{background:#3858e9;color:#fff}
.seo-group{border:1px solid #eee;border-radius:8px;margin:0 0 8px}.seo-group summary{display:flex;justify-content:space-between;padding:9px 12px;cursor:pointer;font-weight:600;font-size:13.5px}
.seo-group em{font-style:normal;font-size:12px;font-weight:600}.seo-group em.good{color:#0b7a3b}.seo-group em.bad{color:#b32d2e}
.seo-group ul{list-style:none;margin:0;padding:0 12px 10px}.seo-group li{position:relative;padding:5px 0 5px 24px;font-size:13.5px;line-height:1.45}
.seo-group li::before{content:'';position:absolute;left:2px;top:9px;width:10px;height:10px;border-radius:50%}.seo-group li.ok::before{background:#12a150}.seo-group li.no::before{background:#d63638}
.og-card{border:1px solid #dadde1;border-radius:8px;overflow:hidden;max-width:420px;background:#f2f3f5}.og-card img{display:block;width:100%;aspect-ratio:1.91/1;object-fit:cover;background:#ddd}
.og-noimg{aspect-ratio:1.91/1;display:flex;align-items:center;justify-content:center;color:#888;font-size:12.5px;padding:10px;text-align:center}
.og-t{padding:9px 12px;background:#f2f3f5}.og-t small{display:block;color:#65676b;font-size:11.5px;letter-spacing:.03em}.og-t b{display:block;font-size:15px;line-height:1.3;color:#050505;margin:2px 0}.og-t span{display:block;font-size:13px;color:#65676b}
.seo-grid2{display:grid;grid-template-columns:1fr 1fr;gap:18px}@media(max-width:900px){.seo-grid2{grid-template-columns:1fr}}
.seo-check{display:flex;align-items:center;gap:9px;margin:0 0 10px;font-weight:500}.seo-check input{width:17px;height:17px}
.seo-ed pre{background:#101223;color:#d6dbff;border-radius:8px;padding:12px;overflow:auto;max-height:260px;font-size:12px;margin:8px 0 0}
.seo-ed .btn2{border:1px solid #cfcfcf;background:#fff;border-radius:8px;padding:6px 12px;font:inherit;font-weight:600;cursor:pointer}.seo-ed .btn2:hover{border-color:#3858e9;color:#3858e9}
`

export function SeoEditor({ doc, collection, meta, onMeta, html, pick, FieldsForm }: {
  doc: any; collection: string; meta: any; onMeta: (patch: Record<string, any>) => void; html: string; pick: MediaPick
  FieldsForm: React.ComponentType<{ fields: FD[]; value: Record<string, any>; onChange: (p: Record<string, any>) => void; pick: MediaPick }>
}) {
  const [tab, setTab] = useState<'general' | 'advanced' | 'schema' | 'social'>('general')
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop')
  const [schemaFields, setSchemaFields] = useState<FD[]>([])
  const [ogImg, setOgImg] = useState('')
  const [dupe, setDupe] = useState(0)
  const [ld, setLd] = useState<{ types: string; json: string }[] | null>(null)
  const m = meta || {}
  const title = String(doc.title || '').replace(/<[^>]+>/g, '')
  const slug = String(doc.slug || '')
  const keyword = String(m.focusKeyword || '').trim()
  const secondary = String(m.secondaryKeywords || '').split(',').map((s: string) => s.trim()).filter(Boolean)
  const seoTitle = String(m.title || '') || (title ? `${title} - Website Builder` : '')
  const strip = (s: string) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  const description = String(m.description || '') || strip(String(doc.excerpt || '')).slice(0, 160)
  const path = getPath(collection, doc)
  const url = `${SITE_URL}${path.endsWith('/') ? path : `${path}/`}`
  const ogTitle = String(m.ogTitle || '') || seoTitle
  const ogDesc = String(m.ogDescription || '') || description
  const imgId = typeof m.image === 'object' ? m.image?.id : m.image

  const res = useMemo(() => analyze({ keyword, seoTitle, description, slug, url, html, showToc: doc.showToc !== false, siteHost: host }), [keyword, seoTitle, description, slug, url, html, doc.showToc])
  const tests: Test[] = keyword ? [...res.tests, { id: 'unique', group: 'Additional', weight: 0, ok: dupe === 0, text: dupe ? `Focus keyword is already used on ${dupe} other ${dupe === 1 ? 'item' : 'items'}.` : 'Focus keyword has not been used on other content.' }] : res.tests
  const tone = !keyword ? 'none' : res.score >= 80 ? 'good' : res.score >= 50 ? 'ok' : 'bad'

  useEffect(() => {
    fetch(`/api/av/builder/schema?meta=1&slug=${collection}`, { credentials: 'include' }).then((r) => r.json()).then((d) => {
      const mf = (d.fields || []).find((f: FD) => f.name === 'meta')
      setSchemaFields(mf?.fields?.find((f: FD) => f.name === 'schemaData')?.fields || [])
    }).catch(() => null)
  }, [collection])
  useEffect(() => {
    if (!keyword) return setDupe(0)
    const t = setTimeout(() => {
      fetch(`/api/${collection}?limit=1&depth=0&where[meta.focusKeyword][equals]=${encodeURIComponent(keyword)}${doc.id ? `&where[id][not_equals]=${doc.id}` : ''}`, { credentials: 'include' }).then((r) => r.json()).then((j) => setDupe(j.totalDocs ?? 0)).catch(() => setDupe(0))
    }, 600)
    return () => clearTimeout(t)
  }, [keyword, collection, doc.id])
  useEffect(() => {
    if (tab !== 'social') return
    if (!imgId) return setOgImg(String(doc.featuredImageUrl || ''))
    fetch(`/api/media/${imgId}?depth=0`, { credentials: 'include' }).then((r) => r.json()).then((x) => setOgImg(x?.sizes?.og?.url || x?.url || '')).catch(() => setOgImg(''))
  }, [tab, imgId, doc.featuredImageUrl])

  const loadLd = async () => {
    setLd(null)
    try {
      let r = await fetch(`/api/preview?path=${encodeURIComponent(path.endsWith('/') ? path : `${path}/`)}`, { cache: 'no-store', credentials: 'same-origin' })
      if (!r.ok) throw new Error()
      const d = new DOMParser().parseFromString(await r.text(), 'text/html')
      setLd([...d.querySelectorAll('script[type="application/ld+json"]')].map((s) => { let o: any = null; try { o = JSON.parse(s.textContent || '') } catch { /* raw */ } const nodes = Array.isArray(o?.['@graph']) ? o['@graph'] : [o]; return { types: nodes.map((n: any) => n?.['@type']).filter(Boolean).join(', ') || '(invalid)', json: o ? JSON.stringify(o, null, 2) : s.textContent || '' } }))
    } catch { setLd([]) }
  }

  const stype = String(m.schemaType || 'auto')
  const sShow = SHOW[stype]
  const sFields = stype === 'none' || stype === 'auto' || stype === 'Article' || stype === 'BlogPosting' || stype === 'NewsArticle' || stype === 'WebPage' || stype === 'FAQPage' ? [] : schemaFields.filter((f) => !sShow || sShow.includes(f.name))
  const count = (n: number, lo: number, hi: number) => <span className={`cnt ${n === 0 ? '' : n > hi || n < lo ? 'bad' : 'good'}`}>{n}/{hi}</span>

  return (
    <div className="seo-ed">
      <style>{CSS}</style>
      <div className="seo-top">
        <div className={`seo-score ${tone}`}><b>{keyword ? res.score : '–'}</b><span>/ 100</span></div>
        <div><strong>SEO analysis</strong><span className="sub">{keyword ? `${res.words} words · keyword density ${res.density}%` : 'Enter a focus keyword to score this content.'}</span></div>
      </div>
      <div className="seo-tabs">
        {(['general', 'advanced', 'schema', 'social'] as const).map((t) => <button key={t} type="button" className={tab === t ? 'on' : ''} onClick={() => setTab(t)}>{t === 'general' ? 'General' : t === 'advanced' ? 'Advanced' : t === 'schema' ? 'Schema' : 'Social'}</button>)}
      </div>

      {tab === 'general' && (
        <div className="seo-body">
          <div className="f"><label className="l">Focus keyword</label><input value={m.focusKeyword ?? ''} onChange={(e) => onMeta({ focusKeyword: e.target.value })} placeholder="e.g. handmade ceramic mugs" /><small className="h">The main phrase this page should rank for. Scored live below.</small></div>
          <div className="f"><label className="l">Secondary keywords</label><input value={m.secondaryKeywords ?? ''} onChange={(e) => onMeta({ secondaryKeywords: e.target.value })} placeholder="comma separated" /></div>
          <div className="seo-dev"><button type="button" className={device === 'desktop' ? 'on' : ''} onClick={() => setDevice('desktop')}>Desktop</button><button type="button" className={device === 'mobile' ? 'on' : ''} onClick={() => setDevice('mobile')}>Mobile</button></div>
          <div className={`serp ${device}`}>
            <div className="serp-site"><span className="serp-fav">{(host[0] || 'W').toUpperCase()}</span><div><b>{host || 'Your site'}</b><small>{cut(url.replace(/^https?:\/\//, '').replace(/\/$/, '').split('/').join(' › '), device === 'mobile' ? 40 : 70)}</small></div></div>
            <a className="serp-title">{cut(seoTitle || 'Add a title', device === 'mobile' ? 78 : 60)}</a>
            <p className="serp-desc">{cut(description || 'Add a meta description so Google shows your own summary here.', device === 'mobile' ? 120 : 160)}</p>
          </div>
          <div className="f" style={{ marginTop: 14 }}><label className="l">SEO title {count(seoTitle.length, 30, 60)}</label><input value={m.title ?? ''} placeholder={seoTitle} onChange={(e) => onMeta({ title: e.target.value })} /></div>
          <div className="f"><label className="l">Meta description {count(description.length, 70, 160)}</label><textarea value={m.description ?? ''} placeholder={description} onChange={(e) => onMeta({ description: e.target.value })} /></div>
          <div style={{ marginTop: 18 }}>
            {GROUPS.map((g) => {
              const list = tests.filter((x) => x.group === g); if (!list.length) return null
              const bad = list.filter((x) => !x.ok).length
              return <details key={g} className="seo-group" open={g === 'Basic SEO'}><summary><span>{g}</span><em className={bad ? 'bad' : 'good'}>{bad ? `${bad} to fix` : 'All good'}</em></summary><ul>{list.map((x) => <li key={x.id} className={x.ok ? 'ok' : 'no'}>{x.text}</li>)}</ul></details>
            })}
            {secondary.length > 0 && <details className="seo-group" open><summary><span>Secondary keywords</span><em className="good">{secondary.length}</em></summary><ul>{secondary.map((k) => { const n = keywordCount(html, k); return <li key={k} className={n ? 'ok' : 'no'}>“{k}” — {n ? `used ${n} time${n === 1 ? '' : 's'}` : 'not used in the content yet'}</li> })}</ul></details>}
          </div>
        </div>
      )}

      {tab === 'advanced' && (
        <div className="seo-body">
          <label className="seo-check"><input type="checkbox" checked={!!m.noindex} onChange={(e) => onMeta({ noindex: e.target.checked })} /> Robots meta: <b>No Index</b> <small className="h" style={{ margin: 0 }}>(hide this page from search engines)</small></label>
          <label className="seo-check"><input type="checkbox" checked={!!m.nofollow} onChange={(e) => onMeta({ nofollow: e.target.checked })} /> Robots meta: <b>No Follow</b> <small className="h" style={{ margin: 0 }}>(don’t follow links on this page)</small></label>
          <div className="f" style={{ marginTop: 16 }}><label className="l">Canonical URL</label><input value={m.canonicalUrl ?? ''} placeholder={url} onChange={(e) => onMeta({ canonicalUrl: e.target.value })} /><small className="h">Leave empty to use the page address. Set only to point to another page.</small></div>
        </div>
      )}

      {tab === 'schema' && (
        <div className="seo-body">
          <div className="f"><label className="l">Schema type</label><select value={stype} onChange={(e) => onMeta({ schemaType: e.target.value })}>{SCHEMA_TYPES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select><small className="h">Structured data tells Google what kind of page this is (shown as rich results).</small></div>
          {sFields.length > 0 && <div className="f"><label className="l">Schema details</label><div style={{ border: '1px solid #eee', borderRadius: 8, padding: 12 }}><FieldsForm fields={sFields} value={m.schemaData || {}} onChange={(p) => onMeta({ schemaData: { ...(m.schemaData || {}), ...p } })} pick={pick} /></div><small className="h">Fill in what applies. Empty fields are left out.</small></div>}
          <div className="f"><label className="l">Custom JSON-LD</label><textarea className="code" spellCheck={false} value={m.customSchema ?? ''} placeholder={'{ "@context": "https://schema.org", "@type": "…" }'} onChange={(e) => onMeta({ customSchema: e.target.value })} /><small className="h">Optional. Added to the page next to the automatic schema.</small></div>
          <button type="button" className="btn2" onClick={loadLd}>Show the structured data this page outputs</button>
          {ld && (ld.length === 0 ? <small className="h">Nothing found, or the page could not be read.</small> : ld.map((b, i) => <details key={i} style={{ marginTop: 8 }}><summary style={{ cursor: 'pointer', fontWeight: 600 }}>{b.types}</summary><pre>{b.json}</pre></details>))}
        </div>
      )}

      {tab === 'social' && (
        <div className="seo-body">
          <div className="seo-grid2">
            <div>
              <div className="f"><label className="l">Social title</label><input value={m.ogTitle ?? ''} placeholder={seoTitle} onChange={(e) => onMeta({ ogTitle: e.target.value })} /></div>
              <div className="f"><label className="l">Social description</label><textarea value={m.ogDescription ?? ''} placeholder={description} onChange={(e) => onMeta({ ogDescription: e.target.value })} /></div>
              <div className="f"><label className="l">Social image</label>
                {ogImg ? <img src={ogImg} alt="" style={{ width: 160, borderRadius: 8, display: 'block', marginBottom: 8 }} /> : <small className="h" style={{ marginBottom: 8 }}>Uses the featured image when empty.</small>}
                <button type="button" className="btn2" onClick={() => pick((x) => onMeta({ image: x.id }))}>Choose image…</button>{imgId ? <> <button type="button" className="btn2" onClick={() => onMeta({ image: null })}>Remove</button></> : null}
              </div>
            </div>
            <div>
              <small className="h" style={{ marginBottom: 6 }}>Facebook / LinkedIn preview</small>
              <div className="og-card">{ogImg ? <img src={ogImg} alt="" /> : <div className="og-noimg">No image</div>}<div className="og-t"><small>{host.replace(/^www\./, '').toUpperCase()}</small><b>{cut(ogTitle || 'Add a title', 88)}</b><span>{cut(ogDesc, 110)}</span></div></div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
