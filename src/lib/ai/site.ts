import type { Payload } from 'payload'
import { blockCatalogue, normalizeSections } from './blocks'
import { costUsd, loadAi } from './config'
import { AiError, generate, parseJsonObject } from './provider'

/** "Build my whole site from a brief": the model proposes pages, sections, menu and look; nothing is saved until apply. */
export type Brief = { business: string; audience?: string; tone?: string; goal?: string; pages?: string[]; language?: string }
export type SiteProposal = {
  reply: string
  siteName?: string
  tagline?: string
  design?: { brandColor?: string; headingFont?: string; bodyFont?: string; radius?: string; headerStyle?: string }
  menu: { label: string; slug: string }[]
  pages: { title: string; slug: string; seo?: { title?: string; description?: string }; sections: any[] }[]
  warnings: string[]
}

const FONTS_H = ['Inter', 'Poppins', 'Playfair Display', 'DM Serif Display', 'Space Grotesk', 'Montserrat', 'Lora']
const FONTS_B = ['Inter', 'Poppins', 'Open Sans', 'Lato', 'Source Sans 3', 'Nunito']
const slugify = (s: unknown) => String(s ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60)
const clip = (v: unknown, n: number) => (typeof v === 'string' ? v.trim().slice(0, n) : '')
const RESERVED = new Set(['admin', 'api', 'platform', 'wp-admin', 'wp-content', 'feed', 'sitemap', 'robots', 'blog'])

const SYSTEM = () => `You are the website designer inside a CMS. From a short business brief you design a complete small website: 4–6 pages, a menu, a brand look and the page content. The editor reviews everything before it goes live.

Answer with ONE JSON object and nothing else:
{
  "reply": "1–2 sentences summarising what you built",
  "siteName": "the business name",
  "tagline": "a short tagline (max 90 chars)",
  "design": { "brandColor": "#rrggbb (suits the business, readable with white text)", "headingFont": one of ${JSON.stringify(FONTS_H)}, "bodyFont": one of ${JSON.stringify(FONTS_B)}, "radius": "0" | "6" | "12" | "24", "headerStyle": "light" | "dark" | "brand" },
  "menu": [ { "label": "Home", "slug": "home" }, ... ],   // 3–6 items, slugs of your pages
  "pages": [
    { "title": "...", "slug": "home" | "about" | ..., "seo": { "title": "50–60 chars", "description": "140–160 chars" }, "sections": [ ...blocks... ] }
  ]
}

## Rules
- The first page is the home page with slug "home". Typical set: home, about, services (or products/menu/work), contact, plus one that fits the business. Use short lowercase slugs.
- EVERY page starts with exactly one "hero" section (its heading is the page's only h1), followed by 2–5 more sections chosen from the blocks below. Do not use more than one hero per page.
- Vary the sections across pages (featureGrid, imageText is NOT available since there are no images, steps, faq, columns, quote only if given, cta, text, tabs). Finish pages with a "cta" section linking to /contact/ (or the page that fits).
- Write real, specific, benefit-led copy for THIS business using only the facts in the brief. Never invent prices, customer names, testimonials, statistics, addresses, phone numbers, awards. If a fact is missing, write around it.
- Links go only to your own pages, written as "/slug/" ("/" for the home page). No external links.
- Do not use images or media ids. Do not use the contactForm, pricing, testimonials or html blocks.
- Write in the language of the brief.

## Blocks you can use (fields not listed must be left out)
${blockCatalogue(true)}`

export async function proposeSite(payload: Payload, brief: Brief): Promise<{ proposal: SiteProposal; usage: { model: string; provider: string; inputTokens: number; outputTokens: number; costUsd: number } }> {
  const cfg = await loadAi(payload)
  if (!cfg.killSwitchOn) throw new AiError('The AI assistant is switched off.', 403)
  if (!cfg.provider) throw new AiError(`${cfg.problem || 'No AI provider is set up yet.'} An administrator can add one in Settings → AI assistant.`, 400)
  const lines = [`BUSINESS: ${clip(brief.business, 1500)}`, brief.audience && `AUDIENCE: ${clip(brief.audience, 400)}`, brief.goal && `MAIN GOAL: ${clip(brief.goal, 300)}`, brief.tone && `TONE: ${clip(brief.tone, 120)}`, brief.language && `LANGUAGE: ${clip(brief.language, 40)}`, brief.pages?.length && `PAGES WANTED: ${brief.pages.slice(0, 8).map((p) => clip(p, 40)).join(', ')}`].filter(Boolean)
  const gen = await generate(cfg.provider, SYSTEM(), [{ role: 'user', content: lines.join('\n') }])
  const out = parseJsonObject(gen.text)
  const warnings: string[] = []
  const rawPages: any[] = (Array.isArray(out.pages) ? out.pages : []).slice(0, 8)
  const seen = new Set<string>()
  const pages = rawPages.flatMap((p, i) => {
    let slug = i === 0 ? 'home' : slugify(p?.slug || p?.title)
    if (!slug || RESERVED.has(slug) || seen.has(slug)) slug = slugify(`${p?.title || 'page'}-${i + 1}`)
    if (RESERVED.has(slug) || seen.has(slug)) return []
    seen.add(slug)
    return [{ title: clip(p?.title, 120) || slug, slug, seo: { title: clip(p?.seo?.title, 70), description: clip(p?.seo?.description, 170) }, raw: p?.sections }]
  })
  if (!pages.length) throw new AiError('The AI did not return any pages. Try again with a little more detail.', 422)
  const paths = new Set<string>(['/', ...pages.map((p) => `/${p.slug}/`)])
  const proposalPages = pages.map((p) => {
    const ctx = { mediaIds: new Set<string>(), links: { has: (x: string) => paths.has(x), site: '' }, warnings }
    let sections = normalizeSections(p.raw, ctx, true)
    const heroes = sections.filter((s) => s.blockType === 'hero')
    sections = sections.filter((s, i) => s.blockType !== 'hero' || s === heroes[0])
    if (!heroes.length) sections.unshift({ blockType: 'hero', heading: p.title, align: 'center' })
    else sections = [heroes[0], ...sections.filter((s) => s.blockType !== 'hero')]
    return { title: p.title, slug: p.slug, seo: p.seo, sections }
  })
  const menu = (Array.isArray(out.menu) ? out.menu : []).flatMap((m: any) => { const slug = slugify(m?.slug); return seen.has(slug) && clip(m?.label, 40) ? [{ label: clip(m.label, 40), slug }] : [] }).slice(0, 7)
  const d = out.design || {}
  const hex = /^#[0-9a-fA-F]{6}$/
  const design = {
    brandColor: hex.test(d.brandColor) ? d.brandColor : undefined,
    headingFont: FONTS_H.includes(d.headingFont) ? d.headingFont : undefined,
    bodyFont: FONTS_B.includes(d.bodyFont) ? d.bodyFont : undefined,
    radius: ['0', '6', '12', '24'].includes(String(d.radius)) ? String(d.radius) : undefined,
    headerStyle: ['light', 'dark', 'brand'].includes(d.headerStyle) ? d.headerStyle : undefined,
  }
  return {
    proposal: { reply: clip(out.reply, 400) || 'Here is your site.', siteName: clip(out.siteName, 80) || undefined, tagline: clip(out.tagline, 120) || undefined, design, menu: menu.length ? menu : proposalPages.slice(0, 6).map((p) => ({ label: p.title, slug: p.slug })), pages: proposalPages, warnings },
    usage: { model: gen.model, provider: cfg.provider.name, inputTokens: gen.inputTokens, outputTokens: gen.outputTokens, costUsd: costUsd(gen.model, gen.inputTokens, gen.outputTokens) },
  }
}

