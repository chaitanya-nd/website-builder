import { notFound } from 'next/navigation'
import { platformEnabled } from '@/platform/db'
import { baseUrl, signupEnabled } from '@/platform/signup'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Check your email' }

export default async function Check({ searchParams }: { searchParams: Promise<{ e?: string; t?: string }> }) {
  if (!platformEnabled() || !signupEnabled()) notFound()
  const sp = await searchParams
  const link = sp.t && /^[A-Za-z0-9_-]+$/.test(sp.t) ? `${baseUrl()}/platform/signup/verify?token=${sp.t}` : null
  return (
    <div className="d-login"><div className="pane" style={{ gridColumn: '1 / -1' }}><div style={{ width: 460, maxWidth: '100%' }}>
      <h1>Check your email</h1>
      <p className="lead">We sent a confirmation link to <b>{(sp.e || 'your address').slice(0, 120)}</b>. Open it to create your site.</p>
      {link && <div className="d-msg">Local mode (no email server): <a href={link}>confirm here</a></div>}
    </div></div></div>
  )
}
