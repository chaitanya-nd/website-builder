/**
 * Fill the Media Library from the images already on disk in public/wp-content/uploads.
 * No files are copied: each record points at its /wp-content/uploads/… path (the resized "-300x200" copies are skipped).
 *
 *   pnpm import:local-media     (safe to re-run: skips files already imported)
 */
import fs from 'node:fs'
import path from 'node:path'
import config from '@payload-config'
import { getPayload } from 'payload'

const ROOT = path.join(process.cwd(), 'public/wp-content/uploads')
const MIME: Record<string, string> = { '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.gif': 'image/gif', '.svg': 'image/svg+xml' }
const files: string[] = []
const walk = (d: string) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (MIME[path.extname(e.name).toLowerCase()] && !/-\d+x\d+\.[a-z]+$/i.test(e.name)) files.push(p) } }
walk(ROOT)

const payload = await getPayload({ config })
const have = new Set<string>()
const names = new Set<string>()
for (let page = 1; ; page++) {
  const r = await payload.find({ collection: 'media', limit: 1000, page, depth: 0, select: { externalUrl: true, filename: true } as any })
  r.docs.forEach((d: any) => { if (d.externalUrl) have.add(d.externalUrl); if (d.filename) names.add(d.filename) })
  if (!r.hasNextPage) break
}
let n = 0
for (const f of files.sort()) {
  const rel = path.relative(path.join(process.cwd(), 'public'), f).split(path.sep).join('/')
  const url = `/${rel}`
  if (have.has(url)) continue
  let filename = path.basename(f)
  // filenames must be unique in the library: the same name used in another month gets its folder as a prefix
  if (names.has(filename)) filename = `${rel.split('/').slice(-3, -1).join('-')}-${filename}`
  let k = 2; while (names.has(filename)) filename = filename.replace(/(-\d+)?(\.[a-z]+)$/i, `-${k++}$2`)
  names.add(filename)
  const st = fs.statSync(f)
  await payload.create({
    collection: 'media',
    overrideAccess: true,
    data: { alt: filename.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim(), filename, mimeType: MIME[path.extname(f).toLowerCase()], filesize: st.size, externalUrl: url } as any,
    context: { disableRevalidate: true },
  })
  n++
  if (n % 100 === 0) console.log(`…${n}`)
}
console.log(`[import-local-media] added ${n} records (${have.size + n} total of ${files.length} files)`)
process.exit(0)
