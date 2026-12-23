import Link from 'next/link'
import { notFound } from 'next/navigation'
import { AiDemo } from '@/components/landing/AiDemo'
import { BuilderDemo } from '@/components/landing/BuilderDemo'
import { ClientsDemo } from '@/components/landing/ClientsDemo'
import { HeroScene } from '@/components/landing/HeroScene'
import { Icon, Mark } from '@/components/landing/icons'
import { LandingMotion } from '@/components/landing/LandingMotion'
import { Nav } from '@/components/landing/Nav'
import { SeoDemo } from '@/components/landing/SeoDemo'
import { landingEnabled, landingSignupOn } from '@/lib/landing'

// Env (signup on/off) is read per request so a single prebuilt image works for every deployment. No database is touched.
export const dynamic = 'force-dynamic'

const NAV = [
  { href: '#build', label: 'Builder' },
  { href: '#ai', label: 'AI' },
  { href: '#grow', label: 'SEO' },
  { href: '#features', label: 'Features' },
  { href: '#run', label: 'Platform' },
  { href: '#faq', label: 'FAQ' },
]

const STACK = ['Next.js 16', 'Payload CMS 3', 'PostgreSQL', 'Docker', 'TypeScript', 'React 19', 'S3-compatible storage']

const TILES: { icon: string; title: string; text: string; wide?: boolean }[] = [
  { icon: 'layout', title: 'Pages and articles', text: 'Pages, blog posts, categories and tags with drafts and published versions. Revisions are kept so you can go back.', wide: true },
  { icon: 'image', title: 'Media library', text: 'Folders, bulk upload and a report of files nothing uses.' },
  { icon: 'form', title: 'Forms and leads', text: 'Build a contact form, then read every entry as a lead in the dashboard.' },
  { icon: 'chat', title: 'Comments and reviews', text: 'Moderate comments and customer reviews before they appear.' },
  { icon: 'route', title: 'Menus that match', text: 'Edit header and footer menus visually, then reuse them across every page.', wide: true },
  { icon: 'users', title: 'Team and roles', text: 'Invite people and decide exactly what each role may do.' },
  { icon: 'key', title: 'Two-factor sign-in', text: 'Staff can protect their accounts with an authenticator app.' },
  { icon: 'history', title: 'Activity log', text: 'See who changed what, and when.' },
  { icon: 'save', title: 'Backups and export', text: 'Export your content any time and restore from a backup.' },
  { icon: 'clock', title: 'Maintenance mode', text: 'Show visitors a polite pause page. Your team still gets in.' },
]

const PILLARS = [
  { icon: 'layers', title: 'Own database per client', text: 'Every client runs on a private database and media store. Nothing is shared by accident.' },
  { icon: 'grid', title: 'Plans and limits', text: 'Set pages, seats, storage, AI credits and custom domains per plan.' },
  { icon: 'save', title: 'Backups you can restore', text: 'Nightly and on-demand backups, and restore any of them as a brand new client.' },
  { icon: 'rocket', title: 'Safe upgrades', text: 'Roll out to canary sites first, then in batches, with automatic rollback if a site fails its health check.' },
  { icon: 'shield', title: 'Health and audit', text: 'See which sites are healthy at a glance. Every action in the console is written to the audit log.' },
  { icon: 'globe', title: 'Addresses and domains', text: 'Each client gets an address automatically, and a custom domain where the plan allows.' },
  { icon: 'clock', title: 'Idle sites sleep', text: 'Quiet sites pause to save resources and wake on the next visit.' },
  { icon: 'users', title: 'Roles for your team', text: 'Owner, support and billing roles keep the right people in the right places.' },
]

const FAQ = [
  { q: 'Do I need to know how to code?', a: 'No. Pages are built from ready-made sections and edited by clicking on them, or by asking the assistant. Developers can still extend everything, because it is a standard Next.js and Payload application.' },
  { q: 'Can the AI change pages I am not working on?', a: 'No. The assistant is scoped to the one page, post or section you have open. It cannot read or write other documents while you chat with it.' },
  { q: 'Where does my data live?', a: 'In PostgreSQL, with one separate database per client, and a separate media folder or S3-compatible bucket. You can run the whole thing on your own server with Docker.' },
  { q: 'Which AI provider does it use?', a: 'You choose the provider and model in settings and add your own key, which is stored encrypted. A platform operator can also supply AI for their clients.' },
  { q: 'Is it good for SEO?', a: 'Pages are rendered on the server with sitemaps, canonical addresses, structured data and redirects built in. Test sites are hidden from search engines by default, and only the live site is opened up.' },
  { q: 'How do clients get their own address?', a: 'Each client site gets one automatically when it is created, and a custom domain can be attached where the plan allows it.' },
]

