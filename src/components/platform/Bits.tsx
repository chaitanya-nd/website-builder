'use client'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

/** Refreshes the page data while something is being provisioned. */
export function AutoRefresh({ on, ms = 3000 }: { on: boolean; ms?: number }) {
  const r = useRouter()
  useEffect(() => { if (!on) return; const t = setInterval(() => r.refresh(), ms); return () => clearInterval(t) }, [on, ms, r])
  return null
}
export function Copy({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [ok, setOk] = useState(false)
  return <button type="button" className="d-btn" onClick={() => { navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 1500) }}>{ok ? 'Copied ✓' : label}</button>
}
/** Submit button that asks first. */
export function Confirm({ children, message, className = 'd-btn' }: { children: React.ReactNode; message: string; className?: string }) {
  return <button className={className} onClick={(e) => { if (!confirm(message)) e.preventDefault() }}>{children}</button>
}