/** Saves a (re-validated) proposal. Home is updated in place; other pages are created. Pages stay drafts unless `publish`. */
export async function applySite(payload: Payload, raw: any, opts: { publish: boolean }): Promise<{ created: string[]; updated: string[] }> {
  const pages: any[] = (Array.isArray(raw?.pages) ? raw.pages : []).slice(0, 8)
  const slugs = new Set<string>(pages.map((p) => slugify(p.slug)))
  const paths = new Set<string>(['/', ...[...slugs].map((s) => `/${s}/`)])
  const warnings: string[] = []
  const status = opts.publish ? 'published' : 'draft'
  const created: string[] = [], updated: string[] = []
  for (const p of pages) {
    const slug = slugify(p.slug); if (!slug || (RESERVED.has(slug) && slug !== 'home')) continue
    const layout = normalizeSections(p.sections, { mediaIds: new Set(), links: { has: (x: string) => paths.has(x), site: '' }, warnings }, true)
    const data: any = {
      title: clip(p.title, 120) || slug, slug, template: 'default', hideContactBand: true, layout, _status: status,
      meta: { title: clip(p.seo?.title, 70) || undefined, description: clip(p.seo?.description, 170) || undefined },
    }
    const ex = await payload.find({ collection: 'pages', where: { slug: { equals: slug } }, limit: 1, depth: 0, overrideAccess: true, draft: true })
    if (ex.docs[0]) {
      // the starter home page is replaced; any other existing page is left alone (never overwrite a client's work)
      const doc: any = ex.docs[0]
      if (slug !== 'home' || (doc.layout?.length ?? 0) > 3 || doc.contentHtml && !String(doc.contentHtml).includes('Your website is ready')) { warnings.push(`Kept your existing "${slug}" page.`); continue }
      await payload.update({ collection: 'pages', id: doc.id, data: { ...data, _status: status }, overrideAccess: true, context: { disableRevalidate: false } })
      updated.push(slug)
    } else {
      await payload.create({ collection: 'pages', data, overrideAccess: true, draft: !opts.publish })
      created.push(slug)
    }
  }
  const d = raw?.design || {}
  const siteData: any = {}
  if (clip(raw?.siteName, 80)) siteData.siteName = clip(raw.siteName, 80)
  if (clip(raw?.tagline, 120)) siteData.tagline = clip(raw.tagline, 120)
  if (/^#[0-9a-fA-F]{6}$/.test(d.brandColor)) siteData.brandColor = d.brandColor
  if (FONTS_H.includes(d.headingFont)) siteData.headingFont = d.headingFont
  if (FONTS_B.includes(d.bodyFont)) siteData.bodyFont = d.bodyFont
  if (['0', '6', '12', '24'].includes(String(d.radius))) siteData.radius = String(d.radius)
  if (['light', 'dark', 'brand'].includes(d.headerStyle)) siteData.headerStyle = d.headerStyle
  if (Object.keys(siteData).length) await payload.updateGlobal({ slug: 'site-settings', data: siteData, overrideAccess: true })
  const menu = (Array.isArray(raw?.menu) ? raw.menu : []).filter((m: any) => slugs.has(slugify(m?.slug)) && clip(m?.label, 40)).slice(0, 7)
  if (menu.length && opts.publish) {
    await payload.updateGlobal({ slug: 'navigation', overrideAccess: true, data: { header: menu.map((m: any) => ({ link: { type: 'custom', label: clip(m.label, 40), url: slugify(m.slug) === 'home' ? '/' : `/${slugify(m.slug)}/` } })) } as any })
  }
  return { created, updated }
}