export default function Landing() {
  if (!landingEnabled()) notFound()
  const signup = landingSignupOn()
  const cta = signup ? { href: '/platform/signup', label: 'Create your site' } : { href: '/platform/login', label: 'Sign in' }
  const year = new Date().getFullYear()

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Website Builder',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: 'A visual page builder, an AI assistant, built-in SEO tools and a multi-client platform.',
  }

  return (
    <div className="lp">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <a className="lp-skip" href="#main">Skip to content</a>
      <div className="lp-cursor" aria-hidden="true" />
      <div className="lp-grain" aria-hidden="true" />
      <Nav items={NAV} cta={cta} />

      <main id="main">
        {/* ───────────── hero ───────────── */}
        <section className="lp-hero" aria-labelledby="hero-h">
          <HeroScene />
          <div className="lp-wrap lp-hero-in">
            <p className="lp-pill"><span className="lp-pulse" />Visual builder · AI assistant · Multi-client platform</p>
            <h1 id="hero-h">
              Build, launch and run <em>every client&rsquo;s website</em> from one place.
            </h1>
            <p className="lp-lead">
              A visual page builder, an AI that edits only the page you are on, built-in SEO tools, and a control
              plane that gives each client a private site in under a minute.
            </p>
            <div className="lp-cta-row">
              <Link href={cta.href} className="lp-btn lp-btn-lg" data-magnetic>
                {cta.label}
                <Icon n="arrow" size={18} />
              </Link>
              <a href="#build" className="lp-btn lp-btn-ghost lp-btn-lg">
                <Icon n="play" size={15} />
                Try the builder
              </a>
            </div>
            <p className="lp-fine">{signup ? 'Free Starter plan, no card needed.' : 'Sign in to your console to get started.'}</p>
            <p className="lp-hint" aria-hidden="true"><span className="lp-mouse" />Move your mouse over the layers. Scroll to pull them apart.</p>
          </div>
        </section>

        <div className="lp-strip" aria-label="Built with">
          <div className="lp-marquee">
            <div className="lp-track">
              {[0, 1].map((k) => (
                <ul key={k} aria-hidden={k === 1 ? 'true' : undefined}>
                  {STACK.map((s) => (
                    <li key={s}><i />{s}</li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>

        <section className="lp-wrap lp-facts" aria-label="At a glance">
          <div data-reveal><b><span data-count data-to="20" data-suffix="+">20+</span></b><span>ready-made section types</span></div>
          <div data-reveal data-delay="90"><b><span data-count data-to="1" data-suffix="">1</span></b><span>private database and media store per client</span></div>
          <div data-reveal data-delay="180"><b><span data-count data-to="3" data-suffix="">3</span></b><span>platform roles: owner, support, billing</span></div>
        </section>

        {/* ───────────── builder ───────────── */}
        <section id="build" className="lp-sec">
          <div className="lp-wrap">
            <header className="lp-head lp-center" data-reveal>
              <p className="lp-eyebrow"><Icon n="layout" size={16} />Visual builder</p>
              <h2>Click a section. Change it. Publish.</h2>
              <p>
                Compose pages from a library of ready-made sections, restyle the whole site with a few design
                choices, and publish. Revisions are kept, so you can always go back.
              </p>
            </header>
            <BuilderDemo />
            <ul className="lp-ticks" data-reveal>
              <li><Icon n="check" size={17} />Edit text, images and spacing right on the live page</li>
              <li><Icon n="check" size={17} />Save a section as a reusable block and use it anywhere</li>
              <li><Icon n="check" size={17} />Colours, fonts and corner style live in one place, with no code forks per client</li>
            </ul>
          </div>
        </section>

        {/* ───────────── AI ───────────── */}
        <section id="ai" className="lp-sec lp-sec-alt">
          <div className="lp-wrap">
            <header className="lp-head lp-center" data-reveal>
              <p className="lp-eyebrow"><Icon n="sparkle" size={16} />AI assistant</p>
              <h2>Ask for a change. It edits only the page you are on.</h2>
              <p>
                Describe what you want in plain words. The assistant changes the sections, text and styling of the page,
                post or section you have open, and can create images straight into your media library. It never wanders
                off to touch anything else.
              </p>
            </header>
            <AiDemo />
            <div className="lp-trio">
              <article className="lp-card" data-glow data-reveal>
                <Icon n="shield" size={24} />
                <h3>Scoped by design</h3>
                <p>Every request is tied to one document. An answer meant for another page is refused.</p>
              </article>
              <article className="lp-card" data-glow data-reveal data-delay="90">
                <Icon n="key" size={24} />
                <h3>Your provider, your keys</h3>
                <p>Pick the model you prefer. Keys are stored encrypted, and you can see what each request cost.</p>
              </article>
              <article className="lp-card" data-glow data-reveal data-delay="180">
                <Icon n="rocket" size={24} />
                <h3>Build with AI</h3>
                <p>Describe a business and get a first site: several pages, a menu, colours and fonts.</p>
              </article>
            </div>
          </div>
        </section>

        {/* ───────────── SEO ───────────── */}
        <section id="grow" className="lp-sec">
          <div className="lp-wrap">
            <header className="lp-head lp-center" data-reveal>
              <p className="lp-eyebrow"><Icon n="search" size={16} />SEO and growth</p>
              <h2>Search-ready from the first publish.</h2>
              <p>
                Titles, descriptions, sitemaps, redirects, structured data and llms.txt are built in. An audit shows what
                to fix, and bulk tools fix it in one pass.
              </p>
            </header>
            <SeoDemo />
            <ul className="lp-chips" data-reveal aria-label="SEO tools">
              {['SEO audit', 'Bulk SEO editor', 'Titles and meta tags', 'Sitemap and IndexNow', 'Redirects', 'Broken URL log', 'Automatic internal links', 'Traffic and rankings', 'Content calendar', 'llms.txt'].map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────────── features ───────────── */}
        <section id="features" className="lp-sec lp-sec-alt">
          <div className="lp-wrap">
            <header className="lp-head lp-center" data-reveal>
              <p className="lp-eyebrow"><Icon n="grid" size={16} />Everything in the box</p>
              <h2>The boring parts are already done.</h2>
              <p>Content, people, security and housekeeping, all in one dashboard that belongs to you.</p>
            </header>
            <div className="lp-bento">
              {TILES.map((t, i) => (
                <article key={t.title} className={`lp-card lp-tile${t.wide ? ' wide' : ''}`} data-tilt="6" data-reveal data-delay={(i % 4) * 70}>
                  <span className="lp-ico"><Icon n={t.icon} size={22} /></span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── how it works ───────────── */}
        <section id="how" className="lp-sec">
          <div className="lp-wrap">
            <header className="lp-head lp-center" data-reveal>
              <p className="lp-eyebrow"><Icon n="route" size={16} />How it works</p>
              <h2>From idea to live site, in four steps.</h2>
            </header>
            <ol className="lp-steps">
              {[
                { t: 'Describe', d: 'Tell the assistant about the business, or start from the clean Starter theme.' },
                { t: 'Refine', d: 'Click any section to edit it, or ask for the change in plain words.' },
                { t: 'Optimise', d: 'Run the SEO audit and fix titles, links and redirects in bulk.' },
                { t: 'Launch and scale', d: 'Publish. When you are ready, give the next client their own site in one click.' },
              ].map((s, i) => (
                <li key={s.t} data-reveal data-delay={i * 110}>
                  <span className="lp-num">{i + 1}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────────── platform ───────────── */}
        <section id="run" className="lp-sec lp-sec-alt">
          <div className="lp-wrap">
            <header className="lp-head lp-center" data-reveal>
              <p className="lp-eyebrow"><Icon n="server" size={16} />Multi-client platform</p>
              <h2>One console. Every client, fully separate.</h2>
              <p>
                Each client gets their own database, media, secrets and address, all running the same tested code.
                Create a site in a click, then upgrade, back up and monitor all of them from one place.
              </p>
            </header>
            <ClientsDemo />
            <div className="lp-pillars">
              {PILLARS.map((p, i) => (
                <article key={p.title} className="lp-card lp-pillar" data-glow data-reveal data-delay={(i % 4) * 70}>
                  <span className="lp-ico"><Icon n={p.icon} size={21} /></span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── FAQ ───────────── */}
        <section id="faq" className="lp-sec">
          <div className="lp-wrap lp-faq-wrap">
            <header className="lp-head lp-center" data-reveal>
              <p className="lp-eyebrow"><Icon n="chat" size={16} />Questions</p>
              <h2>Straight answers.</h2>
            </header>
            <div className="lp-faq" data-reveal>
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}<span aria-hidden="true"><Icon n="plus" size={18} /></span></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── final call ───────────── */}
        <section className="lp-final" aria-labelledby="final-h">
          <div className="lp-wrap lp-final-in" data-reveal>
            <div className="lp-orb" aria-hidden="true"><i /><i /><i /></div>
            <h2 id="final-h">Ready to build your first site?</h2>
            <p>{signup ? 'Create it in a minute. Start on the free Starter plan, no card needed.' : 'Sign in to your console and create your first client site.'}</p>
            <div className="lp-cta-row lp-center-row">
              <Link href={cta.href} className="lp-btn lp-btn-lg" data-magnetic>
                {cta.label}
                <Icon n="arrow" size={18} />
              </Link>
              {signup && <Link href="/platform/login" className="lp-btn lp-btn-ghost lp-btn-lg">Sign in</Link>}
            </div>
          </div>
        </section>
      </main>

      <footer className="lp-foot">
        <div className="lp-wrap lp-foot-in">
          <div className="lp-foot-brand">
            <span className="lp-brand"><Mark size={26} /><span>Website Builder</span></span>
            <p>Build, launch and run every client website from one place.</p>
          </div>
          <nav aria-label="Product">
            <h4>Product</h4>
            {NAV.slice(0, 5).map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          </nav>
          <nav aria-label="Account">
            <h4>Account</h4>
            <Link href="/platform/login">Sign in</Link>
            {signup && <Link href="/platform/signup">Create your site</Link>}
          </nav>
        </div>
        <div className="lp-wrap lp-foot-base">
          <span>© {year} Website Builder</span>
          <span>Built with Next.js, Payload CMS and PostgreSQL</span>
        </div>
      </footer>

      <LandingMotion />
    </div>
  )
}
