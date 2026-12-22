'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const ic = (d: string) => <svg viewBox="0 0 24 24"><path d={d} /></svg>
const ITEMS = [
  { href: '/platform', label: 'Overview', icon: 'M3 12 12 3l9 9M5 10v10h14V10' },
  { href: '/platform/tenants', label: 'Clients', icon: 'M16 11a4 4 0 1 0-8 0M4 21a8 8 0 0 1 16 0' },
  { href: '/platform/plans', label: 'Plans', icon: 'M4 6h16M4 12h16M4 18h10' },
  { href: '/platform/rollout', label: 'Upgrades', icon: 'M12 19V5M5 12l7-7 7 7' },
  { href: '/platform/backups', label: 'Backups', icon: 'M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 7v5c0 1.7 3.6 3 8 3s8-1.3 8-3V7M4 12v5c0 1.7 3.6 3 8 3s8-1.3 8-3v-5' },
  { href: '/platform/health', label: 'Health', icon: 'M3 12h4l2-6 4 12 2-6h6' },
  { href: '/platform/billing', label: 'Billing & usage', icon: 'M3 7h18v12H3zM3 11h18M7 15h4' },
  { href: '/platform/team', label: 'Team & security', icon: 'M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z' },
  { href: '/platform/audit', label: 'Audit log', icon: 'M6 3h9l3 3v15H6zM9 11h6M9 15h6' },
]
export function PNav() {
  const p = usePathname()
  return (
    <nav className="d-nav">
      <div className="d-sec">Platform</div>
      {ITEMS.map((i) => {
        const on = i.href === '/platform' ? p === i.href : p.startsWith(i.href)
        return <Link key={i.href} href={i.href} className={'d-link' + (on ? ' on' : '')}>{ic(i.icon)}{i.label}</Link>
      })}
    </nav>
  )
}
