'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AiProviders } from '@/components/admin/ai/AiProviders'
import { FieldsForm, MediaPicker } from '@/components/admin/builder/Builder'
import { SeoEditor } from '@/components/admin/builder/SeoEditor'
import { BUILDER_CSS } from '@/components/admin/builder/styles'

type Meta = { trash?: boolean; slug: string; label: string; global: boolean; drafts: boolean; auth: boolean; upload: boolean; fields: any[]; useAsTitle: string | null }

const errText = (d: any, fallback: string) => {
  const list = d?.errors?.flatMap((e: any) => (e?.data?.errors?.length ? e.data.errors.map((x: any) => `${x.label || x.path}: ${x.message}`) : [e.message])) || []
  return list.length ? list.join(' · ') : d?.message || fallback
}

/** One generic form for any collection document or global, built from its field definitions. */
export function EditForm({ slug, id, isGlobal, label, plural, seo }: { slug: string; id?: string; isGlobal?: boolean; label: string; plural: string; seo?: boolean }) {
  const router = useRouter()
  const [meta, setMeta] = useState<Meta | null>(null)
  const [val, setVal] = useState<Record<string, any>>({})
  const [status, setStatus] = useState<string>('draft')
  const [file, setFile] = useState<File | null>(null)
  const [msg, setMsg] = useState<{ t: string; err?: boolean } | null>(null)
  const [busy, setBusy] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [picker, setPicker] = useState<null | ((m: { id: string | number; url: string }) => void)>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    (async () => {
      const m: Meta = await (await fetch(`/api/av/builder/schema?meta=1&slug=${slug}${isGlobal ? '&global=1' : ''}`, { credentials: 'include' })).json()
      if (seo) m.fields = m.fields.filter((f: any) => !['meta', 'layout', 'aiSections', 'content', 'contentHtml', 'acf', 'breadcrumbs', 'domEdits'].includes(f.name)).concat([{ name: 'meta', type: 'group', label: 'SEO', fields: [] }])
      if (m.auth) m.fields = [...m.fields, { name: 'password', type: 'text', label: id ? 'New password (leave empty to keep the current one)' : 'Password', required: !id }]
      setMeta(m)
      if (isGlobal || id) {
        const r = await fetch(isGlobal ? `/api/globals/${slug}?depth=0` : `/api/${slug}/${id}?depth=0${m.drafts ? '&draft=true' : ''}`, { credentials: 'include' })
        const d = await r.json()
        if (!r.ok) { setMsg({ t: errText(d, 'Could not load this item.'), err: true }) } else { setVal(d); setStatus(d._status || 'published') }
      }
      setReady(true)
    })().catch(() => { setMsg({ t: 'Could not load the form.', err: true }); setReady(true) })
  }, [slug, id, isGlobal])

  useEffect(() => { if (!dirty) return; const f = (e: BeforeUnloadEvent) => { e.preventDefault() }; window.addEventListener('beforeunload', f); return () => window.removeEventListener('beforeunload', f) }, [dirty])

  if (!ready || !meta) return <p style={{ color: '#667085' }}>Loading…</p>
  const keys = new Set(meta.fields.map((f) => f.name))
  const body = (publish?: boolean) => {
    const o: Record<string, any> = {}
    for (const k of keys) if (k in val && !(k === 'password' && !val.password)) o[k] = val[k]
    if (meta.drafts) o._status = publish ? 'published' : 'draft'
    return o
  }
  const save = async (publish?: boolean) => {
    setBusy(true); setMsg(null)
    try {
      const b = body(publish)
      const q = meta.drafts && !publish ? '?draft=true' : ''
      let r: Response
      if (isGlobal) r = await fetch(`/api/globals/${slug}`, { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) })
      else if (!id) {
        if (meta.upload) {
          if (!file) throw new Error('Choose a file to upload.')
          const fd = new FormData(); fd.append('file', file); fd.append('_payload', JSON.stringify(b))
          r = await fetch(`/api/${slug}`, { method: 'POST', credentials: 'include', body: fd })
        } else r = await fetch(`/api/${slug}${q}`, { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) })
      } else r = await fetch(`/api/${slug}/${id}${q}`, { method: 'PATCH', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b) })
      const d = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(errText(d, 'Could not save.'))
      setDirty(false)
      const doc = d.doc || d.result || d
      if (!id && !isGlobal && doc?.id) { router.replace(`/admin/collections/${slug}/${doc.id}`); return }
      if (isGlobal) setVal(doc.result ?? doc); else setVal(doc)
      if (doc?._status) setStatus(doc._status)
      setMsg({ t: publish ? 'Published.' : 'Saved.' })
    } catch (e: any) { setMsg({ t: e.message, err: true }) }
    setBusy(false)
  }
  const del = async () => {
    if (!id || !confirm(meta.trash ? 'Move this to the trash?' : 'Delete this permanently? This cannot be undone.')) return
    const r = meta.trash ? await fetch(`/api/${slug}/${id}`, { method: 'PATCH', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ deletedAt: new Date().toISOString() }) }) : await fetch(`/api/${slug}/${id}`, { method: 'DELETE', credentials: 'include' })
    if (r.ok) router.replace(`/admin/collections/${slug}`); else setMsg({ t: 'You cannot delete this item.', err: true })
  }
  return (
    <div className="wb-root dash-embed">
      <style>{BUILDER_CSS}</style>
      {isGlobal && slug === 'ai-settings' && <div className="d-card" style={{ marginBottom: 16 }}><AiProviders /></div>}
      {msg && <div className={`d-msg ${msg.err ? 'err' : 'ok'}`}>{msg.t}</div>}
      <div className="d-cols">
        <div className="d-card">
          {!id && !isGlobal && meta.upload && (
            <div className="wb-f"><label className="wb-lab">File</label><input type="file" onChange={(e) => { setFile(e.target.files?.[0] || null); setDirty(true) }} /></div>
          )}
          {isGlobal && slug === 'ai-settings' && <h3 style={{ marginTop: 0 }}>Limits and voice</h3>}
          <FieldsForm fields={seo ? meta.fields.filter((f) => f.name !== 'meta') : meta.fields} value={val} onChange={(p) => { setVal((v) => ({ ...v, ...p })); setDirty(true) }} pick={(cb) => setPicker(cb ? () => cb : null)} />
          {seo && <div style={{ marginTop: 22 }}><h3 style={{ margin: '0 0 12px' }}>SEO</h3><SeoEditor doc={val} collection={slug} meta={val.meta} onMeta={(p) => { setVal((v) => ({ ...v, meta: { ...(v.meta || {}), ...p } })); setDirty(true) }} html={String(val.contentHtml || '')} pick={(cb) => setPicker(cb ? () => cb : null)} FieldsForm={FieldsForm as any} /></div>}
          {!meta.fields.length && <p className="wb-muted">Nothing to edit here.</p>}
        </div>
        <div className="d-card" style={{ position: 'sticky', top: 72, display: 'grid', gap: 10 }}>
          <h3 style={{ margin: 0 }}>{isGlobal ? label : id ? `Edit ${label.toLowerCase()}` : `New ${label.toLowerCase()}`}</h3>
          {meta.drafts && <div>Status: <span className={`d-badge ${status === 'published' ? 'ok' : 'warn'}`}>{status === 'published' ? 'Published' : 'Draft'}</span></div>}
          {meta.drafts ? (
            <>
              <button className="d-btn pri" disabled={busy} onClick={() => save(true)}>{status === 'published' ? 'Update' : 'Publish'}</button>
              <button className="d-btn" disabled={busy} onClick={() => save(false)}>Save draft</button>
            </>
          ) : <button className="d-btn pri" disabled={busy} onClick={() => save()}>{busy ? 'Saving…' : isGlobal ? 'Save settings' : id ? 'Save changes' : 'Create'}</button>}
          {dirty && <small style={{ color: '#b7791f' }}>You have unsaved changes.</small>}
          {id && <button className="d-btn bad" onClick={del}>Delete</button>}
          {!isGlobal && <Link href={`/admin/collections/${slug}`} style={{ color: '#667085', fontSize: 14 }}>← Back to {plural.toLowerCase()}</Link>}
        </div>
      </div>
      {picker && <MediaPicker onClose={() => setPicker(null)} onPick={(m) => { picker(m); setPicker(null) }} />}
    </div>
  )
}
