import { APIError, type CollectionBeforeChangeHook, type Config, type Payload } from 'payload'
import { SUPPORT_EMAIL, tenant } from '@/lib/tenant'

/** Plan limits (pages, team seats, storage). Only active on sites run by the platform; otherwise nothing is limited. */
const fail = (m: string) => new APIError(m + ' Ask your account manager to upgrade your plan.', 402)

const countContent = async (p: Payload) => (await Promise.all(['pages', 'posts'].map((c) => p.count({ collection: c as any, overrideAccess: true })))).reduce((n, r) => n + r.totalDocs, 0)
const countStaff = async (p: Payload) => (await p.count({ collection: 'users', overrideAccess: true, where: { and: [{ role: { not_equals: 'subscriber' } }, { email: { not_equals: SUPPORT_EMAIL } }] } })).totalDocs

let mediaCache: { at: number; bytes: number } | null = null
export async function mediaBytes(p: Payload, fresh = false) {
  if (!fresh && mediaCache && Date.now() - mediaCache.at < 30_000) return mediaCache.bytes
  const r = await p.find({ collection: 'media', pagination: false, depth: 0, overrideAccess: true, select: { filesize: true } as any })
  const bytes = (r.docs as any[]).reduce((n, d) => n + (Number(d.filesize) || 0), 0)
  mediaCache = { at: Date.now(), bytes }
  return bytes
}

const content: CollectionBeforeChangeHook = async ({ operation, req }) => {
  const max = tenant.limits.pages
  if (operation !== 'create' || max == null) return
  if ((await countContent(req.payload)) >= max) throw fail(`Your plan includes up to ${max} pages and posts.`)
}
const seats: CollectionBeforeChangeHook = async ({ operation, req, data }) => {
  const max = tenant.limits.seats
  if (operation !== 'create' || max == null || data?.role === 'subscriber') return
  if ((await countStaff(req.payload)) >= max) throw fail(`Your plan includes ${max} team members.`)
}
const storage: CollectionBeforeChangeHook = async ({ operation, req }) => {
  const gb = tenant.limits.storageGb
  if (operation !== 'create' || gb == null) return
  if ((await mediaBytes(req.payload)) + Number(req.file?.size || 0) > gb * 1024 ** 3) throw fail(`Your plan includes ${gb} GB of media storage.`)
}

export const planLimitsPlugin = (config: Config): Config => {
  if (!tenant.managed) return config
  const add = (slug: string, hook: CollectionBeforeChangeHook) => {
    const c: any = config.collections?.find((x) => x.slug === slug); if (!c) return
    c.hooks = { ...c.hooks, beforeChange: [...(c.hooks?.beforeChange ?? []), hook] }
  }
  add('pages', content); add('posts', content); add('users', seats); add('media', storage)
  return config
}
