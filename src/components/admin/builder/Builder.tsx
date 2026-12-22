'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { BUILDER_CSS } from './styles'
import { GROUPS, META, PATTERNS, type Pattern } from './meta'
import { applyDomEdit, removeCustomCss, removeInserted } from '@/components/theme/DomEdits'
import { StylePanel } from './StylePanel'
import { SeoEditor } from './SeoEditor'

/* Visual builder (WordPress / RWP style): inserter + layers (left), live preview (centre), inspector (right),
   and a chat assistant. Everything is saved as a draft through Payload's own REST API, so access control,
   versions, hooks and revalidation still apply. */

type FieldDesc = { relationTo?: string; hasMany?: boolean; templates?: string[]; optionLabels?: Record<string, string>; name: string; type: string; label: string; required?: boolean; options?: string[]; fields?: FieldDesc[]; maxRows?: number; language?: string; help?: string; defaultValue?: any }
type BlockDesc = { slug: string; label: string; fields: FieldDesc[] }
type Sec = Record<string, any> & { id: string; blockType: string }
type Group = 'aiSections' | 'layout'
type Proposal = { sessionId: string | number; action: string; sections: any[]; ops: any[]; fieldEdits?: { path: string; before: string; value: string }[]; structural?: boolean; undone?: boolean; domUndo?: { prev: any[]; live: { css: string; attr: string; old: string | null; srcset?: string | null; sizes?: string | null }[] }; result: Sec[] | null; seo: any; warnings: string[]; applied?: boolean }
type Msg = { role: 'user' | 'assistant'; text: string; history?: string; proposal?: Proposal; error?: boolean; inline?: boolean }
type Lists = Record<Group, Sec[]>
type PickFn = (cb: ((m: { id: string | number; url: string }) => void) | null) => void

const uid = () => `n${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-3)}`
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v))
const slugify = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80)

function blank(fields: FieldDesc[]): Record<string, any> {
  const o: Record<string, any> = {}
  for (const f of fields) {
    if (f.name === 'style') continue
    if (f.defaultValue !== undefined) o[f.name] = f.defaultValue
    else if (f.type === 'checkbox') o[f.name] = false
    else if (f.type === 'select') o[f.name] = f.options?.[0]
    else if (f.type === 'link') o[f.name] = { type: 'custom', url: '', label: '' }
    else if (f.type === 'array') o[f.name] = []
  }
  return o
}
const summary = (s: Sec) => {
  for (const k of ['heading', 'text', 'label', 'title', 'caption', 'url', 'question']) {
    const v = s[k]
    if (typeof v === 'string' && v.trim()) return v.replace(/<[^>]+>/g, '').slice(0, 38)
  }
  if (s.blockType === 'html') return String(s.html || '').match(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/i)?.[1]?.replace(/<[^>]+>/g, '').slice(0, 38) || ''
  for (const v of Object.values(s)) if (Array.isArray(v) && v.length) return `${v.length} item${v.length === 1 ? '' : 's'}`
  return ''
}

async function api(path: string, init?: RequestInit) {
  const isForm = init?.body instanceof FormData
  const r = await fetch(path, { credentials: 'include', ...init, headers: { ...(isForm ? {} : { 'content-type': 'application/json' }), ...(init?.headers || {}) } })
  const d = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(d?.error || d?.errors?.[0]?.message || `Request failed (${r.status})`)
  return d
}

type Path = (string | number)[]
type Pick = { loc: number[]; tag: string; text: string; path?: Path; kind?: 'text' | 'image' | 'html'; idx?: number; css?: string; label: string }
const normTxt = (v: string) => v.replace(/\s+/g, ' ').trim()
const SKIPK = ['id', 'blockType', 'style']
const stripTags = (v: string) => normTxt(v.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&#0?39;|&rsquo;/g, "'").replace(/&quot;/g, '"'))
/** Find the string field showing `text`. `html`: also match fields that contain markup (compared as plain text); `partial`: the text is only a part of the field. */
function findText(o: any, text: string, path: Path = [], html = false, partial = false): Path | null {
  if (typeof o === 'string') {
    if (!html && o.includes('<')) return null
    const v = html ? stripTags(o) : normTxt(o)
    return v && (partial ? text.length >= 3 && v.includes(text) && v !== text : v === text) ? path : null
  }
  if (Array.isArray(o)) { for (let i = 0; i < o.length; i++) { const r = findText(o[i], text, [...path, i], html, partial); if (r) return r } return null }
  if (o && typeof o === 'object') for (const k of Object.keys(o)) { if (SKIPK.includes(k)) continue; const r = findText(o[k], text, [...path, k], html, partial); if (r) return r }
  return null
}
function findImg(o: any, src: string, path: Path = []): Path | null {
  const pn = (u: string) => { try { return new URL(u, 'http://x').pathname } catch { return u } }
  if (typeof o === 'string') return o.length > 4 && !o.includes('<') && /\.(png|jpe?g|gif|webp|svg|avif)|^https?:|^\//i.test(o) && (pn(o) === pn(src) || pn(src).endsWith(pn(o))) ? path : null
  if (Array.isArray(o)) { for (let i = 0; i < o.length; i++) { const r = findImg(o[i], src, [...path, i]); if (r) return r } return null }
  if (o && typeof o === 'object') for (const k of Object.keys(o)) { if (SKIPK.includes(k)) continue; const r = findImg(o[k], src, [...path, k]); if (r) return r }
  return null
}
/** Changed string leaves between two values, or null when anything other than strings changed. */
function diffStrings(a: any, b: any, out: { before: string; after: string }[] = []): { before: string; after: string }[] | null {
  if (typeof a === 'string' && typeof b === 'string') { if (a !== b) out.push({ before: a, after: b }); return out }
  if (Array.isArray(a) && Array.isArray(b)) { if (a.length !== b.length) return null; for (let i = 0; i < a.length; i++) if (!diffStrings(a[i], b[i], out)) return null; return out }
  if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b)) {
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) if (!diffStrings(a[k], b[k], out)) return null
    return out
  }
  return JSON.stringify(a) === JSON.stringify(b) ? out : null
}
const BLOCK_SEL = 'h1,h2,h3,h4,h5,h6,p,a,button,li,img,figcaption,blockquote,label,td,th,dt,dd'
const baseName = (u: string) => { try { const x = new URL(u, 'http://x'); const inner = x.searchParams.get('url'); return decodeURIComponent((inner || x.pathname).split('?')[0]!.split('/').pop() || '') } catch { return u.split('/').pop() || '' } }
const parseFrag = (html: string) => new DOMParser().parseFromString(`<body>${html}</body>`, 'text/html')
function htmlFieldsOf(o: any, path: Path = [], out: { path: Path; html: string }[] = []) {
  if (typeof o === 'string') { if (o.includes('<')) out.push({ path, html: o }) }
  else if (Array.isArray(o)) o.forEach((x, i) => htmlFieldsOf(x, [...path, i], out))
  else if (o && typeof o === 'object') for (const k of Object.keys(o)) if (!SKIPK.includes(k)) htmlFieldsOf(o[k], [...path, k], out)
  return out
}
/** Which HTML field (and which element inside it) is this rendered element? Matched by tag + text (or image file name). */
function findHtmlEl(root: any, el: HTMLElement): { path: Path; idx: number } | null {
  const tag = el.tagName.toLowerCase()
  const key = (n: Element) => (tag === 'img' ? baseName(n.getAttribute('src') || '') : normTxt(n.textContent || ''))
  const want = key(el); if (!want) return null
  const hits: { path: Path; idx: number }[] = []
  for (const f of htmlFieldsOf(root)) Array.from(parseFrag(f.html).body.querySelectorAll(tag)).forEach((n, idx) => { if (key(n) === want) hits.push({ path: f.path, idx }) })
  if (!hits.length && tag === 'a' && el.getAttribute('href')) {
    const href = el.getAttribute('href')!
    for (const f of htmlFieldsOf(root)) Array.from(parseFrag(f.html).body.querySelectorAll('a')).forEach((n, idx) => { if (n.getAttribute('href') === href) hits.push({ path: f.path, idx }) })
    if (hits.length) return hits[0]!
  }
  if (!hits.length) return null
  const rank = Array.from(el.ownerDocument.querySelectorAll(tag)).filter((n) => key(n) === want).indexOf(el)
  return hits[Math.max(0, Math.min(rank, hits.length - 1))]!
}
/** A CSS selector that matches exactly this element on the page (used to restyle site-theme parts). */
function cssPathOf(el: Element): string {
  const d = el.ownerDocument
  const seg = (e: Element) => {
    if (e.id && /^[A-Za-z][\w-]*$/.test(e.id)) return `#${e.id}`
    const tag = e.tagName.toLowerCase()
    const cls = Array.from(e.classList).filter((c) => /^[A-Za-z_][\w-]*$/.test(c) && !/\d{3,}/.test(c) && !c.startsWith('wb-')).slice(0, 2).map((c) => `.${c}`).join('')
    const sibs = e.parentElement ? Array.from(e.parentElement.children).filter((x) => x.tagName === e.tagName) : []
    return `${tag}${cls}${sibs.length > 1 ? `:nth-of-type(${sibs.indexOf(e) + 1})` : ''}`
  }
  let path = seg(el); let cur: Element = el
  for (let i = 0; i < 8; i++) {
    try { if (d.querySelectorAll(path).length === 1) return path } catch { /* keep climbing */ }
    const par = cur.parentElement; if (!par || par.tagName === 'BODY') break
    path = `${seg(par)} > ${path}`; cur = par
  }
  return path
}
const getIn = (o: any, p: Path): any => p.reduce((a, k) => a?.[k as any], o)
const setInP = (o: any, pth: Path, val: any): any => { if (!pth.length) return val; const [k, ...r] = pth; const cp: any = Array.isArray(o) ? [...o] : { ...o }; cp[k as any] = setInP(o?.[k as any], r, val); return cp }
const locOf = (el: Element): number[] => { const out: number[] = []; let n: Element | null = el; while (n && n.parentElement) { out.unshift(Array.prototype.indexOf.call(n.parentElement.children, n)); n = n.parentElement } return out }
const resolveLoc = (d: Document, loc: number[]): HTMLElement | null => { let n: Element | null = d.documentElement; for (const i of loc) { n = n?.children[i] ?? null; if (!n) return null } return n as HTMLElement | null }
const DEVICES = { desktop: { w: '100%', icon: '🖥', label: 'Desktop' }, tablet: { w: '820px', icon: '▯', label: 'Tablet' }, mobile: { w: '390px', icon: '📱', label: 'Mobile' } } as const

