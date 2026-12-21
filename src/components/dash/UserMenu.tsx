'use client'
import { useEffect, useRef, useState } from 'react'

export function UserMenu({ name, role, id }: { name: string; role: string; id: string | number }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { const f = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }; document.addEventListener('click', f); return () => document.removeEventListener('click', f) }, [])
  const out = async () => { await fetch('/api/users/logout', { method: 'POST', credentials: 'include' }).catch(() => null); location.href = '/admin/login' }
  return (
    <div className="d-user" ref={ref}>
      <button onClick={() => setOpen(!open)}><span className="d-av">{(name || '?').slice(0, 1).toUpperCase()}</span><span style={{ textAlign: 'left' }}><b>{name}</b><small>{role}</small></span></button>
      {open && <div className="d-menu"><a href={`/admin/collections/users/${id}`}>My profile</a><a href="/admin/two-factor">Two-factor login</a><hr /><button onClick={out}>Log out</button></div>}
    </div>
  )
}
