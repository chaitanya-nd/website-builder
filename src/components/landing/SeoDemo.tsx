'use client'

import { useEffect, useRef, useState } from 'react'
import { Icon } from './icons'

const CHECKS = [
  { id: 'meta', label: 'A unique title and description on every page', tool: 'Bulk SEO editor', start: false },
  { id: 'url', label: 'Clean, consistent page addresses', tool: 'URL structure', start: true },
  { id: 'map', label: 'Sitemap sent to search engines when you publish', tool: 'Sitemap + IndexNow', start: false },
  { id: 'links', label: 'Helpful links between related pages', tool: 'Automatic internal links', start: false },
  { id: 'broken', label: 'No dead links, old URLs redirected', tool: 'Redirects + 404 log', start: false },
  { id: 'schema', label: 'Structured data so results can show rich details', tool: 'Titles & meta tags', start: true },
  { id: 'llms', label: 'A llms.txt that explains your site to AI search', tool: 'llms.txt', start: false },
  { id: 'gate', label: 'Staging sites hidden from Google, live site open', tool: 'Search visibility', start: true },
]

const R = 54
const C = 2 * Math.PI * R

export function SeoDemo() {
  const [on, setOn] = useState<Record<string, boolean>>(() => Object.fromEntries(CHECKS.map((c) => [c.id, c.start])))
  const [shown, setShown] = useState(0)
  const timers = useRef<number[]>([])
  const score = Math.round((CHECKS.filter((c) => on[c.id]).length / CHECKS.length) * 100)

  // number follows the ring
  useEffect(() => {
    let raf = 0
    const step = () => {
      setShown((v) => {
        const d = score - v
        if (Math.abs(d) < 1) return score
        raf = requestAnimationFrame(step)
        return v + d * 0.18
      })
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [score])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const toggle = (id: string) => setOn((s) => ({ ...s, [id]: !s[id] }))
  const fixAll = () => {
    timers.current.forEach(clearTimeout)
    CHECKS.filter((c) => !on[c.id]).forEach((c, i) => {
      timers.current.push(window.setTimeout(() => setOn((s) => ({ ...s, [c.id]: true })), i * 260))
    })
  }
  const reset = () => {
    timers.current.forEach(clearTimeout)
    setOn(Object.fromEntries(CHECKS.map((c) => [c.id, c.start])))
  }
  const grade = score >= 100 ? 'Excellent' : score >= 70 ? 'Good' : score >= 40 ? 'Needs work' : 'Poor'
  const tone = score >= 100 ? 'great' : score >= 70 ? 'good' : score >= 40 ? 'warn' : 'bad'

  return (
    <div className="seo" data-reveal>
      <div className="seo-score" data-tone={tone}>
        <div className="seo-ring">
        <svg viewBox="0 0 140 140" width="190" height="190" role="img" aria-label={`SEO score ${score} out of 100`}>
          <defs>
            <linearGradient id="seo-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#62f0c4" />
              <stop offset="1" stopColor="#5ad7ff" />
            </linearGradient>
          </defs>
          <circle cx="70" cy="70" r={R} className="seo-track" />
          <circle cx="70" cy="70" r={R} className="seo-arc" strokeDasharray={C} strokeDashoffset={C * (1 - score / 100)} transform="rotate(-90 70 70)" />
        </svg>
        <div className="seo-num"><b>{Math.round(shown)}</b><small>/100</small></div>
        </div>
        <div className="seo-grade">{grade}</div>
        <div className="seo-actions">
          <button type="button" className="lp-btn lp-btn-sm" onClick={fixAll} disabled={score === 100} data-magnetic><Icon n="bolt" size={16} />Fix everything</button>
          <button type="button" className="lp-btn-quiet" onClick={reset}>Reset</button>
        </div>
      </div>
      <ul className="seo-list">
        {CHECKS.map((c) => (
          <li key={c.id} className={on[c.id] ? 'ok' : ''}>
            <button type="button" onClick={() => toggle(c.id)} aria-pressed={on[c.id]} aria-label={`${c.label}: ${on[c.id] ? 'done' : 'to do'}`}>
              <span className="seo-box"><Icon n="check" size={15} /></span>
              <span className="seo-txt">
                <b>{c.label}</b>
                <small>{c.tool}</small>
              </span>
              <span className="seo-st">{on[c.id] ? 'Done' : 'Fix'}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