export function Builder() {
  // Read the URL after mount so the server-rendered HTML and the first client render are identical.
  const [target, setTarget] = useState<{ c: string; id: string } | null>(null)
  useEffect(() => {
    const p = new URLSearchParams(location.search)
    setTarget({ c: p.get('c') || 'pages', id: p.get('id') || '' })
  }, [])
  const c = target?.c ?? 'pages'
  const id = target?.id ?? ''

  const [defs, setDefs] = useState<BlockDesc[]>([])
  const defMap = useMemo(() => new Map(defs.map((d) => [d.slug, d])), [defs])
  const styleFields = useMemo(() => defs[0]?.fields.find((f) => f.name === 'style')?.fields ?? [], [defs])
  const [previewPath, setPreviewPath] = useState('')
  const [hasLayout, setHasLayout] = useState(false)
  const [docFieldDefs, setDocFieldDefs] = useState<FieldDesc[]>([])
  const [showSections, setShowSections] = useState(false)
  const [hasBody, setHasBody] = useState(false)
  const [bodyHtml, setBodyHtml] = useState('')
  const [bodyOpen, setBodyOpen] = useState(false)
  const [revCount, setRevCount] = useState<number | null>(null)
  const [doc, setDoc] = useState<any>(null)
  const [lists, setLists] = useState<Lists>({ aiSections: [], layout: [] })
  const [group, setGroup] = useState<Group>('aiSections')
  const [selected, setSelected] = useState<string | null>(null)
  const [leftTab, setLeftTab] = useState<'blocks' | 'sections' | 'layers'>('blocks')
  const [leftOpen, setLeftOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [sideOpen, setSideOpen] = useState(true)
  const [sideTab, setSideTab] = useState<'page' | 'block'>('page')
  const [inspTab, setInspTab] = useState<'content' | 'style'>('content')
  const [search, setSearch] = useState('')
  const [err, setErr] = useState('')
  const [state, setState] = useState<'saved' | 'dirty' | 'saving' | 'error'>('saved')
  const [device, setDevice] = useState<keyof typeof DEVICES>('desktop')
  const [picker, setPicker] = useState<((m: { id: string | number; url: string }) => void) | null>(null)
  const openPicker: PickFn = (cb) => setPicker(() => cb)
  const [dragOver, setDragOver] = useState<number | null>(null)
  const dragFrom = useRef<number | null>(null)
  const past = useRef<Lists[]>([])
  const future = useRef<Lists[]>([])
  const listsRef = useRef(lists)
  listsRef.current = lists
  const docEdits = useRef<Record<string, any>>({})
  const frame = useRef<HTMLIFrameElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const savingNow = useRef(false)

  // ---- load ----
  useEffect(() => {
    if (!target) return
    if (!id) { setErr('No document given. Open the builder from a page, post or guide.'); return }
    Promise.all([api(`/api/av/builder/schema?c=${c}&id=${id}`), api(`/api/${c}/${id}?draft=true&depth=0`)])
      .then(([s, d]) => {
        setDefs(s.blocks); setPreviewPath(s.previewPath); setHasLayout(!!s.hasLayout); setDocFieldDefs(s.docFields || []); setHasBody(!!s.hasBody); setBodyHtml(s.bodyHtml || '')
        setDoc(d)
        setLists({ aiSections: d.aiSections || [], layout: d.layout || [] })
      })
      .catch((e) => setErr(e.message))
  }, [c, id, target])

  const loadRevs = useCallback(() => { if (id) api(`/api/${c}/versions?where[parent][equals]=${id}&limit=1&depth=0`).then((r) => setRevCount(r.totalDocs ?? 0)).catch(() => null) }, [c, id])
  useEffect(() => { loadRevs() }, [loadRevs])

  // ---- save (debounced draft autosave) ----
  const needReload = useRef(false)
  const flush = useCallback(async () => {
    if (savingNow.current) { timer.current = setTimeout(flush, 400); return }
    savingNow.current = true
    setState('saving')
    try {
      const l = listsRef.current
      const body: any = { aiSections: l.aiSections, ...docEdits.current }
      if (c === 'pages') body.layout = l.layout
      docEdits.current = {}
      const rl = needReload.current; needReload.current = false
      await api(`/api/${c}/${id}?draft=true&autosave=true`, { method: 'PATCH', body: JSON.stringify(body) })
      setState('saved'); loadRevs()
      if (rl) { scrollY.current = frame.current?.contentWindow?.scrollY ?? 0; frame.current?.contentWindow?.location.reload() }
    } catch (e: any) {
      setErr(e.message); setState('error')
    } finally { savingNow.current = false }
  }, [c, id, loadRevs])
  const queueSave = useCallback(() => {
    setState('dirty')
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(flush, 350)
  }, [flush])

  const commit = useCallback((next: Lists, opts: { history?: boolean; patched?: boolean } = {}) => {
    if (!opts.patched) needReload.current = true
    if (opts.history !== false) { past.current.push(clone(listsRef.current)); if (past.current.length > 80) past.current.shift(); future.current = [] }
    setLists(next); queueSave()
  }, [queueSave])
  const undo = () => { const p = past.current.pop(); if (!p) return; future.current.push(clone(listsRef.current)); commit(p, { history: false }) }
  const redo = () => { const n = future.current.pop(); if (!n) return; past.current.push(clone(listsRef.current)); commit(n, { history: false }) }

  /** Change visible text in the preview right now (no reload). Returns false when the text could not be found there. */
  const patchText = (before: string, after: string, bid?: string | null) => {
    const d = frame.current?.contentDocument; if (!d) return false
    const want = stripTags(before); if (!want) return false
    const scope: ParentNode = (bid && d.querySelector(`[data-bid="${CSS.escape(bid)}"]`)) || d.body
    const els = Array.from(scope.querySelectorAll('*')).filter((e) => normTxt(e.textContent || '') === want)
    const el = (els.find((e) => !Array.from(e.children).some((ch) => normTxt(ch.textContent || '') === want)) || null) as HTMLElement | null
    if (!el) return false
    if (/<[a-z][^>]*>/i.test(after)) el.innerHTML = after; else el.textContent = after
    return true
  }
  /** Run a change on the picked element in the live preview. */
  const liveEl = (fn: (el: HTMLElement) => void) => {
    const d = frame.current?.contentDocument; const pk = pickRef.current; if (!d || !pk) return false
    const el = resolveLoc(d, pk.loc); if (!el) return false
    fn(el); return true
  }
  const editDoc = (patch: Record<string, any>, patched = false) => {
    if (!patched) needReload.current = true
    setDoc((d: any) => ({ ...d, ...patch, ...(patch.meta ? { meta: { ...(d.meta || {}), ...patch.meta } } : {}) }))
    docEdits.current = { ...docEdits.current, ...patch, ...(patch.meta ? { meta: { ...(docEdits.current.meta || {}), ...patch.meta } } : {}) }
    queueSave()
  }

  const list = lists[group]
  const setList = (next: Sec[], history = true) => commit({ ...listsRef.current, [group]: next }, { history })
  const all = [...lists.aiSections, ...lists.layout]
  const sel = all.find((s) => s.id === selected) || null
  // deep link from the dashboard: /admin/builder?c=pages&id=1&block=<section id>
  const wantBlock = useRef<string | null>(null)
  useEffect(() => { wantBlock.current = new URLSearchParams(location.search).get('block') }, [])
  useEffect(() => {
    const w = wantBlock.current
    if (!w || !all.some((s) => s.id === w)) return
    wantBlock.current = null
    setGroup(lists.layout.some((s) => s.id === w) ? 'layout' : 'aiSections'); setSelected(w); setInspTab('content')
  }, [all.length]) // eslint-disable-line react-hooks/exhaustive-deps
  const selGroup: Group | null = sel ? (lists.aiSections.some((s) => s.id === sel.id) ? 'aiSections' : 'layout') : null
  const selIdx = sel && selGroup === group ? list.findIndex((s) => s.id === sel.id) : -1

  const snapshotAt = useRef(0)
  const onFieldEdit = (sid: string, patch: Record<string, any>) => {
    if (Date.now() - snapshotAt.current > 1200) { past.current.push(clone(listsRef.current)); future.current = [] }
    snapshotAt.current = Date.now()
    const g: Group = lists.aiSections.some((s) => s.id === sid) ? 'aiSections' : 'layout'
    const old = lists[g].find((s) => s.id === sid)
    const ds = old ? diffStrings(old, { ...old, ...patch }) : null
    const patched = !!ds && ds.length > 0 && ds.every((x) => patchText(x.before, x.after, sid))
    commit({ ...lists, [g]: lists[g].map((s) => (s.id === sid ? { ...s, ...patch } : s)) }, { history: false, patched })
  }
  const onStyleEdit = (sid: string, patch: Record<string, any>) => {
    const cur = all.find((s) => s.id === sid)
    onFieldEdit(sid, { style: { ...(cur?.style || {}), ...patch } })
  }
  const moveTo = (from: number, to: number) => {
    if (from === to || from < 0 || to < 0 || from >= list.length || to >= list.length) return
    const n = [...list]; const [b] = n.splice(from, 1); n.splice(to, 0, b!); setList(n)
  }
  const move = (sid: string, d: number) => { const i = list.findIndex((s) => s.id === sid); moveTo(i, i + d) }
  const remove = (sid: string) => {
    const i = list.findIndex((s) => s.id === sid)
    setList(list.filter((s) => s.id !== sid))
    setSelected(list[i + 1]?.id ?? list[i - 1]?.id ?? null)
  }
  const duplicate = (sid: string) => {
    const i = list.findIndex((s) => s.id === sid); if (i < 0) return
    const copy = { ...clone(list[i]!), id: uid() }; const n = [...list]; n.splice(i + 1, 0, copy); setList(n); setSelected(copy.id)
  }
  const insert = (blocks: Sec[]) => {
    const at = selIdx >= 0 ? selIdx + 1 : list.length
    setList([...list.slice(0, at), ...blocks, ...list.slice(at)])
    setSelected(blocks[0]?.id ?? null); setInspTab('content')
  }
  const make = (slug: string, props: Record<string, any> = {}): Sec => {
    const d = defMap.get(slug)
    return { id: uid(), blockType: slug, ...blank(d?.fields ?? []), ...clone(props) }
  }
  const insertPattern = (p: Pattern) => insert(p.blocks.filter((b) => defMap.has(b.type)).map((b) => make(b.type, b.props)))

  // ---- preview: click a section to select it ----
  const selRef = useRef<string | null>(null)
  selRef.current = selected
  const hoverRef = useRef<string | null>(null)
  const act = useRef<any>({})
  const scrollY = useRef(0)
  const scrollToBid = useRef<string | null>(null)
  type R = { top: number; left: number; width: number; height: number }
  const [rects, setRects] = useState<{ sel?: R; hover?: R; hoverId?: string | null; pick?: R }>({})
  const [pick, setPick] = useState<Pick | null>(null)
  const pickRef = useRef<Pick | null>(null)
  pickRef.current = pick
  useEffect(() => {
    const t = setInterval(() => {
      const d = frame.current?.contentDocument; if (!d) return
      const rc = (bid: string | null): R | undefined => {
        if (!bid) return undefined
        const el = d.querySelector(`[data-bid="${CSS.escape(bid)}"]`)?.firstElementChild as HTMLElement | null
        if (!el) return undefined
        const r = el.getBoundingClientRect(); return { top: Math.round(r.top), left: Math.round(r.left), width: Math.round(r.width), height: Math.round(r.height) }
      }
      const hv = hoverRef.current !== selRef.current ? hoverRef.current : null
      let pr: R | undefined
      if (pickRef.current) { const e = resolveLoc(d, pickRef.current.loc); if (e) { const r = e.getBoundingClientRect(); pr = { top: Math.round(r.top), left: Math.round(r.left), width: Math.round(r.width), height: Math.round(r.height) } } }
      const n = { sel: rc(selRef.current), hover: rc(hv), hoverId: hv, pick: pr }
      setRects((o) => (JSON.stringify(o) === JSON.stringify(n) ? o : n))
    }, 120)
    return () => clearInterval(t)
  }, [])
  // Selection is drawn by a stylesheet rule, not by changing the page's own elements (that would upset React hydration in the preview).
  const markSelected = useCallback(() => {
    const d = frame.current?.contentDocument
    if (!d) return
    let st = d.getElementById('wb-sel-css')
    if (!st) { st = d.createElement('style'); st.id = 'wb-sel-css'; d.head.appendChild(st) }
    st.textContent = ''
  }, [])
  const wire = useCallback(() => {
    const d = frame.current?.contentDocument
    if (!d) return
    if (!d.getElementById('wb-builder-css')) {
      const st = d.createElement('style'); st.id = 'wb-builder-css'
      st.textContent = '[data-bid]{cursor:pointer}[contenteditable=true]{outline:2px solid #3858e9!important;outline-offset:2px;cursor:text;background:#fff8!important}'
      d.head.appendChild(st)
    }
    d.addEventListener('click', (e) => {
      const t = e.target as HTMLElement
      if (t.isContentEditable) return
      const el = t.closest?.('[data-bid]') as HTMLElement | null
      if (el) { e.preventDefault(); e.stopPropagation(); setSelected(el.dataset.bid || null); setInspTab('content'); return }
      if (t.closest?.('a')) e.preventDefault()
      if (t.closest?.('.entry-content-body') && act.current.hasBody) { e.preventDefault(); act.current.openBody?.(); return }
      e.preventDefault(); e.stopPropagation()
      act.current.pickEl?.(t)
    }, true)
    d.addEventListener('dblclick', (e) => {
      const t = e.target as HTMLElement
      if (t.closest?.('.entry-content-body')) return
      const w = t.closest?.('[data-bid]') as HTMLElement | null
      if (act.current.inline?.(t, w?.dataset.bid || null)) e.preventDefault()
    }, true)
    d.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'j') { e.preventDefault(); act.current.toggleChat?.() } })
    d.addEventListener('mouseover', (e) => { hoverRef.current = ((e.target as HTMLElement).closest?.('[data-bid]') as HTMLElement | null)?.dataset.bid || null })
    d.addEventListener('mouseleave', () => { hoverRef.current = null })
    const go = () => {
      const bid = scrollToBid.current
      const el = bid ? d.querySelector(`[data-bid="${CSS.escape(bid)}"]`)?.firstElementChild : null
      if (el) el.scrollIntoView({ block: 'center' }); else d.defaultView?.scrollTo(0, scrollY.current)
    }
    setTimeout(go, 80); setTimeout(() => { go(); scrollToBid.current = null }, 700)
    markSelected()
  }, [markSelected])
  useEffect(() => {
    markSelected()
    if (selected) frame.current?.contentDocument?.querySelector(`[data-bid="${CSS.escape(selected)}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [selected, markSelected])

  // ---- keyboard ----
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag) || document.querySelector('.wb-modal')) return
      if (e.key === 'Escape') { setSelected(null); setPick(null) }
      if ((e.key === 'Delete' || e.key === 'Backspace') && selRef.current && selGroup === group) { e.preventDefault(); remove(selRef.current) }
      if (e.ctrlKey || e.metaKey) {
        const key = e.key.toLowerCase()
        if (key === 'z' && !e.shiftKey) { e.preventDefault(); undo() } else if (key === 'y' || (key === 'z' && e.shiftKey)) { e.preventDefault(); redo() }
      }
    }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  })
  useEffect(() => {
    const w = (e: BeforeUnloadEvent) => { if (state === 'dirty' || state === 'saving') { e.preventDefault(); e.returnValue = '' } }
    addEventListener('beforeunload', w); return () => removeEventListener('beforeunload', w)
  }, [state])

  // ---- publish ----
  const publish = async () => {
    if (!confirm(doc?._status === 'published' ? 'Update the live page with these changes?' : 'Publish this to the live site?')) return
    if (timer.current) clearTimeout(timer.current)
    await flush()
    try {
      const l = listsRef.current
      const body: any = { aiSections: l.aiSections, ...docEdits.current, _status: 'published' }
      docEdits.current = {}
      if (c === 'pages') body.layout = l.layout
      const d = await api(`/api/${c}/${id}`, { method: 'PATCH', body: JSON.stringify(body) })
      setDoc((x: any) => ({ ...x, ...(d.doc || d) })); setState('saved'); loadRevs()
    } catch (e: any) { setErr(e.message); setState('error') }
  }

  const trash = async () => {
    if (!confirm('Move this to the Trash? You can restore it from the Trash view in the admin.')) return
    try { await api(`/api/${c}/${id}`, { method: 'PATCH', body: JSON.stringify({ deletedAt: new Date().toISOString() }) }); location.href = `/admin/collections/${c}` } catch (e: any) { setErr(e.message) }
  }

  // ---- AI chat ----
  useEffect(() => { setSideTab(selected || pick ? 'block' : 'page') }, [selected, pick])
  useEffect(() => { if (selected) setPick(null) }, [selected])
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'j') { e.preventDefault(); setChatOpen((v) => !v) } }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [])
  const [aiStatus, setAiStatus] = useState<{ available: boolean; reason?: string; model?: string; provider?: string } | null>(null)
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [busy, setBusy] = useState(false)
  const msgKey = `wb-chat:${c}:${id}`
  useEffect(() => { fetch('/api/av/ai/chat', { credentials: 'include' }).then((r) => (r.ok ? r.json() : null)).then((d) => setAiStatus(d || { available: false, reason: 'Could not check the AI assistant.' })).catch(() => setAiStatus({ available: false, reason: 'Could not reach the server.' })) }, [])
  useEffect(() => { if (!target) return; try { const v = sessionStorage.getItem(msgKey); if (v) setMsgs(JSON.parse(v)) } catch { /* ignore */ } }, [target, msgKey])
  useEffect(() => { try { if (msgs.length) sessionStorage.setItem(msgKey, JSON.stringify(msgs.slice(-30))) } catch { /* ignore */ } }, [msgs, msgKey])

  // 'work' while the assistant edits the selected element, 'done' for a moment after it changed something
  const [fxDone, setFxDone] = useState(false)
  const wasBusy = useRef(false)
  const [inlNote, setInlNote] = useState<{ text: string; idx: number; changed: boolean; error?: boolean } | null>(null)
  useEffect(() => { setInlNote(null) }, [selected, pick])
  useEffect(() => {
    if (busy) { wasBusy.current = true; setFxDone(false); return }
    if (!wasBusy.current) return
    wasBusy.current = false; setFxDone(true)
    const t = setTimeout(() => setFxDone(false), 1200); return () => clearTimeout(t)
  }, [busy])
  const send = async (text: string, scope: 'page' | 'selection' = 'page', inline = false) => {
    const t = text.trim(); if (!t || busy) return
    if (timer.current) { clearTimeout(timer.current); await flush() }
    const next: Msg[] = [...msgs, { role: 'user', text: t, inline }]
    setInlNote(null)
    setMsgs(next); setBusy(true)
    const messages = (inline ? next.slice(-1) : next.filter((m) => !m.inline)).filter((m) => !m.error).map((m) => ({ role: m.role, content: m.role === 'assistant' ? m.history || m.text : m.text }))
    try {
      let selection: string | undefined
      let selectionMeta: Record<string, unknown> | undefined
      const root0: any = { title: doc?.title, excerpt: doc?.excerpt, acf: doc?.acf }
      if (scope === 'selection') {
        if (sel) { selection = `Section id=${sel.id}, type=${sel.blockType}${selGroup === 'layout' ? ' (page-builder layout, not editable by you)' : ''}. Its data: ${JSON.stringify(Object.fromEntries(Object.entries(sel).filter(([k]) => k !== 'style'))).slice(0, 4000)}`; selectionMeta = { kind: 'block', id: sel.id } }
        else if (pick?.kind === 'html' && pick.path) {
          const fieldHtml = String(getIn(root0, pick.path) ?? '')
          const n = parseFrag(fieldHtml).body.querySelectorAll(pick.tag)[pick.idx ?? 0]
          selection = `The <${pick.tag}> element (number ${(pick.idx ?? 0) + 1} among the <${pick.tag}> elements of field "${pick.path.join('.')}"), shown on the page as ${JSON.stringify(pick.text.slice(0, 200))}. Its current HTML: ${(n?.outerHTML || '').slice(0, 3000)}`
          selectionMeta = { kind: 'element', path: pick.path.join('.'), tag: pick.tag }
        } else if (pick?.path) {
          selection = `${pick.kind === 'image' ? 'Image' : 'Text'} field "${pick.path.join('.')}" currently: ${JSON.stringify(String(getIn(root0, pick.path) ?? '').slice(0, 8000))} (shown on the page as ${JSON.stringify(pick.text.slice(0, 200))}).`
          selectionMeta = { kind: 'field', path: pick.path.join('.') }
        } else if (pick) {
          const live = frame.current?.contentDocument ? resolveLoc(frame.current.contentDocument, pick.loc) : null
          // every image / link / text inside the picked element, each with its own selector, so one request can change several of them
          const parts = live ? [live, ...Array.from(live.querySelectorAll('img,a,h1,h2,h3,h4,h5,h6,p,button,li'))].slice(0, 30) : []
          const targets = parts.map((el) => ({ css: cssPathOf(el), tag: el.tagName.toLowerCase(), src: el.tagName === 'IMG' ? (el as HTMLImageElement).getAttribute('src') || '' : undefined, alt: el.tagName === 'IMG' ? (el as HTMLImageElement).alt : undefined, href: el.tagName === 'A' ? el.getAttribute('href') || '' : undefined, text: el.tagName === 'IMG' ? undefined : (el.textContent || '').trim().slice(0, 80) }))
          selection = `A <${pick.tag}> drawn by the page design or the site theme, shown as ${JSON.stringify(pick.text.slice(0, 200))}. Its HTML: ${(live?.outerHTML || '').slice(0, 1500)}\nPARTS you may change with "domEdits" (use these exact css values): ${JSON.stringify(targets)}`
          selectionMeta = { kind: 'template', css: pick.css || pick.tag, tag: pick.tag, targets: targets.map((t) => t.css) }
        }
      }
      const d = await api('/api/av/ai/chat', { method: 'POST', body: JSON.stringify({ collection: c, id, builder: true, selected: scope === 'selection' && sel && selGroup === 'aiSections' ? sel.id : undefined, selection, selectionMeta, messages }) })
      // Scope lock: only ever apply a reply that was made for the document open in this builder.
      if (d.docId != null && (String(d.docId) !== String(id) || d.collection !== c)) throw new Error('That answer was for a different page, so I did not apply it. Nothing was changed.')
      // A replaced element becomes an edit of its whole HTML field (so Undo works like any other text change).
      if (d.elementEdit?.html && pick?.kind === 'html' && pick.path) {
        const fieldHtml = String(getIn(root0, pick.path) ?? '')
        const fr = parseFrag(fieldHtml); const node = fr.body.querySelectorAll(pick.tag)[pick.idx ?? 0]
        const rep = parseFrag(d.elementEdit.html).body.firstElementChild
        if (node && rep) { node.replaceWith(rep); d.fieldEdits = [...(d.fieldEdits || []), { path: pick.path.join('.'), before: fieldHtml, value: fr.body.innerHTML }]; d.action = 'edit' }
      }
      let domUndo: Proposal['domUndo']
      // A change to a designed-template part: saved as a page override and shown in the preview straight away.
      if (Array.isArray(d.domEdits) && d.domEdits.length && pick && pick.css && !pick.path) {
        let list: any[] = Array.isArray(doc?.domEdits) ? doc.domEdits : []
        const fd = frame.current?.contentDocument
        domUndo = { prev: list, live: [] }
        for (const { css, attr, value } of d.domEdits as { css: string; attr: string; value: string }[]) {
          list = [...list.filter((x) => !(x.css === css && x.attr === attr)), { css, attr, value }]
          let el: HTMLElement | null = null; try { el = fd?.querySelector(css) as HTMLElement | null } catch { /* bad selector */ }
          if (!el || (attr === 'src' && el.tagName !== 'IMG')) continue
          domUndo.live.push({ css, attr, old: attr === 'text' ? el.innerHTML : el.getAttribute(attr), srcset: el.getAttribute('srcset'), sizes: el.getAttribute('sizes') })
          applyDomEdit(el, attr, value, css)
        }
        editDoc({ domEdits: list }, true)
        d.action = 'edit'
      }
      const has = d.action !== 'none' || d.seo
      const prop: Proposal | undefined = has ? { sessionId: d.sessionId, action: d.action, sections: d.sections || [], ops: d.ops || [], fieldEdits: d.fieldEdits || [], domUndo, result: d.result, seo: d.seo, warnings: d.warnings || [] } : undefined
      if (prop) { prop.structural = applyData(prop); prop.applied = true }
      setMsgs([...next, { role: 'assistant', text: d.reply, history: d.history, proposal: prop, inline }])
      if (inline) setInlNote({ text: d.reply, idx: next.length, changed: !!prop && prop.action !== 'none' })
    } catch (e: any) { setMsgs([...next, { role: 'assistant', text: e.message, error: true, inline }]); if (inline) setInlNote({ text: e.message, idx: next.length, changed: false, error: true }) }
    setBusy(false)
  }
  /** Apply an AI proposal to the draft right away (the preview updates; Undo reverts it). */
  const applyData = (p: Proposal) => {
    const cur = listsRef.current.aiSections
    let nextAi = cur
    if (p.action === 'edit' && p.result) nextAi = p.result.map((x) => ({ ...x, id: x.id || uid() }))
    else if (p.action === 'append') nextAi = [...cur, ...p.sections.map((x) => ({ ...x, id: uid() }))]
    else if (p.action === 'replace') nextAi = p.sections.map((x) => ({ ...x, id: uid() }))
    const structural = nextAi !== cur && JSON.stringify(nextAi) !== JSON.stringify(cur)
    if (structural) {
      const curIds = new Set(cur.map((x) => x.id))
      const changed = nextAi.filter((x) => !curIds.has(x.id) || JSON.stringify(cur.find((y) => y.id === x.id)) !== JSON.stringify(x)).at(-1)
      scrollToBid.current = changed?.id ?? null
      commit({ ...listsRef.current, aiSections: nextAi }); setGroup('aiSections')
    }
    if (p.fieldEdits?.length) {
      let root: any = { title: doc?.title, excerpt: doc?.excerpt, acf: doc?.acf }
      let allPatched = true
      for (const fe of p.fieldEdits) { root = setInP(root, fe.path.split('.').map((k) => (/^\d+$/.test(k) ? Number(k) : k)), fe.value); if (!patchText(fe.before, fe.value)) allPatched = false }
      editDoc(Object.fromEntries([...new Set(p.fieldEdits.map((fe) => fe.path.split('.')[0]!))].map((k) => [k, root[k]])), allPatched)
    }
    if (p.seo) editDoc({ meta: Object.fromEntries(Object.entries(p.seo).filter(([, v]) => v)) }, true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(flush, 50)
    api('/api/av/ai/chat', { method: 'POST', body: JSON.stringify({ action: 'applied', sessionId: p.sessionId }) }).catch(() => null)
    return structural
  }
  const undoProposal = (i: number) => {
    const p = msgs[i]?.proposal; if (!p || !p.applied || p.undone) return
    if (p.structural) undo()
    if (p.domUndo) {
      const fd = frame.current?.contentDocument
      for (const o of p.domUndo.live) {
        let el: HTMLElement | null = null; try { el = fd?.querySelector(o.css) as HTMLElement | null } catch { /* gone */ }
        if (!el) continue
        if (o.attr === 'imgAfter' || o.attr === 'imgBefore') { removeInserted(frame.current!.contentDocument!, o.css, o.attr); continue }
        if (o.attr === 'text') { el.innerHTML = o.old ?? ''; continue }
        if (o.old === null) el.removeAttribute(o.attr); else el.setAttribute(o.attr, o.old)
        if (o.attr === 'src') { if (o.srcset != null) el.setAttribute('srcset', o.srcset); if (o.sizes != null) el.setAttribute('sizes', o.sizes) }
      }
      editDoc({ domEdits: p.domUndo.prev }, true)
    }
    if (p.fieldEdits?.length) {
      let root: any = { title: doc?.title, excerpt: doc?.excerpt, acf: doc?.acf }
      for (const fe of p.fieldEdits) { root = setInP(root, fe.path.split('.').map((k) => (/^\d+$/.test(k) ? Number(k) : k)), fe.before); patchText(fe.value, fe.before) }
      editDoc(Object.fromEntries([...new Set(p.fieldEdits.map((fe) => fe.path.split('.')[0]!))].map((k) => [k, root[k]])), false)
    }
    setMsgs((m) => m.map((x, j) => (j === i && x.proposal ? { ...x, proposal: { ...x.proposal, undone: true } } : x)))
  }

  act.current = {
    hasBody,
    toggleChat: () => setChatOpen((v) => !v),
    openBody: () => { setPick(null); setSelected(null); setBodyOpen(true) },
    pickEl: (t0: HTMLElement) => {
      const root: any = { title: doc?.title, excerpt: doc?.excerpt, acf: doc?.acf }
      setSelected(null)
      const imgIn = t0.tagName === 'IMG' ? (t0 as HTMLImageElement) : (t0.querySelector?.(':scope > img:only-child') as HTMLImageElement | null)
      if (imgIn) {
        const src = imgIn.currentSrc || imgIn.src
        const path = src ? findImg(root, src) : null
        if (path) { setPick({ loc: locOf(imgIn), tag: 'img', text: imgIn.alt || '', path, kind: 'image', label: 'Image' }); return }
        const h = findHtmlEl(root, imgIn)
        if (h) { setPick({ loc: locOf(imgIn), tag: 'img', text: imgIn.alt || '', path: h.path, idx: h.idx, kind: 'html', label: 'Image' }); return }
        setPick({ loc: locOf(imgIn), tag: 'img', text: imgIn.alt || '', css: cssPathOf(imgIn), label: 'Image' }); return
      }
      const el = (t0.closest?.(BLOCK_SEL) as HTMLElement | null) || t0
      const text = normTxt(el.textContent || '')
      if (text && text.length <= 800) {
        const plain = findText(root, text)
        if (plain) { setPick({ loc: locOf(el), tag: el.tagName.toLowerCase(), text, path: plain, kind: 'text', label: 'Text' }); return }
        const h = findHtmlEl(root, el)
        if (h) { setPick({ loc: locOf(el), tag: el.tagName.toLowerCase(), text, path: h.path, idx: h.idx, kind: 'html', label: 'Text' }); return }
      }
      const own = normTxt(t0.textContent || '')
      const part = own ? findText(root, own, [], true, true) : null
      if (part) { setPick({ loc: locOf(t0), tag: t0.tagName.toLowerCase(), text: own, path: part, kind: 'text', label: 'Part of text' }); return }
      setPick({ loc: locOf(el), tag: el.tagName.toLowerCase(), text: text.slice(0, 120), css: cssPathOf(el), label: 'Element' })
    },
    inline: (target: HTMLElement, bid: string | null) => {
      const norm = normTxt
      const text = norm(target.textContent || '')
      if (!text || text.length > 800 || target.isContentEditable) return false
      const find = (o: any, path: (string | number)[]) => findText(o, text, path)
      const block = bid ? all.find((x) => x.id === bid) : null
      const root: any = block ?? { title: doc?.title, excerpt: doc?.excerpt, acf: doc?.acf }
      const path = find(root, [])
      if (!path) {
        // Text inside an HTML section: type in the page, then write that element back into the section.
        if (block) return false
        const el = (target.closest(BLOCK_SEL) as HTMLElement | null) || target
        const h = findHtmlEl(root, el); if (!h) return false
        const before = el.innerHTML
        el.contentEditable = 'true'; el.focus()
        const finish = () => {
          el.removeEventListener('blur', finish); el.contentEditable = 'false'
          if (el.innerHTML === before) return
          const cur = getIn(root, h.path)
          if (typeof cur !== 'string') return
          const fr = parseFrag(cur); const n = fr.body.querySelectorAll(el.tagName.toLowerCase())[h.idx] as HTMLElement | undefined
          if (!n) return
          n.innerHTML = el.innerHTML
          const nb = setInP(root, h.path, fr.body.innerHTML)
          editDoc({ [h.path[0]!]: nb[h.path[0]!] }, true)
        }
        el.addEventListener('blur', finish)
        el.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') { ev.preventDefault(); el.blur() } })
        return true
      }
      const setIn = (o: any, pth: (string | number)[], val: string): any => { if (!pth.length) return val; const [k, ...r] = pth; const cp: any = Array.isArray(o) ? [...o] : { ...o }; cp[k as any] = setIn(o?.[k as any], r, val); return cp }
      target.contentEditable = 'true'; target.focus()
      const done = () => {
        target.removeEventListener('blur', done); target.contentEditable = 'false'
        const v = (target.innerText || '').replace(/\s+/g, ' ').trim()
        if (!v || v === text) return
        const nb = setIn(root, path, v)
        if (block) onFieldEdit(block.id, { [path[0]!]: nb[path[0]!] }); else editDoc({ [path[0]!]: nb[path[0]!] })
      }
      target.addEventListener('blur', done)
      target.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === 'Escape') { ev.preventDefault(); target.blur() } })
      return true
    },
  }

  if (err && !doc) return <Shell><div className="wb-center"><h2>Visual builder</h2><p>{err}</p><a href="/admin">Back to the admin</a></div></Shell>
  if (!doc) return <Shell><div className="wb-center">Loading builder…</div></Shell>

  const pubStatus = doc._status === 'published' ? 'Published' : 'Draft'
  const label = (slug: string) => defMap.get(slug)?.label || slug
  const icon = (slug: string) => META[slug]?.icon ?? '▢'
  const q = search.trim().toLowerCase()
  const selDef = sel ? defMap.get(sel.blockType) : undefined
  const contentFields = (selDef?.fields || []).filter((f) => f.name !== 'style')

  return (
    <Shell>
      <header className="wb-top">
        <a className="wb-wp" href={`/admin/collections/${c}`} title="Back to the list">←</a>
        <button className={`wb-ic wb-ic-add ${leftOpen && leftTab !== 'layers' ? 'on' : ''}`} title="Add block" onClick={() => { if (leftOpen && leftTab !== 'layers') setLeftOpen(false); else { setLeftTab('blocks'); setLeftOpen(true) } }}>＋</button>
        <button className="wb-ic" onClick={undo} disabled={!past.current.length} title="Undo (Ctrl+Z)">↶</button>
        <button className="wb-ic" onClick={redo} disabled={!future.current.length} title="Redo (Ctrl+Shift+Z)">↷</button>
        <button className={`wb-ic ${leftOpen && leftTab === 'layers' ? 'on' : ''}`} title="List view" onClick={() => { if (leftOpen && leftTab === 'layers') setLeftOpen(false); else { setLeftTab('layers'); setLeftOpen(true) } }}>☰</button>
        <input className="wb-title-in" value={doc.title ?? ''} placeholder="Add title" onChange={(e) => editDoc({ title: e.target.value })} />
        <span className={`wb-badge ${doc._status === 'published' ? 'pub' : ''}`}>{pubStatus}</span>
        <span className={`wb-save wb-save-${state}`}>{state === 'saving' ? 'Saving…' : state === 'dirty' ? 'Saving soon…' : state === 'error' ? 'Save failed' : 'Saved as draft'}</span>
        <div className="wb-seg">{(Object.keys(DEVICES) as (keyof typeof DEVICES)[]).map((d) => <button key={d} className={device === d ? 'on' : ''} title={DEVICES[d].label} onClick={() => setDevice(d)}>{DEVICES[d].icon}</button>)}</div>
        {aiStatus?.available
          ? <button className={`wb-ic wb-ic-ai ${chatOpen ? 'on' : ''}`} title="AI assistant (Ctrl+J)" onClick={() => setChatOpen(!chatOpen)}>✦ AI</button>
          : <a className="wb-ic wb-ic-ai" title="AI is not set up – open Settings → AI assistant" href="/admin/globals/ai-settings" target="_blank" rel="noreferrer">✦ AI off</a>}
        <button className="wb-tbtn wb-outline" onClick={async () => { if (timer.current) clearTimeout(timer.current); await flush() }} disabled={state === 'saving'}>Save draft</button>
        <a className="wb-tbtn" href={previewPath} target="_blank" rel="noreferrer">Preview</a>
        <button className="wb-tbtn wb-publish" onClick={publish}>{doc._status === 'published' ? 'Update' : 'Publish'}</button>
        <button className={`wb-ic ${sideOpen ? 'on' : ''}`} title="Settings" onClick={() => setSideOpen(!sideOpen)}>⚙︎</button>
      </header>
      {err && <div className="wb-err" onClick={() => setErr('')}>{err} (click to dismiss)</div>}

      <div className="wb-body">
        {/* ---------- left ---------- */}
        {leftOpen && <aside className="wb-side">
          <nav className="wb-tabs">
            {(['blocks', 'sections', 'layers'] as const).map((t) => (
              <button key={t} className={leftTab === t ? 'on' : ''} onClick={() => setLeftTab(t)}>
                {t === 'blocks' ? 'Blocks' : t === 'sections' ? 'Patterns' : `List view (${list.length})`}
              </button>
            ))}
          </nav>

          {leftTab === 'blocks' && (
            <div className="wb-scroll">
              <input className="wb-search" placeholder="Search elements…" value={search} onChange={(e) => setSearch(e.target.value)} />
              {GROUPS.map((g) => {
                const items = defs.filter((d) => (META[d.slug]?.group ?? 'Sections') === g && (!q || d.label.toLowerCase().includes(q) || d.slug.toLowerCase().includes(q)))
                if (!items.length) return null
                const folded = g === 'Sections' && !q && !showSections
                return (
                  <div key={g}>
                    {g === 'Sections'
                      ? <h4 className="wb-h4 wb-fold" onClick={() => setShowSections((v) => !v)} title="Ready-made sections, hidden by default">{folded ? '▸' : '▾'} {g} <span className="wb-muted">({items.length}) {folded ? 'show' : 'hide'}</span></h4>
                      : <h4 className="wb-h4">{g}</h4>}
                    {!folded && <div className="wb-tiles">
                      {items.map((d) => (
                        <button key={d.slug} className="wb-tile" title={META[d.slug]?.hint} onClick={() => insert([make(d.slug)])}>
                          <span className="wb-tile-icon">{icon(d.slug)}</span>{d.label}
                        </button>
                      ))}
                    </div>}
                  </div>
                )
              })}
              <p className="wb-muted wb-hint">New elements go {sel ? 'below the selected one' : 'at the end of the page'}.</p>
            </div>
          )}

          {leftTab === 'sections' && (
            <div className="wb-scroll">
              <p className="wb-muted">Ready-made layouts. Click to add, then edit the text.</p>
              {PATTERNS.map((p) => (
                <button key={p.id} className="wb-pattern" onClick={() => insertPattern(p)}>
                  <strong>{p.name}</strong><span>{p.description}</span>
                  <span className="wb-pattern-icons">{p.blocks.map((b) => icon(b.type)).join('  ')}</span>
                </button>
              ))}
            </div>
          )}

          {leftTab === 'layers' && (
            <div className="wb-scroll">
              {hasLayout && (
                <div className="wb-seg wb-wide">
                  <button className={group === 'aiSections' ? 'on' : ''} onClick={() => setGroup('aiSections')}>Sections ({lists.aiSections.length})</button>
                  <button className={group === 'layout' ? 'on' : ''} onClick={() => setGroup('layout')}>Page builder ({lists.layout.length})</button>
                </div>
              )}
              {list.length === 0 && <p className="wb-muted">Nothing here yet. Add an element, a ready-made section, or ask the AI.</p>}
              {list.map((s, i) => (
                <div key={s.id} className={`wb-layer ${selected === s.id ? 'on' : ''} ${dragOver === i ? 'over' : ''}`} draggable
                  onDragStart={() => { dragFrom.current = i }} onDragOver={(e) => { e.preventDefault(); setDragOver(i) }} onDragLeave={() => setDragOver(null)}
                  onDrop={() => { if (dragFrom.current != null) moveTo(dragFrom.current, i); dragFrom.current = null; setDragOver(null) }}
                  onClick={() => { setSelected(s.id); setInspTab('content') }}>
                  <span className="wb-grip" title="Drag to reorder">⋮⋮</span>
                  <span className="wb-tile-icon">{icon(s.blockType)}</span>
                  <span className="wb-layer-name">{label(s.blockType)}<small>{summary(s)}</small></span>
                  <span className="wb-acts" onClick={(e) => e.stopPropagation()}>
                    <button disabled={i === 0} onClick={() => move(s.id, -1)} title="Move up">↑</button>
                    <button disabled={i === list.length - 1} onClick={() => move(s.id, 1)} title="Move down">↓</button>
                    <button onClick={() => duplicate(s.id)} title="Duplicate">⧉</button>
                    <button onClick={() => { if (confirm('Delete this element?')) remove(s.id) }} title="Delete">🗑</button>
                  </span>
                </div>
              ))}
            </div>
          )}

        </aside>}

        {/* ---------- centre ---------- */}
        <main className="wb-stage">
          <div className="wb-frame" data-narrow={device !== 'desktop' ? '' : undefined} style={{ width: DEVICES[device].w }}>
            <iframe ref={frame} src={previewPath} title="Preview" onLoad={wire} />
            {rects.hover && rects.hoverId && (() => { const hb = all.find((x) => x.id === rects.hoverId); return hb ? <div className="wb-ov wb-ov-hover" style={rects.hover}><span className="wb-ov-tag">{icon(hb.blockType)} {label(hb.blockType)}</span></div> : null })()}
            {rects.pick && pick && !sel && <div className={`wb-ov wb-ov-sel ${busy ? 'working' : fxDone ? 'done' : ''}`} style={rects.pick}><span className="wb-ov-tag">{pick.path ? `${pick.label} · ${String(pick.path[pick.path.length - 1])}` : `${pick.tag} (site template)`}</span></div>}
            {aiStatus?.available && (sel || pick) && (sel ? rects.sel : rects.pick) && (
              <InlineAsk key={`${selected || ''}${pick?.loc.join('.') || ''}`} rect={(sel ? rects.sel : rects.pick)!} frameH={frame.current?.clientHeight || 700} frameW={frame.current?.clientWidth || 900}
                busy={busy} note={inlNote} onSend={(t) => send(t, 'selection', true)} onUndo={() => inlNote && undoProposal(inlNote.idx)} undone={!!(inlNote && msgs[inlNote.idx]?.proposal?.undone)} onClose={() => { setSelected(null); setPick(null) }} />
            )}
            {rects.sel && sel && (
              <div className={`wb-ov wb-ov-sel ${busy ? 'working' : fxDone ? 'done' : ''}`} style={rects.sel}>
                <div className="wb-ov-bar" style={{ top: rects.sel.top < 36 ? 4 : -34 }}>
                  <span className="wb-ov-name">{icon(sel.blockType)} {label(sel.blockType)}</span>
                  <button title="Move up" disabled={selIdx <= 0} onClick={() => move(sel.id, -1)}>↑</button>
                  <button title="Move down" disabled={selIdx < 0 || selIdx >= list.length - 1} onClick={() => move(sel.id, 1)}>↓</button>
                  <button title="Add a block below" onClick={() => { setLeftTab('blocks'); setLeftOpen(true) }}>＋</button>
                  <button title="Duplicate" onClick={() => duplicate(sel.id)}>⧉</button>
                  <button title="Delete" onClick={() => remove(sel.id)}>🗑︎</button>
                </div>
              </div>
            )}
            {list.length === 0 && lists.aiSections.length + lists.layout.length === 0 && (
              <div className="wb-empty">
                <h2>Start building</h2>
                <p>Pick a pattern, add blocks with the ＋ button, or ask the AI to build the page.</p>
                <div className="wb-empty-grid">{PATTERNS.slice(0, 4).map((p) => <button key={p.id} className="wb-pattern" onClick={() => insertPattern(p)}><strong>{p.name}</strong><span>{p.description}</span></button>)}</div>
              </div>
            )}
          </div>
        </main>

        {/* ---------- right: inspector ---------- */}
        {sideOpen && <aside className="wb-insp">
          <nav className="wb-tabs wb-tabs-top"><button className={sideTab === 'page' || (!sel && !pick) ? 'on' : ''} onClick={() => { setSideTab('page'); }}>{c === 'pages' ? 'Page' : 'Post'}</button><button className={sideTab === 'block' && (sel || pick) ? 'on' : ''} disabled={!sel && !pick} onClick={() => setSideTab('block')}>Block</button></nav>
          {!sel && pick && sideTab === 'block' ? (
            <ElementPanel key={pick.loc.join('.')} pick={pick} doc={doc} c={c} id={id} edit={(p, pt, live) => (live || (pt && patchText(pt.before, pt.after)) ? editDoc(p, true) : editDoc(p))} live={liveEl} pickMedia={openPicker} close={() => setPick(null)} />
          ) : sel && selDef && sideTab === 'block' ? (
            <>
              <div className="wb-insp-head">
                <span className="wb-tile-icon">{icon(sel.blockType)}</span><strong>{selDef.label}</strong><span style={{ flex: 1 }} />
                <span className="wb-acts" style={{ position: 'static' }}>
                  <button disabled={selIdx <= 0} onClick={() => move(sel.id, -1)} title="Move up">↑</button>
                  <button disabled={selIdx < 0 || selIdx >= list.length - 1} onClick={() => move(sel.id, 1)} title="Move down">↓</button>
                  <button onClick={() => duplicate(sel.id)} title="Duplicate">⧉</button>
                  <button onClick={() => { if (confirm('Delete this element?')) remove(sel.id) }} title="Delete">🗑</button>
                  <button onClick={() => setSelected(null)} title="Close (Esc)">✕</button>
                </span>
              </div>
              <nav className="wb-tabs">
                <button className={inspTab === 'content' ? 'on' : ''} onClick={() => setInspTab('content')}>Settings</button>
                <button className={inspTab === 'style' ? 'on' : ''} onClick={() => setInspTab('style')}>Styles</button>
              </nav>
              <div className="wb-scroll">
                {inspTab === 'content'
                  ? (contentFields.length ? <FieldsForm fields={contentFields} value={sel} onChange={(patch) => onFieldEdit(sel.id, patch)} pick={openPicker} /> : <p className="wb-muted">No content settings. Try the Style tab.</p>)
                  : <>
                    <StylePanel value={sel.style || {}} onChange={(patch) => onStyleEdit(sel.id, patch)} onReset={() => onFieldEdit(sel.id, { style: {} })} pick={openPicker} />
                  </>}
              </div>
            </>
          ) : (
            <PagePanel bodyHtml={bodyHtml} doc={doc} c={c} id={id} defs={docFieldDefs} hasBody={hasBody} revCount={revCount} edit={editDoc} pick={openPicker} openBody={() => setBodyOpen(true)} trash={trash} />
          )}
        </aside>}
      </div>
      {aiStatus?.available && chatOpen && !sel && !pick && (
        <ChatDock status={aiStatus} msgs={msgs} busy={busy} selected={null} pageName={String(doc?.title || 'this page')} onClearSelected={() => { setSelected(null); setPick(null) }}
          onSend={send} onUndo={undoProposal} onClose={() => setChatOpen(false)} onNew={() => { setMsgs([]); try { sessionStorage.removeItem(msgKey) } catch { /* ignore */ } }} />
      )}
      {bodyOpen && <BodyEditor html={doc.contentHtml || bodyHtml || ''} pick={openPicker} onClose={() => setBodyOpen(false)} onSave={(h) => { editDoc({ contentHtml: h }); setBodyOpen(false) }} />}
      {picker && <MediaPicker onClose={() => setPicker(null)} onPick={(m) => { picker(m); setPicker(null) }} />}
    </Shell>
  )
}

/* ---------------- chat: a terminal-style agent bar docked at the bottom ---------------- */

const SUGGEST = [
  { t: 'Write a full page for me', p: 'Build a complete landing page for this page’s topic: intro, benefits, how it works, FAQ and a call to action.' },
  { t: 'Add questions and answers (FAQ)', p: 'Add an FAQ section with 5 questions based on this page.' },
  { t: 'Make the text clearer', p: 'Rewrite the selected item so it is shorter and clearer.' },
  { t: 'Write the Google title and description', p: 'Write the SEO title, meta description and focus keyword for this page.' },
]

function ChatDock({ status, msgs, busy, selected, pageName, onClearSelected, onSend, onUndo, onNew, onClose }: {
  pageName?: string
  status: { available: boolean; reason?: string; model?: string; provider?: string } | null
  msgs: Msg[]; busy: boolean; selected: string | null; onClearSelected: () => void
  onSend: (t: string, scope: 'page' | 'selection') => void; onUndo: (i: number) => void; onNew: () => void; onClose: () => void
}) {
  const [input, setInput] = useState('')
  const [scope, setScope] = useState<'page' | 'selection'>('page')
  useEffect(() => { setScope(selected ? 'selection' : 'page') }, [selected])
  const [min, setMin] = useState(false)
  const [h, setH] = useState(300)
  const [hist, setHist] = useState<string[]>([])
  const hi = useRef(-1)
  const end = useRef<HTMLDivElement>(null)
  const ta = useRef<HTMLTextAreaElement>(null)
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }) }, [msgs, busy, min])
  useEffect(() => { ta.current?.focus() }, [])
  useEffect(() => {
    const el = ta.current; if (!el) return
    el.style.height = 'auto'; el.style.height = `${Math.min(el.scrollHeight, 140)}px`
  }, [input])
  const submit = (t = input) => {
    const v = t.trim(); if (!v || busy) return
    if (v === '/new' || v === '/clear') { onNew(); setInput(''); return }
    if (v === '/close') { onClose(); return }
    setHist((x) => [v, ...x].slice(0, 50)); hi.current = -1
    setMin(false); onSend(v, selected ? scope : 'page'); setInput('')
  }
  const drag = (e: React.PointerEvent) => {
    e.preventDefault()
    const y0 = e.clientY, h0 = h
    const mv = (ev: PointerEvent) => setH(Math.max(140, Math.min(window.innerHeight * 0.75, h0 + (y0 - ev.clientY))))
    const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up) }
    window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up)
  }
  return (
    <section className="wb-dock" aria-label="AI assistant">
      <div className="wb-dock-grip" onPointerDown={drag} title="Drag to resize" />
      <div className="wb-dock-head">
        <span><b>AI assistant</b>{status?.model ? <span className="wb-dock-model">{status.model}</span> : null}{pageName ? <span className="wb-dock-model" title="The assistant can only change this page. Nothing else on the site is touched.">Editing only: {pageName.slice(0, 40)}</span> : null}</span>
        <span className="wb-dock-acts">
          {msgs.some((m) => !m.inline) && <button onClick={onNew} title="Start a new conversation">New chat</button>}
          <button onClick={() => setMin(!min)} title={min ? 'Show conversation' : 'Hide conversation'}>{min ? '▴' : '▾'}</button>
          <button onClick={onClose} title="Close (Ctrl+J)">✕</button>
        </span>
      </div>
      {!min && (
        <div className="wb-term" style={{ maxHeight: h }}>
          {!msgs.some((m) => !m.inline) && (
            <div className="wb-term-welcome">
              <div className="wb-wl-title">What would you like to change?</div>
              <div className="wb-wl-sub">Changes show in the preview straight away and are saved as a draft. Nothing goes live until you press Publish. Click any text or image in the preview to change just that.</div>
              <div className="wb-wl-chips">{SUGGEST.map((s) => <button key={s.t} className="wb-term-sug" onClick={() => submit(s.p)}>{s.t}</button>)}</div>
            </div>
          )}
          {msgs.map((m, i) => m.inline ? null : (
            <div key={i} className={`wb-term-msg ${m.role} ${m.error ? 'err' : ''}`}>
              <span className="wb-term-mark">{m.role === 'user' ? 'You' : m.error ? '!' : '✦'}</span>
              <div className="wb-term-body">
                <div className="wb-text-out">{m.text}</div>
                {m.proposal && (
                  <div className="wb-term-prop">
                    <span className="wb-dim">⎿ {m.proposal.action === 'edit' ? `${m.proposal.ops.length + (m.proposal.fieldEdits?.length || 0)} change${m.proposal.ops.length + (m.proposal.fieldEdits?.length || 0) === 1 ? '' : 's'}` : m.proposal.action === 'none' ? 'no changes' : `${m.proposal.sections.length} section${m.proposal.sections.length === 1 ? '' : 's'} (${m.proposal.action})`}{m.proposal.seo ? ' + SEO' : ''}</span>
                    {(m.proposal.fieldEdits || []).map((fe, k) => <span key={'f' + k} className="wb-term-diff"><span className="wb-del">− {fe.before.replace(/<[^>]+>/g, '').slice(0, 90)}</span><span className="wb-add">+ {fe.value.replace(/<[^>]+>/g, '').slice(0, 90)}</span></span>)}
                    {m.proposal.warnings.map((w, k) => <span key={k} className="wb-term-warn">⚠ {w}</span>)}
                    {m.proposal.action !== 'none' && (m.proposal.undone
                      ? <span className="wb-dim">Undone.</span>
                      : <span className="wb-term-ok">✓ Done, see the preview. It is saved as a draft, not live. <button onClick={() => onUndo(i)}>Undo</button></span>)}
                  </div>
                )}
              </div>
            </div>
          ))}
          {busy && <div className="wb-term-msg assistant"><span className="wb-term-mark">✦</span><div className="wb-term-body wb-dim">Working on it<span className="wb-dots"><i /><i /><i /></span></div></div>}
          <div ref={end} />
        </div>
      )}
      <div className="wb-prompt">
        <div className="wb-scope">
          <span className="wb-dim">The AI works on:</span>
          <button className={scope === 'page' || !selected ? 'on' : ''} onClick={() => setScope('page')} title="The AI sees and can change the whole page">The whole page</button>
          <button className={selected && scope === 'selection' ? 'on' : ''} disabled={!selected} onClick={() => setScope('selection')} title={selected ? 'The AI works only on the item you selected' : 'Click an item in the preview to select it'}>{selected ? <>What I clicked: <b>{selected.length > 40 ? selected.slice(0, 40) + '…' : selected}</b></> : 'Only what I click (click something in the preview)'}</button>
          {selected && <button className="wb-scope-x" onClick={onClearSelected} title="Deselect">✕</button>}
        </div>
        <div className="wb-prompt-row">
          <textarea ref={ta} rows={1} value={input} spellCheck={false} placeholder={busy ? 'Working…' : 'Tell the AI what to change, e.g. “make the heading shorter”'} onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); submit() }
              else if (e.key === 'Escape') { if (input) setInput(''); else setMin(true) }
              else if (e.key === 'ArrowUp' && !input && hist.length) { e.preventDefault(); hi.current = Math.min(hi.current + 1, hist.length - 1); setInput(hist[hi.current] || '') }
            }} />
          <button className="wb-send" disabled={busy || !input.trim()} onClick={() => submit()} title="Send (Enter)">↑</button>
        </div>
      </div>
    </section>
  )
}

/* ---------------- fields ---------------- */

export function FieldsForm({ fields, value, onChange, pick }: { fields: FieldDesc[]; value: Record<string, any>; onChange: (patch: Record<string, any>) => void; pick: PickFn }) {
  return <>{fields.map((f) => <FieldRow key={f.name} f={f} v={value?.[f.name]} set={(nv) => onChange({ [f.name]: nv })} pick={pick} />)}</>
}

const thumbCache = new Map<string, string>()
function Thumb({ id }: { id: string | number }) {
  const [url, setUrl] = useState(thumbCache.get(String(id)) || '')
  useEffect(() => {
    if (thumbCache.has(String(id))) return
    api(`/api/media/${id}?depth=0`).then((m) => { const u = m.sizes?.thumbnail?.url || m.url || m.externalUrl || ''; thumbCache.set(String(id), u); setUrl(u) }).catch(() => null)
  }, [id])
  return url ? <img className="wb-thumb" src={url} alt="" /> : <span className="wb-muted">Media #{id}</span>
}

function FieldRow({ f, v, set, pick }: { f: FieldDesc; v: any; set: (v: any) => void; pick: PickFn }) {
  const label = <label className="wb-lab">{f.label}{f.required ? ' *' : ''}</label>
  const help = f.help ? <small className="wb-muted">{f.help}</small> : null
  switch (f.type) {
    case 'text': return <div className="wb-f">{label}<input value={v ?? ''} onChange={(e) => set(e.target.value)} />{help}</div>
    case 'textarea': return <div className="wb-f">{label}<textarea rows={4} value={v ?? ''} onChange={(e) => set(e.target.value)} />{help}</div>
    case 'code': return <div className="wb-f">{label}<textarea rows={10} className="wb-code" spellCheck={false} value={v ?? ''} onChange={(e) => set(e.target.value)} />{help}</div>
    case 'number': return <div className="wb-f">{label}<input type="number" value={v ?? ''} onChange={(e) => set(e.target.value === '' ? undefined : Number(e.target.value))} />{help}</div>
    case 'checkbox': return <div className="wb-f"><label className="wb-check"><input type="checkbox" checked={!!v} onChange={(e) => set(e.target.checked)} /> {f.label}</label></div>
    case 'select': if ((f as any).hasMany) return <div className="wb-f">{label}<select multiple size={Math.min(8, (f.options || []).length || 3)} value={Array.isArray(v) ? v : []} onChange={(e) => set(Array.from(e.target.selectedOptions).map((o) => o.value))}>{(f.options || []).map((o) => <option key={o} value={o}>{f.optionLabels?.[o] ?? o}</option>)}</select><small className="wb-muted">Hold Ctrl (or ⌘) to pick several.</small>{help}</div>
      return <div className="wb-f">{label}<select value={v ?? ''} onChange={(e) => set(e.target.value || undefined)}><option value="">{f.defaultValue === undefined ? 'Default' : ''}</option>{(f.options || []).map((o) => <option key={o} value={o}>{f.optionLabels?.[o] ?? o}</option>)}</select>{help}</div>
    case 'date': return <div className="wb-f">{label}<input type="datetime-local" value={toLocal(v)} onChange={(e) => set(e.target.value ? new Date(e.target.value).toISOString() : null)} />{help}</div>
    case 'link': {
      const l = v || { type: 'custom', url: '', label: '' }
      if (l.type === 'reference') return <div className="wb-f">{label}<input value={l.label ?? ''} placeholder="Label" onChange={(e) => set({ ...l, label: e.target.value })} /><small className="wb-muted">Links to an internal page. Change it in the standard editor.</small></div>
      return <div className="wb-f">{label}<input value={l.label ?? ''} placeholder="Button text" onChange={(e) => set({ ...l, type: 'custom', label: e.target.value })} /><input value={l.url ?? ''} placeholder="https://… or /page/" onChange={(e) => set({ ...l, type: 'custom', url: e.target.value })} /><label className="wb-check"><input type="checkbox" checked={!!l.newTab} onChange={(e) => set({ ...l, newTab: e.target.checked })} /> Open in new tab</label></div>
    }
    case 'upload': {
      const cur = v && typeof v === 'object' ? v.id : v
      return (
        <div className="wb-f">{label}
          {cur ? <Thumb id={cur} /> : null}
          <div className="wb-row"><button type="button" className="wb-btn" onClick={() => pick((m) => set(m.id))}>{cur ? 'Replace image…' : 'Choose or upload image…'}</button>{cur && <button type="button" className="wb-btn" onClick={() => set(null)}>Remove</button>}</div>
        </div>
      )
    }
    case 'relationship': return f.relationTo ? <RelField f={f} v={v} set={set} label={label} /> : null
    case 'richText': return <div className="wb-f">{label}<small className="wb-muted">Rich text is edited in the standard editor.</small></div>
    case 'group': return <fieldset className="wb-group"><legend>{f.label}</legend><FieldsForm fields={f.fields || []} value={v || {}} onChange={(p) => set({ ...(v || {}), ...p })} pick={pick} /></fieldset>
    case 'array': {
      const rows: any[] = Array.isArray(v) ? v : []
      return (
        <div className="wb-f">{label}
          {rows.map((row, i) => (
            <div key={row.id || i} className="wb-row-card">
              <div className="wb-row-head"><b>{f.label} {i + 1}</b>
                <span className="wb-acts">
                  <button type="button" disabled={i === 0} onClick={() => { const n = [...rows]; [n[i - 1], n[i]] = [n[i]!, n[i - 1]!]; set(n) }}>↑</button>
                  <button type="button" disabled={i === rows.length - 1} onClick={() => { const n = [...rows]; [n[i + 1], n[i]] = [n[i]!, n[i + 1]!]; set(n) }}>↓</button>
                  <button type="button" onClick={() => set(rows.filter((_, j) => j !== i))}>✕</button>
                </span></div>
              <FieldsForm fields={f.fields || []} value={row} onChange={(p) => set(rows.map((r, j) => (j === i ? { ...r, ...p } : r)))} pick={pick} />
            </div>
          ))}
          {(!f.maxRows || rows.length < f.maxRows) && <button type="button" className="wb-btn" onClick={() => set([...rows, blank(f.fields || [])])}>＋ Add {f.label.toLowerCase()}</button>}
        </div>
      )
    }
    default: return null
  }
}

export function MediaPicker({ onPick, onClose }: { onPick: (m: { id: string | number; url: string }) => void; onClose: () => void }) {
  const [q, setQ] = useState('')
  const [docs, setDocs] = useState<any[]>([])
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [nonce, setNonce] = useState(0)
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)
  const [more, setMore] = useState(false)
  const loadingMore = useRef(false)
  useEffect(() => {
    const t = setTimeout(() => {
      const w = `where[mimeType][contains]=image${q ? `&where[or][0][alt][like]=${encodeURIComponent(q)}&where[or][1][filename][like]=${encodeURIComponent(q)}` : ''}`
      setPage(1)
      api(`/api/media?limit=60&page=1&depth=0&sort=-createdAt&${w}`).then((d) => { setDocs(d.docs || []); setTotal(d.totalDocs || 0); setMore(!!d.hasNextPage) }).catch(() => setDocs([]))
    }, 250)
    return () => clearTimeout(t)
  }, [q, nonce])
  const loadMore = () => {
    if (!more || loadingMore.current) return
    loadingMore.current = true
    const w = `where[mimeType][contains]=image${q ? `&where[or][0][alt][like]=${encodeURIComponent(q)}&where[or][1][filename][like]=${encodeURIComponent(q)}` : ''}`
    api(`/api/media?limit=60&page=${page + 1}&depth=0&sort=-createdAt&${w}`).then((d) => { setDocs((o) => [...o, ...(d.docs || [])]); setPage(page + 1); setMore(!!d.hasNextPage) }).catch(() => {}).finally(() => { loadingMore.current = false })
  }
  const upload = async (file: File | undefined) => {
    if (!file) return
    setBusy(true); setErr('')
    try {
      const fd = new FormData()
      fd.append('file', file)
      fd.append('_payload', JSON.stringify({ alt: file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ') }))
      const d = await api('/api/media', { method: 'POST', body: fd })
      const m = d.doc || d
      thumbCache.set(String(m.id), m.sizes?.thumbnail?.url || m.url || '')
      onPick({ id: m.id, url: m.url })
    } catch (e: any) { setErr(e.message); setNonce((n) => n + 1) }
    setBusy(false)
  }
  return (
    <div className="wb-modal" onClick={onClose}>
      <div className="wb-modal-box" onClick={(e) => e.stopPropagation()} onScroll={(e) => { const t = e.currentTarget; if (t.scrollTop + t.clientHeight > t.scrollHeight - 300) loadMore() }}>
        <div className="wb-row">
          <input autoFocus placeholder="Search the media library…" value={q} onChange={(e) => setQ(e.target.value)} />
          <label className="wb-btn wb-primary" style={{ whiteSpace: 'nowrap', cursor: 'pointer' }}>{busy ? 'Uploading…' : '⬆ Upload'}<input type="file" accept="image/*" hidden disabled={busy} onChange={(e) => upload(e.target.files?.[0])} /></label>
          <button className="wb-btn" onClick={onClose}>Close</button>
        </div>
        {err && <p className="wb-warn">{err}</p>}
        <div className="wb-media">{docs.map((m) => <button key={m.id} onClick={() => onPick({ id: m.id, url: m.url })} title={m.alt || m.filename}><img src={m.sizes?.thumbnail?.url || m.thumbnailURL || m.url || m.externalUrl} alt={m.alt || ''} loading="lazy" /></button>)}{docs.length === 0 && <p className="wb-muted">No images found. Upload one.</p>}</div>
        {docs.length > 0 && <p className="wb-muted" style={{ textAlign: 'center', margin: '10px 0 2px' }}>Showing {docs.length.toLocaleString()} of {total.toLocaleString()} images{more && <> · <button className="wb-btn" onClick={loadMore}>Load more</button></>}</p>}
      </div>
    </div>
  )
}

function Shell({ children }: { children: React.ReactNode }) {
  return <div className="wb-root"><style>{BUILDER_CSS}</style>{children}</div>
}


const toLocal = (v: any) => { if (!v) return ''; const d = new Date(v); if (isNaN(+d)) return ''; const p = (n: number) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}` }

const relCache = new Map<string, Promise<{ id: string | number; t: string }[]>>()
function RelField({ f, v, set, label }: { f: FieldDesc; v: any; set: (v: any) => void; label: React.ReactNode }) {
  const [opts, setOpts] = useState<{ id: string | number; t: string }[]>([])
  const [q, setQ] = useState('')
  useEffect(() => {
    const k = f.relationTo!
    if (!relCache.has(k)) relCache.set(k, api(`/api/${k}?limit=200&depth=0`).then((r) => (r.docs || []).map((d: any) => ({ id: d.id, t: String(d.title || d.name || d.email || d.slug || d.id) }))).catch(() => []))
    relCache.get(k)!.then(setOpts)
  }, [f.relationTo])
  const idOf = (x: any) => (x && typeof x === 'object' ? x.id : x)
  if (f.hasMany) {
    const cur: any[] = (Array.isArray(v) ? v : []).map(idOf)
    const shown = opts.filter((o) => !q || o.t.toLowerCase().includes(q.toLowerCase()))
    return (
      <div className="wb-f">{label}
        {opts.length > 8 && <input placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} />}
        <div className="wb-checklist">
          {shown.map((o) => <label key={o.id} className="wb-check"><input type="checkbox" checked={cur.includes(o.id)} onChange={(e) => set(e.target.checked ? [...cur, o.id] : cur.filter((x) => x !== o.id))} /> {o.t}</label>)}
          {opts.length === 0 && <span className="wb-muted">Nothing to choose from yet.</span>}
        </div>
      </div>
    )
  }
  return <div className="wb-f">{label}<select value={idOf(v) ?? ''} onChange={(e) => set(e.target.value === '' ? null : (opts.find((o) => String(o.id) === e.target.value)?.id ?? e.target.value))}><option value="">— None —</option>{opts.map((o) => <option key={o.id} value={o.id}>{o.t}</option>)}</select></div>
}

/* ---------------- page / post settings (the WordPress "Publish" box, attributes, SEO) ---------------- */

function PagePanel({ bodyHtml, doc, c, id, defs, hasBody, revCount, edit, pick, openBody, trash }: { bodyHtml: string; doc: any; c: string; id: string; defs: FieldDesc[]; hasBody: boolean; revCount: number | null; edit: (p: Record<string, any>) => void; pick: PickFn; openBody: () => void; trash: () => void }) {
  const kind = c === 'pages' ? 'Page' : 'Post'
  const acf = defs.find((f) => f.name === 'acf')
  const tpl = doc.template ?? 'default'
  const acfFields = (acf?.fields || []).filter((f) => !f.templates || f.templates.includes(tpl))
  const rest = defs.filter((f) => f.name !== 'acf' && !['visibility', 'postPassword'].includes(f.name))
  const hasVis = defs.some((f) => f.name === 'visibility')
  const future = doc.publishedAt && new Date(doc.publishedAt) > new Date()
  return (
    <div className="wb-scroll wb-page">
      <details open className="wb-box"><summary>Summary</summary>
        <ul className="wb-misc">
          <li><span>Status</span><b>{doc._status === 'published' ? (future ? 'Scheduled' : 'Published') : 'Draft'}</b></li>
          {hasVis && <li><span>Visibility</span>
            <select value={doc.visibility ?? 'public'} onChange={(e) => edit({ visibility: e.target.value })}><option value="public">Public</option><option value="password">Password protected</option><option value="private">Private</option></select></li>}
          {hasVis && doc.visibility === 'password' && <li><span>Password</span><input value={doc.postPassword ?? ''} onChange={(e) => edit({ postPassword: e.target.value })} /></li>}
          <li><span>Publish</span><input type="datetime-local" value={toLocal(doc.publishedAt)} onChange={(e) => edit({ publishedAt: e.target.value ? new Date(e.target.value).toISOString() : null })} /></li>
          {future && <li className="wb-muted">Set in the future – it goes live at that time once published.</li>}
          <li><span>Revisions</span><b>{revCount ?? '…'} <a href={`/admin/collections/${c}/${id}/versions`} target="_blank" rel="noreferrer">Browse</a></b></li>
          <li><span>Last modified</span><b>{doc.updatedAt ? new Date(doc.updatedAt).toLocaleString() : '—'}</b></li>
        </ul>
        <div className="wb-f" style={{ marginTop: 10 }}><label className="wb-lab">URL slug</label><input value={doc.slug ?? ''} onChange={(e) => edit({ slug: slugify(e.target.value) })} /><small className="wb-muted">Changing the slug of a published item creates a 301 redirect.</small></div>
        <button className="wb-trash" onClick={trash}>Move to Trash</button>
      </details>

      {hasBody && (
        <details open className="wb-box"><summary>Content</summary>
          <p className="wb-muted">The main text of this {kind.toLowerCase()} (Visual / HTML editor with media).</p>
          <button className="wb-btn" onClick={openBody}>✎ Edit {kind.toLowerCase()} content{doc.contentHtml || bodyHtml ? ` (${String(doc.contentHtml || bodyHtml).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length} words)` : ''}</button>
        </details>
      )}

      {rest.length > 0 && <details open className="wb-box"><summary>{kind} attributes</summary><FieldsForm fields={rest} value={doc} onChange={edit} pick={pick} /></details>}

      <details className="wb-box"><summary>SEO</summary>
        <SeoEditor doc={doc} collection={c} meta={doc.meta} onMeta={(p) => edit({ meta: { ...(doc.meta || {}), ...p } })} html={String(doc.contentHtml || bodyHtml || '')} pick={pick} FieldsForm={FieldsForm as any} />
      </details>

      {acfFields.length > 0 && (
        <details className="wb-box"><summary>Template content ({acfFields.length} fields)</summary>
          <p className="wb-muted">Text and images of the “{tpl}” template.</p>
          <FieldsForm fields={acfFields} value={doc.acf || {}} onChange={(p) => edit({ acf: { ...(doc.acf || {}), ...p } })} pick={pick} />
        </details>
      )}
      <p className="wb-muted wb-hint">Click anything in the preview to edit that block. Need something else? Open the <a href={`/admin/collections/${c}/${id}?classic=1`}>classic editor</a>.</p>
    </div>
  )
}

/* ---------------- body editor: Visual (WYSIWYG, in a script-free sandboxed frame) / HTML ---------------- */

const BODY_CSS = 'body{font:16px/1.6 Georgia,serif;max-width:760px;margin:20px auto;padding:0 20px;color:#1e1e1e}img{max-width:100%;height:auto}blockquote{border-left:4px solid #ccc;margin:1em 0;padding-left:1em;color:#555}a{color:#2271b1}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:4px 8px}'

function BodyEditor({ html, onSave, onClose, pick }: { html: string; onSave: (h: string) => void; onClose: () => void; pick: PickFn }) {
  const [mode, setMode] = useState<'visual' | 'html'>('visual')
  const [src, setSrc] = useState(html)
  const fr = useRef<HTMLIFrameElement>(null)
  const cd = () => fr.current?.contentDocument || null
  const read = () => (mode === 'visual' ? cd()?.body?.innerHTML ?? src : src)
  const exec = (cmd: string, val?: string) => { const d = cd(); if (!d) return; fr.current?.contentWindow?.focus(); d.execCommand(cmd, false, val) }
  const switchTo = (m: 'visual' | 'html') => { if (m === mode) return; if (mode === 'visual') setSrc(cd()?.body?.innerHTML ?? src); setMode(m) }
  const [ask, setAsk] = useState('')
  const [askBusy, setAskBusy] = useState(false)
  const [askNote, setAskNote] = useState<{ text: string; err?: boolean } | null>(null)
  const [prev, setPrev] = useState<string | null>(null)
  const [aiOn, setAiOn] = useState(false)
  useEffect(() => { api('/api/av/ai/chat').then((d) => setAiOn(!!d.available)).catch(() => null) }, [])
  const runAsk = async () => {
    const t = ask.trim(); if (!t || askBusy) return
    setAskBusy(true); setAskNote(null)
    const cur = read()
    const selected = mode === 'visual' ? fr.current?.contentWindow?.getSelection()?.toString() || '' : (() => { const ta = document.querySelector('.wb-body-box textarea.wb-body-frame') as HTMLTextAreaElement | null; return ta ? ta.value.slice(ta.selectionStart, ta.selectionEnd) : '' })()
    try {
      const d = await api('/api/av/ai/body', { method: 'POST', body: JSON.stringify({ html: cur, instruction: t, selected }) })
      if (d.html) { setPrev(cur); setSrc(d.html) }
      setAskNote({ text: d.reply }); setAsk('')
    } catch (e: any) { setAskNote({ text: e.message, err: true }) }
    setAskBusy(false)
  }
  const [, tick] = useState(0)
  useEffect(() => { const t = setInterval(() => tick((n) => n + 1), 1000); return () => clearInterval(t) }, [])
  const words = (read() || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
  const B = (cmd: string, label: string, title: string, val?: string) => <button type="button" className="wb-tb" title={title} onMouseDown={(e) => e.preventDefault()} onClick={() => exec(cmd, val)}>{label}</button>
  return (
    <div className="wb-modal" onClick={onClose}>
      <div className="wb-modal-box wb-body-box" onClick={(e) => e.stopPropagation()}>
        <div className="wb-row" style={{ justifyContent: 'space-between' }}>
          <strong>Content</strong>
          <span className="wb-seg"><button className={mode === 'visual' ? 'on' : ''} onClick={() => switchTo('visual')}>Visual</button><button className={mode === 'html' ? 'on' : ''} onClick={() => switchTo('html')}>HTML</button></span>
        </div>
        {mode === 'visual' && (
          <div className="wb-toolbar">
            <select defaultValue="p" onChange={(e) => { exec('formatBlock', e.target.value); e.target.value = 'p' }} style={{ width: 120 }}>
              <option value="p">Paragraph</option><option value="h2">Heading 2</option><option value="h3">Heading 3</option><option value="h4">Heading 4</option><option value="pre">Preformatted</option>
            </select>
            {B('bold', 'B', 'Bold')}{B('italic', 'I', 'Italic')}{B('underline', 'U', 'Underline')}{B('strikeThrough', 'S', 'Strikethrough')}
            {B('insertUnorderedList', '• List', 'Bulleted list')}{B('insertOrderedList', '1. List', 'Numbered list')}{B('formatBlock', '❝', 'Quote', 'blockquote')}
            {B('justifyLeft', '⇤', 'Align left')}{B('justifyCenter', '↔', 'Align centre')}{B('justifyRight', '⇥', 'Align right')}
            <button type="button" className="wb-tb" title="Link" onMouseDown={(e) => e.preventDefault()} onClick={() => { const u = prompt('Link URL (https://… or /page/)'); if (u && /^(https?:\/\/|\/|mailto:|#)/i.test(u)) exec('createLink', u) }}>🔗</button>
            {B('unlink', '⛓︎', 'Remove link')}{B('insertHorizontalRule', '―', 'Horizontal line')}{B('removeFormat', 'Tx', 'Clear formatting')}{B('undo', '↶', 'Undo')}{B('redo', '↷', 'Redo')}
            <button type="button" className="wb-tb" title="Add media" onMouseDown={(e) => e.preventDefault()} onClick={() => pick((m) => { if (m.url) exec('insertImage', m.url) })}>🖼 Add media</button>
          </div>
        )}
        {mode === 'visual'
          ? <iframe ref={fr} className="wb-body-frame" title="Content" sandbox="allow-same-origin" srcDoc={`<!doctype html><meta charset="utf-8"><style>${BODY_CSS}</style><body>${src}</body>`} onLoad={() => { const d = cd(); if (d) d.designMode = 'on' }} />
          : <textarea className="wb-code wb-body-frame" spellCheck={false} value={src} onChange={(e) => setSrc(e.target.value)} />}
        {aiOn && (
          <div className="wb-bai">
            <span className="wb-inl-av">{askBusy ? <i className="wb-spin">✻</i> : '✦'}</span>
            <input value={ask} disabled={askBusy} placeholder={askBusy ? 'Working on it…' : 'Ask the AI to change this content (select text first to change only that part)…'} onChange={(e) => setAsk(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); runAsk() } }} />
            <button className="wb-btn wb-primary" disabled={askBusy || !ask.trim()} onClick={runAsk}>Send</button>
          </div>
        )}
        {askNote && <div className={`wb-bai-note ${askNote.err ? 'err' : ''}`}>{askNote.text}{prev !== null && !askNote.err && <> <button className="wb-link" onClick={() => { setSrc(prev); setPrev(null); setAskNote({ text: 'Undone.' }) }}>Undo</button></>}</div>}
        <div className="wb-row" style={{ justifyContent: 'space-between', marginTop: 10 }}>
          <span className="wb-muted">{words} words</span>
          <span className="wb-row"><button className="wb-btn" onClick={onClose}>Cancel</button><button className="wb-btn wb-primary" onClick={() => onSave(read())}>Done</button></span>
        </div>
      </div>
    </div>
  )
}


const TAG_NAMES: Record<string, string> = { h1: 'Heading 1', h2: 'Heading 2', h3: 'Heading 3', h4: 'Heading 4', h5: 'Heading 5', h6: 'Heading 6', p: 'Paragraph', a: 'Link', button: 'Button', li: 'List item', img: 'Image', blockquote: 'Quote', figcaption: 'Caption', label: 'Label', td: 'Table cell', th: 'Table heading', dt: 'Term', dd: 'Description' }
const cssOf = (n: HTMLElement, prop: string) => (n.style as any)[prop] || ''

function ElementPanel({ pick, doc, c, id, edit, live, pickMedia, close }: { pick: Pick; doc: any; c: string; id: string; edit: (p: Record<string, any>, pt?: { before: string; after: string }, live?: boolean) => void; live: (fn: (el: HTMLElement) => void) => boolean; pickMedia: PickFn; close: () => void }) {
  const [whole, setWhole] = useState(false)
  const root: any = { title: doc?.title, excerpt: doc?.excerpt, acf: doc?.acf }
  const val = pick.path ? getIn(root, pick.path) : undefined
  const store = (v: any, pt?: { before: string; after: string }, liveDone?: boolean) => { if (!pick.path) return; const nb = setInP(root, pick.path, v); edit({ [pick.path[0]!]: nb[pick.path[0]!] }, pt, liveDone) }
  const set = (v: any) => store(v, pick.kind === 'text' && typeof v === 'string' && typeof val === 'string' ? { before: val, after: v } : undefined)
  const name = pick.path ? pick.path.filter((x) => typeof x === 'string').join(' › ') : ''
  // Parts of a designed template (images, headings, links drawn by the site design) are changed with page-level overrides.
  const cssSel = pick.css || ''
  const liveEl0 = (() => { let r: HTMLElement | null = null; live((el) => { r = el }); return r as HTMLElement | null })()
  const canOverride = c === 'pages' && !!cssSel
  const domList: { css: string; attr: string; value: string }[] = Array.isArray(doc?.domEdits) ? doc.domEdits : []
  const domVal = (attr: string) => domList.find((x) => x.css === cssSel && x.attr === attr)?.value
  const setDom = (attr: string, value: string, liveFn: (el: HTMLElement) => void) => {
    edit({ domEdits: [...domList.filter((x) => !(x.css === cssSel && x.attr === attr)), { css: cssSel, attr, value }] }, undefined, true)
    live(liveFn)
  }
  const clearDom = () => edit({ domEdits: domList.filter((x) => x.css !== cssSel) })
  // a picture the assistant added next to a part (not part of the design): can be swapped or deleted
  const insKey = (liveEl0 as HTMLElement | null)?.getAttribute?.('data-wb-ins') || ''
  const [insCss, insAttr] = insKey.split('|')
  const delInserted = () => { edit({ domEdits: domList.filter((x) => !(x.css === insCss && x.attr === insAttr)) }, undefined, true); live((el) => el.remove()) }
  const swapInserted = (u: string) => { edit({ domEdits: domList.map((x) => (x.css === insCss && x.attr === insAttr ? { ...x, value: u } : x)) }, undefined, true); live(liveSrc(u)) }
  const hidden = domVal('hide') === '1'
  // free styling of a design part: stored as "css:<property>" overrides (empty value removes it)
  const cssV = (prop: string) => domVal(`css:${prop}`) ?? ''
  const setCss = (prop: string, v: string) => {
    const attr = `css:${prop}`
    const rest = domList.filter((x) => !(x.css === cssSel && x.attr === attr))
    edit({ domEdits: v ? [...rest, { css: cssSel, attr, value: v }] : rest }, undefined, true)
    live((el) => { if (v) el.style.setProperty(prop, v, 'important'); else el.style.removeProperty(prop) })
  }
  const [htmlMode, setHtmlMode] = useState(false)
  const setCustomCss = (v: string) => {
    const rest = domList.filter((x) => !(x.css === cssSel && x.attr === 'customCss'))
    edit({ domEdits: v.trim() ? [...rest, { css: cssSel, attr: 'customCss', value: v }] : rest }, undefined, true)
    live((el) => { if (v.trim()) applyDomEdit(el, 'customCss', v, cssSel); else removeCustomCss(el.ownerDocument, cssSel) })
  }
  const customCssBox = (
    <div className="wb-f"><label className="wb-lab">Custom CSS</label>
      <textarea rows={5} className="wb-code" spellCheck={false} value={domVal('customCss') ?? ''} placeholder={'color: #ff6a00;\nletter-spacing: 2px;\n\n/* or full rules, & = this element */\n&:hover { opacity: .8 }'} onChange={(e) => setCustomCss(e.target.value)} />
      <small className="wb-muted">Applies only to this element. Write plain properties, or full rules using &amp; for the element.</small></div>
  )
  const liveSrc = (u: string) => (el: HTMLElement) => { const im = el as HTMLImageElement; im.removeAttribute('srcset'); im.removeAttribute('sizes'); im.src = u }
  const isHtml = pick.kind === 'html' && typeof val === 'string' && !whole
  // The clicked element inside its HTML field: edit it, write the field back.
  const frag = isHtml ? parseFrag(val as string) : null
  const node = frag ? (Array.from(frag.body.querySelectorAll(pick.tag))[pick.idx ?? 0] as HTMLElement | undefined) : undefined
  const link = node ? (node.tagName === 'A' ? node : (node.closest('a') as HTMLElement | null)) : null
  const change = (mut: (n: HTMLElement) => void, liveFn: (e: HTMLElement) => void) => {
    if (!node || !frag) return
    mut(node)
    const done = live(liveFn)
    store(frag.body.innerHTML, undefined, done)
  }
  const hasKids = !!node && node.children.length > 0
  const style = (prop: string, v: string) => change((n) => { if (v) (n.style as any)[prop] = v; else (n.style as any)[prop] = '' ; if (!n.getAttribute('style')) n.removeAttribute('style') }, (e) => { (e.style as any)[prop] = v })
  const title = pick.kind === 'html' || pick.tag ? TAG_NAMES[pick.tag] || `<${pick.tag}>` : 'Text'
  return (
    <>
      <div className="wb-insp-head"><span className="wb-tile-icon">{pick.tag === 'img' ? '🖼' : pick.tag === 'a' || pick.tag === 'button' ? '🔗' : 'T'}</span><strong>{pick.path ? title : `<${pick.tag}>`}</strong><span style={{ flex: 1 }} /><button className="wb-acts" style={{ background: 'none', border: 0, cursor: 'pointer' }} onClick={close} title="Close (Esc)">✕</button></div>
      <div className="wb-scroll">
        {isHtml && node ? (
          <>
            {node.tagName === 'IMG' ? (
              <>
                <div className="wb-f"><label className="wb-lab">Image</label>
                  {node.getAttribute('src') ? <img className="wb-thumb" src={node.getAttribute('src') || ''} alt="" /> : <p className="wb-muted">No image</p>}
                  <div className="wb-row">
                    <button className="wb-btn wb-primary" onClick={() => pickMedia((m) => change((n) => { n.setAttribute('src', m.url); n.removeAttribute('srcset'); n.removeAttribute('sizes') }, (el) => { (el as HTMLImageElement).src = m.url; el.removeAttribute('srcset') }))}>Replace from media library…</button>
                    <button className="wb-btn" onClick={() => change((n) => { n.setAttribute('src', ''); n.removeAttribute('srcset') }, (el) => { (el as HTMLImageElement).removeAttribute('srcset'); (el as HTMLImageElement).src = '' })}>Remove</button>
                  </div>
                  <label className="wb-lab" style={{ marginTop: 8 }}>Image address (URL)</label>
                  <input value={node.getAttribute('src') || ''} onChange={(e) => change((n) => { n.setAttribute('src', e.target.value); n.removeAttribute('srcset') }, (el) => { (el as HTMLImageElement).src = e.target.value; el.removeAttribute('srcset') })} /></div>
                <div className="wb-f"><label className="wb-lab">Alternative text (describes the image)</label><input value={node.getAttribute('alt') || ''} onChange={(e) => change((n) => n.setAttribute('alt', e.target.value), (el) => el.setAttribute('alt', e.target.value))} /></div>
                <div className="wb-f"><label className="wb-lab">Title (shown on hover)</label><input value={node.getAttribute('title') || ''} onChange={(e) => change((n) => { if (e.target.value) n.setAttribute('title', e.target.value); else n.removeAttribute('title') }, (el) => { if (e.target.value) el.setAttribute('title', e.target.value); else el.removeAttribute('title') })} /></div>
                <fieldset className="wb-group"><legend>Image settings</legend>
                  <div className="wb-row">
                    <div className="wb-f" style={{ flex: 1 }}><label className="wb-lab">Width</label><input value={cssOf(node, 'width')} placeholder="e.g. 300px or 50%" onChange={(e) => style('width', e.target.value)} /></div>
                    <div className="wb-f" style={{ flex: 1 }}><label className="wb-lab">Height</label><input value={cssOf(node, 'height')} placeholder="auto" onChange={(e) => style('height', e.target.value)} /></div>
                  </div>
                  <div className="wb-row">
                    {['25%', '50%', '75%', '100%'].map((w) => <button key={w} className="wb-btn" onClick={() => style('width', w)}>{w}</button>)}
                  </div>
                  <div className="wb-f"><label className="wb-lab">Alignment</label>
                    <select value={cssOf(node, 'float') || (cssOf(node, 'marginLeft') === 'auto' ? (cssOf(node, 'marginRight') === 'auto' ? 'center' : 'right') : '')}
                      onChange={(e) => { const v = e.target.value; change((n) => { n.style.float = v === 'left' || v === 'right' ? v : ''; n.style.display = v === 'center' ? 'block' : n.style.display === 'block' && v === '' ? '' : n.style.display; n.style.marginLeft = v === 'center' || v === 'right' ? 'auto' : ''; n.style.marginRight = v === 'center' ? 'auto' : ''; if (!n.getAttribute('style')) n.removeAttribute('style') }, (el) => { el.style.float = v === 'left' || v === 'right' ? v : ''; if (v === 'center') el.style.display = 'block'; el.style.marginLeft = v === 'center' || v === 'right' ? 'auto' : ''; el.style.marginRight = v === 'center' ? 'auto' : '' }) }}>
                      <option value="">Default</option><option value="left">Left</option><option value="center">Centre</option><option value="right">Right</option></select></div>
                  <div className="wb-f"><label className="wb-lab">How the image fits its box</label>
                    <select value={cssOf(node, 'objectFit')} onChange={(e) => style('objectFit', e.target.value)}><option value="">Default</option><option value="cover">Cover (fill, crop)</option><option value="contain">Contain (show all)</option><option value="fill">Stretch</option></select></div>
                  <div className="wb-f"><label className="wb-lab">Rounded corners</label><input value={cssOf(node, 'borderRadius')} placeholder="e.g. 12px or 50%" onChange={(e) => style('borderRadius', e.target.value)} /></div>
                  <div className="wb-f"><label className="wb-lab">Opacity (0 to 1)</label><input value={cssOf(node, 'opacity')} placeholder="1" onChange={(e) => style('opacity', e.target.value)} /></div>
                  <label className="wb-check wb-f"><input type="checkbox" checked={node.getAttribute('loading') === 'lazy'} onChange={(e) => change((n) => { if (e.target.checked) n.setAttribute('loading', 'lazy'); else n.removeAttribute('loading') }, () => {})} /> Load lazily (faster pages)</label>
                </fieldset>
              </>
            ) : (
              <div className="wb-f"><label className="wb-lab">{hasKids ? 'Text (HTML allowed)' : 'Text'}</label>
                {hasKids || (node.textContent || '').length > 70
                  ? <textarea rows={5} className={hasKids ? 'wb-code' : ''} value={node.innerHTML} onChange={(e) => change((n) => { n.innerHTML = e.target.value }, (el) => { el.innerHTML = e.target.value })} />
                  : <input value={node.textContent || ''} onChange={(e) => change((n) => { n.textContent = e.target.value }, (el) => { el.textContent = e.target.value })} />}</div>
            )}
            {link && (
              <>
                <div className="wb-f"><label className="wb-lab">Link address</label><input value={link.getAttribute('href') || ''} placeholder="https://… or /page/" onChange={(e) => change(() => link.setAttribute('href', e.target.value), (el) => { const a = (el.tagName === 'A' ? el : el.closest('a')) as HTMLElement | null; a?.setAttribute('href', e.target.value) })} /></div>
                <label className="wb-check wb-f"><input type="checkbox" checked={link.getAttribute('target') === '_blank'} onChange={(e) => change(() => { if (e.target.checked) { link.setAttribute('target', '_blank'); link.setAttribute('rel', 'noopener') } else { link.removeAttribute('target'); link.removeAttribute('rel') } }, () => {})} /> Open in a new tab</label>
              </>
            )}
            {node.tagName !== 'IMG' && (
              <fieldset className="wb-group"><legend>Look</legend>
                <div className="wb-f"><label className="wb-lab">Text colour</label><div className="wb-row"><input type="color" style={{ width: 44, padding: 2 }} value={/^#[0-9a-f]{6}$/i.test(cssOf(node, 'color')) ? cssOf(node, 'color') : '#000000'} onChange={(e) => style('color', e.target.value)} /><input value={cssOf(node, 'color')} placeholder="default" onChange={(e) => style('color', e.target.value)} /></div></div>
                <div className="wb-f"><label className="wb-lab">Background colour</label><div className="wb-row"><input type="color" style={{ width: 44, padding: 2 }} value={/^#[0-9a-f]{6}$/i.test(cssOf(node, 'backgroundColor')) ? cssOf(node, 'backgroundColor') : '#ffffff'} onChange={(e) => style('backgroundColor', e.target.value)} /><input value={cssOf(node, 'backgroundColor')} placeholder="none" onChange={(e) => style('backgroundColor', e.target.value)} /></div></div>
                <div className="wb-f"><label className="wb-lab">Text size</label><input value={cssOf(node, 'fontSize')} placeholder="e.g. 24px or 1.5rem" onChange={(e) => style('fontSize', e.target.value)} /></div>
                <div className="wb-f"><label className="wb-lab">Alignment</label><select value={cssOf(node, 'textAlign')} onChange={(e) => style('textAlign', e.target.value)}><option value="">Default</option><option value="left">Left</option><option value="center">Centre</option><option value="right">Right</option></select></div>
                              <div className="wb-row">
                  <button className={`wb-btn ${/^(700|800|bold)$/.test(cssOf(node, 'fontWeight')) ? 'wb-primary' : ''}`} onClick={() => style('fontWeight', /^(700|800|bold)$/.test(cssOf(node, 'fontWeight')) ? '' : '700')}><b>B</b></button>
                  <button className={`wb-btn ${cssOf(node, 'fontStyle') === 'italic' ? 'wb-primary' : ''}`} onClick={() => style('fontStyle', cssOf(node, 'fontStyle') === 'italic' ? '' : 'italic')}><i>I</i></button>
                  <button className={`wb-btn ${cssOf(node, 'textDecoration') === 'underline' ? 'wb-primary' : ''}`} onClick={() => style('textDecoration', cssOf(node, 'textDecoration') === 'underline' ? '' : 'underline')}><u>U</u></button>
                  <button className={`wb-btn ${cssOf(node, 'textTransform') === 'uppercase' ? 'wb-primary' : ''}`} onClick={() => style('textTransform', cssOf(node, 'textTransform') === 'uppercase' ? '' : 'uppercase')}>AA</button>
                </div>
                <div className="wb-row">
                  <div className="wb-f" style={{ flex: 1 }}><label className="wb-lab">Weight</label><select value={cssOf(node, 'fontWeight')} onChange={(e) => style('fontWeight', e.target.value)}><option value="">Default</option>{['300', '400', '500', '600', '700', '800'].map((w) => <option key={w}>{w}</option>)}</select></div>
                  <div className="wb-f" style={{ flex: 1 }}><label className="wb-lab">Line height</label><input value={cssOf(node, 'lineHeight')} placeholder="e.g. 1.5" onChange={(e) => style('lineHeight', e.target.value)} /></div>
                </div>
                <div className="wb-row">
                  <div className="wb-f" style={{ flex: 1 }}><label className="wb-lab">Letter spacing</label><input value={cssOf(node, 'letterSpacing')} placeholder="e.g. 1px" onChange={(e) => style('letterSpacing', e.target.value)} /></div>
                  <div className="wb-f" style={{ flex: 1 }}><label className="wb-lab">Font</label><select value={cssOf(node, 'fontFamily')} onChange={(e) => style('fontFamily', e.target.value)}><option value="">Default</option><option value="Georgia, serif">Serif</option><option value="system-ui, sans-serif">Sans</option><option value="ui-monospace, Menlo, monospace">Monospace</option></select></div>
                </div>
                <div className="wb-row">
                  <div className="wb-f" style={{ flex: 1 }}><label className="wb-lab">Space above</label><input value={cssOf(node, 'marginTop')} placeholder="e.g. 20px" onChange={(e) => style('marginTop', e.target.value)} /></div>
                  <div className="wb-f" style={{ flex: 1 }}><label className="wb-lab">Space below</label><input value={cssOf(node, 'marginBottom')} placeholder="e.g. 20px" onChange={(e) => style('marginBottom', e.target.value)} /></div>
                </div>
                <div className="wb-row">
                  <div className="wb-f" style={{ flex: 1 }}><label className="wb-lab">Padding</label><input value={cssOf(node, 'padding')} placeholder="e.g. 8px 16px" onChange={(e) => style('padding', e.target.value)} /></div>
                  <div className="wb-f" style={{ flex: 1 }}><label className="wb-lab">Rounded corners</label><input value={cssOf(node, 'borderRadius')} placeholder="e.g. 8px" onChange={(e) => style('borderRadius', e.target.value)} /></div>
                </div>
              </fieldset>
            )}
            <div className="wb-f"><label className="wb-lab">Custom CSS</label>
              <textarea rows={4} className="wb-code" spellCheck={false} value={node.getAttribute('style') || ''} placeholder={'color: #ff6a00;\nletter-spacing: 2px;'} onChange={(e) => change((n) => { const v = e.target.value.replace(/[<>]/g, ''); if (v.trim()) n.setAttribute('style', v); else n.removeAttribute('style') }, (el) => { const v = e.target.value.replace(/[<>]/g, ''); if (v.trim()) el.setAttribute('style', v); else el.removeAttribute('style') })} />
              <small className="wb-muted">CSS properties for this element only (saved as its style).</small></div>
            <p className="wb-muted">This {String(title).toLowerCase()} is part of the section “{name}”. <button className="wb-link" onClick={() => setWhole(true)}>Edit the whole section as HTML</button></p>
          </>
        ) : pick.path ? (
          <>
            <p className="wb-muted">Field: <code>{name}</code>{whole && <> · <button className="wb-link" onClick={() => setWhole(false)}>Back to this element</button></>}</p>
            {pick.kind === 'image' ? (
              <div className="wb-f"><label className="wb-lab">Image URL</label>
                {val ? <img className="wb-thumb" src={String(val)} alt="" /> : null}
                <input value={val ?? ''} onChange={(e) => set(e.target.value)} />
                <div className="wb-row"><button className="wb-btn wb-primary" onClick={() => pickMedia((m) => set(m.url))}>Replace from media library…</button><button className="wb-btn" onClick={() => set('')}>Remove</button></div>
              </div>
            ) : (
              <div className="wb-f"><label className="wb-lab">{String(val ?? '').includes('<') ? 'Text (HTML allowed)' : 'Text'}</label>{String(val ?? '').length > 70 || String(val ?? '').includes('<') ? <textarea rows={whole ? 14 : 6} className={String(val ?? '').includes('<') ? 'wb-code' : ''} value={val ?? ''} onChange={(e) => set(e.target.value)} /> : <input value={val ?? ''} onChange={(e) => set(e.target.value)} />}
                {pick.label === 'Part of text' && <small className="wb-muted">The selected words are part of this field.</small>}</div>
            )}
            <p className="wb-muted">Tip: double-click text in the preview to type directly.</p>
          </>
        ) : (
          insKey ? (
            <>
              <p className="wb-muted" style={{ margin: '0 0 10px' }}>This picture was added next to another part of the page. It is saved on this page.</p>
              <div className="wb-f"><label className="wb-lab">Image</label>
                <img className="wb-thumb" src={(liveEl0 as HTMLImageElement | null)?.src || ''} alt="" />
                <div className="wb-row"><button className="wb-btn wb-primary" onClick={() => pickMedia((m) => swapInserted(m.url))}>Replace from media library…</button><button className="wb-btn" style={{ color: '#b32d2e' }} onClick={delInserted}>Delete image</button></div>
              </div>
            </>
          ) : canOverride && ['img', 'a', 'button', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span', 'li', 'strong', 'em'].includes(pick.tag) ? (
            <>
              <p className="wb-muted" style={{ margin: '0 0 10px' }}>This part is drawn by the page design. Changes you make here are saved on this page and shown on the live site.</p>
              {pick.tag === 'img' && (
                <div className="wb-f"><label className="wb-lab">Image</label>
                  {(domVal('src') || (liveEl0 as HTMLImageElement | null)?.src) && <img className="wb-thumb" src={domVal('src') || (liveEl0 as HTMLImageElement | null)?.src || ''} alt="" />}
                  <div className="wb-row"><button className="wb-btn wb-primary" onClick={() => pickMedia((m) => setDom('src', m.url, liveSrc(m.url)))}>Replace from media library…</button></div>
                  <label className="wb-lab" style={{ marginTop: 8 }}>Image address (URL)</label>
                  <input value={domVal('src') ?? ''} placeholder="Choose from the library or paste a URL" onChange={(e) => setDom('src', e.target.value, liveSrc(e.target.value))} />
                  <label className="wb-lab" style={{ marginTop: 8 }}>Alternative text</label>
                  <input value={domVal('alt') ?? (liveEl0 as HTMLImageElement | null)?.alt ?? ''} onChange={(e) => setDom('alt', e.target.value, (el) => el.setAttribute('alt', e.target.value))} />
                </div>
              )}
              {pick.tag !== 'img' && (
                <>
                  <div className="wb-f"><label className="wb-lab">Text</label>
                    {htmlMode
                      ? <textarea rows={6} className="wb-code" value={domVal('html') ?? (liveEl0 as HTMLElement | null)?.innerHTML ?? ''} onChange={(e) => setDom('html', e.target.value, (el) => { el.innerHTML = e.target.value })} />
                      : <textarea rows={4} value={domVal('text') ?? pick.text} onChange={(e) => setDom('text', e.target.value, (el) => { el.textContent = e.target.value })} />}
                    <label className="wb-check"><input type="checkbox" checked={htmlMode} onChange={(e) => setHtmlMode(e.target.checked)} /> Edit as HTML (keep bold, links and line breaks)</label></div>
                  <fieldset className="wb-group"><legend>Text style</legend>
                    <div className="wb-row">
                      <button className={`wb-btn ${/^(700|800|bold)$/.test(cssV('font-weight')) ? 'wb-primary' : ''}`} onClick={() => setCss('font-weight', /^(700|800|bold)$/.test(cssV('font-weight')) ? '' : '700')}><b>B</b></button>
                      <button className={`wb-btn ${cssV('font-style') === 'italic' ? 'wb-primary' : ''}`} onClick={() => setCss('font-style', cssV('font-style') === 'italic' ? '' : 'italic')}><i>I</i></button>
                      <button className={`wb-btn ${cssV('text-decoration') === 'underline' ? 'wb-primary' : ''}`} onClick={() => setCss('text-decoration', cssV('text-decoration') === 'underline' ? '' : 'underline')}><u>U</u></button>
                      <button className={`wb-btn ${cssV('text-transform') === 'uppercase' ? 'wb-primary' : ''}`} onClick={() => setCss('text-transform', cssV('text-transform') === 'uppercase' ? '' : 'uppercase')}>AA</button>
                      {['left', 'center', 'right'].map((a) => <button key={a} className={`wb-btn ${cssV('text-align') === a ? 'wb-primary' : ''}`} onClick={() => setCss('text-align', cssV('text-align') === a ? '' : a)}>{a === 'left' ? '⇤' : a === 'center' ? '↔' : '⇥'}</button>)}
                    </div>
                    <div className="wb-f"><label className="wb-lab">Text colour</label><div className="wb-row"><input type="color" style={{ width: 44, padding: 2 }} value={/^#[0-9a-f]{6}$/i.test(cssV('color')) ? cssV('color') : '#ffffff'} onChange={(e) => setCss('color', e.target.value)} /><input value={cssV('color')} placeholder="default" onChange={(e) => setCss('color', e.target.value)} /></div></div>
                    <div className="wb-f"><label className="wb-lab">Background colour</label><div className="wb-row"><input type="color" style={{ width: 44, padding: 2 }} value={/^#[0-9a-f]{6}$/i.test(cssV('background-color')) ? cssV('background-color') : '#000000'} onChange={(e) => setCss('background-color', e.target.value)} /><input value={cssV('background-color')} placeholder="none" onChange={(e) => setCss('background-color', e.target.value)} /></div></div>
                    <div className="wb-row">
                      <div className="wb-f" style={{ flex: 1 }}><label className="wb-lab">Size</label><input value={cssV('font-size')} placeholder="e.g. 32px" onChange={(e) => setCss('font-size', e.target.value)} /></div>
                      <div className="wb-f" style={{ flex: 1 }}><label className="wb-lab">Weight</label><select value={cssV('font-weight')} onChange={(e) => setCss('font-weight', e.target.value)}><option value="">Default</option>{['300', '400', '500', '600', '700', '800'].map((w) => <option key={w}>{w}</option>)}</select></div>
                    </div>
                    <div className="wb-row">
                      <div className="wb-f" style={{ flex: 1 }}><label className="wb-lab">Line height</label><input value={cssV('line-height')} placeholder="e.g. 1.5" onChange={(e) => setCss('line-height', e.target.value)} /></div>
                      <div className="wb-f" style={{ flex: 1 }}><label className="wb-lab">Letter spacing</label><input value={cssV('letter-spacing')} placeholder="e.g. 1px" onChange={(e) => setCss('letter-spacing', e.target.value)} /></div>
                    </div>
                    <div className="wb-f"><label className="wb-lab">Font</label><select value={cssV('font-family')} onChange={(e) => setCss('font-family', e.target.value)}><option value="">Default</option><option value="Georgia, serif">Serif (Georgia)</option><option value="system-ui, sans-serif">Sans (system)</option><option value="ui-monospace, Menlo, monospace">Monospace</option><option value="'Trebuchet MS', sans-serif">Trebuchet</option></select></div>
                    <div className="wb-row">
                      <div className="wb-f" style={{ flex: 1 }}><label className="wb-lab">Space above</label><input value={cssV('margin-top')} placeholder="e.g. 20px" onChange={(e) => setCss('margin-top', e.target.value)} /></div>
                      <div className="wb-f" style={{ flex: 1 }}><label className="wb-lab">Space below</label><input value={cssV('margin-bottom')} placeholder="e.g. 20px" onChange={(e) => setCss('margin-bottom', e.target.value)} /></div>
                    </div>
                  </fieldset>
                </>
              )}
              {pick.tag === 'a' && <div className="wb-f"><label className="wb-lab">Link address</label><input value={domVal('href') ?? (liveEl0 as HTMLAnchorElement | null)?.getAttribute('href') ?? ''} onChange={(e) => setDom('href', e.target.value, (el) => el.setAttribute('href', e.target.value))} /></div>}
              {customCssBox}
              <div className="wb-row" style={{ marginTop: 8 }}>
                {hidden
                  ? <button className="wb-btn wb-primary" onClick={() => { edit({ domEdits: domList.filter((x) => !(x.css === cssSel && x.attr === 'hide')) }, undefined, true); live((el) => { el.style.display = '' }) }}>Show this {pick.tag === 'img' ? 'image' : 'element'} again</button>
                  : <button className="wb-btn" style={{ color: '#b32d2e' }} onClick={() => setDom('hide', '1', (el) => { el.style.display = 'none' })}>{pick.tag === 'img' ? 'Remove image from the page' : 'Remove this element from the page'}</button>}
                {domList.some((x) => x.css === cssSel) && <button className="wb-btn" onClick={clearDom}>Undo my changes to this part</button>}
              </div>
              <small className="wb-muted">Removing only hides it on this page; “Show again” brings it back.</small>
            </>
          ) : (
          <div className="wb-note"><b>Site template part</b>
            <p>{pick.text ? `“${pick.text}”` : `A <${pick.tag}> element.`}</p>
            <p className="wb-muted">This comes from the site theme or dynamic data (menus, header, footer, post lists), not from this {c === 'pages' ? 'page' : 'post'}’s own content. Header, footer and contact details are edited under <a href="/admin/globals" target="_blank" rel="noreferrer">Globals</a>; the main text under <b>Content</b> on the Page tab, or in the <a href={`/admin/collections/${c}/${id}?classic=1`}>classic editor</a>.</p></div>
          )
        )}
      </div>
    </>
  )
}


/** The small "Ask for changes…" bar that sits under the selected element (no chat history; works on that element only). */
const STEPS = ['Reading this element', 'Thinking about the change', 'Writing the update', 'Applying it to the page']
function InlineAsk({ rect, frameH, frameW, busy, note, onSend, onUndo, undone, onClose }: { rect: { top: number; left: number; width: number; height: number }; frameH: number; frameW: number; busy: boolean; note: { text: string; changed: boolean; error?: boolean } | null; onSend: (t: string) => void; onUndo: () => void; undone: boolean; onClose: () => void }) {
  const [v, setV] = useState('')
  const [step, setStep] = useState(0)
  useEffect(() => { if (!busy) { setStep(0); return } const t = setInterval(() => setStep((n) => n + 1), 1800); return () => clearInterval(t) }, [busy])
  const W = Math.min(480, frameW - 16 - 44)
  const total = W + 48
  // centred under the selected element
  const left = Math.max(8, Math.min(rect.left + rect.width / 2 - total / 2, frameW - total - 8))
  const room = (note ? 150 : 60)
  const below = rect.top + rect.height + 12
  const fitsBelow = below + room <= frameH
  const fitsAbove = rect.top - room - 8 >= 0
  const up = !fitsBelow && fitsAbove
  // below the element if it fits, else above it, else pinned near the bottom of the preview
  const top = fitsBelow ? below : up ? rect.top - 8 - room : Math.max(8, frameH - room - 8)
  const go = () => { const t = v.trim(); if (!t || busy) return; onSend(t); setV('') }
  return (
    <div className={`wb-inl ${up ? 'up' : ''}`} style={{ top, left, width: total, minHeight: room, justifyContent: up ? 'flex-end' : undefined }} onClick={(e) => e.stopPropagation()}>
      <div className="wb-inl-row">
        <div className={`wb-inl-pill ${busy ? 'busy' : ''}`} style={{ width: W }}>
          <span className="wb-inl-av">{busy ? <i className="wb-spin">✻</i> : '✦'}</span>
          {busy
            ? <span className="wb-inl-status">{STEPS[step % STEPS.length]}<span className="wb-dots"><i /><i /><i /></span></span>
            : <input value={v} placeholder="Ask for changes…" onChange={(e) => setV(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) { e.preventDefault(); go() } else if (e.key === 'Escape') onClose() }} />}
          <button className="wb-inl-send" disabled={busy || !v.trim()} onClick={go} title="Send">↑</button>
        </div>
        <button className="wb-inl-x" onClick={onClose} title="Close (Esc)">✕</button>
      </div>
      {note && !busy && (
        <div className={`wb-inl-note ${note.error ? 'err' : ''}`} style={{ width: W }}>
          {note.text}
          {note.changed && (undone ? <span className="wb-dim"> · Undone</span> : <> <button onClick={onUndo}>Undo</button></>)}
        </div>
      )}
    </div>
  )
}
