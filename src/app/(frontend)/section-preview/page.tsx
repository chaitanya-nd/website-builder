import { notFound } from 'next/navigation'
import { Blocks } from '@/components/Blocks'
import { Home as FrontPage } from '@/ui/pages/Home'
import { getGlobalContent } from '@/lib/data'
import { requireStaff } from '@/lib/dash/session'

const KEYS = new Set(['home_banner_section', 'home_brand_section', 'hm_create_ready_section', 'home_steps_section', 'home_photoshoots_section', 'home_choose_perfect_section', 'home_catalogue_creation_section', 'home_brand_choose_section', 'home_customers_section', 'home_results_section'])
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
  // Pages with a designed template (the home page) draw each section from the page's template fields, not from the saved block itself.
  // Render the real template and let the viewer pick out the matching section, so what you see is exactly what the website shows.
  const key = String(block.label || '').replace(/-/g, '_')
  if (c === 'pages' && doc.template === 'front-page' && KEYS.has(key)) {
    return <div id="sp-target" data-want={key}><FrontPage doc={doc} gc={await getGlobalContent()} /></div>
  }
  if (c === 'pages' && doc.template === 'front-page') {
    return (
      <div id="sp-target" style={{ padding: '36px 40px', background: '#f6f7fb', color: '#475467', font: '16px/1.6 system-ui, sans-serif' }}>
        <b style={{ color: '#101828' }}>Not shown on the live page.</b><br />
        This section is saved in the page, but the home page design does not display it, so there is nothing to preview.
      </div>
    )
  }
  return <div id="sp-target"><Blocks blocks={[block]} /></div>
}
