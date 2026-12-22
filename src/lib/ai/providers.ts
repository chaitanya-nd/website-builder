import { createCipheriv, createDecipheriv, createHash, randomBytes, randomUUID } from 'node:crypto'

/** AI providers, configured in Settings → AI assistant (stored in the database, API keys encrypted). Ported from the RWP builder. */
export type ProviderKind = 'anthropic' | 'meta' | 'openai' | 'gemini' | 'ollama' | 'openai_compatible'

export const PROVIDER_KINDS: Record<ProviderKind, { label: string; needsKey: boolean; needsBaseUrl: boolean; defaultModel: string; defaultBaseUrl: string; models: string[]; help: string }> = {
  anthropic: {
    label: 'Anthropic Claude', needsKey: true, needsBaseUrl: false, defaultModel: 'claude-opus-5-5', defaultBaseUrl: '',
    models: ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5', 'claude-fable-5-2'],
    help: 'API key from console.anthropic.com → API keys. Claude Opus 5.5 is the recommended default.',
  },
  meta: {
    label: 'Meta Muse (Meta Model API)', needsKey: true, needsBaseUrl: false, defaultModel: 'muse-ember-1.1', defaultBaseUrl: 'https://api.meta.ai/v1',
    models: ['muse-ember-1.1', 'muse-ember-1.0'], help: 'API key from dev.meta.ai. Muse Ember is Meta’s fast, low-cost model.',
  },
  openai: { label: 'OpenAI', needsKey: true, needsBaseUrl: false, defaultModel: '', defaultBaseUrl: 'https://api.openai.com/v1', models: [], help: 'API key from platform.openai.com. Enter the model name you want to use.' },
  gemini: { label: 'Google Gemini', needsKey: true, needsBaseUrl: false, defaultModel: 'gemini-2.5-flash', defaultBaseUrl: 'https://generativelanguage.googleapis.com/v1beta', models: ['gemini-2.5-flash', 'gemini-2.5-pro'], help: 'API key from Google AI Studio (has a free tier).' },
  ollama: { label: 'Ollama (local)', needsKey: false, needsBaseUrl: true, defaultModel: '', defaultBaseUrl: 'http://localhost:11434', models: [], help: 'Runs models on your own machine, free. Install Ollama, run `ollama pull <model>`, then enter that model name.' },
  openai_compatible: { label: 'OpenAI-compatible (OpenRouter, Groq, LM Studio…)', needsKey: false, needsBaseUrl: true, defaultModel: '', defaultBaseUrl: '', models: [], help: 'Any service with an OpenAI-style /chat/completions endpoint. Enter its base URL (ending in /v1), key and model.' },
}

export type ProviderConfig = {
  id: string
  kind: ProviderKind
  name: string
  model: string
  baseUrl: string
  enabled: boolean
  /** AES-256-GCM encrypted API key (iv.tag.data, base64). */
  keyEnc?: string
  keyHint?: string
}

export class ConfigError extends Error {
  constructor(message: string, public status = 400) {
    super(message)
  }
}

// ---- key encryption: key derived from PAYLOAD_SECRET (changing the secret means keys must be re-entered) ----
const secret = () => {
  const s = process.env.PAYLOAD_SECRET
  if (!s) throw new ConfigError('PAYLOAD_SECRET is not set; cannot protect API keys.', 500)
  return createHash('sha256').update(`ai-provider-keys:${s}`).digest()
}
export function encryptKey(plain: string) { return encrypt(plain) }
function encrypt(plain: string) {
  const iv = randomBytes(12)
  const c = createCipheriv('aes-256-gcm', secret(), iv)
  const data = Buffer.concat([c.update(plain, 'utf8'), c.final()])
  return [iv, c.getAuthTag(), data].map((b) => b.toString('base64')).join('.')
}
export function decryptKey(p: ProviderConfig): string {
  if (!p.keyEnc) return ''
  try {
    const [iv, tag, data] = p.keyEnc.split('.').map((s) => Buffer.from(s, 'base64')) as [Buffer, Buffer, Buffer]
    const d = createDecipheriv('aes-256-gcm', secret(), iv)
    d.setAuthTag(tag)
    return Buffer.concat([d.update(data), d.final()]).toString('utf8')
  } catch {
    throw new ConfigError(`The saved API key for “${p.name}” can't be read (was PAYLOAD_SECRET changed?). Enter it again in Settings → AI assistant.`)
  }
}

const str = (v: unknown, max: number) => String(v ?? '').trim().slice(0, max)

/** Block cloud-metadata / link-local targets. Local addresses (Ollama, LM Studio) stay allowed; only admins can set URLs. */
export function checkBaseUrl(url: string, name: string) {
  let u: URL
  try { u = new URL(url) } catch { throw new ConfigError(`${name}: base URL is not a valid URL.`) }
  if (!/^https?:$/.test(u.protocol)) throw new ConfigError(`${name}: base URL must start with http:// or https://`)
  if (u.username || u.password) throw new ConfigError(`${name}: don't put credentials in the base URL.`)
  if (/^(169\.254\.|fe80:|\[fe80)/i.test(u.hostname) || u.hostname === 'metadata.google.internal') throw new ConfigError(`${name}: that address is not allowed.`)
}

export type StoredProviders = ProviderConfig[]

/** Validate providers from the browser. An empty apiKey keeps the saved key; null removes it. */
export function mergeProviders(current: StoredProviders, input: unknown): StoredProviders {
  const byId = new Map(current.map((p) => [p.id, p]))
  const list: any[] = Array.isArray(input) ? input.slice(0, 20) : []
  return list.map((p) => {
    const kind = (Object.keys(PROVIDER_KINDS) as ProviderKind[]).includes(p?.kind) ? (p.kind as ProviderKind) : null
    if (!kind) throw new ConfigError(`Unknown provider type "${p?.kind}".`)
    const k = PROVIDER_KINDS[kind]
    const prev = byId.get(String(p.id))
    const out: ProviderConfig = {
      id: prev?.id ?? randomUUID(),
      kind,
      name: str(p.name, 60) || k.label,
      model: str(p.model, 100) || k.defaultModel,
      baseUrl: str(p.baseUrl, 300).replace(/\/+$/, '') || k.defaultBaseUrl,
      enabled: p.enabled !== false,
      keyEnc: prev?.kind === kind ? prev.keyEnc : undefined,
      keyHint: prev?.kind === kind ? prev.keyHint : undefined,
    }
    if (out.baseUrl) checkBaseUrl(out.baseUrl, out.name)
    if (typeof p.apiKey === 'string' && p.apiKey.trim()) {
      const key = p.apiKey.trim().slice(0, 500)
      out.keyEnc = encrypt(key)
      out.keyHint = `…${key.slice(-4)}`
    } else if (p.apiKey === null) {
      out.keyEnc = undefined
      out.keyHint = undefined
    }
    return out
  })
}

/** Safe-to-send version: the encrypted key never leaves the server. */
export const publicProviders = (list: StoredProviders) => list.map(({ keyEnc, ...p }) => ({ ...p, hasKey: Boolean(keyEnc) }))

/** Is this provider configured well enough to call? Returns a problem, or null. */
export function providerProblem(p: ProviderConfig): string | null {
  const k = PROVIDER_KINDS[p.kind]
  if (!p.enabled) return `${p.name} is turned off.`
  if (k.needsKey && !p.keyEnc) return `${p.name} has no API key.`
  if (k.needsBaseUrl && !p.baseUrl) return `${p.name} needs a base URL.`
  if (!p.model) return `${p.name} needs a model name.`
  return null
}
