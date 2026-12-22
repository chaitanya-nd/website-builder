import { notFound } from 'next/navigation'
import { Blocks } from '@/components/Blocks'
import { requireStaff } from '@/lib/dash/session'

export const dynamic = 'force-dynamic'
export const metadata = { robots: { index: false, follow: false } }

/** Staff-only: renders ONE saved section of a page/post with the site's real styles (used by the dashboard's section viewer). */
export default async function SectionPreview({ searchParams }: { searchParams: Promise<{ c?: string; id?: string; bid?: string }> }) {
  const { c, id, bid } = await searchParams
  if (!c || !id || !bid || !['pages', 'posts', 'guides', 'cases', 'updates', 'reviews'].includes(c)) notFound()
  const s = await requireStaff()
  const doc: any = await s.payload.findByID({ collection: c as any, id, depth: 1, draft: true, overrideAccess: false, user: s.user }).catch(() => null)
  const block = [...(doc?.layout || []), ...(doc?.aiSections || [])].find((b: any) => String(b.id) === bid)
  if (!block) notFound()
  return <div id="sp-target"><Blocks blocks={[block]} /></div>
}
