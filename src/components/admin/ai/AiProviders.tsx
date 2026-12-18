'use client'

import { useEffect, useState } from 'react'

type Kind = { label: string; needsKey: boolean; needsBaseUrl: boolean; defaultModel: string; defaultBaseUrl: string; models: string[]; help: string }
type Provider = { id: string; kind: string; name: string; model: string; baseUrl: string; enabled: boolean; hasKey?: boolean; keyHint?: string; apiKey?: string | null; _new?: boolean }
type Cfg = { defaultProvider: string; providers: Provider[] }

const box: React.CSSProperties = { border: '1px solid var(--theme-elevation-150)', borderRadius: 8, padding: 14, marginBottom: 12, background: 'var(--theme-elevation-50)' }
const input: React.CSSProperties = { width: '100%', padding: '7px 9px', border: '1px solid var(--theme-elevation-200)', borderRadius: 6, background: 'var(--theme-input-bg)', color: 'inherit', font: 'inherit' }
const lab: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, minWidth: 200, flex: 1 }
const small: React.CSSProperties = { fontSize: 12, opacity: 0.7, margin: '4px 0' }

/** Settings → AI assistant: add providers (Claude, OpenAI, Gemini, Ollama…), model and API key. Keys are encrypted server-side and never sent back. */
export function AiProviders() {
  const [cfg, setCfg] = useState<Cfg | null>(null)
  const [kinds, setKinds] = useState<Record<string, Kind>>({})
  const [msg, setMsg] = useState<{ text: string; error?: boolean } | null>(null)
  const [tests, setTests] = useState<Record<string, { text: string; error?: boolean; busy?: boolean }>>({})
  const [dirty, setDirty] = useState(false)
  const [adding, setAdding] = useState('anthropic')
  const [saving, setSaving] = useState(false)

  const load = (r: any) => { setCfg({ defaultProvider: r.defaultProvider, providers: r.providers }); setKinds(r.kinds); setDirty(false) }
  useEffect(() => {
    fetch('/api/av/ai/settings', { credentials: 'include' }).then(async (r) => { const d = await r.json(); if (!r.ok) throw new Error(d.error); load(d) }).catch((e) => setMsg({ text: e.message, error: true }))
  }, [])

  if (!cfg) return msg ? <p style={{ color: 'var(--theme-error-500)' }}>{msg.text}</p> : <p>Loading providers…</p>

  const set = (patch: Partial<Cfg>) => { setCfg({ ...cfg, ...patch }); setDirty(true) }
  const setP = (id: string, patch: Partial<Provider>) => set({ providers: cfg.providers.map((p) => (p.id === id ? { ...p, ...patch } : p)) })
  const add = () => {
    const k = kinds[adding]; if (!k) return
    const id = `new-${Math.random().toString(36).slice(2, 8)}`
    const n = cfg.providers.filter((p) => p.kind === adding).length
    set({ providers: [...cfg.providers, { id, _new: true, kind: adding, name: n ? `${k.label} ${n + 1}` : k.label, model: k.defaultModel, baseUrl: k.defaultBaseUrl, enabled: true, apiKey: '' }], defaultProvider: cfg.defaultProvider || id })
  }
  const remove = (id: string) => {
    if (!confirm('Remove this provider? Its saved API key is deleted.')) return
    const providers = cfg.providers.filter((p) => p.id !== id)
    set({ providers, defaultProvider: cfg.defaultProvider === id ? providers[0]?.id ?? '' : cfg.defaultProvider })
  }
  const save = async () => {
    setSaving(true); setMsg(null)
    try {
      const r = await fetch('/api/av/ai/settings', { method: 'PUT', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify(cfg) })
      const d = await r.json(); if (!r.ok) throw new Error(d.error)
      load(d); setMsg({ text: 'AI providers saved.' })
    } catch (e: any) { setMsg({ text: e.message, error: true }) }
    setSaving(false)
  }
  const test = async (p: Provider) => {
    setTests((t) => ({ ...t, [p.id]: { text: 'Testing…', busy: true } }))
    try {
      const r = await fetch('/api/av/ai/settings/test', { method: 'POST', credentials: 'include', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: p.id }) })
      const d = await r.json(); if (!r.ok) throw new Error(d.error)
      setTests((t) => ({ ...t, [p.id]: { text: `✓ Connected (${d.model}, ${(d.ms / 1000).toFixed(1)}s): “${d.message}”` } }))
    } catch (e: any) { setTests((t) => ({ ...t, [p.id]: { text: `✕ ${e.message}`, error: true } })) }
  }

  return (
    <div style={{ marginBottom: 24 }}>
      <h3 style={{ marginTop: 0 }}>Providers, models and API keys</h3>
      <p style={small}>The AI chat in the page and post builder uses the <b>default</b> provider below. Keys are stored encrypted and are never shown again. Nothing needs to be set in <code>.env</code>.</p>
      {msg && <div style={{ ...box, borderColor: msg.error ? 'var(--theme-error-500)' : 'var(--theme-success-500)' }}>{msg.text}</div>}
      {!cfg.providers.length && <p style={small}>No providers yet. Choose a type and click “Add provider”.</p>}
      {cfg.providers.map((p) => {
        const k = kinds[p.kind]; const t = tests[p.id]
        return (
          <div key={p.id} style={{ ...box, opacity: p.enabled ? 1 : 0.6 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <input style={{ ...input, width: 240, fontWeight: 600 }} value={p.name} onChange={(e) => setP(p.id, { name: e.target.value })} />
              <span style={{ fontSize: 12, opacity: 0.7 }}>{k?.label ?? p.kind}</span>
              <label style={{ fontSize: 12, display: 'flex', gap: 4, alignItems: 'center' }}><input type="radio" name="ai-default" checked={cfg.defaultProvider === p.id} onChange={() => set({ defaultProvider: p.id })} /> Default</label>
              <span style={{ flex: 1 }} />
              <label style={{ fontSize: 12, display: 'flex', gap: 4, alignItems: 'center' }}><input type="checkbox" checked={p.enabled} onChange={(e) => setP(p.id, { enabled: e.target.checked })} /> Enabled</label>
              <button type="button" onClick={() => remove(p.id)} style={{ background: 'none', border: 0, color: 'var(--theme-error-500)', cursor: 'pointer' }}>Remove</button>
            </div>
            {k?.help && <p style={small}>{k.help}</p>}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 8 }}>
              <label style={lab}>Model
                <input style={input} list={`ai-models-${p.id}`} value={p.model} placeholder={k?.models[0] ?? 'model name'} onChange={(e) => setP(p.id, { model: e.target.value })} />
                <datalist id={`ai-models-${p.id}`}>{k?.models.map((m) => <option key={m} value={m} />)}</datalist>
              </label>
              {(k?.needsBaseUrl || ['openai', 'gemini', 'meta'].includes(p.kind)) && (
                <label style={lab}>Base URL<input style={input} value={p.baseUrl} placeholder={k?.defaultBaseUrl || 'https://…/v1'} onChange={(e) => setP(p.id, { baseUrl: e.target.value })} /></label>
              )}
              {p.kind !== 'ollama' && (
                <label style={lab}>API key {k?.needsKey ? '' : '(if required)'}
                  <input style={input} type="password" autoComplete="new-password" value={p.apiKey ?? ''} placeholder={p.hasKey && p.apiKey !== null ? `Saved (${p.keyHint}), type to replace` : 'Paste API key'} onChange={(e) => setP(p.id, { apiKey: e.target.value })} />
                  {p.hasKey && p.apiKey !== null && <a style={{ cursor: 'pointer', fontSize: 12 }} onClick={() => setP(p.id, { apiKey: null })}>Remove saved key</a>}
                  {p.apiKey === null && <span style={small}>Key will be removed when you save.</span>}
                </label>
              )}
            </div>
            <div style={{ marginTop: 10, display: 'flex', gap: 10, alignItems: 'center' }}>
              <button type="button" className="btn btn--style-secondary btn--size-small" disabled={p._new || dirty || t?.busy} title={p._new || dirty ? 'Save changes first' : ''} onClick={() => test(p)}>Test connection</button>
              {t && <span style={{ fontSize: 12, color: t.error ? 'var(--theme-error-500)' : 'var(--theme-success-500)' }}>{t.text}</span>}
            </div>
          </div>
        )
      })}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
        <select style={{ ...input, width: 320 }} value={adding} onChange={(e) => setAdding(e.target.value)}>{Object.entries(kinds).map(([id, k]) => <option key={id} value={id}>{k.label}</option>)}</select>
        <button type="button" className="btn btn--style-secondary btn--size-medium" onClick={add}>＋ Add provider</button>
        <span style={{ flex: 1 }} />
        <button type="button" className="btn btn--style-primary btn--size-medium" disabled={!dirty || saving} onClick={save}>{saving ? 'Saving…' : 'Save providers'}</button>
      </div>
      <hr style={{ margin: '22px 0 8px', opacity: 0.2 }} />
    </div>
  )
}
