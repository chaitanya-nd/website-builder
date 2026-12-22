import Link from 'next/link'
import type { ReactNode } from 'react'
import { Logo } from '@/components/dash/Shell'
import { PNav } from '@/components/platform/PNav'
import { requireSuper } from '@/platform/auth'
import { ensureHomeSite, startScheduler } from '@/platform/provisioner'
import { logoutAction } from '../actions'

export const dynamic = 'force-dynamic'

export default async function AppLayout({ children }: { children: ReactNode }) {
  const me = await requireSuper()
  startScheduler()
  await ensureHomeSite()
  return (
    <div className="d-app">
      <aside className="d-side">
        <Link href="/platform" className="d-brand"><Logo /><span>Platform<small>Superadmin console</small></span></Link>
        <PNav />
        <div className="d-side-foot">Signed in as<br /><b style={{ color: '#fff' }}>{me.email}</b> · {me.role}</div>
      </aside>
      <div className="d-main">
        <header className="d-top"><div className="d-top-in">
          <span className="sp" />
          <Link className="d-pill pri" href="/platform/tenants/new">+ New client</Link>
          <form action={logoutAction}><button className="d-pill" type="submit">Sign out</button></form>
        </div></header>
        <main className="d-page">{children}</main>
      </div>
    </div>
  )
}
