import { deriveSecret } from './tenantSecret'

const num = (v?: string) => { if (v == null || v === '') return null; const n = Number(v); return Number.isFinite(n) && n >= 0 ? n : null }

/** What the platform told this site about itself (empty when the site is not run by the platform → no limits). */
export const tenant = {
  managed: Boolean(process.env.TENANT_ID),
  id: process.env.TENANT_ID || null,
  slug: process.env.TENANT_SLUG || null,
  name: process.env.TENANT_NAME || null,
  plan: process.env.TENANT_PLAN || null,
  ownerEmail: (process.env.TENANT_OWNER_EMAIL || '').toLowerCase() || null,
  limits: {
    pages: num(process.env.TENANT_MAX_PAGES),
    seats: num(process.env.TENANT_MAX_SEATS),
    aiCredits: num(process.env.TENANT_AI_CREDITS),
    storageGb: num(process.env.TENANT_STORAGE_GB),
    customDomain: process.env.TENANT_CUSTOM_DOMAIN !== 'false',
  },
}
export const siteSecret = (purpose: 'usage' | 'support' | 'ops') => deriveSecret(process.env.PAYLOAD_SECRET || '', purpose)
export const isTenantOwner = (email?: string | null) => Boolean(tenant.ownerEmail && email && email.toLowerCase() === tenant.ownerEmail)

/** The account the platform's support sessions use; it never counts as a team seat. */
export const SUPPORT_EMAIL = 'platform-support@support.invalid'
