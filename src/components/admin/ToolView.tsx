import type { AdminViewServerProps } from 'payload'
import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import type { ReactNode } from 'react'
import { Shell } from '@/components/dash/Shell'
import { requireStaff } from '@/lib/dash/session'

/** Shared shell for admin tool screens: our dashboard frame (props.__dash) or, as a fallback, Payload's. */
export async function ToolView({ props, children }: { props: AdminViewServerProps; children: ReactNode }) {
  if ((props as any).__dash) {
    const s = await requireStaff()
    return <Shell session={s}><div className="d-tools"><div className="wpd">{children}</div></div></Shell>
  }
  const { initPageResult, params, searchParams } = props
  const { req } = initPageResult
  return (
    <DefaultTemplate i18n={req.i18n} locale={initPageResult.locale} params={params} payload={req.payload} permissions={initPageResult.permissions} searchParams={searchParams} user={req.user || undefined} visibleEntities={initPageResult.visibleEntities}>
      <Gutter><div className="wpd">{children}</div></Gutter>
    </DefaultTemplate>
  )
}
