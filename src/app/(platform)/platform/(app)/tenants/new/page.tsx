import { NewTenantForm } from '@/components/platform/NewTenantForm'
import { requireSuper } from '@/platform/auth'
import { listPlans } from '@/platform/tenants'

export default async function NewTenant() {
  await requireSuper(['support'])
  return (
    <>
      <div className="d-h1"><div><div className="d-crumb"><a href="/platform/tenants">Clients</a> / New</div><h1>New client</h1></div><span className="sub">Gives the client their own CMS, database and site.</span></div>
      <NewTenantForm plans={await listPlans()} base={process.env.PLATFORM_BASE_DOMAIN || ''} />
    </>
  )
}
