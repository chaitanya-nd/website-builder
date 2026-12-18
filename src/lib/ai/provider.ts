import Anthropic from '@anthropic-ai/sdk'
import { decryptKey, type ProviderConfig } from './providers'

export type ChatTurn = { role: 'user' | 'assistant'; content: string }
export type Generation = { text: string; inputTokens: number; outputTokens: number; model: string }

export class AiError extends Error {
  constructor(message: string, public status = 502) {
    super(message)
  }
}

const TIMEOUT_MS = 120_000
const FALLBACK_MODELS = new Set(['claude-opus-5-5', 'claude-opus-5', 'claude-sonnet-5-5', 'claude-fable-5-2', 'claude-fable-5-1'])
const EFFORT_MODELS = new Set([...FALLBACK_MODELS, 'claude-haiku-5-5', 'claude-sonnet-5', 'claude-opus-4-8', 'claude-opus-4-7', 'claude-opus-4-6'])

/** One request to the chosen provider. `system` is stable text, `turns` is the chat; the model answers with one JSON object. */
export async function generate(p: ProviderConfig, system: string, turns: ChatTurn[]): Promise<Generation> {
  if (p.kind === 'anthropic') return claude(p, system, turns)
  if (p.kind === 'gemini') return gemini(p, system, turns)
  if (p.kind === 'ollama') return ollama(p, system, turns)
  return openaiStyle(p, system, turns) // openai, meta, openai_compatible
}

async function claude(p: ProviderConfig, system: string, turns: ChatTurn[]): Promise<Generation> {
  const client = new Anthropic({ apiKey: decryptKey(p), timeout: TIMEOUT_MS, maxRetries: 2 })
  try {
    const res = await client.beta.messages.create({
      model: p.model,
      max_tokens: 16000,
      system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }],
      messages: turns.map((t) => ({ role: t.role, content: t.content })),
      ...(EFFORT_MODELS.has(p.model) && { output_config: { effort: 'medium' as const } }),
      ...(FALLBACK_MODELS.has(p.model) && { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' as const }),
    })
    if (res.stop_reason === 'refusal') throw new AiError('The model declined this request. Try rephrasing it.', 422)
    if (res.stop_reason === 'max_tokens') throw new AiError('The answer was too long. Ask for fewer sections at a time.', 422)
    const u = res.usage
    return {
      text: res.content.map((b) => (b.type === 'text' ? b.text : '')).join(''),
      inputTokens: (u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0),
      outputTokens: u.output_tokens || 0,
      model: res.model || p.model,
    }
  } catch (e) {
    if (e instanceof AiError) throw e
    if (e instanceof Anthropic.AuthenticationError) throw new AiError(`${p.name}: the API key was rejected.`, 503)
    if (e instanceof Anthropic.RateLimitError) throw new AiError(`${p.name}: rate limited. Try again in a minute.`, 429)
    if (e instanceof Anthropic.NotFoundError) throw new AiError(`${p.name}: model "${p.model}" was not found.`, 503)
    if (e instanceof Anthropic.APIError) throw new AiError(`${p.name}: ${e.message}`, 502)
    throw new AiError(`${p.name}: could not reach the provider.`, 502)
  }
}

async function http(url: string, init: RequestInit, p: ProviderConfig) {
  let res: Response
  try {
    res = await fetch(url, { ...init, signal: AbortSignal.timeout(TIMEOUT_MS) })
  } catch (e: any) {
    throw new AiError(`${p.name}: could not connect (${e?.name === 'TimeoutError' ? 'timed out' : e?.message ?? e}).`, 502)
  }
  const text = await res.text()
  if (!res.ok) {
    let msg = text.slice(0, 300)
    try { const j = JSON.parse(text); msg = j.error?.message ?? j.error ?? j.message ?? msg } catch { /* not JSON */ }
    throw new AiError(`${p.name} returned ${res.status}: ${typeof msg === 'string' ? msg : JSON.stringify(msg)}`, res.status === 429 ? 429 : 502)
  }
  try { return JSON.parse(text) } catch { throw new AiError(`${p.name} returned an invalid response.`, 502) }
}

async function gemini(p: ProviderConfig, system: string, turns: ChatTurn[]): Promise<Generation> {
  const j = await http(`${p.baseUrl}/models/${encodeURIComponent(p.model)}:generateContent`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-goog-api-key': decryptKey(p) },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: turns.map((t) => ({ role: t.role === 'assistant' ? 'model' : 'user', parts: [{ text: t.content }] })),
      generationConfig: { responseMimeType: 'application/json', maxOutputTokens: 16000 },
    }),
  }, p)
  const cand = j.candidates?.[0]
  if (!cand || cand.finishReason === 'SAFETY') throw new AiError('The model declined this request. Try rephrasing it.', 422)
  if (cand.finishReason === 'MAX_TOKENS') throw new AiError('The answer was too long. Ask for fewer sections at a time.', 422)
  return {
    text: (cand.content?.parts ?? []).map((x: any) => x.text ?? '').join(''),
    inputTokens: j.usageMetadata?.promptTokenCount || 0,
    outputTokens: j.usageMetadata?.candidatesTokenCount || 0,
    model: p.model,
  }
}

async function ollama(p: ProviderConfig, system: string, turns: ChatTurn[]): Promise<Generation> {
  const j = await http(`${p.baseUrl}/api/chat`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ model: p.model, stream: false, format: 'json', messages: [{ role: 'system', content: system }, ...turns] }),
  }, p)
  return { text: j.message?.content ?? '', inputTokens: j.prompt_eval_count || 0, outputTokens: j.eval_count || 0, model: p.model }
}

async function openaiStyle(p: ProviderConfig, system: string, turns: ChatTurn[]): Promise<Generation> {
  const key = decryptKey(p)
  const j = await http(`${p.baseUrl}/chat/completions`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...(key && { authorization: `Bearer ${key}` }) },
    body: JSON.stringify({ model: p.model, response_format: { type: 'json_object' }, messages: [{ role: 'system', content: system }, ...turns] }),
  }, p)
  return { text: j.choices?.[0]?.message?.content ?? '', inputTokens: j.usage?.prompt_tokens || 0, outputTokens: j.usage?.completion_tokens || 0, model: p.model }
}

/** Pull the first JSON object out of a model answer (tolerates ```json fences and stray prose). */
export function parseJsonObject(text: string): any {
  const t = text.trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '')
  try {
    return JSON.parse(t)
  } catch {
    const a = t.indexOf('{')
    const b = t.lastIndexOf('}')
    if (a >= 0 && b > a) {
      try { return JSON.parse(t.slice(a, b + 1)) } catch { /* fall through */ }
    }
  }
  throw new AiError('The model did not return a usable answer. Try again.', 502)
}
