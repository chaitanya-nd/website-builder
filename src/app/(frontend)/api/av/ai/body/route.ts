import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { userCan } from '@/access/caps'
import { loadAi } from '@/lib/ai/config'
import { AiError, generate, parseJsonObject } from '@/lib/ai/provider'
import { sanitizeHtml } from '@/lib/ai/sanitize'

export const dynamic = 'force-dynamic'
export const maxDuration = 120

const SYSTEM = `You are the writing assistant inside a website's content editor. You get the article as HTML and an instruction. You answer with JSON only: a list of exact find-and-replace edits, never the whole article.
{ "reply": "one short plain sentence about what you changed, or your answer if it is a question", "edits": [ { "find": "<exact snippet copied from the article HTML>", "replace": "<the new snippet>" } ] }
Rules:
- "find" must be copied character-for-character from the article HTML and be short but unique (for example one whole element such as <h2>Key Takeaways</h2>, or a sentence). Never include the whole article.
- "replace" is the new HTML for that snippet. To delete something, use an empty "replace". To insert something, find the element it should come after and replace it with itself plus the new HTML.
- Several changes (for example "make every heading orange", "translate it") mean several edits, one per element, up to 60.
- If the editor selected a passage (SELECTED TEXT), only change that passage.
- Colours, fonts, sizes and layout are fair requests: use inline style attributes, e.g. <h2 style="color:#f97316">Key Takeaways</h2>.
- Allowed HTML: p, h2-h4, ul/ol/li, a, strong, em, blockquote, img, span, div, table. No scripts, iframes, forms or event handlers. Keep image src and link href unless asked.
- If the request is a question or needs no change, return "edits": [].
- Output the JSON object only, no markdown.`

export async function POST(req: Request) {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: req.headers })
  if (!user) return new NextResponse(null, { status: 401 })
  const cfg = await loadAi(payload)
  let off: string | null = null
  if (!cfg.killSwitchOn) off = 'The AI assistant is switched off in Settings → AI assistant.'
  else if (!(await userCan(payload, user, 'use_ai'))) off = 'Your role is not allowed to use the AI assistant.'
  else if (!cfg.provider) off = 'No AI provider is set up yet.'
  if (off) return NextResponse.json({ error: off }, { status: 403 })
  const body: any = await req.json().catch(() => ({}))
  const html = String(body.html || '').slice(0, 120000)
  const ask = String(body.instruction || '').trim().slice(0, 2000)
  const selected = String(body.selected || '').trim().slice(0, 6000)
  if (!ask) return NextResponse.json({ error: 'Type a request first.' }, { status: 400 })
  const msg = `${selected ? `SELECTED TEXT (change only this):\n${selected}\n\n` : ''}ARTICLE HTML:\n${html}\n\nINSTRUCTION: ${ask}`
  try {
    const gen = await generate(cfg.provider!, SYSTEM, [{ role: 'user', content: msg }])
    const out: any = (() => { try { return parseJsonObject(gen.text) } catch { return null } })()
    if (!out) return NextResponse.json({ reply: 'The AI answered in a format I could not use. Please try again.', html: null, failed: true })
    const reply = String(out.reply || '').replace(/\s+/g, ' ').trim().slice(0, 300)
    const edits: { find: string; replace: string }[] = (Array.isArray(out.edits) ? out.edits : []).filter((e: any) => typeof e?.find === 'string' && e.find.length > 0 && typeof e.replace === 'string').slice(0, 60)
    if (!edits.length) return NextResponse.json({ reply: reply || 'No change.', html: null })
    let h = html, done = 0, missed = 0
    for (const e of edits) {
      const i = h.indexOf(e.find)
      if (i < 0) { missed++; continue }
      h = h.slice(0, i) + sanitizeHtml(e.replace) + h.slice(i + e.find.length)
      done++
    }
    if (!done) return NextResponse.json({ reply: 'I could not find the part to change. Select the text first and try again.', html: null, failed: true })
    return NextResponse.json({ reply: `${reply || 'Done.'}${missed ? ` (${missed} of ${edits.length} changes could not be placed.)` : ''}`, html: h })
  } catch (e: any) {
    return NextResponse.json({ error: e instanceof AiError ? e.message : 'The AI request failed.' }, { status: e instanceof AiError ? e.status : 500 })
  }
}
