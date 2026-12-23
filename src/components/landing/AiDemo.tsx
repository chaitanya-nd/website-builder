'use client'

import { useEffect, useRef, useState } from 'react'
import { Icon } from './icons'

type Block = 'hero' | 'features' | 'pricing' | 'faq' | 'cta'
type Page = { head: string; dark: boolean; accent: string; blocks: Block[] }
type Msg = { role: 'user' | 'ai'; text: string; done?: boolean }

const START: Page = { head: 'Welcome to our studio, where bold ideas slowly become websites', dark: false, accent: '#6a6cf6', blocks: ['hero', 'features'] }

const SCENARIOS: { prompt: string; reply: string; apply: (p: Page) => Page }[] = [
  {
    prompt: 'Make the headline shorter and add a pricing section',
    reply: 'Done. I shortened the headline and added a pricing section after the features.',
    apply: (p) => ({ ...p, head: 'Bold ideas become websites', blocks: p.blocks.includes('pricing') ? p.blocks : [...p.blocks, 'pricing'] }),
  },
  {
    prompt: 'Use a dark theme with a green accent',
    reply: 'Switched this page to a dark theme with a green accent.',
    apply: (p) => ({ ...p, dark: true, accent: '#10b981' }),
  },
  {
    prompt: 'Add an FAQ and a call to action at the end',
    reply: 'Added an FAQ with three questions and a call to action at the end.',
    apply: (p) => {
      const add = (['faq', 'cta'] as Block[]).filter((b) => !p.blocks.includes(b))
      return { ...p, blocks: [...p.blocks, ...add] }
    },
  },
]

export function AiDemo() {
  const [page, setPage] = useState<Page>(START)
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [busy, setBusy] = useState(false)
  const [flash, setFlash] = useState(0)
  const timers = useRef<number[]>([])
  const log = useRef<Msg[]>([]) // source of truth for the chat; state is a copy for rendering
  const chat = useRef<HTMLDivElement>(null)

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms))
  }
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  useEffect(() => {
    chat.current?.scrollTo({ top: chat.current.scrollHeight, behavior: 'smooth' })
  }, [msgs])

  const sync = () => setMsgs(log.current.slice())
  const push = (m: Msg) => {
    log.current.push(m)
    sync()
    return log.current.length - 1
  }
  const type = (idx: number, text: string, speed: number, done: () => void) => {
    let n = 0
    const step = () => {
      n++
      log.current[idx] = { ...log.current[idx], text: text.slice(0, n) }
      sync()
      if (n < text.length) later(step, speed)
      else done()
    }
    step()
  }

  const run = (i: number) => {
    if (busy) return
    const s = SCENARIOS[i]
    setBusy(true)
    const u = push({ role: 'user', text: '' })
    type(u, s.prompt, 24, () => {
      const a = push({ role: 'ai', text: '' }) // shows the typing dots while it "thinks"
      later(() => {
        type(a, s.reply, 14, () => {
          setPage((p) => s.apply(p))
          setFlash((f) => f + 1)
          setBusy(false)
        })
      }, 800)
    })
  }

  const reset = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    log.current = []
    sync()
    setPage(START)
    setBusy(false)
    setFlash((f) => f + 1)
  }

  return (
    <div className="ai" data-reveal>
      <div className="ai-chat">
        <div className="ai-top">
          <span className="ai-dot"><Icon n="sparkle" size={15} /></span>
          <b>Assistant</b>
          <span className="ai-scope" title="The assistant can only change the page, post or section you have open">
            <Icon n="shield" size={13} /> Editing only: <em>Home</em>
          </span>
        </div>
        <div className="ai-log" ref={chat} aria-live="polite">
          {msgs.length === 0 && <p className="ai-hint">Pick a request below and watch the page change.</p>}
          {msgs.map((m, i) => (
            <div key={i} className={`ai-m ${m.role}`}>{m.text}{m.text === '' && <span className="ai-dots"><i /><i /><i /></span>}</div>
          ))}
        </div>
        <div className="ai-ask">
          {SCENARIOS.map((s, i) => (
            <button key={s.prompt} type="button" onClick={() => run(i)} disabled={busy}>
              <Icon n="sparkle" size={14} />
              <span>{s.prompt}</span>
            </button>
          ))}
          <button type="button" className="ai-reset" onClick={reset}>Start over</button>
        </div>
        <p className="ai-note">A scripted preview: no AI call is made on this page.</p>
      </div>

      <div className="ai-prev" aria-label="Page preview">
        <div className="bd-bar"><i /><i /><i /><span className="bd-url"><Icon n="globe" size={13} />yourbusiness.com</span></div>
        <div key={flash} className={`bd-page ai-page${page.dark ? ' dark' : ''}`} style={{ ['--a' as string]: page.accent, ['--r' as string]: '14px' }}>
          <div className="bd-nav"><b>Studio</b><span /><span /><span /><em className="bd-btn bd-sm">Contact</em></div>
          {page.blocks.map((b) => (
            <section key={b} className="bd-sec ai-sec">
              {b === 'hero' && (
                <div className="bd-hero">
                  <div>
                    <b className="bd-h ai-head">{page.head}</b>
                    <p>We design, build and look after websites for small businesses.</p>
                    <span className="bd-btn">Start a project</span>
                  </div>
                  <div className="bd-img" />
                </div>
              )}
              {b === 'features' && (
                <div className="bd-3">
                  {['Design', 'Build', 'Grow'].map((t) => (
                    <div key={t} className="bd-card"><i className="bd-ico" /><b>{t}</b><p>A short line about this service.</p></div>
                  ))}
                </div>
              )}
              {b === 'pricing' && (
                <div className="bd-3">
                  {['Starter', 'Growth', 'Scale'].map((t, i) => (
                    <div key={t} className={`bd-card bd-plan${i === 1 ? ' on' : ''}`}><b>{t}</b><span className="bd-price" /><p>Feature one<br />Feature two</p><span className="bd-btn bd-sm">Choose</span></div>
                  ))}
                </div>
              )}
              {b === 'faq' && (
                <div className="bd-faq">
                  {['How long does a project take?', 'Do you host the site?', 'Can I edit it myself?'].map((q) => (
                    <div key={q}><span>{q}</span><b>+</b></div>
                  ))}
                </div>
              )}
              {b === 'cta' && (
                <div className="bd-cta"><b className="bd-h">Let&rsquo;s build yours</b><span className="bd-btn">Get in touch</span></div>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
