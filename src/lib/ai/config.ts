import type { Payload } from 'payload'
import { encryptKey, PROVIDER_KINDS, providerProblem, type ProviderConfig, type ProviderKind } from './providers'

/** USD per 1M tokens (input, output) — used for the budget cap and the usage log. Unknown models count as 0. */
const PRICES: Record<string, [number, number]> = {
  'claude-opus-5-5': [4, 20],
  'claude-sonnet-5-5': [2, 10],
  'claude-haiku-5-5': [0.1, 0.5],
  'muse-ember-1.1': [0.07, 0.35],
}

/** AI settings, read from Settings → AI assistant (database). Nothing comes from the environment. */
export async function loadAi(payload: Payload) {
  const s: any = await payload.findGlobal({ slug: 'ai-settings' as any, depth: 0, overrideAccess: true }).catch(() => ({}))
  let providers: ProviderConfig[] = Array.isArray(s?.providers) ? s.providers : []
  // Platform-provided AI (plan credits): used only while the client has not set up a provider of their own.
  const pk = process.env.AI_PLATFORM_KIND as ProviderKind | undefined
  if (!providers.length && pk && PROVIDER_KINDS[pk]) {
    providers = [{ id: 'platform', kind: pk, name: 'Platform AI', enabled: true, model: process.env.AI_PLATFORM_MODEL || PROVIDER_KINDS[pk].defaultModel, baseUrl: process.env.AI_PLATFORM_BASE_URL || PROVIDER_KINDS[pk].defaultBaseUrl, ...(process.env.AI_PLATFORM_KEY ? { keyEnc: encryptKey(process.env.AI_PLATFORM_KEY) } : {}) }]
  }
  const usable = providers.filter((p) => !providerProblem(p))
  const provider = usable.find((p) => p.id === s?.defaultProvider) ?? usable[0] ?? null
  const firstProblem = providers.length ? providers.map(providerProblem).find(Boolean) ?? null : null
  return {
    settings: s,
    killSwitchOn: s?.enabled !== false,
    providers,
    provider,
    problem: provider ? null : providers.length ? firstProblem : 'No AI provider is set up yet.',
    ratePerHour: Math.max(1, Number(s?.hourlyLimit) || 30),
    monthlyBudgetUsd: Number(s?.monthlyBudgetUsd) || 0, // 0 = no cap
  }
}

export function costUsd(model: string, inputTokens: number, outputTokens: number): number {
  const p = PRICES[model]
  if (!p) return 0
  return (inputTokens * p[0] + outputTokens * p[1]) / 1_000_000
}
