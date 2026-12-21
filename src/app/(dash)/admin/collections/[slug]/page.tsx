import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MediaGallery } from '@/components/dash/MediaGallery'
import { ListTable, type Row } from '@/components/dash/ListTable'
import { Shell } from '@/components/dash/Shell'
import { cellText } from '@/lib/dash/cells'
import { requireStaff } from '@/lib/dash/session'
import { getPath } from '@/lib/urls'

export const dynamic = 'force-dynamic'
const CONTENT = new Set(['pages', 'posts', 'guides', 'cases', 'updates', 'reviews'])
const PER = 25

export default async function List({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { slug } = await params
  const sp = await searchParams
  const s = await requireStaff()
  const cfg: any = s.payload.config.collections.find((c) => c.slug === slug)
  if (!cfg || cfg.admin?.hidden === true) notFound()
  if (slug === 'media') return <Shell session={s}><MediaGallery canDelete={s.can('upload_files')} /></Shell>
  const flat: any[] = cfg.flattenedFields || []
  const titleKey: string = cfg.admin?.useAsTitle || 'id'
  const drafts = !!cfg.versions?.drafts
  const label = typeof cfg.labels?.plural === 'string' ? cfg.labels.plural : slug
  const one = typeof cfg.labels?.singular === 'string' ? cfg.labels.singular : label
  const q = typeof sp.q === 'string' ? sp.q.trim() : ''
  const status = typeof sp.status === 'string' ? sp.status : ''
  const page = Math.max(1, Number(sp.page) || 1)
  const and: any[] = []
  if (q && titleKey !== 'id') and.push({ [titleKey]: { like: q } })
  if (drafts && (status === 'draft' || status === 'published')) and.push({ _status: { equals: status } })
  const inTrash = !!cfg.trash && sp.trash === '1'
  if (inTrash) and.push({ deletedAt: { exists: true } })
  const where: any = and.length ? { and } : undefined
  const res: any = await s.payload.find({ collection: slug as any, where, page, limit: PER, depth: 1, sort: typeof sp.sort === 'string' ? sp.sort : cfg.defaultSort || (flat.some((f) => f.name === 'updatedAt') || true ? '-updatedAt' : undefined), draft: drafts && !inTrash, ...(inTrash ? { trash: true } : {}), overrideAccess: false, user: s.user }).catch(() => null)
  if (!res) notFound()

  const wanted: string[] = (cfg.admin?.defaultColumns?.length ? cfg.admin.defaultColumns : [titleKey, 'updatedAt']).filter((c: string) => c !== 'id' || titleKey === 'id').slice(0, 6)
  if (cfg.upload && !wanted.includes('thumbnailURL')) wanted.unshift('thumbnailURL')
  if (!wanted.includes(titleKey) && titleKey !== 'id') wanted.unshift(titleKey)
  const field = (n: string) => flat.find((f) => f.name === n) || (n === 'updatedAt' || n === 'createdAt' ? { type: 'date' } : n === '_status' ? { type: 'text' } : {})
  const head = (n: string) => n === 'thumbnailURL' ? '' : n === '_status' ? 'Status' : n === 'updatedAt' ? 'Updated' : n === 'createdAt' ? 'Created' : (typeof field(n).label === 'string' ? field(n).label : n.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase()))
  const rows: Row[] = (res.docs as any[]).map((d) => ({
    id: d.id,
    editUrl: CONTENT.has(slug) ? `/admin/builder?c=${slug}&id=${d.id}` : `/admin/collections/${slug}/${d.id}`,
    openUrl: CONTENT.has(slug) ? `/admin/collections/${slug}/${d.id}` : undefined,
    viewUrl: cfg.upload ? d.url : CONTENT.has(slug) ? getPath(slug, d) : undefined,
    cells: wanted.map((n) => n === 'thumbnailURL' ? { kind: 'thumb' as const, text: d.sizes?.thumbnail?.url || d.thumbnailURL || (String(d.mimeType || '').startsWith('image/') ? d.url : '') || '' }
      : n === '_status' ? { kind: 'status' as const, text: d._status === 'published' ? 'Published' : d._status === 'draft' ? 'Draft' : '' }
      : { kind: n === titleKey ? ('title' as const) : undefined, text: cellText(field(n), d[n]) }),
  }))
  const cols = wanted.map(head)
  const href = (o: Record<string, string | number>) => { const u = new URLSearchParams(); const m: Record<string, any> = { q, status, page, trash: inTrash ? '1' : '', ...o }; for (const [k, v] of Object.entries(m)) if (v && !(k === 'page' && v === 1)) u.set(k, String(v)); const t = u.toString(); return `/admin/collections/${slug}${t ? `?${t}` : ''}` }
  return (
    <Shell session={s}>
      <div className="d-h1"><h1>{label}</h1><span className="sp" /><Link className="d-btn pri" href={`/admin/collections/${slug}/create`}>+ Add new</Link></div>
      <form className="d-toolbar" action={`/admin/collections/${slug}`}>
        {inTrash && <input type="hidden" name="trash" value="1" />}
        {titleKey !== 'id' && <input className="d-in" name="q" defaultValue={q} placeholder={`Search ${label.toLowerCase()}…`} style={{ width: 260 }} />}
        {drafts && <select className="d-in" name="status" defaultValue={status}><option value="">All statuses</option><option value="published">Published</option><option value="draft">Drafts</option></select>}
        <button className="d-btn">Filter</button>
        {(q || status) && <Link href={`/admin/collections/${slug}`} style={{ color: '#667085' }}>Clear</Link>}
        {cfg.trash && <Link href={inTrash ? `/admin/collections/${slug}` : `/admin/collections/${slug}?trash=1`} style={{ color: '#3858e9' }}>{inTrash ? '← Back to all' : 'Trash'}</Link>}
        <span style={{ flex: 1 }} /><span style={{ color: '#667085', fontSize: 14 }}>{res.totalDocs.toLocaleString()} {res.totalDocs === 1 ? one.toLowerCase() : label.toLowerCase()}</span>
      </form>
      <ListTable slug={slug} cols={cols} rows={rows} trash={!!cfg.trash} label={label} inTrash={inTrash} />
      {res.totalPages > 1 && (
        <div className="d-pager">
          {res.hasPrevPage ? <Link className="d-btn" href={href({ page: page - 1 })}>← Previous</Link> : <span />}
          <span>Page {page} of {res.totalPages}</span>
          {res.hasNextPage ? <Link className="d-btn" href={href({ page: page + 1 })}>Next →</Link> : <span />}
        </div>
      )}
    </Shell>
  )
}
