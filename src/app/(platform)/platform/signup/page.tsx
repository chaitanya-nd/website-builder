import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Logo } from '@/components/dash/Shell'
import { SignupForm } from '@/components/platform/SignupForm'
import { platformEnabled } from '@/platform/db'
import { signupEnabled } from '@/platform/signup'

export const metadata: Metadata = { title: 'Create your site' }
export const dynamic = 'force-dynamic'

export default function Signup() {
  if (!platformEnabled() || !signupEnabled()) notFound()
  return (
    <div className="d-login">
      <div className="art">
        <div className="b"><Logo />Website Builder</div>
        <div>
          <h2>Your own website and CMS in minutes.</h2>
          <p>Describe your business and our AI designs your first site. You get your own address, your own logins and a full content dashboard.</p>
          <ul><li>Your own private database and media</li><li>Edit visually or ask the AI to change anything</li><li>Free Starter plan, no card needed</li></ul>
        </div>
        <small style={{ color: '#b9bbf5' }}>Already have a site? Sign in at your site&rsquo;s /admin</small>
      </div>
      <div className="pane"><div style={{ width: 420, maxWidth: '100%' }}>
        <h1>Create your site</h1><p className="lead">We&rsquo;ll email you a link to confirm.</p>
        <SignupForm />
      </div></div>
    </div>
  )
}
