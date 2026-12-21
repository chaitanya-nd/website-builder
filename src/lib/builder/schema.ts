import type { Field } from 'payload'
import { pageBlocks } from '@/blocks/config'
import defs from '@/acf/definitions.json'
import { san } from '@/acf/build'

/** A JSON-friendly description of a block's fields, for the visual builder's form (the browser can't import Payload configs). */
export type FieldDesc = {
  name: string
  type: 'date' | 'text' | 'textarea' | 'code' | 'select' | 'number' | 'checkbox' | 'link' | 'upload' | 'array' | 'group' | 'relationship' | 'richText'
  label: string
  required?: boolean
  options?: string[]
  fields?: FieldDesc[]
  maxRows?: number
  language?: string
  help?: string
  defaultValue?: unknown
  relationTo?: string
  hasMany?: boolean
  templates?: string[]
  optionLabels?: Record<string, string>
}
export type BlockDesc = { slug: string; label: string; fields: FieldDesc[] }

const flat = (fields: Field[]): Field[] =>
  fields.flatMap((f: any) => (f.type === 'row' || f.type === 'collapsible' ? flat(f.fields) : f.type === 'tabs' ? f.tabs.flatMap((t: any) => flat(t.fields)) : [f]))
const isLink = (f: any) => f.type === 'group' && flat(f.fields).some((x: any) => x.name === 'reference')
const label = (f: any) => (typeof f.label === 'string' ? f.label : String(f.name).replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase()))
const opts = (f: any): string[] => (f.options || []).map((o: any) => (typeof o === 'string' ? o : o.value))

function describe(fields: Field[]): FieldDesc[] {
  const out: FieldDesc[] = []
  for (const f of flat(fields) as any[]) {
    if (!f.name || f.type === 'ui') continue
    const base = { name: f.name, label: label(f), required: !!f.required, help: typeof f.admin?.description === 'string' ? f.admin.description : undefined, defaultValue: f.defaultValue }
    if (isLink(f)) out.push({ ...base, type: 'link' })
    else if (f.type === 'array') out.push({ ...base, type: 'array', maxRows: f.maxRows, fields: describe(f.fields) })
    else if (f.type === 'group') out.push({ ...base, type: 'group', fields: describe(f.fields) })
    else if (f.type === 'select' || f.type === 'radio') out.push({ ...base, type: 'select', hasMany: !!f.hasMany, options: opts(f), optionLabels: Object.fromEntries((f.options || []).filter((o: any) => typeof o !== 'string').map((o: any) => [o.value, typeof o.label === 'string' ? o.label : o.value])) })
    else if (f.type === 'upload') out.push({ ...base, type: 'upload' })
    else if (f.type === 'relationship' && typeof f.relationTo === 'string') out.push({ ...base, type: 'relationship', relationTo: f.relationTo, hasMany: !!f.hasMany })
    else if (f.type === 'date') out.push({ ...base, type: 'date' })
    else if (f.type === 'richText') out.push({ ...base, type: 'richText' })
    else if (f.type === 'code') out.push({ ...base, type: 'code', language: f.admin?.language })
    else if (['text', 'textarea', 'number', 'checkbox', 'email'].includes(f.type)) out.push({ ...base, type: f.type })
  }
  return out
}

export function blockSchema(): BlockDesc[] {
  return pageBlocks.map((b) => ({
    slug: b.slug,
    label: typeof b.labels?.singular === 'string' ? b.labels.singular : b.slug,
    fields: describe(b.fields),
  }))
}

const SKIP = new Set(['title', 'slug', 'contentHtml', 'content', 'layout', 'aiSections', 'domEdits', 'meta', 'publishedAt', 'modifiedAt', 'seoScore', 'internalLinks', 'externalLinks', 'incomingLinks', 'links', 'legacyFields', 'legacyTemplate', 'deletedAt', '_status', 'primaryCategory', 'breadcrumbs'])
const KEEP_HIDDEN = new Set(['visibility', 'postPassword', 'sticky'])
const hiddenField = (f: any) => f.admin?.hidden === true || (typeof f.admin?.components?.Field === 'string' && f.admin.components.Field.includes('wp/Hidden'))

/** Document-level fields (template, order, categories, featured image, excerpt…) for the builder's page-settings panel. */
export function docFields(fields: Field[]): FieldDesc[] {
  const keep = (flat(fields) as any[]).filter((f) => f.name && !SKIP.has(f.name) && f.type !== 'ui' && !f.virtual && (!hiddenField(f) || KEEP_HIDDEN.has(f.name)))
  const out = describe(keep)
  // ACF groups only show for the page templates they belong to (like ACF location rules).
  const acf = out.find((f) => f.name === 'acf')
  if (acf?.fields) {
    const tpl = new Map<string, string[]>()
    for (const g of (defs as any).groups) for (const f of g.fields) if (f.templates) tpl.set(san(f.name), f.templates)
    acf.fields = acf.fields.map((f) => ({ ...f, templates: tpl.get(f.name) }))
  }
  return out
}

const ALL_SKIP = new Set(['totpEnabled', 'totpSecret', 'totpPending', 'totpBackupCodes', 'verifyToken', 'passwordResetToken', 'id', 'createdAt', 'updatedAt', 'deletedAt', '_status', 'breadcrumbs', 'sizes', 'focalX', 'focalY', 'thumbnailURL', 'filename', 'mimeType', 'filesize', 'width', 'height', 'url', 'hash', 'salt', 'loginAttempts', 'lockUntil', 'resetPasswordToken', 'resetPasswordExpiration', 'sessions', 'enableAPIKey', 'apiKey', 'apiKeyIndex'])
/** Every editable field of a collection or global, for the generic admin forms. */
export function allFields(fields: Field[]): FieldDesc[] {
  const keep = (flat(fields) as any[]).filter((f) => f.name && !ALL_SKIP.has(f.name) && f.type !== 'ui' && !f.virtual && !hiddenField(f) && f.admin?.disabled !== true)
  return describe(keep)
}
