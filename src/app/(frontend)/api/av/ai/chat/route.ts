import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { userCan } from '@/access/caps'
import { costUsd, loadAi } from '@/lib/ai/config'
import { resolveGeneratedImages } from '@/lib/ai/images'
import { AiError, generate, parseJsonObject, type ChatTurn } from '@/lib/ai/provider'
import { normalizeSections } from '@/lib/ai/blocks'
import { autoLinkList, editableFields, getAtPath, mediaFor, pageSummary, setAtPath, sitePages } from '@/lib/ai/context'
import { contextMessage, systemPrompt } from '@/lib/ai/prompts'
import { getPath, SITE_URL } from '@/lib/urls'

export const dynamic = 'force-dynamic'
export const maxDuration = 120

/** Collections the assistant can work on (each has the `aiSections` field). */
const SUPPORTED = new Set(['pages', 'posts', 'guides', 'cases', 'updates', 'reviews'])

async function gate(req: Request) {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: req.headers })
  const cfg = await loadAi(payload)
  if (!user) return { payload, user: null, cfg, settings: cfg.settings, off: 'Not logged in.', status: 401 }
  let off: string | null = null
  if (!cfg.killSwitchOn) off = 'The AI assistant is switched off in Settings → AI assistant.'
  else if (!(await userCan(payload, user, 'use_ai'))) off = 'Your role is not allowed to use the AI assistant.'
  else if (!cfg.provider) off = `${cfg.problem || 'No AI provider is set up yet.'} An administrator can add one in Settings → AI assistant.`
  return { payload, user, cfg, settings: cfg.settings, off, status: off ? 403 : 200 }
}

/** Status for the editor UI: should the assistant show, and with which model. */
export async function GET(req: Request) {
  const g = await gate(req)
  if (!g.user) return new NextResponse(null, { status: 401 })
  return NextResponse.json({ available: !g.off, reason: g.off, provider: g.cfg.provider?.name, model: g.cfg.provider?.model })
}

