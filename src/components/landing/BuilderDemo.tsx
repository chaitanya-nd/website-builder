'use client'

import { useRef, useState } from 'react'
import { Icon } from './icons'

type Kind = 'hero' | 'features' | 'steps' | 'gallery' | 'testimonials' | 'pricing' | 'faq' | 'cta'
type Item = { id: number; k: Kind }

const KINDS: { k: Kind; label: string; icon: string }[] = [
  { k: 'hero', label: 'Hero', icon: 'layout' },
  { k: 'features', label: 'Feature grid', icon: 'grid' },
  { k: 'steps', label: 'Steps', icon: 'route' },
  { k: 'gallery', label: 'Gallery', icon: 'image' },
  { k: 'testimonials', label: 'Testimonials', icon: 'chat' },
  { k: 'pricing', label: 'Pricing', icon: 'layers' },
  { k: 'faq', label: 'FAQ', icon: 'form' },
  { k: 'cta', label: 'Call to action', icon: 'bolt' },
]
const ACCENTS = [
  { id: 'Indigo', c: '#6a6cf6' },
  { id: 'Emerald', c: '#10b981' },
  { id: 'Rose', c: '#f43f5e' },
  { id: 'Amber', c: '#f59e0b' },
]
const CORNERS = [
  { id: 'Sharp', r: 3 },
  { id: 'Soft', r: 12 },
  { id: 'Round', r: 26 },
]
const MAX = 8

function Block({ k }: { k: Kind }) {
  switch (k) {
    case 'hero':
      return (
        <div className="bd-hero">
          <div>
            <b className="bd-h">Your headline goes here</b>
            <p>One clear sentence about what you do and who it is for.</p>
            <span className="bd-btn">Get started</span>
            <span className="bd-btn bd-ghost">Learn more</span>
          </div>
          <div className="bd-img" />
        </div>
      )
    case 'features':
      return (
        <div className="bd-3">
          {['Fast', 'Flexible', 'Yours'].map((t) => (
            <div key={t} className="bd-card">
              <i className="bd-ico" />
              <b>{t}</b>
              <p>A short line that explains this benefit.</p>
            </div>
          ))}
        </div>
      )
    case 'steps':
      return (
        <div className="bd-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bd-step">
              <i>{n}</i>
              <b>Step {n}</b>
              <p>What happens at this point.</p>
            </div>
          ))}
        </div>
      )
    case 'gallery':
      return (
        <div className="bd-gal">
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <i key={n} style={{ ['--n' as string]: n }} />
          ))}
        </div>
      )
    case 'testimonials':
      return (
        <div className="bd-2">
          {['Customer name', 'Another customer'].map((t) => (
            <div key={t} className="bd-card">
              <p>&ldquo;A short quote from someone who loved working with you.&rdquo;</p>
              <div className="bd-who"><i /><span>{t}</span></div>
            </div>
          ))}
        </div>
      )
    case 'pricing':
      return (
        <div className="bd-3">
          {['Starter', 'Growth', 'Scale'].map((t, i) => (
            <div key={t} className={`bd-card bd-plan${i === 1 ? ' on' : ''}`}>
              <b>{t}</b>
              <span className="bd-price" />
              <p>Feature one<br />Feature two<br />Feature three</p>
              <span className="bd-btn bd-sm">Choose</span>
            </div>
          ))}
        </div>
      )
    case 'faq':
      return (
        <div className="bd-faq">
          {['How does it work?', 'Can I change my mind later?', 'Where do I get help?'].map((q) => (
            <div key={q}><span>{q}</span><b>+</b></div>
          ))}
        </div>
      )
    case 'cta':
      return (
        <div className="bd-cta">
          <b className="bd-h">Ready when you are</b>
          <span className="bd-btn">Start now</span>
        </div>
      )
  }
}

