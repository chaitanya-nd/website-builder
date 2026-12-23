import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Script from 'next/script'
import { JsonLd } from '@/components/JsonLd'
import { AdminToolbar } from '@/components/theme/AdminToolbar'
import { Motion } from '@/components/theme/Motion'
import { StarterFooter, StarterHeader, StarterTokens } from '@/themes/starter/Chrome'
import { getSettings, getPluginSettings } from '@/lib/data'
import { crawlersBlocked, trackingAllowed } from '@/lib/env'
import { organizationSchema } from '@/lib/schema'
import { SITE_URL } from '@/lib/urls'
import './cms.css'
import './ai-sections.css'

/** Optional Google Analytics id for this site (live host only). Other tracking goes in Settings → Scripts. */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || ''

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings()
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: s.siteName, template: s.titleTemplate || `%s - ${s.siteName}` },
    description: s.defaultDescription || undefined,
    robots: crawlersBlocked(s) ? { index: false, follow: false } : undefined,
    alternates: { types: { 'application/rss+xml': `${SITE_URL}/feed/`, 'application/atom+xml': `${SITE_URL}/feed/atom/` } },
  }
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const s = await getSettings()
  const ps: any = await getPluginSettings()
  return (
    <html lang={(s as any).siteLanguage || 'en'} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <StarterTokens />
        <JsonLd data={organizationSchema(s)} />
        {s.facebookUrl && <meta property="article:publisher" content={s.facebookUrl} />}
      </head>
      <body suppressHydrationWarning className="st-body">
        <AdminToolbar />
        <Motion />
        <StarterHeader />
        <main id="main" className="cms">{children}</main>
        <StarterFooter />
        {trackingAllowed && s.headScripts && <div hidden dangerouslySetInnerHTML={{ __html: s.headScripts }} />}
        {trackingAllowed && ps?.bodyOpenScripts && <div hidden dangerouslySetInnerHTML={{ __html: ps.bodyOpenScripts }} />}
        {trackingAllowed && ps?.headerScripts && <div hidden dangerouslySetInnerHTML={{ __html: ps.headerScripts }} />}
        {trackingAllowed && ps?.footerScripts && <div hidden dangerouslySetInnerHTML={{ __html: ps.footerScripts }} />}
        {trackingAllowed && s.bodyScripts && <div hidden dangerouslySetInnerHTML={{ __html: s.bodyScripts }} />}
        {/* Google Analytics (gtag.js): live host only, so local and staging visits are not counted */}
        {trackingAllowed && GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
