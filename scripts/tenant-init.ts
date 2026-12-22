/**
 * Prepares a client's own database after migrations: owner account, site name and a starter home page.
 * Idempotent — safe to run on every provision / upgrade. Run by the platform provisioner with the tenant's env:
 *   TENANT_OWNER_EMAIL, TENANT_OWNER_PASSWORD, TENANT_OWNER_NAME, TENANT_NAME
 *   --reset-owner   only (re)sets the owner's password
 */
import config from '@payload-config'
import { getPayload } from 'payload'

async function main() {
  const email = process.env.TENANT_OWNER_EMAIL?.toLowerCase().trim()
  const password = process.env.TENANT_OWNER_PASSWORD
  const name = process.env.TENANT_NAME || 'My website'
  if (!email || !password) throw new Error('TENANT_OWNER_EMAIL and TENANT_OWNER_PASSWORD are required')
  const payload = await getPayload({ config })
  const found = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1, depth: 0, overrideAccess: true })
  if (found.docs[0]) {
    await payload.update({ collection: 'users', id: found.docs[0].id, data: { password, role: 'admin', emailVerified: true } as any, overrideAccess: true })
    console.log('owner password set')
  } else {
    await payload.create({ collection: 'users', data: { email, password, name: process.env.TENANT_OWNER_NAME || 'Site owner', role: 'admin', emailVerified: true } as any, overrideAccess: true })
    console.log('owner created')
  }
  if (!process.argv.includes('--reset-owner')) {
    const pages = await payload.count({ collection: 'pages', overrideAccess: true })
    if (!pages.totalDocs) {
      await payload.updateGlobal({ slug: 'site-settings', data: { siteName: name, titleTemplate: `%s - ${name}` } as any, overrideAccess: true })
      await payload.create({
        collection: 'pages', overrideAccess: true, context: { disableRevalidate: true },
        data: {
          title: 'Home', slug: 'home', _status: 'published', template: 'default', hideContactBand: true,
          layout: [
            { blockType: 'hero', align: 'center', eyebrow: 'Welcome', heading: `Welcome to ${name}`, subheading: 'Your website is ready. Sign in at /admin to edit this page, add pages and let the AI assistant build sections for you.', buttons: [{ link: { type: 'custom', url: '/admin', label: 'Open the dashboard' }, style: 'primary' }] },
            { blockType: 'featureGrid', heading: 'What you can do', columns: '3', items: [
              { title: 'Edit visually', content: 'Click any text or image on a page and change it in place.' },
              { title: 'Ask the AI', content: 'Describe a change or a whole new section and the assistant builds it.' },
              { title: 'Publish with confidence', content: 'Drafts, previews, scheduling and one-click undo are built in.' },
            ] },
            { blockType: 'cta', heading: 'Ready to make it yours?', text: 'Sign in, choose your colours and fonts under Settings, then start adding pages.', cta: { type: 'custom', url: '/admin', label: 'Sign in' }, tone: 'brand' },
          ],
        },
      })
      console.log('starter content created')
    }
  }
  process.exit(0)
}
main().catch((e) => { console.error(e); process.exit(1) })
