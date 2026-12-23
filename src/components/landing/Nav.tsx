'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Icon, Mark } from './icons'

type Item = { href: string; label: string }

export function Nav({ items, cta }: { items: Item[]; cta: { href: string; label: string } }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="lp-nav" data-open={open ? 'true' : 'false'}>
      <div className="lp-wrap lp-nav-in">
        <Link href="/" className="lp-brand" aria-label="Website Builder, home">
          <Mark size={30} />
          <span>Website Builder</span>
        </Link>
        <nav className="lp-links" aria-label="Main">
          {items.map((i) => (
            <a key={i.href} href={i.href} onClick={() => setOpen(false)}>{i.label}</a>
          ))}
        </nav>
        <div className="lp-nav-cta">
          <Link href="/platform/login" className="lp-link-quiet">Sign in</Link>
          <Link href={cta.href} className="lp-btn lp-btn-sm" data-magnetic>{cta.label}</Link>
          <button type="button" className="lp-burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <Icon n={open ? 'x' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  )
}
