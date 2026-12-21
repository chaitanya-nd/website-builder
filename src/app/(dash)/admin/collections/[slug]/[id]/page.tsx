import { notFound } from 'next/navigation'
import { ContentView } from '@/components/dash/ContentView'
import { getPath } from '@/lib/urls'
import { EditForm } from '@/components/dash/EditForm'
import { Shell } from '@/components/dash/Shell'
import { requireStaff } from '@/lib/dash/session'

export const dynamic = 'force-dynamic'
const CONTENT = new Set(['pages', 'posts', 'guides', 'cases', 'updates', 'reviews'])

export default async function Edit({ params }: { params: Promise<{ slug: string; id: string }> }) {
  const { slug, id } = await params
  const s = await requireStaff()
  const cfg: any = s.payload.config.collections.find((c) => c.slug === slug)
  if (!cfg || !/^[\w-]+$/.test(id)) notFound()
  if (CONTENT.has(slug) && !/^\d+$/.test(id)) notFound()
  const label = typeof cfg.labels?.singular === 'string' ? cfg.labels.singular : slug
  const plural = typeof cfg.labels?.plural === 'string' ? cfg.labels.plural : slug
  if (CONTENT.has(slug)) {
    const doc: any = await s.payload.findByID({ collection: slug as any, id, depth: 0, draft: true, overrideAccess: false, user: s.user }).catch(() => null)
    if (!doc) notFound()
    return <Shell session={s}><ContentView slug={slug} id={id} label={plural} liveUrl={getPath(slug, doc)} /></Shell>
  }
  return <Shell session={s}><div className="d-h1"><h1>{label}</h1></div><EditForm slug={slug} id={id} label={label} plural={plural} /></Shell>
}
