import config from '@payload-config'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import { capsOf, type Cap } from '@/access/caps'

/** The signed-in staff member for an admin page (redirects to the login screen otherwise). */
export async function requireStaff() {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user) redirect('/admin/login')
  const role = (user as any).role as string | undefined
  if (!role || role === 'subscriber') redirect('/admin/login?error=' + encodeURIComponent('This account has no access to the dashboard.'))
  const caps = await capsOf(payload, user)
  return { payload, user: user as any, caps, can: (c: Cap) => caps.has(c), isAdmin: role === 'admin' }
}
