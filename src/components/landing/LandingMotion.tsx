'use client'

import { useEffect } from 'react'

/**
 * Page-wide motion for the landing page. It only animates existing elements through data attributes:
 *   data-reveal   fade/slide in when scrolled into view   (data-delay="120" staggers)
 *   data-count    count up to data-to when revealed       (data-suffix optional)
 *   data-tilt     3D tilt + spotlight following the pointer
 *   data-glow     spotlight only
 *   data-magnetic buttons lean toward the pointer
 * Everything is skipped for "reduce motion", and tilt/magnetic only run with a mouse.
 */
export function LandingMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.lp')
    if (!root) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const off: (() => void)[] = []
    root.classList.add('lp-js')

    // ---- reveal + count-up
    const countUp = (el: HTMLElement) => {
      const to = Number(el.dataset.to || '0')
      const suffix = el.dataset.suffix || ''
      if (reduce) return void (el.textContent = `${to}${suffix}`)
      const t0 = performance.now()
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 1400)
        el.textContent = `${Math.round(to * (1 - Math.pow(1 - k, 3)))}${suffix}`
        if (k < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }
    const els = root.querySelectorAll<HTMLElement>('[data-reveal], [data-count]')
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((e) => {
        e.classList.add('in')
        if (e.dataset.count !== undefined) countUp(e)
      })
    } else {
      const io = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (!e.isIntersecting) return
            const el = e.target as HTMLElement
            const d = Number(el.dataset.delay || 0)
            window.setTimeout(() => {
              el.classList.add('in')
              if (el.dataset.count !== undefined) countUp(el)
            }, d)
            io.unobserve(el)
          }),
        { threshold: 0.14, rootMargin: '0px 0px -6% 0px' },
      )
      els.forEach((e) => io.observe(e))
      off.push(() => io.disconnect())
    }

    // ---- scroll: nav state, active section link
    const nav = root.querySelector<HTMLElement>('.lp-nav')
    // the link whose section crosses 40% of the viewport is current; none while above the first section
    const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('.lp-links a[href^="#"]'))
    const secs = links.map((a) => root.querySelector<HTMLElement>(a.getAttribute('href')!))
    const markActive = () => {
      const line = window.innerHeight * 0.4
      links.forEach((a, i) => {
        const r = secs[i]?.getBoundingClientRect()
        if (r && r.top <= line && r.bottom > line) a.setAttribute('aria-current', 'true')
        else a.removeAttribute('aria-current')
      })
    }
    let tick = false
    const onScroll = () => {
      if (tick) return
      tick = true
      requestAnimationFrame(() => {
        tick = false
        nav?.toggleAttribute('data-scrolled', window.scrollY > 24)
        markActive()
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    off.push(() => window.removeEventListener('scroll', onScroll))

    // ---- pointer effects (mouse only)
    if (fine && !reduce) {
      const tilts = root.querySelectorAll<HTMLElement>('[data-tilt], [data-glow]')
      tilts.forEach((el) => {
        const strength = Number(el.dataset.tilt || 0) || 7
        const tilt = el.hasAttribute('data-tilt')
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect()
          const x = (e.clientX - r.left) / r.width
          const y = (e.clientY - r.top) / r.height
          el.style.setProperty('--mx', `${x * 100}%`)
          el.style.setProperty('--my', `${y * 100}%`)
          if (tilt) {
            el.style.setProperty('--rx', `${(0.5 - y) * strength}deg`)
            el.style.setProperty('--ry', `${(x - 0.5) * strength}deg`)
          }
        }
        const leave = () => {
          el.style.setProperty('--rx', '0deg')
          el.style.setProperty('--ry', '0deg')
        }
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerleave', leave)
        off.push(() => {
          el.removeEventListener('pointermove', move)
          el.removeEventListener('pointerleave', leave)
        })
      })
      root.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect()
          el.style.setProperty('--tx', `${(e.clientX - (r.left + r.width / 2)) * 0.18}px`)
          el.style.setProperty('--ty', `${(e.clientY - (r.top + r.height / 2)) * 0.28}px`)
        }
        const leave = () => {
          el.style.setProperty('--tx', '0px')
          el.style.setProperty('--ty', '0px')
        }
        el.addEventListener('pointermove', move)
        el.addEventListener('pointerleave', leave)
        off.push(() => {
          el.removeEventListener('pointermove', move)
          el.removeEventListener('pointerleave', leave)
        })
      })
      // soft cursor light over the whole page
      const light = root.querySelector<HTMLElement>('.lp-cursor')
      if (light) {
        const mv = (e: PointerEvent) => {
          light.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
          light.style.opacity = '1'
        }
        window.addEventListener('pointermove', mv, { passive: true })
        off.push(() => window.removeEventListener('pointermove', mv))
      }
    }

    return () => off.forEach((f) => f())
  }, [])

  return null
}
