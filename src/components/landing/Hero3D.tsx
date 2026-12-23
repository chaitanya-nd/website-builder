'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Hero 3D scene: a website pulled apart into its layers (header, hero, features, content, footer).
 * - follows the pointer (parallax), lifts the layer under the cursor and names it
 * - pulls the layers apart as you scroll out of the hero
 * - pauses when off-screen or in a background tab, draws one still frame for "reduce motion"
 * Everything is drawn procedurally (canvas textures): no image or model files are loaded.
 */

type Props = { onReady?: () => void; onFail?: () => void }

const W = 1024
const H = 640
const ACC = '#7c7ff9'
const VIO = '#b79cff'
const CYA = '#5ad7ff'
const MINT = '#62f0c4'
const AMB = '#ffc14d'
const BAR = 'rgba(226,230,255,.78)'
const DIM = 'rgba(214,219,255,.3)'

type Ctx = CanvasRenderingContext2D

function rr(c: Ctx, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath()
  c.moveTo(x + r, y)
  c.arcTo(x + w, y, x + w, y + h, r)
  c.arcTo(x + w, y + h, x, y + h, r)
  c.arcTo(x, y + h, x, y, r)
  c.arcTo(x, y, x + w, y, r)
  c.closePath()
}
function bar(c: Ctx, x: number, y: number, w: number, h: number, fill: string | CanvasGradient = BAR, r = h / 2) {
  rr(c, x, y, w, h, r)
  c.fillStyle = fill
  c.fill()
}
function grad(c: Ctx, x0: number, y0: number, x1: number, y1: number, a: string, b: string) {
  const g = c.createLinearGradient(x0, y0, x1, y1)
  g.addColorStop(0, a)
  g.addColorStop(1, b)
  return g
}
function card(c: Ctx, tag: string, tagColor: string) {
  c.clearRect(0, 0, W, H)
  rr(c, 8, 8, W - 16, H - 16, 52)
  c.fillStyle = grad(c, 0, 0, W, H, 'rgba(44,50,128,.74)', 'rgba(16,19,66,.66)')
  c.fill()
  c.lineWidth = 3
  c.strokeStyle = 'rgba(170,180,255,.55)'
  c.stroke()
  // faint dot grid
  c.fillStyle = 'rgba(180,190,255,.07)'
  for (let x = 48; x < W - 40; x += 32) for (let y = 48; y < H - 40; y += 32) c.fillRect(x, y, 3, 3)
  // layer tag
  c.font = '600 21px ui-monospace, Menlo, Consolas, monospace'
  const tw = c.measureText(tag).width
  bar(c, 44, 40, tw + 34, 40, 'rgba(255,255,255,.07)', 20)
  c.fillStyle = tagColor
  c.beginPath()
  c.arc(62, 60, 5, 0, Math.PI * 2)
  c.fill()
  c.fillStyle = 'rgba(225,229,255,.85)'
  c.textBaseline = 'middle'
  c.fillText(tag, 76, 61)
}

