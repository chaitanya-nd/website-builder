import { notFound } from 'next/navigation'
import { EditForm } from '@/components/dash/EditForm'
import { Shell } from '@/components/dash/Shell'
import { requireStaff } from '@/lib/dash/session'

export const dynamic = 'force-dynamic'

export default async function Global({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = await requireStaff()
  const cfg: any = s.payload.config.globals.find((g) => g.slug === slug)
  if (!cfg) notFound()
  const label = typeof cfg.label === 'string' ? cfg.label : slug
  return <Shell session={s}><div className="d-h1"><h1>{label}</h1></div>{cfg.admin?.description && typeof cfg.admin.description === 'string' && <p style={{ color: '#667085', marginTop: -8 }}>{cfg.admin.description}</p>}<EditForm slug={slug} isGlobal label={label} plural={label} /></Shell>
}