export async function POST(req: Request) {
  const g = await gate(req)
  if (g.off || !g.user) return NextResponse.json({ error: g.off }, { status: g.status })
  const { payload, user, cfg, settings } = g
  const provider = cfg.provider!
  const body: any = await req.json().catch(() => ({}))

  // The editor applied a proposal to the draft — record it.
  if (body.action === 'applied') {
    const s: any = await payload.findByID({ collection: 'ai-sessions' as any, id: String(body.sessionId), depth: 0, overrideAccess: true }).catch(() => null)
    if (!s || String(typeof s.user === 'object' ? s.user?.id : s.user) !== String(user.id)) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    await payload.update({ collection: 'ai-sessions' as any, id: s.id, data: { applied: true }, overrideAccess: true })
    return NextResponse.json({ ok: true })
  }

  const collection = String(body.collection || '')
  if (!SUPPORTED.has(collection)) return NextResponse.json({ error: 'The assistant does not work on this content type.' }, { status: 400 })
  const turns: ChatTurn[] = (Array.isArray(body.messages) ? body.messages : [])
    .filter((m: any) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-12)
    .map((m: any) => ({ role: m.role, content: m.content.slice(0, 8000) }))
  const prompt = turns.at(-1)
  if (!prompt || prompt.role !== 'user') return NextResponse.json({ error: 'Type a request first.' }, { status: 400 })

  // Rate limit + monthly budget, from the audit log itself.
  const hourAgo = new Date(Date.now() - 3600_000).toISOString()
  const recent = await payload.count({ collection: 'ai-sessions' as any, overrideAccess: true, where: { and: [{ user: { equals: user.id } }, { createdAt: { greater_than: hourAgo } }] } })
  if (recent.totalDocs >= cfg.ratePerHour) return NextResponse.json({ error: `Limit reached: ${cfg.ratePerHour} requests per hour. Try again later.` }, { status: 429 })
  if (cfg.monthlyBudgetUsd > 0) {
    const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0)
    const month = await payload.find({ collection: 'ai-sessions' as any, overrideAccess: true, pagination: false, depth: 0, select: { costUsd: true } as any, where: { createdAt: { greater_than_equal: start.toISOString() } } })
    const spent = (month.docs as any[]).reduce((n, d) => n + (Number(d.costUsd) || 0), 0)
    if (spent >= cfg.monthlyBudgetUsd) return NextResponse.json({ error: 'This month’s AI budget is used up. An admin can raise the monthly budget in Settings → AI assistant.' }, { status: 429 })
  }

  // The page, read with the editor's own permissions (no access = no assistant). No id = a new page being set up.
  const isNew = !body.id
  if (isNew && !(await userCan(payload, user, 'edit_posts'))) return NextResponse.json({ error: 'Your role cannot create pages.' }, { status: 403 })
  const doc: any = isNew
    ? { id: 'new', title: String(body.title || '').slice(0, 200), template: 'default', _status: 'draft', aiSections: [] }
    : await payload.findByID({ collection: collection as any, id: String(body.id), depth: 0, draft: true, overrideAccess: false, user }).catch(() => null)
  if (!doc) return NextResponse.json({ error: 'Page not found, or you cannot edit it.' }, { status: 404 })

  const started = Date.now()
  const path = isNew ? '' : getPath(collection, doc)
  // Set-up mode: a new page, or a never-published one the editor is building from scratch.
  const summary = pageSummary(doc, path)
  const setup = isNew || (body.setup === true && doc._status !== 'published' && !summary.aiSections.length && !summary.templateContent)
  const [pages, media, autoLinks, site]: any[] = await Promise.all([
    sitePages(payload),
    mediaFor(payload, prompt.content),
    autoLinkList(payload),
    payload.findGlobal({ slug: 'site-settings' as any, depth: 0, overrideAccess: true }).catch(() => ({})),
  ])
  const allFields = editableFields(doc)
  // What the editor clicked: the assistant may touch only that (kind: block | field | element | template).
  const sm: any = body.selectionMeta && typeof body.selectionMeta === 'object' ? body.selectionMeta : null
  const selKind: 'block' | 'field' | 'element' | 'template' | null = sm && ['block', 'field', 'element', 'template'].includes(sm.kind) ? sm.kind : null
  const selPath = typeof sm?.path === 'string' ? sm.path : ''
  const selId = typeof sm?.id === 'string' ? sm.id : ''
  const selCss = typeof sm?.css === 'string' ? sm.css.slice(0, 400) : ''
  const selTag = typeof sm?.tag === 'string' ? sm.tag.toLowerCase().replace(/[^a-z0-9]/g, '') : ''
  const fields = selKind ? (selKind === 'field' || selKind === 'element' ? allFields.filter((f) => f.path === selPath) : []) : allFields
  const system = systemPrompt({ voice: settings?.brandVoice, rules: settings?.rules, siteName: site?.siteName })
  const ctxTurn: ChatTurn = { role: 'user', content: contextMessage({ page: { ...summary, isNew: setup }, pages, media, autoLinks, selected: typeof body.selected === 'string' ? body.selected.slice(0, 80) : undefined, selection: typeof body.selection === 'string' ? body.selection.slice(0, 9000) : undefined, selKind: selKind || undefined, selCss, selTag, fields }) }
  const ack: ChatTurn = { role: 'assistant', content: '{"reply":"Got the page and site context. What would you like to build?","action":"none","sections":[],"seo":null}' }

  const log = (data: Record<string, unknown>) =>
    payload.create({
      collection: 'ai-sessions' as any,
      overrideAccess: true,
      data: { user: user.id, userEmail: (user as any).email, collectionSlug: collection, docId: String(doc.id), prompt: prompt.content.slice(0, 4000), provider: provider.name, model: provider.model, ms: Date.now() - started, ...data },
    })

  try {
    const gen = await generate(provider, system, [ctxTurn, ack, ...turns])
    let out = parseJsonObject(gen.text)
    try { out = await resolveGeneratedImages(out, { payload, providers: cfg.providers, chat: provider, warnings: [] }) } catch (e: any) { return NextResponse.json({ error: `I could not create the image: ${e.message}` }, { status: 502 }) }
    const warnings: string[] = []
    const pathSet = new Set(pages.map((p: any) => p.path))
    const ctx = { mediaIds: new Set<string>(media.map((m: any) => m.id)), links: { has: (p: string) => pathSet.has(p) && p !== path, site: SITE_URL }, warnings }
    const wantsEdit = out.action === 'edit' && (Array.isArray(out.ops) || (selKind === 'template' && (typeof out.domEdit?.value === 'string' || Array.isArray(out.domEdits))) || Array.isArray(out.fieldEdits) || typeof out.elementEdit?.html === 'string')
    const action = wantsEdit ? 'edit' : ['append', 'replace'].includes(out.action) ? out.action : 'none'
    let sections = action === 'none' || action === 'edit' ? [] : normalizeSections(out.sections, ctx)
    const themeOk = (x: any) => x?.blockType === 'html' && selCss && String(x.css || '').includes(selCss)
    if (selKind) {
      // Selection = scope: nothing outside the selected item may change.
      if (selKind === 'template') sections = action === 'append' ? sections.filter(themeOk) : []
      else sections = []
    }
    let elementEdit: { html: string } | null = null
    if (selKind === 'element' && typeof out.elementEdit?.html === 'string') {
      const h = out.elementEdit.html.trim()
      if (h.length > 12000 || /<script|\son\w+\s*=|javascript:/i.test(h)) warnings.push('Skipped the change: unsafe HTML.')
      else if (!new RegExp(`^<${selTag}[\\s>/]`, 'i').test(h)) warnings.push(`Skipped the change: it must be one <${selTag}> element.`)
      else elementEdit = { html: h }
    }
    // A template part (image / text / link drawn by the page design): saved as a page-level override.
    let domEdits: { css: string; attr: string; value: string }[] = []
    if (selKind === 'template') {
      const allowed = new Set<string>([selCss, ...(Array.isArray(sm?.targets) ? (sm.targets as unknown[]).filter((x): x is string => typeof x === 'string').slice(0, 40) : [])])
      const raw: any[] = Array.isArray(out.domEdits) ? out.domEdits : out.domEdit && typeof out.domEdit === 'object' ? [{ ...out.domEdit, css: selCss }] : []
      for (const e of raw.slice(0, 20)) {
        const css = String(e?.css || selCss); const attr = String(e?.attr || ''); const v = typeof e?.value === 'string' ? e.value.trim() : ''
        if (!allowed.has(css)) { warnings.push('Skipped a change outside the item you selected.'); continue }
        if (!['src', 'alt', 'href', 'text'].includes(attr)) warnings.push('Skipped a change: unknown property.')
        else if (v.length > 2000 || /^\s*(javascript|data|vbscript):/i.test(v)) warnings.push('Skipped a change: unsafe value.')
        else if (attr === 'src' && !/^(https?:\/\/|\/)/.test(v)) warnings.push('Skipped a change: an image needs a web address or a media-library file.')
        else domEdits.push({ css, attr, value: v })
      }
    }
    // "edit": validate each op, then apply to the current sections. Untouched sections keep their ids.
    let ops: any[] = []
    const fieldEdits: { path: string; before: string; value: string }[] = []
    let result: any[] | null = null
    if (action === 'edit') {
      const current: any[] = Array.isArray(doc.aiSections) ? doc.aiSections.map((x: any) => ({ ...x })) : []
      const ids = new Set(current.map((x) => String(x.id)))
      for (const fe of (Array.isArray(out.fieldEdits) ? out.fieldEdits : []).slice(0, 30)) {
        const fp = String(fe?.path ?? '')
        if (selKind && !(selKind === 'field' && fp === selPath)) { warnings.push('Skipped a change outside the item you selected.'); continue }; const value = typeof fe?.value === 'string' ? fe.value.trim() : ''
        const known = fields.find((f) => f.path === fp)
        if (!known) { warnings.push(`Skipped a text change: "${fp}" is not an editable field.`); continue }
        if (!value || value.length > 12000 || /<script|\son\w+\s*=|javascript:/i.test(value)) { warnings.push(`Skipped a change to ${fp}: empty or unsafe text.`); continue }
        if (value !== known.value) fieldEdits.push({ path: fp, before: known.value, value })
      }
      for (const raw of (Array.isArray(out.ops) ? out.ops : []).slice(0, 30)) {
        const op = String(raw?.op)
        if (selKind === 'block' && !((op === 'update' || op === 'remove') && String(raw?.id) === selId)) { warnings.push('Skipped a change outside the item you selected.'); continue }
        if ((selKind === 'field' || selKind === 'element') ) { warnings.push('Skipped a change outside the item you selected.'); continue }
        if (selKind === 'template' && !(op === 'add' || op === 'update') ) { warnings.push('Skipped a change outside the item you selected.'); continue }
        if (selKind === 'template' && !themeOk(raw?.section)) { warnings.push('Skipped: for a part of the site theme the assistant may only add CSS targeting the selected element.'); continue }
        if (op === 'remove' || op === 'update') {
          const id = String(raw.id ?? '')
          if (!ids.has(id)) { warnings.push(`Skipped ${op}: no section with id ${id}`); continue }
          if (op === 'remove') { ops.push({ op, id }); continue }
          const [section] = normalizeSections([raw.section], ctx)
          if (section) ops.push({ op, id, section })
        } else if (op === 'add') {
          const after = String(raw.after ?? 'end')
          if (after !== 'start' && after !== 'end' && !ids.has(after)) { warnings.push(`Added at the end: unknown "after" id ${after}`) }
          const [section] = normalizeSections([raw.section], ctx)
          if (section) ops.push({ op, after: after === 'start' || ids.has(after) ? after : 'end', section })
        }
      }
      result = current
      for (const op of ops) {
        if (op.op === 'remove') result = result.filter((x) => String(x.id) !== op.id)
        else if (op.op === 'update') result = result.map((x) => (String(x.id) === op.id ? { ...op.section, id: x.id } : x))
        else {
          const fresh = { ...op.section, id: `n${Math.random().toString(36).slice(2, 10)}` }
          const list: any[] = result
          const at: number = op.after === 'start' ? 0 : op.after === 'end' ? list.length : list.findIndex((x: any) => String(x.id) === op.after) + 1
          result = [...list.slice(0, at), fresh, ...list.slice(at)]
        }
      }
      // Older clients (the form-side assistant) only know "replace".
      if (!body.builder) { fieldEdits.length = 0; sections = result.map(({ id, ...b }) => b); ops = []; result = null }
    }
    let seo: any = null
    if (!selKind && out.seo && typeof out.seo === 'object') {
      seo = {
        title: String(out.seo.title || '').trim().slice(0, 70) || undefined,
        description: String(out.seo.description || '').trim().slice(0, 170) || undefined,
        focusKeyword: String(out.seo.focusKeyword || '').trim().slice(0, 80) || undefined,
      }
      if (!seo.title && !seo.description && !seo.focusKeyword) seo = null
    }
    // New page: the title and URL slug the assistant suggests (slug must be new).
    let page: { title: string; slug: string } | null = null
    if (setup && out.page && typeof out.page === 'object') {
      const title = String(out.page.title || doc.title || '').replace(/<[^>]*>/g, '').trim().slice(0, 120)
      const slug = String(out.page.slug || title).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80)
      if (title && slug) {
        if (pathSet.has(`/${slug}/`) && `/${slug}/` !== path) warnings.push(`The URL /${slug}/ is already used; change the slug after creating the page.`)
        page = { title, slug }
      }
    }
    const reply = String(out.reply || '').slice(0, 1500) || (sections.length ? 'Here is a proposal.' : 'Done.')
    const finalAction = action === 'edit' && !body.builder ? 'replace' : action === 'edit' && !ops.length && !fieldEdits.length && !elementEdit && !domEdits.length ? 'none' : action !== 'none' && !sections.length && action === 'append' ? 'none' : action
    const session: any = await log({
      reply,
      proposal: { action: finalAction, sections, ops, fieldEdits, elementEdit, domEdits, seo, page },
      warnings,
      inputTokens: gen.inputTokens,
      outputTokens: gen.outputTokens,
      costUsd: Number(costUsd(gen.model, gen.inputTokens, gen.outputTokens).toFixed(6)),
      model: gen.model,
    })
    // What the model said, re-sent as history on the next turn (keeps multi-turn edits coherent).
    const history = JSON.stringify({ reply, action: finalAction, sections, ops, fieldEdits, elementEdit, domEdits, seo, page })
    return NextResponse.json({ sessionId: session.id, reply, action: finalAction, sections, ops, fieldEdits, elementEdit, domEdits, result, seo, page, warnings, history })
  } catch (e) {
    const err = e instanceof AiError ? e : new AiError('Something went wrong while generating.', 500)
    await log({ error: err.message }).catch(() => null)
    if (!(e instanceof AiError)) console.error('[ai/chat]', e)
    return NextResponse.json({ error: err.message }, { status: err.status })
  }
}
