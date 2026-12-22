import Link from 'next/link'
import { getNavigation, getSettings } from '@/lib/data'
import { resolveLink } from '@/lib/links'
import { Media } from '@/components/Media'
import './starter.css'

const hex = (v: unknown, d: string) => (typeof v === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(v.trim()) ? v.trim() : d)
const font = (v: unknown, d: string) => (typeof v === 'string' && /^[A-Za-z0-9 ]{2,30}$/.test(v) ? v : d)

/** Design tokens → CSS variables (the section library already reads --brand, --fg, --soft and --radius). */
export async function StarterTokens() {
  const s: any = await getSettings()
  const hf = font(s.headingFont, 'Inter'), bf = font(s.bodyFont, 'Inter')
  const fams = [...new Set([hf, bf])].map((f) => `family=${f.replace(/ /g, '+')}:wght@400;500;600;700`).join('&')
  const css = `:root,.cms{--brand:${hex(s.brandColor, '#4f46e5')};--accent:${hex(s.brandColor, '#4f46e5')};--fg:${hex(s.textColor, '#111827')};--soft:${hex(s.softColor, '#f5f6fa')};--radius:${Number(s.radius ?? 12) || 0}px;--r:${Number(s.radius ?? 12) || 0}px;--r-sm:${Math.round((Number(s.radius ?? 12) || 0) / 2)}px;--st-head:'${hf}',system-ui,sans-serif;--st-body:'${bf}',system-ui,sans-serif}`
  return (
    <>
      <link rel="stylesheet" href={`https://fonts.googleapis.com/css2?${fams}&display=swap`} />
      <style dangerouslySetInnerHTML={{ __html: css }} />
    </>
  )
}

const items = async () => {
  const nav: any = await getNavigation()
  return ((nav.header ?? []) as any[]).flatMap((it) => {
    const l = resolveLink(it.link); if (!l) return []
    const kids = (it.children ?? []).flatMap((c: any) => { const k = resolveLink(c.link); return k && String(c.link.label || '').trim() ? [{ label: String(c.link.label), href: k.href }] : [] })
    if (!String(it.link.label || '').trim()) return []
    return [{ label: String(it.link.label), href: l.href, newTab: l.newTab, kids }]
  })
}

export async function StarterHeader() {
  const [s, nav, list]: any[] = await Promise.all([getSettings(), getNavigation(), items()])
  const btn = resolveLink(nav.headerButton)
  return (
    <header className={`st-hdr st-${s.headerStyle || 'light'}`}>
      <div className="st-wrap st-bar">
        <Link href="/" className="st-logo" aria-label={s.siteName}>
          {s.logo && typeof s.logo === 'object' ? <Media media={s.logo} size="thumb" className="st-logo-img" priority /> : <span>{s.siteName}</span>}
        </Link>
        <input type="checkbox" id="st-toggle" className="st-toggle" aria-label="Menu" />
        <label htmlFor="st-toggle" className="st-burger" aria-hidden><i /><i /><i /></label>
        <nav className="st-nav" aria-label="Main">
          {list.map((it: any, i: number) => it.kids.length ? (
            <div key={`${i}-${it.label}`} className="st-dd"><a href={it.href}>{it.label}</a><div className="st-sub">{it.kids.map((k: any, j: number) => <a key={`${j}-${k.href}`} href={k.href}>{k.label}</a>)}</div></div>
          ) : <a key={`${i}-${it.href}`} href={it.href} target={it.newTab ? '_blank' : undefined} rel={it.newTab ? 'noopener' : undefined}>{it.label}</a>)}
          {btn && <a className="st-btn" href={btn.href}>{String(nav.headerButton?.label || 'Contact')}</a>}
        </nav>
      </div>
    </header>
  )
}

export async function StarterFooter() {
  const [s, nav]: any[] = await Promise.all([getSettings(), getNavigation()])
  const year = new Date().getFullYear()
  const legal = ((nav.legalLinks ?? []) as any[]).flatMap((it) => { const l = resolveLink(it.link); return l ? [{ label: String(it.link.label), href: l.href }] : [] })
  const cols = ((nav.footerColumns ?? []) as any[]).map((c) => ({ title: c.title, links: (c.links ?? []).flatMap((it: any) => { const l = resolveLink(it.link); return l ? [{ label: String(it.link.label), href: l.href }] : [] }) }))
  const copy = String(nav.copyright || '© {year} {site}. All rights reserved.').replace('{year}', String(year))
  return (
    <footer className="st-ftr">
      <div className="st-wrap">
        <div className="st-ftr-top">
          <div className="st-ftr-brand"><b>{s.siteName}</b>{s.tagline && <p>{s.tagline}</p>}{s.footerText && <p>{s.footerText}</p>}</div>
          {cols.map((c, ci) => <div key={`${ci}-${c.title}`}><h4>{c.title}</h4>{c.links.map((l: any, li: number) => <a key={`${li}-${l.href}`} href={l.href}>{l.label}</a>)}</div>)}
        </div>
        <div className="st-ftr-bot"><span>{copy}</span><span>{legal.map((l, li) => <a key={`${li}-${l.href}`} href={l.href}>{l.label}</a>)}</span></div>
      </div>
    </footer>
  )
}
