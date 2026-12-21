import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '@/components/dash/dash.css'
import '@/components/dash/dx.css'
import '@/components/dash/tools.scss'

export const metadata: Metadata = {
  title: { default: 'Dashboard', template: '%s — Website Builder' },
  icons: { icon: '/brand/wb-icon.svg' },
  robots: { index: false, follow: false },
}

export default function DashLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
