import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '@/components/dash/dash.css'
import '@/components/dash/dx.css'
import '@/components/platform/platform.css'

export const metadata: Metadata = {
  title: { default: 'Platform', template: '%s — Platform' },
  icons: { icon: '/brand/wb-icon.svg' },
  robots: { index: false, follow: false },
}

export default function PlatformLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
