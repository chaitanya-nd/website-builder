import Link from 'next/link'
import { Icon } from '@/components/dash/icons'
import { Shell } from '@/components/dash/Shell'
import { requireStaff } from '@/lib/dash/session'
import { getPath } from '@/lib/urls'

export const dynamic = 'force-dynamic'
const fmt = (d?: string) => {
  if (!d) return ''
  const t = new Date(d), diff = (Date.now() - +t) / 1000
  if (diff < 60) return 'just now'
  if (diff < 3600) return `${Math.floor(diff / 60)} min ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)} h ago`
  if (diff < 86400 * 7) return `${Math.floor(diff / 86400)} d ago`
  return t.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}
const clean = (t: unknown) => String(t || '').replace(/<[^>]+>/g, '').trim() || '(no title)'

export default async function Home() {
  const s = await requireStaff()
  const { payload, user } = s
  const n = async (collection: string, where?: any) => payload.count({ collection: collection as any, ...(where ? { where } : {}), overrideAccess: false, user }).then((r) => r.totalDocs).catch(() => 0)
  const [posts, pages, drafts, media, comments, users] = await Promise.all([
    n('posts', { _status: { equals: 'published' } }), n('pages', { _status: { equals: 'published' } }),
    n('posts', { _status: { equals: 'draft' } }), n('media'), s.can('moderate_comments') ? n('comments', { status: { equals: 'pending' } }) : 0, n('users'),
  ])
  const recent = async (collection: string) => payload.find({ collection: collection as any, limit: 6, sort: '-updatedAt', depth: 0, draft: true, overrideAccess: false, user }).then((r) => r.docs.map((d: any) => ({ ...d, _c: collection }))).catch(() => [] as any[])
  const rec = [...(await recent('posts')), ...(await recent('pages'))].sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt)).slice(0, 7)
  const K = ({ label, v, href, icon, c, f }: { label: string; v: number; href: string; icon: string; c: string; f: string }) => (
    <Link className="d-kpi" href={href}><i style={{ ['--c' as any]: c, ['--f' as any]: f }}><Icon n={icon} /></i><div><b>{v.toLocaleString()}</b><span>{label}</span></div></Link>
  )
  const hour = new Date().getHours()
  const hi = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'
  return (
    <Shell session={s}>
      <section className="d-hero">
        <h1>{hi}{user.name ? `, ${String(user.name).split(' ')[0]}` : ''} 👋</h1>
        <p>{drafts ? `You have ${drafts} draft ${drafts === 1 ? 'post' : 'posts'} waiting.` : 'Everything is published.'} Pick up where you left off, or start something new.</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link className="d-btn" href="/admin/collections/posts/create">Write a post</Link>
          <Link className="d-btn ghost" href="/admin/collections/pages/create">Create a page</Link>
          <a className="d-btn ghost" href="/" target="_blank" rel="noreferrer">Open the site ↗</a>
        </div>
      </section>
      <div className="d-grid d-kpis">
        <K label="Published posts" v={posts} href="/admin/collections/posts?status=published" icon="post" c="#eeeeff" f="#5b5ef0" />
        <K label="Published pages" v={pages} href="/admin/collections/pages" icon="page" c="#e0f4ff" f="#0b8bd0" />
        <K label="Draft posts" v={drafts} href="/admin/collections/posts?status=draft" icon="draft" c="#fff4dc" f="#c27803" />
        <K label="Media files" v={media} href="/admin/collections/media" icon="media" c="#e2f7ef" f="#0f9d6c" />
        {s.can('moderate_comments') && <K label="Comments to review" v={comments} href="/admin/collections/comments" icon="comment" c="#fdeaec" f="#d33f4f" />}
        <K label="Team members" v={users} href="/admin/collections/users" icon="users" c="#f3e8ff" f="#8b3fd9" />
      </div>
      <div className="d-cols">
        <div className="d-card">
          <h3>Recently edited</h3>
          {rec.length === 0 ? <div className="d-empty">Nothing yet. Write your first post.</div> : (
            <div className="d-list">
              {rec.map((d) => (
                <Link key={`${d._c}${d.id}`} className="d-item" href={`/admin/collections/${d._c}/${d.id}`}>
                  <span className="ico"><Icon n={d._c === 'posts' ? 'post' : 'page'} /></span>
                  <span className="tx"><b>{clean(d.title)}</b><span>{d._c === 'posts' ? 'Post' : 'Page'} · {fmt(d.updatedAt)}</span></span>
                  <span className={`d-badge ${d._status === 'published' ? 'ok' : 'warn'}`}>{d._status === 'published' ? 'Published' : 'Draft'}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
        <div className="d-card" style={{ display: 'grid', gap: 10, alignContent: 'start' }}>
          <h3 style={{ marginBottom: 4 }}>Quick actions</h3>
          <Link className="d-tile" href="/admin/collections/media/create"><i><Icon n="upload" /></i>Upload media</Link>
          <Link className="d-tile" href="/admin/collections/posts?status=draft"><i><Icon n="draft" /></i>Review drafts</Link>
          {s.can('manage_seo_tools') && <Link className="d-tile" href="/admin/seo-audit"><i><Icon n="chart" /></i>Run SEO audit</Link>}
          {s.can('manage_options') && <Link className="d-tile" href="/admin/globals/ai-settings"><i><Icon n="ai" /></i>AI assistant settings</Link>}
          {s.can('manage_options') && <Link className="d-tile" href="/admin/globals/site-settings"><i><Icon n="gear" /></i>Site settings</Link>}
        </div>
      </div>
    </Shell>
  )
}
