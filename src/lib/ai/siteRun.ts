import type { Payload } from 'payload'
import { tenant } from '@/lib/tenant'
import { AiError } from './provider'
import { applySite, proposeSite, type Brief } from './site'

/** Plan check shared by every entry point: AI requests this month vs. the plan. */
export async function aiCreditsLeft(payload: Payload): Promise<string | null> {
  if (tenant.limits.aiCredits == null) return null
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0)
  const used = await payload.count({ collection: 'ai-sessions' as any, overrideAccess: true, where: { createdAt: { greater_than_equal: start.toISOString() } } })
  return used.totalDocs >= tenant.limits.aiCredits ? `Your plan's ${tenant.limits.aiCredits} AI requests for this month are used up.` : null
}

export const cleanBrief = (b: any): Brief | null => {
  const business = typeof b?.business === 'string' ? b.business.trim() : ''
  if (business.length < 10) return null
  const s = (v: unknown, n: number) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, n) : undefined)
  return { business: business.slice(0, 1500), audience: s(b.audience, 400), goal: s(b.goal, 300), tone: s(b.tone, 120), language: s(b.language, 40), pages: Array.isArray(b.pages) ? b.pages.filter((x: unknown) => typeof x === 'string').slice(0, 8) : undefined }
}

/** Propose, log to ai-sessions (so it counts toward credits and the audit trail). */
export async function proposeLogged(payload: Payload, brief: Brief, who: { id?: number | string; email: string }) {
  const credit = await aiCreditsLeft(payload); if (credit) throw new AiError(credit, 402)
  const started = Date.now()
  try {
    const { proposal, usage } = await proposeSite(payload, brief)
    await payload.create({ collection: 'ai-sessions' as any, overrideAccess: true, data: { ...(who.id ? { user: who.id } : {}), userEmail: who.email, collectionSlug: 'site', docId: 'site-builder', prompt: brief.business.slice(0, 4000), reply: proposal.reply, proposal: { pages: proposal.pages.map((p) => p.slug) }, warnings: proposal.warnings, provider: usage.provider, model: usage.model, ms: Date.now() - started, inputTokens: usage.inputTokens, outputTokens: usage.outputTokens, costUsd: usage.costUsd } })
    return proposal
  } catch (e: any) {
    await payload.create({ collection: 'ai-sessions' as any, overrideAccess: true, data: { ...(who.id ? { user: who.id } : {}), userEmail: who.email, collectionSlug: 'site', docId: 'site-builder', prompt: brief.business.slice(0, 4000), error: String(e?.message || e).slice(0, 300), ms: Date.now() - started } }).catch(() => null)
    throw e
  }
}
export { applySite }
