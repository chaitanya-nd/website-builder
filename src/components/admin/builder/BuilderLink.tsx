'use client'
import { useDocumentInfo } from '@payloadcms/ui'

/** Sidebar button: open this document in the visual builder (live preview + section editor + AI chat). */
export function BuilderLink() {
  const { id, collectionSlug } = useDocumentInfo()
  if (!id || !collectionSlug) return <p style={{ fontSize: 12, opacity: 0.7 }}>Save once to open the visual builder.</p>
  return (
    <a className="btn btn--style-primary btn--size-medium" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }} href={`/admin/builder?c=${collectionSlug}&id=${id}`}>
      ✦ Open visual builder
    </a>
  )
}
