import config from '@payload-config'
import { notFound, redirect } from 'next/navigation'
import { getPayload } from 'payload'
import { Analytics } from '@/components/admin/Analytics'
import { Backups } from '@/components/admin/Backups'
import { Builder } from '@/components/admin/builder/Builder'
import { CacheTools } from '@/components/admin/CacheTools'
import { EditorialCalendar } from '@/components/admin/EditorialCalendar'
import { ExportImport } from '@/components/admin/ExportImport'
import { LinkReport } from '@/components/admin/LinkReport'
import { MediaUsage } from '@/components/admin/MediaUsage'
import { Permalinks } from '@/components/admin/Permalinks'
import { Privacy } from '@/components/admin/Privacy'
import { Roles } from '@/components/admin/Roles'
import { SearchVisibility } from '@/components/admin/SearchVisibility'
import { SeoAudit } from '@/components/admin/SeoAudit'
import { SeoBulk } from '@/components/admin/SeoBulk'
import { SiteHealth } from '@/components/admin/SiteHealth'
import { SitemapSettings } from '@/components/admin/SitemapSettings'
import { SitemapView } from '@/components/admin/SitemapView'
import { TwoFactor } from '@/components/admin/TwoFactor'
import { Widgets } from '@/components/admin/Widgets'
import { requireStaff } from '@/lib/dash/session'

export const dynamic = 'force-dynamic'

const TOOLS: Record<string, (p: any) => any> = {
  'seo-audit': SeoAudit, backups: Backups, cache: CacheTools, roles: Roles, permalinks: Permalinks, widgets: Widgets, 'export-import': ExportImport,
  'two-factor': TwoFactor, 'seo-bulk': SeoBulk, 'link-report': LinkReport, privacy: Privacy, 'media-usage': MediaUsage, calendar: EditorialCalendar,
  analytics: Analytics, 'search-visibility': SearchVisibility, 'site-health': SiteHealth, 'sitemap-settings': SitemapSettings, 'sitemap-view': SitemapView,
}

export default async function Tool({ params, searchParams }: { params: Promise<{ tool: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { tool } = await params
  const s = await requireStaff()
  if (tool === 'builder') return <Builder />
  if (tool === 'account') redirect(`/admin/collections/users/${s.user.id}`)
  const View = TOOLS[tool]
  if (!View) notFound()
  const payload = await getPayload({ config })
  // The old tool screens expect Payload's view props; give them the same shape, flagged to use our frame.
  const props = { __dash: true, params: { segments: [tool] }, searchParams: await searchParams, initPageResult: { req: { payload, user: s.user, i18n: undefined }, permissions: {}, locale: undefined, visibleEntities: undefined } }
  return View(props)
}
