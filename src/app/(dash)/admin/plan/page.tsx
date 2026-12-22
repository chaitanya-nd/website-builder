import Link from 'next/link'
import { InviteForm } from '@/components/dash/InviteForm'
import { Shell } from '@/components/dash/Shell'
import { mediaBytes } from '@/hooks/planLimits'
import { requireStaff } from '@/lib/dash/session'
import { SUPPORT_EMAIL, tenant } from '@/lib/tenant'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Plan & usage' }

const Meter = ({ label, used, max, unit = '' }: { label: string; used: number; max: number | null; unit?: string }) => {
  const pct = max ? Math.min(100, Math.round((used / max) * 100)) : 0
  return (
    <div className="d-card">
      <div style={{ display: 'flex', justifyContent: 'space-between' }}><b>{label}</b><span style={{ color: 'var(--d-dim)' }}>{used.toLocaleString()}{unit} / {max == null ? 'unlimited' : max.toLocaleString() + unit}</span></div>
      <div style={{ height: 8, borderRadius: 9, background: '#eef0fa', margin: '12px 0 0', overflow: 'hidden' }}><i style={{ display: 'block', height: '100%', width: `${max ? pct : 4}%`, background: pct > 90 ? 'var(--d-err)' : 'var(--d-grad)' }} /></div>
    </div>
  )
}

export default async function PlanPage() {
  const session = await requireStaff()
  const p = session.payload
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0)
  const [pages, posts, staff, ai, bytes] = await Promise.all([
    p.count({ collection: 'pages', overrideAccess: true }), p.count({ collection: 'posts', overrideAccess: true }),
    p.count({ collection: 'users', overrideAccess: true, where: { and: [{ role: { not_equals: 'subscriber' } }, { email: { not_equals: SUPPORT_EMAIL } }] } }),
    p.count({ collection: 'ai-sessions' as any, overrideAccess: true, where: { createdAt: { greater_than_equal: start.toISOString() } } }),
    mediaBytes(p, true),
  ])
  const L = tenant.limits
  return (
    <Shell session={session}>
      <div className="d-h1"><h1>Invite &amp; plan usage</h1><span className="sub">{tenant.managed ? `Your plan: ${tenant.plan || 'Standard'}.` : 'This site has no plan limits.'}</span></div>
      <div className="d-grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', marginBottom: 22 }}>
        <Meter label="Pages & posts" used={pages.totalDocs + posts.totalDocs} max={L.pages} />
        <Meter label="Team members" used={staff.totalDocs} max={L.seats} />
        <Meter label="Media storage" used={Math.round((bytes / 1024 ** 3) * 100) / 100} max={L.storageGb} unit=" GB" />
        <Meter label="AI requests this month" used={ai.totalDocs} max={L.aiCredits} />
      </div>
      {session.isAdmin ? (
        <div className="d-card" style={{ maxWidth: 720 }}>
          <h3>Invite a team member</h3>
          <p style={{ color: 'var(--d-dim)', marginTop: -6 }}>They get a link to choose their own password. {L.seats != null && `${Math.max(0, L.seats - staff.totalDocs)} seat(s) left on your plan.`}</p>
          <InviteForm />
        </div>
      ) : <div className="d-card">Only administrators can invite people.</div>}
      <div className="d-card" style={{ maxWidth: 720, marginTop: 18 }}>
        <h3>Support access</h3>
        <p style={{ margin: 0 }}>You can allow or block our support team from opening a short, logged session in your dashboard. <Link href="/admin/globals/site-settings" style={{ color: 'var(--d-acc)' }}>Change it in Settings → General</Link>. Every support sign-in appears in your Activity log.</p>
      </div>
    </Shell>
  )
}
