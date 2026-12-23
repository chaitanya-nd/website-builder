import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Instrument_Sans } from 'next/font/google'
import type { ReactNode } from 'react'
import '@/components/landing/landing.css'
import { hostIndexable, isProduction } from '@/lib/env'
import { SITE_URL } from '@/lib/urls'

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--lp-display', display: 'swap' })
const body = Instrument_Sans({ subsets: ['latin'], variable: '--lp-body', display: 'swap' })

const TITLE = 'Website Builder: build, run and grow every client website from one platform'
const DESCRIPTION =
  'A visual page builder, an AI assistant that edits only the page you are on, built-in SEO tools, and a control plane that gives every client their own private site.'

// Indexing on the platform host is decided by the environment only (production + an allowed host).
const indexable = isProduction && hostIndexable(new URL(SITE_URL).host)

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  icons: { icon: '/brand/wb-icon.svg' },
  robots: { index: indexable, follow: indexable },
  openGraph: { type: 'website', title: TITLE, description: DESCRIPTION, url: '/', siteName: 'Website Builder' },
  twitter: { card: 'summary', title: TITLE, description: DESCRIPTION },
}

export const viewport: Viewport = { themeColor: '#07081a', colorScheme: 'dark' }

export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="lp-body">{children}</body>
    </html>
  )
}
