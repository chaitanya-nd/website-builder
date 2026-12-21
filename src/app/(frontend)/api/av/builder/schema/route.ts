import config from '@payload-config'
import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import { allFields, blockSchema, docFields } from '@/lib/builder/schema'
import { getPath } from '@/lib/urls'
import { convertLexicalToHTMLAsync, defaultHTMLConvertersAsync } from '@payloadcms/richtext-lexical/html-async'

export const dynamic = 'force-dynamic'

const COLLECTIONS = new Set(['pages', 'posts', 'guides', 'cases', 'updates', 'reviews'])

/** Block definitions for the visual builder, plus the preview URL of the document being edited (`?c=pages&id=12`). */
export async function GET(req: Request) {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: req.headers })
  if (!user) return new NextResponse(null, { status: 401 })
  const url = new URL(req.url)
  // Generic admin forms: ?meta=1&slug=users[&global=1]
  if (url.searchParams.get('meta')) {
    const slug = url.searchParams.get('slug') || ''
    const isGlobal = !!url.searchParams.get('global')
    const cfg: any = isGlobal ? payload.config.globals.find((x) => x.slug === slug) : payload.config.collections.find((x) => x.slug === slug)
    if (!cfg) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json({
      slug, global: isGlobal, label: typeof cfg.labels?.singular === 'string' ? cfg.labels.singular : typeof cfg.label === 'string' ? cfg.label : slug,
      useAsTitle: cfg.admin?.useAsTitle || null, drafts: !!cfg.versions?.drafts, trash: !!cfg.trash, auth: !!cfg.auth, upload: !!cfg.upload,
      fields: allFields(cfg.fields),
    })
  }
  const c = url.searchParams.get('c') || ''
  const id = url.searchParams.get('id') || ''
  let previewPath: string | null = null
  let hasLayout = false
  let bodyHtml = ''
  if (COLLECTIONS.has(c) && id) {
    const doc: any = await payload.findByID({ collection: c as any, id, depth: 0, draft: true, overrideAccess: false, user }).catch(() => null)
    if (!doc) return NextResponse.json({ error: 'Not found, or you cannot edit it.' }, { status: 404 })
    previewPath = `/api/preview?path=${encodeURIComponent(getPath(c, doc))}`
    hasLayout = c === 'pages'
    // Imported posts keep their text in the rich-text field: give the editor that text as HTML so it can be edited here.
    if (!String(doc.contentHtml || '').trim() && doc.content?.root) {
      try { bodyHtml = await convertLexicalToHTMLAsync({ converters: defaultHTMLConvertersAsync, data: doc.content }) } catch { bodyHtml = '' }
    }
  }
  const col: any = COLLECTIONS.has(c) ? payload.config.collections.find((x) => x.slug === c) : null
  return NextResponse.json({ blocks: blockSchema(), previewPath, hasLayout, docFields: col ? docFields(col.fields) : [], bodyHtml, hasBody: !!col?.flattenedFields?.some((f: any) => f.name === 'contentHtml') })
}
