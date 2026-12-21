'use client'
import { useState } from 'react'

type Pick = (cb: ((m: { id: string | number; url: string }) => void) | null) => void
type S = Record<string, any>

const SHADOWS = ['none', 'sm', 'md', 'lg', 'xl']
const num = (v: string) => (v === '' ? undefined : Number(v))

function Num({ label, v, set, unit = 'px', min, max, step }: { label: string; v: any; set: (n: number | undefined) => void; unit?: string; min?: number; max?: number; step?: number }) {
  return (
    <label className="sp-f"><span>{label}</span>
      <span className="sp-num"><input type="number" value={v ?? ''} min={min} max={max} step={step} placeholder="–" onChange={(e) => set(num(e.target.value))} /><i>{unit}</i></span>
    </label>
  )
}
function Color({ label, v, set }: { label: string; v: any; set: (s: string | undefined) => void }) {
  const hex = /^#[0-9a-f]{6}$/i.test(String(v || '')) ? String(v) : '#000000'
  return (
    <label className="sp-f"><span>{label}</span>
      <span className="sp-col"><input type="color" value={hex} onChange={(e) => set(e.target.value)} /><input value={v ?? ''} placeholder="none" onChange={(e) => set(e.target.value || undefined)} />{v ? <button type="button" className="sp-x" title="Clear" onClick={() => set(undefined)}>×</button> : null}</span>
    </label>
  )
}
function Seg({ label, v, set, opts }: { label: string; v: any; set: (s: string | undefined) => void; opts: { v: string; l: string; t?: string }[] }) {
  return (
    <div className="sp-f"><span>{label}</span>
      <span className="sp-seg">{opts.map((o) => <button type="button" key={o.v} title={o.t || o.l} className={(v ?? '') === o.v ? 'on' : ''} onClick={() => set(o.v === '' || (v ?? '') === o.v ? undefined : o.v)}>{o.l}</button>)}</span>
    </div>
  )
}
function Sel({ label, v, set, opts }: { label: string; v: any; set: (s: string | undefined) => void; opts: [string, string][] }) {
  return <label className="sp-f"><span>{label}</span><select value={v ?? ''} onChange={(e) => set(e.target.value || undefined)}><option value="">Default</option>{opts.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
}
function Sw({ label, v, set }: { label: string; v: any; set: (b: boolean) => void }) {
  return <label className="sp-sw"><input type="checkbox" checked={!!v} onChange={(e) => set(e.target.checked)} /><i /><span>{label}</span></label>
}
function Group({ title, hint, open: o = false, children }: { title: string; hint?: string; open?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(o)
  return (
    <section className={`sp-g ${open ? 'open' : ''}`}>
      <button type="button" className="sp-h" onClick={() => setOpen(!open)}><b>{title}</b>{hint && <small>{hint}</small>}<i>{open ? '–' : '+'}</i></button>
      {open && <div className="sp-b">{children}</div>}
    </section>
  )
}

/** Section style settings: grouped like a design tool (layout, background, text, border, effects, visibility, advanced). */
export function StylePanel({ value, onChange, onReset, pick }: { value: S; onChange: (patch: S) => void; onReset: () => void; pick: Pick }) {
  const v = value || {}
  const p = (k: string) => (x: any) => onChange({ [k]: x })
  return (
    <div className="sp">
      <style>{CSS}</style>
      <Group title="Layout" hint="Spacing, size, alignment" open>
        <Seg label="Text alignment" v={v.align} set={p('align')} opts={[{ v: 'left', l: '⇤', t: 'Left' }, { v: 'center', l: '↔', t: 'Centre' }, { v: 'right', l: '⇥', t: 'Right' }]} />
        <Seg label="Content width" v={v.width} set={p('width')} opts={[{ v: 'narrow', l: 'Narrow' }, { v: 'normal', l: 'Normal' }, { v: 'wide', l: 'Wide' }, { v: 'full', l: 'Full' }]} />
        <div className="sp-cap">Inner spacing</div>
        <div className="sp-grid"><Num label="Top" v={v.paddingTop} set={p('paddingTop')} min={0} max={400} /><Num label="Bottom" v={v.paddingBottom} set={p('paddingBottom')} min={0} max={400} /><Num label="Left" v={v.paddingLeft} set={p('paddingLeft')} min={0} max={400} /><Num label="Right" v={v.paddingRight} set={p('paddingRight')} min={0} max={400} /></div>
        <div className="sp-cap">Outer spacing</div>
        <div className="sp-grid"><Num label="Above" v={v.marginTop} set={p('marginTop')} min={-200} max={400} /><Num label="Below" v={v.marginBottom} set={p('marginBottom')} min={-200} max={400} /></div>
        <Num label="Minimum height" v={v.minHeight} set={p('minHeight')} min={0} max={1600} />
      </Group>
      <Group title="Background" hint="Colour, gradient, image">
        <Color label="Colour or gradient" v={v.background} set={p('background')} />
        <div className="sp-presets">{['#ffffff', '#f6f7fb', '#101828', '#0b1020', 'linear-gradient(135deg,#1d2b64,#3858e9)', 'linear-gradient(135deg,#0f2027,#2c5364)', 'linear-gradient(135deg,#fdfbfb,#ebedee)'].map((c) => <button type="button" key={c} title={c} style={{ background: c }} onClick={() => onChange({ background: c })} />)}</div>
        <div className="sp-f"><span>Background image</span>
          {v.bgImage ? <img className="sp-thumb" src={v.bgImage} alt="" /> : null}
          <span className="sp-row"><button type="button" className="sp-btn pri" onClick={() => pick((m) => onChange({ bgImage: m.url }))}>{v.bgImage ? 'Change image…' : 'Choose from library…'}</button>{v.bgImage ? <button type="button" className="sp-btn" onClick={() => onChange({ bgImage: undefined })}>Remove</button> : null}</span>
        </div>
        {v.bgImage && (
          <>
            <Seg label="Size" v={v.bgSize} set={p('bgSize')} opts={[{ v: 'cover', l: 'Cover' }, { v: 'contain', l: 'Contain' }, { v: 'auto', l: 'Original' }]} />
            <Sel label="Position" v={v.bgPosition} set={p('bgPosition')} opts={[['center', 'Centre'], ['top', 'Top'], ['bottom', 'Bottom'], ['left', 'Left'], ['right', 'Right']]} />
            <Color label="Overlay colour" v={v.overlay} set={p('overlay')} />
            {v.overlay ? <Num label="Overlay strength" v={v.overlayOpacity ?? 40} set={p('overlayOpacity')} unit="%" min={0} max={100} /> : null}
            <Sw label="Fixed background (parallax)" v={v.bgFixed} set={p('bgFixed')} />
          </>
        )}
      </Group>
      <Group title="Text" hint="Colour, size, weight">
        <Color label="Text colour" v={v.textColor} set={p('textColor')} />
        <div className="sp-grid"><Num label="Size" v={v.fontSize} set={p('fontSize')} min={8} max={120} /><Num label="Line height" v={v.lineHeight} set={p('lineHeight')} unit="×" min={0.8} max={3} step={0.1} /></div>
        <div className="sp-grid"><Sel label="Weight" v={v.fontWeight} set={p('fontWeight')} opts={[['300', 'Light'], ['400', 'Regular'], ['500', 'Medium'], ['600', 'Semi-bold'], ['700', 'Bold'], ['800', 'Extra bold']]} /><Num label="Letter spacing" v={v.letterSpacing} set={p('letterSpacing')} min={-5} max={20} step={0.5} /></div>
        <Seg label="Letter case" v={v.textTransform} set={p('textTransform')} opts={[{ v: 'none', l: 'Aa' }, { v: 'uppercase', l: 'AA', t: 'Uppercase' }, { v: 'lowercase', l: 'aa', t: 'Lowercase' }, { v: 'capitalize', l: 'Ab', t: 'Capitalise' }]} />
      </Group>
      <Group title="Border & shadow" hint="Corners, outline, depth">
        <Num label="Rounded corners" v={v.radius} set={p('radius')} min={0} max={200} />
        <div className="sp-grid"><Num label="Border width" v={v.borderWidth} set={p('borderWidth')} min={0} max={20} /><Sel label="Border style" v={v.borderStyle} set={p('borderStyle')} opts={[['solid', 'Solid'], ['dashed', 'Dashed'], ['dotted', 'Dotted']]} /></div>
        <Color label="Border colour" v={v.borderColor} set={p('borderColor')} />
        <Seg label="Shadow" v={v.shadow ?? 'none'} set={(x) => onChange({ shadow: x })} opts={SHADOWS.map((s) => ({ v: s, l: s === 'none' ? 'None' : s.toUpperCase() }))} />
      </Group>
      <Group title="Effects" hint="Opacity, animation">
        <Num label="Opacity" v={v.opacity} set={p('opacity')} unit="%" min={0} max={100} />
        <Sel label="Entrance animation" v={v.animation} set={p('animation')} opts={[['fade', 'Fade in'], ['slide-up', 'Slide up'], ['slide-left', 'Slide in from right'], ['slide-right', 'Slide in from left'], ['zoom', 'Zoom in']]} />
        {v.animation && v.animation !== 'none' ? <Num label="Delay" v={v.animDelay} set={p('animDelay')} unit="ms" min={0} max={3000} step={100} /> : null}
      </Group>
      <Group title="Visibility" hint="Show on which screens">
        <Sw label="Hide on phones" v={v.hideMobile} set={p('hideMobile')} />
        <Sw label="Hide on tablets" v={v.hideTablet} set={p('hideTablet')} />
        <Sw label="Hide on desktop" v={v.hideDesktop} set={p('hideDesktop')} />
      </Group>
      <Group title="Advanced" hint="Class, anchor, custom CSS">
        <label className="sp-f"><span>Extra CSS class</span><input value={v.cssClass ?? ''} onChange={(e) => onChange({ cssClass: e.target.value || undefined })} /></label>
        <label className="sp-f"><span>Anchor id (for #links)</span><input value={v.anchor ?? ''} placeholder="e.g. pricing" onChange={(e) => onChange({ anchor: e.target.value || undefined })} /></label>
        <label className="sp-f"><span>Custom CSS (this section only; use &amp; for the section)</span><textarea rows={5} spellCheck={false} value={v.customCss ?? ''} placeholder="& h2 { letter-spacing: .02em }" onChange={(e) => onChange({ customCss: e.target.value || undefined })} /></label>
      </Group>
      <button type="button" className="sp-btn sp-reset" onClick={onReset}>Reset all styles</button>
    </div>
  )
}

const CSS = `
.sp,.sp *{box-sizing:border-box}.sp{display:grid;gap:8px;padding:2px 0 14px;min-width:0;max-width:100%}.sp-g,.sp-b,.sp-f,.sp-grid>*,.sp-col,.sp-num,.sp-seg{min-width:0}.sp-grid>*{max-width:100%}.wb-root .sp input:not([type=checkbox]):not([type=color]),.wb-root .sp select,.wb-root .sp textarea{width:100%!important;max-width:100%}
.sp-g{border:1px solid #e3e5ec;border-radius:10px;background:#fff;overflow:hidden}
.sp-h{all:unset;box-sizing:border-box;display:flex;align-items:baseline;gap:8px;width:100%;padding:11px 14px;cursor:pointer}
.sp-h:hover{background:#f7f8fb}.sp-h b{font-size:13px;color:#1b1f2a}.sp-h small{flex:1;color:#8a90a0;font-size:11.5px}.sp-h i{font-style:normal;color:#6b7280;font-size:16px;margin-left:auto;width:16px;text-align:center}
.sp-b{display:grid;gap:12px;padding:4px 14px 14px;border-top:1px solid #eef0f4}
.sp-f{display:grid;gap:5px;font-size:12px;color:#5b6272;font-weight:600}.sp-f>span:first-child{font-size:12px}
.sp-root input,.sp input:not([type=checkbox]):not([type=color]),.sp select,.sp textarea{width:100%;box-sizing:border-box;border:1px solid #d5d9e3;border-radius:7px;padding:7px 9px;font:inherit;font-weight:400;color:#1b1f2a;background:#fff;min-height:0}
.sp input:focus,.sp select:focus,.sp textarea:focus{outline:2px solid #3858e933;border-color:#3858e9}
.sp-num{position:relative;display:block}.sp-num input{padding-right:28px}.sp-num i{position:absolute;right:9px;top:50%;transform:translateY(-50%);font-style:normal;font-size:11px;color:#9aa1b0}
.sp-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.sp-cap{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#9aa1b0;font-weight:700;margin-bottom:-6px}
.wb-root .sp .sp-col input[type=color]{width:36px!important;min-width:36px;height:34px!important;padding:2px!important;flex:none}.sp-col{display:flex;gap:6px;align-items:center}.sp-col input:not([type=color]){flex:1;min-width:0;width:auto!important}.sp-col input[type=color]{border:1px solid #d5d9e3;border-radius:7px;background:#fff;cursor:pointer}
.sp-x{border:0;background:#eef0f4;border-radius:6px;width:26px;height:26px;cursor:pointer;color:#5b6272;flex:none}
.sp-seg{display:flex;border:1px solid #d5d9e3;border-radius:8px;overflow:hidden}.sp-seg button{flex:1;border:0;border-right:1px solid #e3e5ec;background:#fff;padding:7px 4px;font:inherit;font-size:12px;font-weight:600;color:#5b6272;cursor:pointer}.sp-seg button:last-child{border-right:0}.sp-seg button:hover{background:#f4f5fa}.sp-seg button.on{background:#1b1f2a;color:#fff}
.sp-presets{display:flex;gap:6px;flex-wrap:wrap}.sp-presets button{width:26px;height:26px;border-radius:7px;border:1px solid #d5d9e3;cursor:pointer;padding:0}.sp-presets button:hover{transform:scale(1.12)}
.sp-thumb{width:100%;max-height:120px;object-fit:cover;border-radius:8px;border:1px solid #e3e5ec}
.sp-row{display:flex;gap:8px}
.sp-btn{border:1px solid #d5d9e3;background:#fff;border-radius:8px;padding:8px 12px;font:inherit;font-size:12.5px;font-weight:600;color:#1b1f2a;cursor:pointer}.sp-btn:hover{background:#f4f5fa}.sp-btn.pri{background:#1b1f2a;border-color:#1b1f2a;color:#fff}.sp-btn.pri:hover{background:#2c3242}
.sp-reset{width:100%;color:#b42318;border-color:#f1c9c5}.sp-reset:hover{background:#fef3f2}
.sp-sw{display:flex;align-items:center;gap:10px;font-size:13px;color:#1b1f2a;cursor:pointer}.sp-sw input{position:absolute;opacity:0;pointer-events:none}.sp-sw i{width:34px;height:20px;border-radius:20px;background:#cfd3dd;position:relative;flex:none;transition:background .15s}.sp-sw i::after{content:'';position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .15s;box-shadow:0 1px 2px #0003}.sp-sw input:checked+i{background:#1b1f2a}.sp-sw input:checked+i::after{transform:translateX(14px)}
`
