import type { Metadata } from 'next'
import { notFound, permanentRedirect, redirect } from 'next/navigation'
import { log404, getSettings, resolvePath } from '@/lib/data'
import { buildMetadata } from '@/lib/seo'
import { PostIndex } from '@/components/PostIndex'
import { PageTemplate, PostTemplate } from '@/lib/templates'
import { DateArchive, dateArchiveEnabled, parseDateArchive } from '@/lib/archives'
import { getPath, withTrailingSlash } from '@/lib/urls'
import type { Crumb } from '@/components/Breadcrumbs'

export const revalidate = 3600
export const dynamicParams = true
export const generateStaticParams = async () => []

type Props = { params: Promise<{ slug?: string[] }> }

/** /blog/page/2/ → page 2 of the "blog" page; the rest is the page path. */
function split(slug: string[] = []) {
  const n = slug.length
  if (n >= 3 && slug[n - 2] === 'page' && /^\d+$/.test(slug[n - 1])) {
    return { segments: slug.slice(0, n - 2), page: Number(slug[n - 1]) }
  }
  return { segments: slug, page: 1 }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { segments, page } = split((await params).slug)
  const hit = await resolvePath(segments)
  if (!hit) {
    const d = parseDateArchive(segments)
    // Rank Math: date archives are always noindex
    return d && (await dateArchiveEnabled()) ? { title: `Archives: ${d.label}`, robots: { index: false, follow: true } } : {}
  }
  const settings = await getSettings()
  if (hit.collection === 'blog') return { title: { absolute: (settings as any).homeTitle || `${settings.siteName}${settings.tagline ? ` - ${settings.tagline}` : ''}` }, description: (settings as any).homeDescription || undefined, alternates: { canonical: '/' } }
  const md = buildMetadata({
    collection: hit.collection,
    doc: hit.doc,
    settings,
    type: hit.collection === 'posts' ? 'article' : 'website',
  })
  return page > 1 && settings.noindexPaginated !== false ? { ...md, robots: { index: false, follow: true } } : md
}

export default async function Page({ params }: Props) {
  const { segments, page } = split((await params).slug)
  const hit = await resolvePath(segments)

  if (!hit && parseDateArchive(segments)) return <DateArchive segments={segments} page={page} />
  if (!hit) {
    // No headers() here: this route is ISR (revalidate), and a dynamic API in its render turns every 404 into a 500
    // (DYNAMIC_SERVER_USAGE). The 404 monitor still records the URL and hit count.
    if (segments.length && !/\.[a-z0-9]{2,5}$/i.test(segments.at(-1)!)) void log404(`/${segments.join('/')}`)
    notFound()
  }

  if (hit.collection === 'blog') return <PostIndex page={page} basePath="/" />

  if (hit.collection === 'posts') return <PostTemplate doc={hit.doc} />

  const path = getPath('pages', hit.doc)
  const trail: Crumb[] = (hit.doc.breadcrumbs || [])
    .map((b: any) => ({ name: b.label, path: b.url }))
    .filter((b: Crumb) => b.path)
  return <PageTemplate doc={hit.doc} crumbs={trail} page={page} basePath={path} />
}
