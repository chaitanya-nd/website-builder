/**
 * Seed neutral demo data for local development: 3 users, 4 generated placeholder images, 3 categories,
 * 4 blog posts, a contact form and 4 pages (home, about, contact, blog) built from the page-builder blocks.
 * Nothing here belongs to a real business — replace it with your own content.
 *
 *   pnpm seed          # only if the database is empty
 *   pnpm seed:reset    # wipe all content, then seed
 */
import config from '@payload-config'
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { JSDOM } from 'jsdom'
import { getPayload } from 'payload'
import sharp from 'sharp'

const RESET = process.argv.includes('--reset')
const ctx = { disableRevalidate: true }

const COLLECTIONS = [
  'form-submissions', 'forms', 'redirects', 'posts', 'guides', 'cases', 'updates', 'reviews',
  'pages', 'categories', 'tags', 'section-categories', 'media', 'users',
] as const

const SITE = 'My Website'

const POSTS = [
  {
    title: 'Welcome to your new blog',
    slug: 'welcome-to-your-new-blog',
    cat: 'News',
    excerpt: 'A short tour of what you can do with your new site: write posts, build pages and publish when you are ready.',
    html: '<h2>Start here</h2><p>This is a sample post. Edit it, delete it or use it as a template for your own articles. Everything on this site is editable from the dashboard.</p><h2>What you can do</h2><ul><li>Write posts with the classic editor or the visual builder.</li><li>Build pages from ready-made sections.</li><li>Ask the AI assistant to draft or improve content.</li></ul><p>When you are happy with a draft, press <strong>Publish</strong>.</p>',
  },
  {
    title: 'How to write a clear About page',
    slug: 'how-to-write-a-clear-about-page',
    cat: 'Guides',
    excerpt: 'Visitors read your About page to decide whether to trust you. Here is a simple structure that works.',
    html: '<h2>Say who you are</h2><p>Open with one or two sentences: what you do and who you do it for.</p><h2>Explain why it matters</h2><p>Share the problem you solve and what makes your approach different. Keep it specific and honest.</p><h2>Make the next step obvious</h2><p>End with a clear action, such as a contact form or a link to your best work.</p>',
  },
  {
    title: 'Five quick wins for a faster website',
    slug: 'five-quick-wins-for-a-faster-website',
    cat: 'Guides',
    excerpt: 'Small changes that make pages load faster without a redesign.',
    html: '<h2>1. Compress your images</h2><p>Large photos are the most common cause of slow pages. Use the media library to upload reasonably sized files.</p><h2>2. Remove what you do not use</h2><p>Fewer scripts and embeds mean less to download.</p><h2>3. Keep pages focused</h2><p>One main message per page loads faster and reads better.</p><h2>4. Use clear headings</h2><p>Headings help readers and search engines scan your content.</p><h2>5. Check on mobile</h2><p>Most visitors browse on a phone, so preview there first.</p>',
  },
  {
    title: 'Planning a simple content calendar',
    slug: 'planning-a-simple-content-calendar',
    cat: 'Tips',
    excerpt: 'A light-weight routine for publishing regularly without burning out.',
    html: '<h2>Pick a rhythm you can keep</h2><p>One post every two weeks beats ten posts in a week followed by silence.</p><h2>Collect ideas as they come</h2><p>Keep a running list of questions your customers ask. Each one is a post waiting to be written.</p><h2>Schedule ahead</h2><p>Write in batches, then schedule posts so they publish on their own.</p>',
  },
]

