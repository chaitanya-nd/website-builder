import Link from 'next/link'
import type { ReactNode } from 'react'
import { ROLE_LABELS } from '@/access/caps'
import { NAV } from '@/lib/dash/nav'
import { NavClient } from './NavClient'
import { UserMenu } from './UserMenu'

export const Logo = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#3858e9" /><g fill="#fff"><rect x="7" y="7" width="8" height="8" rx="2" /><rect x="17" y="7" width="8" height="8" rx="2" opacity=".7" /><rect x="7" y="17" width="8" height="8" rx="2" opacity=".7" /><rect x="17" y="17" width="8" height="8" rx="2" /></g></svg>
)

/** The dashboard frame: sidebar, top bar and the content area. */
export function Shell({ session, children }: { session: { user: any; can: (c: any) => boolean; isAdmin: boolean }; children: ReactNode }) {
  const sections = NAV.map((s) => ({
    ...s,
    items: s.items.filter((i) => (!i.cap || session.can(i.cap)) && (!i.admin || session.isAdmin)),
  })).filter((s) => s.items.length)
  const u = session.user
  return (
    <div className="d-app">
      <aside className="d-side">
        <Link href="/admin" className="d-brand"><Logo /><span>{process.env.TENANT_NAME || 'Website Builder'}<small>Admin dashboard</small></span></Link>
        <NavClient sections={sections} />
        <div className="d-side-foot">Website Builder · v1</div>
      </aside>
      <div className="d-main">
        <header className="d-top"><div className="d-top-in">
          <form className="d-search" action="/admin/collections/posts" role="search">
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input name="q" placeholder="Search posts…" aria-label="Search posts" />
          </form>
          <span className="sp" />
          <a className="d-pill" href="/" target="_blank" rel="noreferrer">View site ↗</a>
          <Link className="d-pill" href="/admin/collections/pages/create">New page</Link>
          <Link className="d-pill pri" href="/admin/collections/posts/create">+ New post</Link>
          <UserMenu name={u.name || u.email} role={(ROLE_LABELS as any)[u.role] || u.role} id={u.id} />
        </div></header>
        <main className="d-page">{children}</main>
      </div>
    </div>
  )
}
