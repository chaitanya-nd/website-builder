import type { Payload } from 'payload'
import { decryptKey, providerProblem, PROVIDER_KINDS, type ProviderConfig } from './providers'
import sharp from 'sharp'
import { generate } from './provider'

/** Creates a new picture for the page builder's AI and stores it in the media library.
 *  Uses a real image model when an OpenAI or Gemini provider is set up (Settings → AI assistant); otherwise the chat model
 *  draws an SVG illustration, so it works with every provider. */

export type Ratio = 'landscape' | 'portrait' | 'square'
const DIM: Record<Ratio, [number, number]> = { landscape: [1600, 900], portrait: [900, 1200], square: [1024, 1024] }

const cleanSvg = (raw0: string) => {
  let raw = raw0
  // some models wrap the answer in JSON or escape quotes — unwrap that first
  try { const j = JSON.parse(raw.trim().replace(/^```(?:json)?|```$/g, '')); const v = typeof j === 'string' ? j : Object.values(j || {}).find((x) => typeof x === 'string' && /<svg/i.test(x)); if (typeof v === 'string') raw = v } catch { /* plain text */ }
  if (!/<svg/i.test(raw) && /<svg/i.test(raw.replace(/\\"/g, '"'))) raw = raw.replace(/\\"/g, '"').replace(/\\n/g, '\n')
  let m = raw.match(/<svg[\s\S]*<\/svg>/i)
  // an answer cut off by the length limit: keep what was drawn and close it
  if (!m) { const i = raw.search(/<svg/i); if (i < 0) return null; const body = raw.slice(i).replace(/<[^>]*$/, ''); m = [body + '</svg>'] as any }
  return m![0]
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*')/gi, '')
    .replace(/(xlink:)?href\s*=\s*("(?!#)[^"]*"|'(?!#)[^']*')/gi, '')
}

async function viaOpenAI(p: ProviderConfig, prompt: string, ratio: Ratio): Promise<Buffer> {
  const base = (p.baseUrl || PROVIDER_KINDS.openai.defaultBaseUrl).replace(/\/$/, '')
  const size = ratio === 'landscape' ? '1536x1024' : ratio === 'portrait' ? '1024x1536' : '1024x1024'
  const r = await fetch(`${base}/images/generations`, { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${decryptKey(p)}` }, body: JSON.stringify({ model: 'gpt-image-1', prompt, size, n: 1 }), signal: AbortSignal.timeout(120_000) })
  const j: any = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(j?.error?.message || `The image service said ${r.status}.`)
  const b64 = j?.data?.[0]?.b64_json
  if (!b64) throw new Error('The image service returned no picture.')
  return Buffer.from(b64, 'base64')
}

async function viaGemini(p: ProviderConfig, prompt: string): Promise<Buffer> {
  const base = (p.baseUrl || PROVIDER_KINDS.gemini.defaultBaseUrl).replace(/\/$/, '')
  const r = await fetch(`${base}/models/gemini-2.5-flash-image:generateContent`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': decryptKey(p) }, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }), signal: AbortSignal.timeout(120_000) })
  const j: any = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(j?.error?.message || `The image service said ${r.status}.`)
  const part = (j?.candidates?.[0]?.content?.parts || []).find((x: any) => x.inlineData?.data)
  if (!part) throw new Error('The image service returned no picture.')
  return Buffer.from(part.inlineData.data, 'base64')
}

async function viaSvg(p: ProviderConfig, prompt: string, ratio: Ratio): Promise<Buffer> {
  const [w, h] = DIM[ratio]
  for (let attempt = 0; attempt < 3; attempt++) {
    const g = await generate(p, 'You are an illustrator. Reply with a JSON object of exactly this shape and nothing else: {"svg": "<svg …>…</svg>"}. Use single quotes for every SVG attribute so the JSON stays valid, and no line breaks inside the string.', [{
      role: 'user',
      content: `Draw a polished, modern illustration for a website: ${prompt}\n\nRules: viewBox="0 0 ${w} ${h}" with width/height omitted; keep it compact (under 4 KB): a few gradients, soft shapes, one clear subject centred with breathing room; no text unless the picture needs it; no external files, fonts, scripts or <image> tags.`,
    }])
    const svg = cleanSvg(g.text)
    if (!svg) continue
    const buf = Buffer.from(svg, 'utf8')
    // the media library reads the picture's size on upload — a drawing it can't read would fail there, so check it first
    try { await sharp(buf).metadata(); await sharp(buf).resize(64).png().toBuffer(); return buf } catch { /* draw again */ }
  }
  throw new Error('The assistant could not draw that picture. Try describing it differently.')
}

export async function createImage(payload: Payload, providers: ProviderConfig[], chat: ProviderConfig, prompt: string, ratio: Ratio, alt: string, userId?: string | number) {
  const usable = providers.filter((p) => !providerProblem(p))
  const oa = usable.find((p) => p.kind === 'openai'), gm = usable.find((p) => p.kind === 'gemini')
  let data: Buffer, mime: string, ext: string
  try {
    if (oa) { data = await viaOpenAI(oa, prompt, ratio); mime = 'image/png'; ext = 'png' }
    else if (gm) { data = await viaGemini(gm, prompt); mime = 'image/png'; ext = 'png' }
    else throw new Error('no-image-model')
  } catch (e: any) {
    if (e.message !== 'no-image-model' && !oa && !gm) throw e
    data = await viaSvg(chat, prompt, ratio); mime = 'image/svg+xml'; ext = 'svg'
  }
  const slug = prompt.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'ai-image'
  const doc: any = await payload.create({
    collection: 'media' as any,
    data: { alt: alt.slice(0, 200) || prompt.slice(0, 120) } as any,
    file: { data, mimetype: mime, name: `ai-${slug}-${Date.now().toString(36)}.${ext}`, size: data.length },
    overrideAccess: true,
    ...(userId ? { user: undefined } : {}),
  })
  return { id: doc.id, url: doc.url as string }
}

/** Replaces every gen://<description>[?r=landscape|portrait|square] in the model's answer with a real, newly created media file. */
export async function resolveGeneratedImages(out: any, ctx: { payload: Payload; providers: ProviderConfig[]; chat: ProviderConfig; warnings: string[] }) {
  const found = new Map<string, Promise<string>>()
  const re = /gen:\/\/([^\s"'<>)]+)/g
  const walk = (v: any): any => {
    if (typeof v === 'string') return v.replace(re, (m) => {
      if (!found.has(m)) {
        if (found.size >= 4) { ctx.warnings.push('Only the first 4 new images are created per request.'); return m }
        const [d, q] = m.slice(6).split('?r=')
        const desc = decodeURIComponent(d!.replace(/\+/g, ' '))
        const ratio = (['landscape', 'portrait', 'square'].includes(q || '') ? q : 'landscape') as Ratio
        found.set(m, createImage(ctx.payload, ctx.providers, ctx.chat, desc, ratio, desc).then((r) => r.url))
      }
      return m
    })
    if (Array.isArray(v)) return v.map(walk)
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]))
    return v
  }
  walk(out)
  if (!found.size) return out
  const urls = new Map<string, string>()
  await Promise.all([...found].map(async ([k, p]) => urls.set(k, await p)))
  const swap = (v: any): any => {
    if (typeof v === 'string') return v.replace(re, (m) => urls.get(m) ?? m)
    if (Array.isArray(v)) return v.map(swap)
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, swap(x)]))
    return v
  }
  return swap(out)
}