async function main() {
  const payload = await getPayload({ config })
  const log = (m: string) => payload.logger.info(`[seed] ${m}`)

  if (RESET) {
    for (const c of COLLECTIONS) {
      await payload.delete({ collection: c as any, where: { id: { exists: true } }, context: ctx, overrideAccess: true } as any)
    }
    log('wiped all collections')
    // Global settings keep their rows across a wipe; clear the content ones so no old text survives (AI provider keys are left alone).
    const pool = (payload.db as any).pool
    for (const slug of ['site-settings', 'navigation', 'global-content']) {
      await pool.query(`delete from "${slug.replace(/-/g, '_')}"`).catch(() => {})
    }
    log('reset site settings, navigation and global content')
  } else if ((await payload.count({ collection: 'users' })).totalDocs > 0) {
    log('database already has data — run `pnpm seed:reset` to start over')
    process.exit(0)
  }

  const editorConfig = await editorConfigFactory.default({ config: payload.config })
  const lex = (html: string) => convertHTMLToLexical({ editorConfig, html, JSDOM }) as any

  // ───────────────────────── users ─────────────────────────
  const mkUser = (email: string, name: string, role: string) =>
    payload.create({ collection: 'users', data: { email, name, role, password: 'Admin123!' } as any, context: ctx })
  const admin = await mkUser('admin@websitebuilder.test', 'Admin', 'admin')
  await mkUser('seo@websitebuilder.test', 'SEO Manager', 'seo')
  await mkUser('editor@websitebuilder.test', 'Content Editor', 'editor')
  log('users: admin@ / seo@ / editor@ websitebuilder.test  (password Admin123!)')

  // ───────────────────────── media (generated placeholders) ─────────────────────────
  const palette: [string, string, string][] = [['#4f46e5', '#818cf8', 'Welcome'], ['#0ea5e9', '#6366f1', 'Workspace'], ['#f43f5e', '#f59e0b', 'Team'], ['#10b981', '#06b6d4', 'Growth']]
  const media: any[] = []
  for (const [i, [a, b, label]] of palette.entries()) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="1600" height="900" fill="url(#g)"/><text x="800" y="470" font-family="sans-serif" font-size="96" font-weight="700" fill="rgba(255,255,255,.92)" text-anchor="middle">${label}</text></svg>`
    const data = await sharp(Buffer.from(svg)).png().toBuffer()
    media.push(
      await payload.create({
        collection: 'media',
        data: { alt: `${label} placeholder image` },
        file: { data, mimetype: 'image/png', name: `placeholder-${i + 1}.png`, size: data.length },
        context: ctx,
      }),
    )
  }
  log(`media: ${media.length} placeholder images`)

  // ───────────────────────── categories + posts ─────────────────────────
  const catIds: Record<string, number> = {}
  for (const name of ['News', 'Guides', 'Tips']) {
    const doc = await payload.create({ collection: 'categories', data: { name, slug: name.toLowerCase() }, context: ctx })
    catIds[name] = doc.id as number
  }
  for (const [i, p] of POSTS.entries()) {
    await payload.create({
      collection: 'posts',
      data: {
        title: p.title,
        slug: p.slug,
        excerpt: p.excerpt,
        contentHtml: p.html,
        categories: [catIds[p.cat]],
        primaryCategory: catIds[p.cat],
        author: admin.id,
        featuredImage: media[i % media.length].id,
        publishedAt: new Date(Date.now() - i * 864e5 * 7).toISOString(),
        meta: { description: p.excerpt.slice(0, 155) },
        _status: 'published',
      } as any,
      context: ctx,
    })
  }
  log(`posts: ${POSTS.length} · categories: ${Object.keys(catIds).length}`)

  // ───────────────────────── contact form ─────────────────────────
  const contactForm = await payload.create({
    collection: 'forms',
    data: {
      title: 'Contact form',
      submitButtonLabel: 'Send message',
      confirmationType: 'message',
      confirmationMessage: lex('<p>Thanks! We received your message and will reply soon.</p>'),
      fields: [
        { blockType: 'text', name: 'name', label: 'Your name', required: true, width: 100 },
        { blockType: 'email', name: 'email', label: 'Email', required: true, width: 100 },
        { blockType: 'textarea', name: 'message', label: 'How can we help?', required: true, width: 100 },
      ],
      emails: [],
    } as any,
    context: ctx,
  })

  // ───────────────────────── pages ─────────────────────────
  const pageIds: Record<string, number> = {}
  const mkPage = async (slug: string, title: string, data: Record<string, any> = {}) => {
    const doc = await payload.create({
      collection: 'pages',
      data: { title, slug, _status: 'published', publishedAt: new Date().toISOString(), ...data } as any,
      context: ctx,
    })
    pageIds[slug] = doc.id as number
    return doc
  }
  const link = (label: string, url: string) => ({ type: 'custom', url, label })
  const faq = [
    { question: 'Can I change the design?', answer: 'Yes. Colours, fonts and layout are set in Settings, and every page is built from sections you can reorder and edit.' },
    { question: 'Do I need to know how to code?', answer: 'No. Edit text and images directly on the page, or describe what you want to the AI assistant.' },
  ]

  await mkPage('home', 'Home', {
    meta: { title: `${SITE} — a simple, fast website`, description: 'A demo home page built from ready-made sections. Replace it with your own content.' },
    layout: [
      { blockType: 'hero', eyebrow: 'Welcome', heading: `Welcome to ${SITE}`, subheading: 'This is demo content. Edit this page, add your own sections and publish when you are ready.', image: media[0].id, buttons: [{ link: link('Read the blog', '/blog/'), style: 'primary' }, { link: link('Contact us', '/contact/'), style: 'secondary' }] },
      { blockType: 'featureGrid', eyebrow: 'Features', heading: 'Everything in one place', columns: '3', items: [{ title: 'Edit visually', content: 'Click any text or image and change it in place.' }, { title: 'Ask the AI', content: 'Describe a change or a new section and the assistant drafts it.' }, { title: 'Publish with confidence', content: 'Drafts, previews and undo keep you in control.' }] },
      { blockType: 'steps', heading: 'How it works', steps: [{ title: 'Write', content: 'Add pages and posts.' }, { title: 'Preview', content: 'Check them on desktop and mobile.' }, { title: 'Publish', content: 'Go live with one click.' }] },
      { blockType: 'postFeed', heading: 'Latest from the blog', source: 'posts', limit: 3, paginate: false },
      { blockType: 'faq', eyebrow: 'FAQ', heading: 'Questions, answered', items: faq },
      { blockType: 'cta', heading: 'Ready to make it yours?', text: 'Sign in to the dashboard and start editing.', cta: link('Get in touch', '/contact/'), tone: 'dark' },
    ],
  })
  await mkPage('about', 'About', {
    meta: { description: `About ${SITE}.` },
    layout: [
      { blockType: 'hero', heading: `About ${SITE}`, subheading: 'Tell visitors who you are and what you do.', align: 'center' },
      { blockType: 'imageText', heading: 'Our story', body: 'Use this section to describe your mission, your team or how you got started. Keep it short, specific and honest.', image: media[2].id, imagePosition: 'right' },
      { blockType: 'faq', items: faq },
    ],
  })
  await mkPage('contact', 'Contact', {
    showFooterForm: false,
    meta: { description: `Get in touch with ${SITE}.` },
    layout: [{ blockType: 'contactForm', heading: 'Get in touch', text: 'Send us a message and we will reply as soon as we can.', form: contactForm.id }],
  })
  await mkPage('blog', 'Blog', {
    meta: { description: `News, guides and tips from ${SITE}.` },
    layout: [
      { blockType: 'hero', heading: 'The blog', subheading: 'News, guides and tips.', align: 'center' },
      { blockType: 'postFeed', source: 'posts', limit: 6, paginate: true },
    ],
  })
  log(`pages: ${Object.keys(pageIds).length}`)

  // ───────────────────────── globals ─────────────────────────
  const ref = (slug: string, label: string) => ({ link: { type: 'reference', reference: { relationTo: 'pages', value: pageIds[slug] }, label } })
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteName: SITE,
      tagline: 'A simple, fast website.',
      titleTemplate: `%s | ${SITE}`,
      defaultDescription: 'A demo site built with the website builder.',
      defaultOgImage: media[0].id,
      blockIndexing: false, // local testing; must be true on staging until launch
      email: 'hello@example.com',
      socials: [],
    } as any,
    context: ctx,
  })
  await payload.updateGlobal({
    slug: 'navigation',
    data: {
      header: [ref('home', 'Home'), ref('about', 'About'), ref('blog', 'Blog')],
      headerButton: { type: 'reference', reference: { relationTo: 'pages', value: pageIds.contact }, label: 'Contact' },
      footerColumns: [{ title: 'Explore', links: [ref('home', 'Home'), ref('about', 'About'), ref('blog', 'Blog'), ref('contact', 'Contact')] }],
      legalLinks: [],
      copyright: `© {year} ${SITE}. All rights reserved.`,
    } as any,
    context: ctx,
  })

  log('done ✔  admin → http://localhost:3100/admin  (admin@websitebuilder.test / Admin123!)')
  process.exit(0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
