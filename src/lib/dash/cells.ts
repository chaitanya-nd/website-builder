/** Turn a stored value into short text for a list cell. */
export function cellText(f: any, v: any): string {
  if (v === null || v === undefined || v === '') return ''
  if (f?.type === 'checkbox') return v ? '✓' : ''
  if (f?.type === 'date') { const d = new Date(v); return isNaN(+d) ? '' : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) }
  if (f?.type === 'select' || f?.type === 'radio') {
    const o = (f.options || []).find((x: any) => (typeof x === 'string' ? x : x.value) === v)
    return o && typeof o !== 'string' && typeof o.label === 'string' ? o.label : String(v)
  }
  if (Array.isArray(v)) { const a = v.map((x) => cellText({}, x)).filter(Boolean); return a.slice(0, 2).join(', ') + (a.length > 2 ? `  +${a.length - 2}` : '') }
  if (typeof v === 'object') return String(v.title ?? v.name ?? v.label ?? v.email ?? v.filename ?? v.id ?? '')
  return String(v).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120)
}
