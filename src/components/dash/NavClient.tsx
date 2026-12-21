'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import type { NavSection } from '@/lib/dash/nav'

const Ic = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>

export function NavClient({ sections }: { sections: NavSection[] }) {
  const path = usePathname() || ''
  const [open, setOpen] = useState<Record<string, boolean>>({})
  const here = (h: string, exact?: boolean) => (exact ? path === h : path === h || path.startsWith(h + '/'))
  return (
    <nav className="d-nav">
      {sections.map((s, i) => (
        <div key={i}>
          {s.title && <div className="d-sec">{s.title}</div>}
          {s.items.map((it) => {
            const on = here(it.href, it.exact) || !!it.children?.some((c) => !c.external && here(c.href))
            const expanded = open[it.label] ?? on
            return (
              <div key={it.label}>
                {it.children
                  ? <button className={`d-link ${on ? 'on' : ''}`} onClick={() => setOpen({ ...open, [it.label]: !expanded })}><Ic d={it.icon} />{it.label}<svg className={`chev ${expanded ? 'open' : ''}`} viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg></button>
                  : <Link className={`d-link ${on ? 'on' : ''}`} href={it.href}><Ic d={it.icon} />{it.label}</Link>}
                {it.children && expanded && (
                  <div className="d-sub">{it.children.map((c) => c.external
                    ? <a key={c.label} href={c.href} target="_blank" rel="noreferrer">{c.label} ↗</a>
                    : <Link key={c.label} href={c.href} className={path === c.href ? 'on' : ''}>{c.label}</Link>)}</div>
                )}
              </div>
            )
          })}
        </div>
      ))}
    </nav>
  )
}
