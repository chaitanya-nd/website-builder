import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { Logo } from '@/components/dash/Shell'
import { LoginForm } from '@/components/platform/LoginForm'
import { currentUser } from '@/platform/auth'
import { platformEnabled } from '@/platform/db'

export const metadata: Metadata = { title: 'Sign in' }
export const dynamic = 'force-dynamic'

export default async function Login() {
  if (!platformEnabled()) notFound()
  if (await currentUser()) redirect('/platform')
  return (
    <div className="d-login">
      <div className="art">
        <div className="b"><Logo />Website Builder · Platform</div>
        <div>
          <h2>One place to run every client site.</h2>
          <p>Create client accounts, give each their own CMS, database and domain, and keep an eye on every site.</p>
          <ul><li>One-click client provisioning</li><li>Separate database and media per client</li><li>Audit log of every superadmin action</li></ul>
        </div>
        <small style={{ color: '#b9bbf5' }}>Superadmin access only</small>
      </div>
      <div className="pane"><div style={{ width: 380, maxWidth: '100%' }}>
        <h1>Superadmin sign in</h1><p className="lead">Platform control panel.</p>
        <LoginForm />
      </div></div>
    </div>
  )
}
