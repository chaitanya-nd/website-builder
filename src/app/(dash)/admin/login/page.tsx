import type { Metadata } from 'next'
import { LoginForm } from '@/components/dash/LoginForm'
import { Logo } from '@/components/dash/Shell'

export const metadata: Metadata = { title: 'Sign in' }

export default async function Login({ searchParams }: { searchParams: Promise<{ [k: string]: string | string[] | undefined }> }) {
  const sp = await searchParams
  const next = typeof sp.next === 'string' ? sp.next : '/admin'
  return (
    <div className="d-login">
      <div className="art">
        <div className="b"><Logo />{process.env.TENANT_NAME || 'Website Builder'}</div>
        <div>
          <h2>Build, edit and grow your website.</h2>
          <p>A visual page builder with an AI assistant, built-in SEO tools and everything you need to run your site.</p>
          <ul><li>Drag-and-drop page and post builder</li><li>AI that edits the selected element</li><li>SEO, redirects, forms and media in one place</li></ul>
        </div>
        <small style={{ color: '#b9bbf5' }}>© {process.env.TENANT_NAME || 'Website Builder'}</small>
      </div>
      <div className="pane">
        <div style={{ width: 380, maxWidth: '100%' }}>
          <h1>Welcome back</h1>
          <p className="lead">Sign in to open your dashboard.</p>
          <LoginForm next={next} initialError={typeof sp.error === 'string' ? sp.error : undefined} />
        </div>
      </div>
    </div>
  )
}
