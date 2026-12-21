import { notFound } from 'next/navigation'
import { EditForm } from '@/components/dash/EditForm'
import { NewContent } from '@/components/dash/NewContent'
import { Shell } from '@/components/dash/Shell'
import { requireStaff } from '@/lib/dash/session'

export const dynamic = 'force-dynamic'
const CONTENT = new Set(['pages', 'posts', 'guides', 'cases', 'updates', 'reviews'])

export default async function Create({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = await requireStaff()
  const cfg: any = s.payload.config.collections.find((c) => c.slug === slug)
  if (!cfg) notFound()
  const label = typeof cfg.labels?.singular === 'string' ? cfg.labels.singular : slug
  const plural = typeof cfg.labels?.plural === 'string' ? cfg.labels.plural : slug
  return (
    <Shell session={s}>
      <div className="d-h1"><h1>New {label.toLowerCase()}</h1></div>
      {CONTENT.has(slug) ? <NewContent slug={slug} /> : <EditForm slug={slug} label={label} plural={plural} />}
    </Shell>
  )
}
