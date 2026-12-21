'use client'
import { useEffect } from 'react'

export type DomEdit = { css: string; attr: string; value: string }

/** Applies the page-level overrides saved by the page builder to parts of a designed template (images, text, links) that
 *  are not stored as editable fields. Runs after the page has loaded and again shortly after, in case scripts re-render. */
export function DomEdits({ edits }: { edits?: DomEdit[] | null }) {
  useEffect(() => {
    if (!Array.isArray(edits) || !edits.length) return
    const run = () => {
      for (const e of edits) {
        try {
          const el = document.querySelector(e.css) as HTMLElement | null
          if (!el || typeof e.value !== 'string') continue
          if (e.attr === 'text') { if (el.textContent !== e.value) el.textContent = e.value }
          else if (e.attr === 'src') { const im = el as HTMLImageElement; if (im.getAttribute('src') !== e.value) { im.setAttribute('src', e.value); im.removeAttribute('srcset'); im.removeAttribute('sizes') } }
          else if (/^(alt|href|title|aria-label)$/.test(e.attr)) { if (el.getAttribute(e.attr) !== e.value) el.setAttribute(e.attr, e.value) }
        } catch { /* a bad selector must never break the page */ }
      }
    }
    run()
    const t = [setTimeout(run, 400), setTimeout(run, 1500), setTimeout(run, 4000)]
    return () => t.forEach(clearTimeout)
  }, [edits])
  return null
}
