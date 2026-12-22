import type { Metadata } from 'next'
import { getSettings } from '@/lib/data'
import { applyVars } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const st = await getSettings()
  return { title: { absolute: applyVars(st.notFoundTitle || 'Page Not Found %sep% %sitename%', { sep: st.separator || '-', sitename: st.siteName }) }, robots: { index: false, follow: true } }
}

export default function NotFound() {
  return (
    <div className="container sec cms" style={{ textAlign: 'center' }}>
      <p style={{ fontSize: 64, fontWeight: 700, margin: 0 }}>404</p>
      <h1>Page not found</h1>
      <p>The page you’re looking for doesn’t exist or has moved.</p>
      <p><a href="/">Back to home</a> · <a href="/blog/">Read the blog</a></p>
    </div>
  )
}
