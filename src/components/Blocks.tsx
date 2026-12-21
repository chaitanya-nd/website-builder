import Link from 'next/link'
import { findMany, isDraft } from '@/lib/data'
import { scopeCss } from '@/lib/scopeCss'
import { withTrailingSlash } from '@/lib/urls'
import { CMSLink } from './CMSLink'
import { Faq } from './Faq'
import { FormRenderer } from './FormRenderer'
import { Media } from './Media'
import { Pagination } from './Pagination'
import { PostCard } from './PostCard'
import { RichText } from './RichText'
import { Tabs } from './Tabs'
import { BlockAnim } from './BlockAnim'

type B = Record<string, any>

const Head = ({ eyebrow, heading, sub }: { eyebrow?: string; heading?: string; sub?: string }) =>
  heading || eyebrow ? (
    <header className="sec-head">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {heading && <h2>{heading}</h2>}
      {sub && <p className="sub">{sub}</p>}
    </header>
  ) : null


// ---------- Shared "Style" group + basic elements ----------
const COLOR = /^(#[0-9a-fA-F]{3,8}|rgba?\([\d\s.,%]+\)|hsla?\([\d\s.,%deg]+\)|[a-zA-Z]{3,20}|var\(--[a-z0-9-]+\))$/
const color = (v: unknown) => (typeof v === 'string' && COLOR.test(v.trim()) ? v.trim() : undefined)
const GRAD = /^(linear|radial)-gradient\([#\w\s.,%()-]{4,200}\)$/
const bgval = (v: unknown) => color(v) ?? (typeof v === 'string' && GRAD.test(v.trim()) ? v.trim() : undefined)
const num = (v: unknown, max: number) => (typeof v === 'number' && Number.isFinite(v) ? Math.max(0, Math.min(max, v)) : undefined)
const cls = (v: unknown) => (typeof v === 'string' ? v.replace(/[^\w -]/g, '').trim().slice(0, 60) : '')

const SHADOWS: Record<string, string> = { sm: '0 1px 3px rgba(16,24,40,.18)', md: '0 6px 18px rgba(16,24,40,.18)', lg: '0 16px 40px rgba(16,24,40,.22)', xl: '0 28px 70px rgba(16,24,40,.32)' }
const oneOf = (v: unknown, list: string[]) => (typeof v === 'string' && list.includes(v) ? v : undefined)
const safeUrl = (v: unknown) => (typeof v === 'string' && /^(\/|https:\/\/)[^\s'"()\\]{1,600}$/.test(v.trim()) ? v.trim() : undefined)

/** Wrap a rendered block in the editor's Style settings (no wrapper at all when nothing is set). */
function withStyle(b: B, el: React.ReactNode, key: string | number): React.ReactNode {
  const st = b.style as B | undefined
  if (!st || !el) return el
  const style: React.CSSProperties = {}
  const px = (k: string, max: number, min = 0) => { const v = typeof st[k] === 'number' && Number.isFinite(st[k]) ? Math.max(min, Math.min(max, st[k])) : undefined; return v }
  const set = (prop: keyof React.CSSProperties, v: unknown) => { if (v !== undefined && v !== '') (style as any)[prop] = v }
  set('paddingTop', px('paddingTop', 400)); set('paddingBottom', px('paddingBottom', 400))
  set('paddingLeft', px('paddingLeft', 400)); set('paddingRight', px('paddingRight', 400))
  set('marginTop', px('marginTop', 400, -200)); set('marginBottom', px('marginBottom', 400, -200))
  set('minHeight', px('minHeight', 1600))
  const bg = bgval(st.background), fg = color(st.textColor)
  const img = safeUrl(st.bgImage), ov = color(st.overlay)
  if (img) {
    const o = px('overlayOpacity', 100) ?? 40
    const layer = ov ? `linear-gradient(color-mix(in srgb, ${ov} ${o}%, transparent), color-mix(in srgb, ${ov} ${o}%, transparent)), ` : ''
    style.backgroundImage = `${layer}url("${img}")`
    if (bg && !bg.includes('gradient')) style.backgroundColor = bg
    style.backgroundSize = oneOf(st.bgSize, ['cover', 'contain', 'auto']) || 'cover'
    style.backgroundPosition = oneOf(st.bgPosition, ['center', 'top', 'bottom', 'left', 'right']) || 'center'
    style.backgroundRepeat = 'no-repeat'
    if (st.bgFixed) style.backgroundAttachment = 'fixed'
  } else if (bg) style.background = bg
  if (fg) style.color = fg
  const fs = px('fontSize', 120); if (fs && fs >= 8) style.fontSize = fs
  set('fontWeight', oneOf(st.fontWeight, ['300', '400', '500', '600', '700', '800']))
  const lh = typeof st.lineHeight === 'number' ? Math.max(0.8, Math.min(3, st.lineHeight)) : undefined; set('lineHeight', lh)
  set('letterSpacing', px('letterSpacing', 20, -5))
  set('textTransform', oneOf(st.textTransform, ['none', 'uppercase', 'lowercase', 'capitalize']))
  const bw = px('borderWidth', 20)
  if (bw) { style.borderWidth = bw; style.borderStyle = (oneOf(st.borderStyle, ['solid', 'dashed', 'dotted']) as any) || 'solid'; style.borderColor = color(st.borderColor) || 'currentColor' }
  const rad = px('radius', 200); if (rad) { style.borderRadius = rad; style.overflow = 'hidden' }
  if (typeof st.shadow === 'string' && SHADOWS[st.shadow]) style.boxShadow = SHADOWS[st.shadow]
  const op = px('opacity', 100); if (op !== undefined && op < 100) style.opacity = op / 100
  if (['left', 'center', 'right'].includes(st.align)) style.textAlign = st.align
  const anim = oneOf(st.animation, ['fade', 'slide-up', 'slide-left', 'slide-right', 'zoom'])
  const delay = px('animDelay', 3000)
  if (anim && delay) (style as any)['--wb-delay'] = `${delay}ms`
  const widthCls = st.width === 'narrow' ? 'wb-w-narrow' : st.width === 'wide' ? 'wb-w-wide' : st.width === 'full' ? 'wb-w-full' : ''
  const classes = ['wb-blk', widthCls, st.hideMobile ? 'wb-hide-m' : '', st.hideTablet ? 'wb-hide-t' : '', st.hideDesktop ? 'wb-hide-d' : '', anim ? `wb-anim wb-anim-${anim}` : '', cls(st.cssClass)].filter(Boolean).join(' ')
  const anchor = typeof st.anchor === 'string' ? st.anchor.replace(/[^\w-]/g, '').slice(0, 60) : ''
  const sid = String(key).replace(/[^\w-]/g, '')
  const css = typeof st.customCss === 'string' && st.customCss.trim() ? scopeCss(st.customCss.slice(0, 6000).replace(/(^|[};]\s*)&/g, '$1:root'), `.wb-blk[data-sid="${sid}"]`) : ''
  if (!Object.keys(style).length && classes === 'wb-blk' && !anchor && !css) return el
  return <div key={`s${key}`} id={anchor || undefined} className={classes} style={style} data-sid={css ? sid : undefined}>{css ? <style dangerouslySetInnerHTML={{ __html: css }} /> : null}{el}</div>
}

const safeHref = (u: unknown) => {
  const v = String(u ?? '').trim()
  return /^(https?:\/\/|\/|#|mailto:|tel:)/i.test(v) ? v : ''
}

function VideoEmbed({ url, caption }: { url: string; caption?: string }) {
  const u = String(url || '').trim()
  let embed = ''
  const yt = u.match(/^https:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{6,15})/i)
  const vm = u.match(/^https:\/\/(?:www\.)?vimeo\.com\/(\d{5,12})/i)
  if (yt) embed = `https://www.youtube-nocookie.com/embed/${yt[1]}`
  else if (vm) embed = `https://player.vimeo.com/video/${vm[1]}`
  return (
    <figure className="wb-video">
      {embed ? (
        <iframe src={embed} title={caption || 'Video'} loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen />
      ) : /^https:\/\/.+\.(mp4|webm)(\?.*)?$/i.test(u) ? (
        <video src={u} controls preload="metadata" />
      ) : null}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

const Paras = ({ text }: { text?: string }) => (
  <>
    {String(text || '')
      .split(/\n{2,}/)
      .map((t, i) => (t.trim() ? <p key={i}>{t.trim()}</p> : null))}
  </>
)

function pic(b: B, size: string, alt: string) {
  if (b.image) return <Media media={b.image} size={size} />
  const u = safeHref(b.imageUrl)
  return u ? <img src={u} alt={alt} loading="lazy" /> : null
}

async function PostFeedBlock({ b, page, basePath }: { b: B; page: number; basePath: string }) {
  const where: B = {}
  if (b.source === 'posts' && b.category && typeof b.category === 'object') where.categories = { in: [b.category.id] }
  const res = await findMany(b.source, { where, limit: b.limit || 9, page: b.paginate ? page : 1 })
  const base = b.source === 'posts' ? 'posts' : b.source
  return (
    <section className="container sec">
      <Head heading={b.heading} />
      <div className="grid g3">
        {res.docs.map((d: any) => (
          <PostCard key={d.id} doc={d} collection={base} />
        ))}
      </div>
      {res.docs.length === 0 && <p>Nothing here yet.</p>}
      {b.paginate && <Pagination page={res.page || 1} totalPages={res.totalPages} basePath={basePath} />}
    </section>
  )
}

export async function Blocks({ blocks, page = 1, basePath = '/' }: { blocks?: B[] | null; page?: number; basePath?: string }) {
  if (!blocks?.length) return null
  // In draft mode (CMS preview) every section is wrapped so the visual builder can select it by clicking.
  // `display: contents` keeps the page layout identical to the public site.
  const draft = await isDraft()
  return (
    <>
      {await Promise.all(
        blocks.map(async (b, i) => {
         const el = await (async () => {
          const key = b.id || i
          switch (b.blockType) {
            case 'hero':
              return (
                <section key={key} className={`hero ${b.align === 'center' ? 'center' : ''}`}>
                  <div className="container two">
                    <div>
                      {b.eyebrow && <p className="eyebrow">{b.eyebrow}</p>}
                      <h1>{b.heading}</h1>
                      {b.subheading && <p className="lead">{b.subheading}</p>}
                      <div className="btns">
                        {(b.buttons || []).map((x: B) => (
                          <CMSLink key={x.id} link={x.link} className={`btn ${x.style || 'primary'}`} />
                        ))}
                      </div>
                    </div>
                    {b.image ? <Media media={b.image} size="hero" priority /> : b.imageUrl ? <img src={b.imageUrl} alt={b.heading || ''} /> : null}
                  </div>
                </section>
              )
            case 'richText':
              return (
                <section key={key} className={`container sec ${b.width === 'wide' ? '' : 'narrow'}`}>
                  <RichText data={b.content} />
                </section>
              )
            case 'imageText':
              return (
                <section key={key} className="container sec">
                  <div className={`two imgtext ${b.imagePosition === 'left' ? 'rev' : ''}`}>
                    <div>
                      <Head eyebrow={b.eyebrow} heading={b.heading} sub={b.body} />
                      {b.bullets?.length > 0 && (
                        <ul className="ticks">{b.bullets.map((x: B) => <li key={x.id}>{x.text}</li>)}</ul>
                      )}
                      <CMSLink link={b.cta} className="btn primary" />
                    </div>
                    <Media media={b.image} size="card" />
                  </div>
                </section>
              )
            case 'featureGrid':
              return (
                <section key={key} className="container sec">
                  <Head eyebrow={b.eyebrow} heading={b.heading} sub={b.subheading} />
                  <div className={`grid g${b.columns || 3}`}>
                    {(b.items || []).map((x: B) => (
                      <div key={x.id} className="feature">
                        {x.image ? <Media media={x.image} size="thumbnail" /> : x.imageUrl ? <img src={x.imageUrl} alt="" loading="lazy" /> : null}
                        <h3>{x.title}</h3>
                        <p>{x.content}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )
            case 'steps':
              return (
                <section key={key} className="container sec">
                  <Head heading={b.heading} sub={b.subheading} />
                  <ol className="steps">
                    {(b.steps || []).map((x: B) => (
                      <li key={x.id}>
                        <h3>{x.title}</h3>
                        <p>{x.content}</p>
                      </li>
                    ))}
                  </ol>
                </section>
              )
            case 'tabs':
              return (
                <section key={key} className="container sec">
                  <Head heading={b.heading} />
                  <Tabs
                    tabs={(b.tabs || []).map((t: B) => ({
                      id: t.id,
                      label: t.label,
                      node: (
                        <div className="two imgtext">
                          <div>
                            {t.heading && <h3>{t.heading}</h3>}
                            <p>{t.content}</p>
                            <CMSLink link={t.cta} className="btn primary" />
                          </div>
                          <Media media={t.image} size="card" />
                        </div>
                      ),
                    }))}
                  />
                </section>
              )
            case 'faq':
              return <Faq key={key} eyebrow={b.eyebrow} title={b.heading} items={b.items} />
            case 'testimonials':
              return (
                <section key={key} className="container sec">
                  <Head heading={b.heading} />
                  <div className="grid g3">
                    {(b.items || []).map((x: B) => (
                      <blockquote key={x.id} className="quote">
                        <p>“{x.quote}”</p>
                        <footer>
                          <strong>{x.name}</strong>
                          {x.role && <span>{x.role}</span>}
                        </footer>
                      </blockquote>
                    ))}
                  </div>
                </section>
              )
            case 'pricing':
              return (
                <section key={key} className="container sec">
                  <Head heading={b.heading} sub={b.subheading} />
                  <div className="grid g3">
                    {(b.plans || []).map((p: B) => (
                      <div key={p.id} className={`plan ${p.highlighted ? 'hl' : ''}`}>
                        <h3>{p.name}</h3>
                        <p className="price">
                          {p.price}
                          <small>{p.period}</small>
                        </p>
                        <p>{p.description}</p>
                        <ul className="ticks">{(p.features || []).map((f: B) => <li key={f.id}>{f.text}</li>)}</ul>
                        <CMSLink link={p.cta} className="btn primary" />
                      </div>
                    ))}
                  </div>
                </section>
              )
            case 'cta':
              return (
                <section key={key} className={`cta ${b.tone || 'dark'}`}>
                  <div className="container center">
                    <h2>{b.heading}</h2>
                    <p>{b.text}</p>
                    <CMSLink link={b.cta} className="btn light" />
                  </div>
                </section>
              )
            case 'html':
              if (!b.css) return <section key={key} className="wp-html" dangerouslySetInnerHTML={{ __html: b.html }} />
              return (
                <section key={key} className="wp-html" data-b={b.id}>
                  <style dangerouslySetInnerHTML={{ __html: scopeCss(b.css, `.wp-html[data-b="${String(b.id).replace(/[^\w-]/g, '')}"]`) }} />
                  <div dangerouslySetInnerHTML={{ __html: b.html }} />
                </section>
              )
            case 'postFeed':
              return <PostFeedBlock key={key} b={b} page={page} basePath={basePath} />
            case 'contactForm':
              return (
                <section key={key} className="container sec two">
                  <div>
                    <Head heading={b.heading} sub={b.text} />
                    <dl className="details">
                      {(b.details || []).map((d: B) => (
                        <div key={d.id}>
                          <dt>{d.label}</dt>
                          <dd>{d.href ? <a href={d.href}>{d.value}</a> : d.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <FormRenderer form={b.form} />
                </section>
              )
            case 'heading': {
              const Tag = (['h2', 'h3', 'h4'].includes(b.level) ? b.level : 'h2') as 'h2' | 'h3' | 'h4'
              return (
                <section key={key} className="container sec wb-heading">
                  <Tag>{b.text}</Tag>
                  {b.subtext && <p className="sub">{b.subtext}</p>}
                </section>
              )
            }
            case 'text':
              return (
                <section key={key} className="container sec wb-text">
                  <Paras text={b.text} />
                </section>
              )
            case 'image': {
              const img = pic(b, 'card', b.alt || '')
              if (!img) return null
              const href = safeHref(b.href)
              return (
                <section key={key} className="container sec wb-image">
                  <figure className={b.rounded === false ? '' : 'round'}>
                    {href ? <a href={href}>{img}</a> : img}
                    {b.caption && <figcaption>{b.caption}</figcaption>}
                  </figure>
                </section>
              )
            }
            case 'button':
              return (
                <section key={key} className="container sec wb-buttons">
                  <div className="btns">
                    {(b.buttons || []).map((x: B, j: number) => <CMSLink key={x.id || j} link={x.link} className={`btn ${x.style || 'primary'}`} />)}
                  </div>
                </section>
              )
            case 'quote':
              return (
                <section key={key} className="container sec narrow wb-quote">
                  <blockquote>
                    <p>{b.text}</p>
                    {b.cite && <cite>{b.cite}</cite>}
                  </blockquote>
                </section>
              )
            case 'spacer':
              return <div key={key} aria-hidden style={{ height: num(b.height, 400) ?? 48 }} />
            case 'divider':
              return <hr key={key} className={`container wb-divider ${b.look === 'dots' ? 'dots' : ''}`} />
            case 'gallery':
              return (
                <section key={key} className="container sec wb-gallery">
                  <div className={`grid g${['2', '3', '4'].includes(String(b.columns)) ? b.columns : 3}`}>
                    {(b.images || []).map((x: B, j: number) => <figure key={x.id || j}>{pic(x, 'card', x.alt || '')}</figure>)}
                  </div>
                </section>
              )
            case 'video':
              return (
                <section key={key} className="container sec wb-video-wrap">
                  <VideoEmbed url={b.url} caption={b.caption} />
                </section>
              )
            case 'columns':
              return (
                <section key={key} className="container sec wb-columns">
                  <div className={`grid g${Math.min(4, Math.max(2, (b.columns || []).length || 2))}`}>
                    {(b.columns || []).map((x: B, j: number) => (
                      <div key={x.id || j} className="feature">
                        {pic(x, 'thumbnail', x.heading || '')}
                        {x.heading && <h3>{x.heading}</h3>}
                        <Paras text={x.text} />
                        <CMSLink link={x.link} className="btn secondary" />
                      </div>
                    ))}
                  </div>
                </section>
              )
            default:
              return null
          }
         })()
         const styled = withStyle(b, el, b.id || i)
         return draft && styled && b.id ? <div key={b.id} data-bid={b.id} data-btype={b.blockType} style={{ display: 'contents' }}>{styled}</div> : styled
        }),
      )}
      {blocks?.some((x) => x?.style?.animation && x.style.animation !== 'none') && <BlockAnim />}
    </>
  )
}

export { Link, withTrailingSlash }
