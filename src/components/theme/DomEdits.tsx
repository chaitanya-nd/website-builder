'use client'
import { useEffect } from 'react'

export type DomEdit = { css: string; attr: string; value: string }

/** Applies the page-level overrides saved by the page builder to parts of a designed template (images, text, links) that
 *  are not stored as editable fields. Runs after the page has loaded and again shortly after, in case scripts re-render. */
/** Apply one override to an element. "imgAfter" / "imgBefore" add a picture next to it (one per element and side). */
export function applyDomEdit(el: HTMLElement, attr: string, value: string, css = '') {
  if (attr === 'text') { if (el.textContent !== value) el.textContent = value }
  else if (attr === 'src') { if (el.getAttribute('src') !== value) { el.setAttribute('src', value); el.removeAttribute('srcset'); el.removeAttribute('sizes') } }
  else if (attr === 'imgAfter' || attr === 'imgBefore') {
    const d = el.ownerDocument, key = `${css}|${attr}`
    let im = Array.from(d.querySelectorAll<HTMLImageElement>('img[data-wb-ins]')).find((x) => x.getAttribute('data-wb-ins') === key)
    if (!im) {
      im = d.createElement('img'); im.setAttribute('data-wb-ins', key); im.alt = ''; im.loading = 'lazy'
      im.style.cssText = 'display:block;max-width:100%;height:auto;margin:16px auto;border-radius:12px'
      el.insertAdjacentElement(attr === 'imgAfter' ? 'afterend' : 'beforebegin', im)
    }
    if (im.getAttribute('src') !== value) im.setAttribute('src', value)
  }
  else if (attr.startsWith('css:')) {
    const prop = attr.slice(4)
    if (/^[a-z-]{3,30}$/.test(prop) && !/url\s*\(|expression|javascript:/i.test(value)) { if (value) el.style.setProperty(prop, value, 'important'); else el.style.removeProperty(prop) }
  }
  else if (attr === 'html') {
    const doc = new DOMParser().parseFromString(`<body>${value}</body>`, 'text/html')
    doc.querySelectorAll('script,iframe,object,embed,style,link,meta').forEach((n) => n.remove())
    doc.querySelectorAll('*').forEach((n) => Array.from(n.attributes).forEach((a) => { if (/^on/i.test(a.name) || /^\s*javascript:/i.test(a.value)) n.removeAttribute(a.name) }))
    if (el.innerHTML !== doc.body.innerHTML) el.innerHTML = doc.body.innerHTML
  }
  else if (attr === 'customCss') {
    const d = el.ownerDocument
    let st = Array.from(d.querySelectorAll<HTMLStyleElement>('style[data-wb-css]')).find((x) => x.getAttribute('data-wb-css') === css)
    const clean = value.replace(/[<>]/g, '').replace(/@import[^;]*;?/gi, '').replace(/expression\s*\(|javascript:|behavior\s*:/gi, '')
    if (!clean.trim()) { st?.remove(); return }
    if (!st) { st = d.createElement('style'); st.setAttribute('data-wb-css', css); d.head.appendChild(st) }
    // plain declarations ("color:red; padding:8px") style the element itself; rules may use & for it
    const out = clean.includes('{') ? clean.replace(/&/g, css) : `${css}{${clean}}`
    if (st.textContent !== out) st.textContent = out
  }
  else if (attr === 'hide') { el.style.display = value === '1' ? 'none' : '' }
  else if (/^(alt|href|title|aria-label)$/.test(attr)) { if (el.getAttribute(attr) !== value) el.setAttribute(attr, value) }
}
export function removeCustomCss(d: Document, css: string) { d.querySelectorAll('style[data-wb-css]').forEach((x) => { if (x.getAttribute('data-wb-css') === css) x.remove() }) }
export function removeInserted(d: Document, css: string, attr: string) { d.querySelectorAll('img[data-wb-ins]').forEach((x) => { if (x.getAttribute('data-wb-ins') === `${css}|${attr}`) x.remove() }) }

export function DomEdits({ edits }: { edits?: DomEdit[] | null }) {
  useEffect(() => {
    if (!Array.isArray(edits) || !edits.length) return
    const run = () => {
      for (const e of edits) {
        try {
          const el = document.querySelector(e.css) as HTMLElement | null
          if (!el || typeof e.value !== 'string') continue
          applyDomEdit(el, e.attr, e.value, e.css)
        } catch { /* a bad selector must never break the page */ }
      }
    }
    run()
    const t = [setTimeout(run, 400), setTimeout(run, 1500), setTimeout(run, 4000)]
    return () => t.forEach(clearTimeout)
  }, [edits])
  return null
}
