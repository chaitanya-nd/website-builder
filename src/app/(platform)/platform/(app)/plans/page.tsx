import { requireSuper } from '@/platform/auth'
import { q } from '@/platform/db'
import { savePlanAction } from '../../actions'

export default async function Plans({ searchParams }: { searchParams: Promise<{ msg?: string; error?: string }> }) {
  const me = await requireSuper(['billing']); const sp = await searchParams
  const plans = await q<any>('select p.*, (select count(*)::int from tenants t where t.plan_id=p.id and t.status<>\'archived\') as clients from plans p order by sort, id')
  const edit = me.role === 'owner' || me.role === 'billing'
  const F = ({ p }: { p?: any }) => (
    <form action={savePlanAction} className="d-card">
      {p && <input type="hidden" name="id" value={p.id} />}
      <h3>{p ? p.name : 'New plan'} {p && <small style={{ fontWeight: 400, color: 'var(--d-dim)' }}>· {p.clients} clients</small>}</h3>
      <label>Name<input className="d-in" name="name" defaultValue={p?.name} required /></label>
      <div className="p-three"><label>Price / month ($)<input className="d-in" name="price" type="number" min="0" defaultValue={p?.price_month ?? 0} /></label><label>Pages<input className="d-in" name="maxPages" type="number" min="0" defaultValue={p?.max_pages ?? ''} placeholder="∞" /></label><label>Storage GB<input className="d-in" name="storage" type="number" min="0" defaultValue={p?.storage_gb ?? ''} placeholder="∞" /></label></div>
      <div className="p-three"><label>Team seats<input className="d-in" name="seats" type="number" min="0" defaultValue={p?.seats ?? ''} placeholder="∞" /></label><label>AI credits / mo<input className="d-in" name="ai" type="number" min="0" defaultValue={p?.ai_credits ?? ''} placeholder="∞" /></label><span /></div>
      <label className="p-chk"><input type="checkbox" name="customDomain" defaultChecked={p?.custom_domain} /> Custom domain</label>
      <label className="p-chk"><input type="checkbox" name="whiteLabel" defaultChecked={p?.white_label} /> White-label dashboard</label>
      {edit && <button className="d-btn pri">{p ? 'Save plan' : 'Create plan'}</button>}
    </form>)
  return (
    <>
      {sp.msg && <div className="d-msg">{sp.msg}</div>}{sp.error && <div className="d-msg err">{sp.error}</div>}
      <div className="d-h1"><h1>Plans</h1><span className="sub">Limits are recorded per plan. Enforcement of page, storage, seat and AI limits is added in a later release.</span></div>
      <div className="p-plans">{plans.map((p: any) => <F key={p.id} p={p} />)}{edit && <F />}</div>
    </>
  )
}