export function BuilderDemo() {
  const next = useRef(4)
  const [items, setItems] = useState<Item[]>([
    { id: 1, k: 'hero' },
    { id: 2, k: 'features' },
    { id: 3, k: 'cta' },
  ])
  const [accent, setAccent] = useState(0)
  const [corner, setCorner] = useState(1)
  const [dark, setDark] = useState(false)
  const [published, setPublished] = useState(false)
  const [fresh, setFresh] = useState<number | null>(null)

  const touch = () => setPublished(false)
  const add = (k: Kind) => {
    if (items.length >= MAX) return
    const id = next.current++
    setItems((l) => [...l, { id, k }])
    setFresh(id)
    touch()
    window.setTimeout(() => document.getElementById(`bd-i-${id}`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 60)
  }
  const move = (i: number, d: -1 | 1) => {
    setItems((l) => {
      const j = i + d
      if (j < 0 || j >= l.length) return l
      const c = l.slice()
      ;[c[i], c[j]] = [c[j], c[i]]
      return c
    })
    touch()
  }
  const remove = (id: number) => {
    setItems((l) => l.filter((x) => x.id !== id))
    touch()
  }
  const reset = () => {
    setItems([{ id: next.current++, k: 'hero' }, { id: next.current++, k: 'features' }, { id: next.current++, k: 'cta' }])
    setAccent(0)
    setCorner(1)
    setDark(false)
    setPublished(false)
  }

  return (
    <div className="bd" data-reveal>
      <div className="bd-side">
        <div className="bd-group">
          <h4>Add a section <small>{items.length}/{MAX}</small></h4>
          <div className="bd-pal">
            {KINDS.map((s) => (
              <button key={s.k} type="button" onClick={() => add(s.k)} disabled={items.length >= MAX} aria-label={`Add ${s.label} section`}>
                <Icon n={s.icon} size={18} />
                <span>{s.label}</span>
                <Icon n="plus" size={15} className="bd-plus" />
              </button>
            ))}
          </div>
        </div>
        <div className="bd-group">
          <h4>Design</h4>
          <div className="bd-row" role="group" aria-label="Accent colour">
            {ACCENTS.map((a, i) => (
              <button key={a.id} type="button" className={`bd-sw${i === accent ? ' on' : ''}`} style={{ background: a.c }} aria-label={`${a.id} accent`} aria-pressed={i === accent} onClick={() => { setAccent(i); touch() }} />
            ))}
          </div>
          <div className="bd-seg" role="group" aria-label="Corner style">
            {CORNERS.map((c, i) => (
              <button key={c.id} type="button" className={i === corner ? 'on' : ''} aria-pressed={i === corner} onClick={() => { setCorner(i); touch() }}>{c.id}</button>
            ))}
          </div>
          <div className="bd-seg" role="group" aria-label="Mode">
            <button type="button" className={!dark ? 'on' : ''} aria-pressed={!dark} onClick={() => { setDark(false); touch() }}>Light</button>
            <button type="button" className={dark ? 'on' : ''} aria-pressed={dark} onClick={() => { setDark(true); touch() }}>Dark</button>
          </div>
        </div>
        <div className="bd-foot">
          <button type="button" className="lp-btn lp-btn-sm" onClick={() => setPublished(true)} data-magnetic>
            <Icon n={published ? 'check' : 'rocket'} size={16} />
            {published ? 'Published' : 'Publish'}
          </button>
          <button type="button" className="lp-btn-quiet" onClick={reset}>Reset</button>
        </div>
        <p className="bd-note" role="status" aria-live="polite">{published ? 'Live on your site. In the real builder every save is kept as a revision.' : 'Preview only: nothing is saved here.'}</p>
      </div>

      <div className="bd-win" aria-label="Live page preview">
        <div className="bd-bar">
          <i /><i /><i />
          <span className="bd-url"><Icon n="globe" size={13} />yourbusiness.com</span>
          <span className={`bd-pub${published ? ' on' : ''}`}>{published ? 'Published' : 'Draft'}</span>
        </div>
        <div
          className={`bd-page${dark ? ' dark' : ''}`}
          style={{ ['--a' as string]: ACCENTS[accent].c, ['--r' as string]: `${CORNERS[corner].r}px` }}
        >
          <div className="bd-nav"><b>Brand</b><span /><span /><span /><em className="bd-btn bd-sm">Contact</em></div>
          {items.length === 0 && (
            <div className="bd-empty">
              <Icon n="layout" size={28} />
              <b>An empty page</b>
              <span>Add your first section from the left.</span>
            </div>
          )}
          {items.map((it, i) => (
            <section key={it.id} id={`bd-i-${it.id}`} className={`bd-sec${fresh === it.id ? ' bd-new' : ''}`} onAnimationEnd={() => fresh === it.id && setFresh(null)}>
              <div className="bd-tools" role="toolbar" aria-label={`${KINDS.find((x) => x.k === it.k)?.label} section`}>
                <span>{KINDS.find((x) => x.k === it.k)?.label}</span>
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><Icon n="up" size={15} /></button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label="Move down"><Icon n="down" size={15} /></button>
                <button type="button" onClick={() => remove(it.id)} aria-label="Remove section"><Icon n="x" size={15} /></button>
              </div>
              <Block k={it.k} />
            </section>
          ))}
          {items.length > 0 && <div className="bd-end"><span>© Your business</span><span>Privacy · Terms</span></div>}
        </div>
      </div>
    </div>
  )
}