const LAYERS: { label: string; draw: (c: Ctx) => void }[] = [
  {
    label: 'Header & menus',
    draw: (c) => {
      card(c, 'HEADER', ACC)
      // logo + nav + button
      bar(c, 70, 190, 62, 62, grad(c, 70, 190, 132, 252, '#7c7ff9', '#4f46e5'), 18)
      bar(c, 148, 208, 130, 26, BAR)
      ;[0, 1, 2, 3].forEach((i) => bar(c, 400 + i * 118, 211, 84 - (i % 2) * 14, 20, DIM))
      bar(c, 820, 192, 138, 58, grad(c, 820, 192, 958, 250, '#7c7ff9', '#a78bfa'), 29)
      // dropdown
      bar(c, 396, 292, 330, 250, 'rgba(255,255,255,.06)', 26)
      ;[0, 1, 2].forEach((i) => {
        bar(c, 426, 326 + i * 70, 44, 44, i === 0 ? 'rgba(124,127,249,.55)' : DIM, 14)
        bar(c, 488, 336 + i * 70, 180 - i * 22, 18, i === 0 ? BAR : DIM)
        bar(c, 488, 362 + i * 70, 120, 12, DIM)
      })
    },
  },
  {
    label: 'Hero section',
    draw: (c) => {
      card(c, 'HERO', VIO)
      bar(c, 70, 170, 400, 54, BAR, 16)
      bar(c, 70, 240, 330, 54, grad(c, 70, 240, 400, 294, '#7c7ff9', '#5ad7ff'), 16)
      ;[0, 1, 2].forEach((i) => bar(c, 70, 332 + i * 32, 360 - i * 60, 14, DIM))
      bar(c, 70, 460, 168, 62, grad(c, 70, 460, 238, 522, '#7c7ff9', '#a78bfa'), 31)
      bar(c, 256, 460, 150, 62, 'rgba(255,255,255,.08)', 31)
      // visual block
      bar(c, 540, 150, 410, 390, grad(c, 540, 150, 950, 540, 'rgba(124,127,249,.75)', 'rgba(90,215,255,.45)'), 36)
      c.fillStyle = 'rgba(255,255,255,.28)'
      c.beginPath()
      c.arc(760, 300, 62, 0, Math.PI * 2)
      c.fill()
      bar(c, 590, 420, 310, 22, 'rgba(255,255,255,.45)')
      bar(c, 590, 456, 210, 16, 'rgba(255,255,255,.28)')
    },
  },
  {
    label: 'Feature grid',
    draw: (c) => {
      card(c, 'FEATURES', CYA)
      const cols = [ACC, CYA, MINT]
      cols.forEach((col, i) => {
        const x = 62 + i * 300
        bar(c, x, 150, 270, 400, 'rgba(255,255,255,.06)', 30)
        bar(c, x + 28, 182, 66, 66, col, 20)
        bar(c, x + 28, 276, 180, 24, BAR)
        ;[0, 1, 2].forEach((k) => bar(c, x + 28, 326 + k * 30, 214 - k * 36, 13, DIM))
        bar(c, x + 28, 478, 96, 34, 'rgba(255,255,255,.08)', 17)
      })
    },
  },
  {
    label: 'Blog & content',
    draw: (c) => {
      card(c, 'CONTENT', MINT)
      bar(c, 62, 150, 470, 400, grad(c, 62, 150, 532, 550, 'rgba(98,240,196,.5)', 'rgba(124,127,249,.45)'), 32)
      bar(c, 96, 456, 300, 26, 'rgba(255,255,255,.55)')
      bar(c, 96, 496, 210, 14, 'rgba(255,255,255,.32)')
      ;[0, 1].forEach((i) => {
        bar(c, 570, 150 + i * 212, 392, 188, 'rgba(255,255,255,.06)', 28)
        bar(c, 592, 172 + i * 212, 120, 144, i ? 'rgba(255,193,77,.55)' : 'rgba(90,215,255,.5)', 20)
        bar(c, 732, 186 + i * 212, 200, 20, BAR)
        ;[0, 1, 2].forEach((k) => bar(c, 732, 226 + i * 212 + k * 26, 190 - k * 40, 12, DIM))
      })
    },
  },
  {
    label: 'Footer',
    draw: (c) => {
      card(c, 'FOOTER', AMB)
      ;[0, 1, 2, 3].forEach((i) => {
        const x = 70 + i * 232
        bar(c, x, 160, 120, 22, i === 0 ? BAR : 'rgba(214,219,255,.4)')
        ;[0, 1, 2, 3].forEach((k) => bar(c, x, 214 + k * 40, 150 - ((k + i) % 3) * 24, 13, DIM))
      })
      bar(c, 62, 462, W - 124, 2, 'rgba(255,255,255,.12)', 1)
      bar(c, 70, 500, 250, 14, DIM)
      ;[0, 1, 2].forEach((i) => {
        c.fillStyle = 'rgba(255,255,255,.14)'
        c.beginPath()
        c.arc(836 + i * 52, 507, 17, 0, Math.PI * 2)
        c.fill()
      })
    },
  },
]

const CHIPS: { t: string; color: string }[] = [
  { t: 'AI', color: AMB },
  { t: 'SEO', color: MINT },
  { t: '2FA', color: CYA },
  { t: 'DB', color: VIO },
  { t: 'CDN', color: ACC },
  { t: 'UX', color: '#ff8fb1' },
]

