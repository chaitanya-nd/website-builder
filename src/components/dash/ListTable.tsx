'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export type Row = { id: string | number; cells: { text: string; kind?: 'title' | 'status' | 'thumb' }[]; viewUrl?: string; editUrl: string; openUrl?: string }

export function ListTable({ slug, cols, rows, trash, label, inTrash }: { slug: string; cols: string[]; rows: Row[]; trash: boolean; label: string; inTrash?: boolean }) {
  const r = useRouter()
  const [sel, setSel] = useState<Set<string | number>>(new Set())
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const all = rows.length > 0 && sel.size === rows.length
  const del = async (ids: (string | number)[]) => {
    if (!ids.length || !confirm(inTrash ? `Permanently delete ${ids.length} item(s)? This cannot be undone.` : trash ? `Move ${ids.length} ${ids.length > 1 ? 'items' : 'item'} to the trash?` : `Permanently delete ${ids.length} ${ids.length > 1 ? 'items' : 'item'}? This cannot be undone.`)) return
    setBusy(true); setErr('')
    const bad: string[] = []
    for (const id of ids) {
      const x = trash && !inTrash
        ? await fetch(`/api/${slug}/${id}`, { method: 'PATCH', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ deletedAt: new Date().toISOString() }) })
        : await fetch(`/api/${slug}/${id}${inTrash ? '?trash=true' : ''}`, { method: 'DELETE', credentials: 'include' })
      if (!x.ok) bad.push(String(id))
    }
    setBusy(false); setSel(new Set())
    if (bad.length) setErr(`Could not delete ${bad.length} item(s). You may not have permission.`)
    r.refresh()
  }
  const restore = async (ids: (string | number)[]) => {
    setBusy(true); setErr('')
    let bad = 0
    for (const id of ids) { const x = await fetch(`/api/${slug}/${id}?trash=true`, { method: 'PATCH', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ deletedAt: null }) }); if (!x.ok) bad++ }
    setBusy(false); setSel(new Set()); if (bad) setErr(`Could not restore ${bad} item(s).`); r.refresh()
  }
  if (!rows.length) return <div className="d-card d-empty">No {label.toLowerCase()} found.</div>
  return (
    <>
      {err && <div className="d-msg err">{err}</div>}
      {sel.size > 0 && <div className="d-bar"><span>{sel.size} selected</span>{inTrash && <button className="d-btn" disabled={busy} onClick={() => restore([...sel])}>Restore</button>}<button className="d-btn bad" disabled={busy} onClick={() => del([...sel])}>{inTrash ? 'Delete permanently' : trash ? 'Move to trash' : 'Delete'}</button></div>}
      <table className="d-tbl">
        <thead><tr><th style={{ width: 36 }}><input type="checkbox" checked={all} onChange={() => setSel(all ? new Set() : new Set(rows.map((x) => x.id)))} /></th>{cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td><input type="checkbox" checked={sel.has(row.id)} onChange={() => { const n = new Set(sel); n.has(row.id) ? n.delete(row.id) : n.add(row.id); setSel(n) }} /></td>
              {row.cells.map((c, i) => (
                <td key={i}>
                  {c.kind === 'title' ? (
                    <div className="d-tcell">
                      <Link className="t" href={inTrash ? '#' : row.openUrl || row.editUrl}>{c.text || '(no title)'}</Link>
                      <div className="d-act">{inTrash ? <button onClick={() => restore([row.id])}>Restore</button> : <Link href={row.editUrl}>Edit</Link>}{!inTrash && row.openUrl && <Link href={row.openUrl}>Open</Link>}{row.viewUrl && !inTrash && <a href={row.viewUrl} target="_blank" rel="noreferrer">View</a>}<button className="bad" onClick={() => del([row.id])}>{inTrash ? 'Delete permanently' : trash ? 'Trash' : 'Delete'}</button></div>
                    </div>
                  ) : c.kind === 'thumb' ? (c.text ? <img src={c.text} alt="" style={{ width: 46, height: 46, objectFit: 'cover', borderRadius: 6, background: '#eef0f3' }} /> : null)
                    : c.kind === 'status' ? <span className={`d-badge ${c.text === 'Published' ? 'ok' : c.text === 'Draft' ? 'warn' : ''}`}>{c.text}</span>
                    : c.text}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}
