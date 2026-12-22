import { notFound } from 'next/navigation'
import { AutoRefresh } from '@/components/platform/Bits'
import { platformEnabled } from '@/platform/db'
import { signupEnabled, signupStatus } from '@/platform/signup'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Setting up your site' }

export default async function Status({ params }: { params: Promise<{ token: string }> }) {
  if (!platformEnabled() || !signupEnabled()) notFound()
  const { token } = await params
  if (!/^[A-Za-z0-9_-]{16,80}$/.test(token)) notFound()
  const s = await signupStatus(token); if (!s) notFound()
  const failed = s.status === 'failed' || s.status === 'expired' || s.tenant_status === 'failed'
  const ready = s.status === 'ready' && s.tenant_status === 'active'
  const steps = [['Account confirmed', true], ['Creating your private database and site', s.status !== 'verified' || s.tenant_status === 'active'], ['Designing your first site with AI', s.status === 'ready']] as const
  return (
    <div className="d-login"><div className="pane" style={{ gridColumn: '1 / -1' }}><div style={{ width: 480, maxWidth: '100%' }}>
      <AutoRefresh on={!ready && !failed} ms={3000} />
      {ready ? (<>
        <h1>Your site is ready 🎉</h1><p className="lead">{s.business_name} is live.</p>
        <div className="p-actions"><a className="d-btn pri" href={`${s.site_url}/admin`}>Open my dashboard</a> <a className="d-btn" href={s.site_url || '#'}>View my site</a></div>
        <p style={{ marginTop: 16, color: '#6b6e86' }}>Sign in with <b>{s.email}</b> and the password you chose.</p>
        {s.note && <div className="d-msg" style={{ marginTop: 12 }}>{s.note}</div>}
      </>) : failed ? (<>
        <h1>We hit a problem</h1><p className="lead">{s.note || 'Your site could not be created. Our team has been notified.'}</p>
      </>) : (<>
        <h1>Setting up {s.business_name}…</h1><p className="lead">This usually takes a minute or two. You can leave this page open.</p>
        <ul style={{ lineHeight: 2.2, listStyle: 'none', padding: 0 }}>{steps.map(([l, d]) => <li key={l}>{d ? '✅' : '⏳'} {l}</li>)}</ul>
      </>)}
    </div></div></div>
  )
}