function chipTexture(label: string, color: string) {
  const s = 128
  const cv = document.createElement('canvas')
  cv.width = cv.height = s
  const c = cv.getContext('2d')!
  const g = c.createRadialGradient(64, 64, 6, 64, 64, 62)
  g.addColorStop(0, color)
  g.addColorStop(1, 'rgba(255,255,255,0)')
  c.globalAlpha = 0.35
  c.fillStyle = g
  c.fillRect(0, 0, s, s)
  c.globalAlpha = 1
  rr(c, 20, 20, 88, 88, 26)
  c.fillStyle = 'rgba(14,16,50,.92)'
  c.fill()
  c.lineWidth = 3
  c.strokeStyle = color
  c.stroke()
  c.fillStyle = color
  c.font = '700 30px ui-monospace, Menlo, Consolas, monospace'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillText(label, 64, 66)
  const t = new THREE.CanvasTexture(cv)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

function glowTexture() {
  const cv = document.createElement('canvas')
  cv.width = cv.height = 256
  const c = cv.getContext('2d')!
  const g = c.createRadialGradient(128, 128, 0, 128, 128, 128)
  g.addColorStop(0, 'rgba(124,127,249,.55)')
  g.addColorStop(0.45, 'rgba(90,100,240,.18)')
  g.addColorStop(1, 'rgba(90,100,240,0)')
  c.fillStyle = g
  c.fillRect(0, 0, 256, 256)
  return new THREE.CanvasTexture(cv)
}

function roundedShape(w: number, h: number, r: number) {
  const s = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const lerp = (a: number, b: number, k: number) => a + (b - a) * k
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

export default function Hero3D({ onReady, onFail }: Props) {
  const wrap = useRef<HTMLDivElement>(null)
  const tip = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const host = wrap.current
    if (!host) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      onFail?.()
      return
    }
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    const canvas = renderer.domElement
    canvas.setAttribute('aria-hidden', 'true')
    host.appendChild(canvas)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
    camera.position.set(0, 0, 11)
    const rig = new THREE.Group()
    scene.add(rig)
    const stack = new THREE.Group()
    rig.add(stack)

    const disposables: { dispose: () => void }[] = []
    const track = <T extends { dispose: () => void }>(o: T) => (disposables.push(o), o)

    // soft glow behind everything
    const glowTex = track(glowTexture())
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }))
    glow.scale.set(11, 11, 1)
    glow.position.z = -3
    rig.add(glow)

    // the layers
    const PW = 4.4
    const PH = 2.75
    const planeGeo = track(new THREE.PlaneGeometry(PW, PH))
    const edgeGeo = track(new THREE.BufferGeometry().setFromPoints(roundedShape(PW, PH, 0.2).getPoints(20).map((p) => new THREE.Vector3(p.x, p.y, 0.003))))
    const N = LAYERS.length
    const layers = LAYERS.map((L, i) => {
      const cv = document.createElement('canvas')
      cv.width = W
      cv.height = H
      L.draw(cv.getContext('2d')!)
      const tex = track(new THREE.CanvasTexture(cv))
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy())
      const mat = track(new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide, depthWrite: false }))
      const mesh = new THREE.Mesh(planeGeo, mat)
      mesh.renderOrder = N - i
      const edgeMat = track(new THREE.LineBasicMaterial({ color: 0x8f93ff, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false }))
      const edge = new THREE.LineLoop(edgeGeo, edgeMat)
      edge.renderOrder = N - i
      const holder = new THREE.Group()
      holder.rotation.x = -Math.PI / 2 // lie flat; the stack is then tilted toward the camera
      holder.add(mesh, edge)
      const slot = new THREE.Group()
      slot.add(holder)
      stack.add(slot)
      return { slot, mesh, mat, edgeMat, label: L.label, lift: 0 }
    })

    // floating feature chips
    const chips = CHIPS.map((c, i) => {
      const tex = track(chipTexture(c.t, c.color))
      const mat = track(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }))
      const sp = new THREE.Sprite(mat)
      sp.scale.set(0.62, 0.62, 1)
      sp.renderOrder = 20
      rig.add(sp)
      return { sp, mat, phase: (i / CHIPS.length) * Math.PI * 2, r: 3.0 + (i % 3) * 0.28, k: 0.35 + (i % 2) * 0.12 }
    })

    // dust
    const COUNT = 260
    const pos = new Float32Array(COUNT * 3)
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15
      pos[i * 3 + 1] = (Math.random() - 0.5) * 9
      pos[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1
    }
    const dustGeo = track(new THREE.BufferGeometry())
    dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const dustMat = track(new THREE.PointsMaterial({ color: 0xaab4ff, size: 0.045, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending }))
    const dust = new THREE.Points(dustGeo, dustMat)
    rig.add(dust)

    // layout depends on the box size
    const tmp = new THREE.Vector3()
    const place = { x: 0, y: 0, s: 1, xr: 0.66 }
    const bounds = { lo: -0.9, hi: 0.9 }
    let vw = 1
    let vh = 1
    const resize = () => {
      const w = host.clientWidth || 1
      const h = host.clientHeight || 1
      vw = w
      vh = h
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setSize(w, h, false)
      canvas.style.width = '100%'
      canvas.style.height = '100%'
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      const visH = 2 * camera.position.z * Math.tan((camera.fov * Math.PI) / 360)
      const visW = visH * camera.aspect
      const pxPerUnit = h / visH
      // chips may roam this far across the canvas (NDC); narrowed below on wide layouts
      bounds.lo = -0.9
      bounds.hi = 0.9
      const wrap = host.closest('.lp-hero')?.querySelector<HTMLElement>('.lp-hero-in') ?? null
      if (w >= 901 && wrap) {
        // wide layout: the stack lives in the right-hand column of the content container, never in the viewport's margin,
        // so it lines up with the text and the rest of the page at any screen width
        const box = host.getBoundingClientRect()
        const r = wrap.getBoundingClientRect()
        const cs = getComputedStyle(wrap)
        const L = r.left - box.left + parseFloat(cs.paddingLeft)
        const R = r.right - box.left - parseFloat(cs.paddingRight)
        const colW = clamp((R - L) * (w < 1200 ? 0.42 : 0.46), 340, 580)
        const cx = R - colW / 2
        const cy = (r.top + r.bottom) / 2 - box.top
        place.s = clamp(colW / (1.1 * 5.4 * pxPerUnit), 0.4, 1.6)
        place.x = (cx - w / 2) / pxPerUnit
        place.y = clamp(-(cy - h / 2) / pxPerUnit, -1.4, 1.4)
        place.xr = 0.66
        bounds.hi = Math.min(0.9, (R + 28 - w / 2) / (w / 2))
        bounds.lo = Math.max(-0.9, (cx - colW * 0.62 - w / 2) / (w / 2))
      } else {
        // small screens: the scene box sits under the text, so the stack is simply centred in it
        place.s = clamp((visW * 0.86) / 5.2, 0.45, 1)
        place.x = 0
        place.y = 0
        place.xr = 0.5
      }
      rig.position.set(place.x, place.y, 0)
      rig.scale.setScalar(place.s)
      if (reduce) draw(0)
    }

    // interaction state
    const ptr = { x: 0, y: 0, tx: 0, ty: 0, inside: false, cx: 0, cy: 0 }
    const ray = new THREE.Raycaster()
    const ndc = new THREE.Vector2()
    let hover = -1
    let prog = 0
    let progT = 0
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect()
      const nx = (e.clientX - r.left) / r.width
      const ny = (e.clientY - r.top) / r.height
      ptr.inside = nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1
      ptr.tx = clamp(nx * 2 - 1, -1, 1)
      ptr.ty = clamp(ny * 2 - 1, -1, 1)
      ptr.cx = e.clientX - r.left
      ptr.cy = e.clientY - r.top
      ndc.set(nx * 2 - 1, -(ny * 2 - 1))
      const overUi = (e.target as HTMLElement | null)?.closest?.('a,button,input,textarea,select,nav,.lp-nav')
      if (!ptr.inside || overUi) hover = -1
      else {
        ray.setFromCamera(ndc, camera)
        const hit = ray.intersectObjects(layers.map((l) => l.mesh), false)[0]
        hover = hit ? layers.findIndex((l) => l.mesh === hit.object) : -1
      }
      if (reduce) draw(0)
    }
    const onScroll = () => {
      const r = host.getBoundingClientRect()
      progT = clamp(-r.top / Math.max(1, r.height * 0.85))
    }

    const baseGap = 0.9
    const draw = (t: number) => {
      const k = reduce ? 1 : easeOut(clamp(t / 1.7))
      prog = reduce ? progT : lerp(prog, progT, 0.08)
      ptr.x = lerp(ptr.x, ptr.inside ? ptr.tx : 0, 0.06)
      ptr.y = lerp(ptr.y, ptr.inside ? ptr.ty : 0, 0.06)
      const gap = (baseGap + prog * 0.55) * k
      stack.rotation.x = 0.92 + ptr.y * 0.12 - prog * 0.18
      stack.rotation.y = -0.62 + ptr.x * 0.38 + prog * 0.75 + Math.sin(t * 0.35) * 0.05
      stack.position.y = prog * 0.3
      layers.forEach((l, i) => {
        const targetLift = i === hover ? 0.2 : 0
        l.lift = lerp(l.lift, targetLift, 0.12)
        l.slot.position.y = (N - 1 - i) * gap - ((N - 1) * gap) / 2 + Math.sin(t * 0.8 + i * 0.9) * 0.03 * k + l.lift
        l.mat.opacity = k * (hover === -1 || i === hover ? 1 : 0.82)
        l.edgeMat.opacity = (i === hover ? 1 : 0.65) * k
      })
      chips.forEach((c) => {
        const a = c.phase + t * c.k
        c.sp.position.set(Math.cos(a) * c.r * place.xr, Math.sin(a * 1.3) * 1.7, Math.sin(a) * 1.6 + 1.2)
        // safety net: a chip never leaves the canvas, whatever the box size
        rig.updateWorldMatrix(true, false)
        tmp.copy(c.sp.position)
        rig.localToWorld(tmp)
        tmp.project(camera)
        if (tmp.x > bounds.hi || tmp.x < bounds.lo) {
          tmp.x = clamp(tmp.x, bounds.lo, bounds.hi)
          tmp.unproject(camera)
          rig.worldToLocal(tmp)
          c.sp.position.copy(tmp)
        }
        c.mat.opacity = k
      })
      dust.rotation.y = t * 0.015
      dust.position.y = Math.sin(t * 0.2) * 0.2
      renderer.render(scene, camera)
      // tooltip follows the pointer
      const tp = tip.current
      if (tp) {
        if (hover >= 0 && ptr.inside) {
          tp.textContent = layers[hover].label
          tp.style.transform = `translate(${Math.min(ptr.cx + 16, vw - 150)}px, ${Math.min(ptr.cy + 18, vh - 40)}px)`
          tp.style.opacity = '1'
        } else tp.style.opacity = '0'
      }
    }

    // run loop only while visible
    let raf = 0
    let running = false
    let visible = true
    let t0 = 0
    const frame = () => {
      raf = requestAnimationFrame(frame)
      draw((performance.now() - t0) / 1000)
    }
    const sync = () => {
      const want = !reduce && visible && !document.hidden
      if (want && !running) {
        running = true
        t0 = performance.now()
        raf = requestAnimationFrame(frame)
      } else if (!want && running) {
        running = false
        cancelAnimationFrame(raf)
      }
    }
    const io = new IntersectionObserver((es) => {
      visible = es[0]?.isIntersecting ?? true
      sync()
    })
    io.observe(host)
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    // the placement follows the text block, which changes when the web fonts arrive
    const heroIn = host.closest('.lp-hero')?.querySelector('.lp-hero-in')
    if (heroIn) ro.observe(heroIn)
    document.fonts?.ready.then(() => resize())
    const onVis = () => sync()
    const onLost = (e: Event) => {
      e.preventDefault()
      onFail?.()
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onVis)
    canvas.addEventListener('webglcontextlost', onLost)

    resize()
    onScroll()
    draw(0)
    sync()
    onReady?.()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVis)
      canvas.removeEventListener('webglcontextlost', onLost)
      disposables.forEach((d) => d.dispose())
      layers.forEach((l) => void l)
      renderer.dispose()
      canvas.remove()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="lp-3d" ref={wrap}>
      <span className="lp-tip" ref={tip} aria-hidden="true" />
    </div>
  )
}
