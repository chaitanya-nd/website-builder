'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

// three.js is large: it loads only after the page is interactive, and never on the server.
const Hero3D = dynamic(() => import('./Hero3D'), { ssr: false })

/** Layered CSS stack: the instant placeholder, and the fallback when WebGL is unavailable. */
function CssStack() {
  return (
    <div className="lp-cs" aria-hidden="true">
      {['Header', 'Hero', 'Features', 'Content', 'Footer'].map((n, i) => (
        <div key={n} className="lp-cs-l" style={{ ['--i' as string]: i }}>
          <i /><i /><i />
          <span>{n}</span>
        </div>
      ))}
    </div>
  )
}

export function HeroScene() {
  const [go, setGo] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (h: number) => void }
    if (w.requestIdleCallback) {
      const h = w.requestIdleCallback(() => setGo(true), { timeout: 1200 })
      return () => w.cancelIdleCallback?.(h)
    }
    const t = window.setTimeout(() => setGo(true), 250)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <div className={`lp-scene${ready ? ' is-ready' : ''}${failed ? ' is-failed' : ''}`} aria-hidden="true">
      <CssStack />
      {go && !failed && <Hero3D onReady={() => setReady(true)} onFail={() => setFailed(true)} />}
    </div>
  )
}
