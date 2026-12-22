import { SiteBuilder } from '@/components/dash/SiteBuilder'
import { Shell } from '@/components/dash/Shell'
import { requireStaff } from '@/lib/dash/session'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Build my site with AI' }

export default async function SiteBuilderPage() {
  const session = await requireStaff()
  return (
    <Shell session={session}>
      <div className="d-h1"><h1>Build my site with AI</h1><span className="sub">Describe your business and the AI designs a complete site: pages, menu, colours, fonts and copy. You review it first; nothing goes live until you choose. Existing pages are never overwritten.</span></div>
      <SiteBuilder />
    </Shell>
  )
}
