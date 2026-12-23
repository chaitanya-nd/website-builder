'use client'

import { useEffect, useRef, useState } from 'react'
import { Icon } from './icons'

const NAMES = ['Northwind Cafe', 'Bright Dental', 'Atlas Studio', 'Greenleaf Yoga', 'Oak & Ember', 'Harbor Legal', 'Pixel Bakery', 'Summit Cycles', 'Nova Fitness', 'Lumen Design', 'Fable Books', 'Cedar Realty']
const STEPS = ['Creating a private database', 'Running migrations', 'Starting the site', 'Creating the owner login']
const MAX = 12
const slug = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

type Client = { name: string; state: 'live' | 'starting' }

export function ClientsDemo() {
  const [clients, setClients] = useState<Client[]>(NAMES.slice(0, 8).map((name) => ({ name, state: 'live' as const })))
  const [step, setStep] = useState(-1) // -1 idle, 0..3 running
  const ring = useRef<HTMLDivElement>(null)
  const angle = useRef(0)
  const drag = useRef<{ x: number; a: number } | null>(null)
  const hover = useRef(false)
  const timers = useRef<number[]>([])
  const n = clients.length
  const radius = Math.round(136 / Math.tan(Math.PI / Math.max(n, 3)) + 30)

  // slow spin; drag to turn it yourself
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let last = performance.now()
    let visible = true
    const io = new IntersectionObserver((e) => (visible = e[0]?.isIntersecting ?? true))
    if (ring.current?.parentElement) io.observe(ring.current.parentElement)
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min(50, t - last)
      last = t
      if (!visible) return
      if (!reduce && !drag.current && !hover.current) angle.current += dt * 0.012
      if (ring.current) ring.current.style.transform = `translateZ(${-radius}px) rotateX(-9deg) rotateY(${angle.current}deg)`
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [radius])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const down = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, a: angle.current }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const move = (e: React.PointerEvent) => {
    if (drag.current) angle.current = drag.current.a + (e.clientX - drag.current.x) * 0.45
  }
  const up = () => (drag.current = null)

  const create = () => {
    if (step >= 0 || n >= MAX) return
    const name = NAMES[n % NAMES.length]
    STEPS.forEach((_, i) => timers.current.push(window.setTimeout(() => setStep(i), i * 650)))
    timers.current.push(
      window.setTimeout(() => {
        setClients((c) => [...c, { name, state: 'live' }])
        setStep(-1)
      }, STEPS.length * 650),
    )
  }

  return (
    <div className="cl" data-reveal>
      <div className="cl-stage" onPointerEnter={() => (hover.current = true)} onPointerLeave={() => (hover.current = false)}>
        <div className="cl-3d" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} role="group" aria-label={`${n} client sites. Drag to rotate.`}>
          <div className="cl-ring" ref={ring} style={{ ['--n' as string]: n, ['--r' as string]: `${radius}px` }}>
            {clients.map((c, i) => (
              <div key={c.name} className="cl-card" style={{ ['--i' as string]: i }}>
                <div className="cl-top"><i className="cl-live" /><span>live</span><em>Starter</em></div>
                <b>{c.name}</b>
                <small>{slug(c.name)}.yourdomain.com</small>
                <div className="cl-meter"><i style={{ width: `${28 + ((i * 37) % 55)}%` }} /></div>
                <div className="cl-meta"><span>own database</span><span>own media</span></div>
              </div>
            ))}
          </div>
        </div>
        <p className="cl-hint">Drag to spin</p>
      </div>
      <div className="cl-panel">
        <h4>Create a client site</h4>
        <ol className="cl-steps" aria-live="polite">
          {STEPS.map((s, i) => (
            <li key={s} className={step > i ? 'done' : step === i ? 'run' : ''}>
              <span className="cl-tick"><Icon n="check" size={13} /></span>
              {s}
            </li>
          ))}
        </ol>
        <button type="button" className="lp-btn" onClick={create} disabled={step >= 0 || n >= MAX} data-magnetic>
          <Icon n="plus" size={17} />
          {step >= 0 ? 'Setting up…' : n >= MAX ? 'Ring is full' : 'Create a client'}
        </button>
        <p className="cl-count"><b>{n}</b> client {n === 1 ? 'site' : 'sites'} running, each fully separate.</p>
        <p className="bd-note">Illustration: client names are made up, nothing is created here.</p>
      </div>
    </div>
  )
}
