import { when } from '@/components/platform/Status'
import { requireSuper } from '@/platform/auth'
import { audit, q } from '@/platform/db'
import { revalidatePath } from 'next/cache'

async function generate() {
  'use server'
  const me = await requireSuper(['billing']); const period = new Date().toISOString().slice(0, 7)
  const r = await q<any>(`insert into invoices (tenant_id, period, amount_usd) select t.id, $1, p.price_month from tenants t join plans p on p.id=t.plan_id where t.status in ('active','suspended') and p.price_month>0 on conflict (tenant_id, period) do nothing returning id`, [period])
  await audit(me, 'billing.generate', period, { created: r.length }); revalidatePath('/platform/billing')
}
async function setStatus(f: FormData) {
  'use server'
  const me = await requireSuper(['billing']); const id = Number(f.get('id')); const st = String(f.get('status'))
  if (!['open', 'paid', 'void'].includes(st)) return
  await q("update invoices set status=$2, paid_at=case when $2='paid' then now() else null end where id=$1", [id, st]); await audit(me, 'invoice.' + st, '#' + id); revalidatePath('/platform/billing')
}

export default async function Billing() {
  const me = await requireSuper(); const can = me.role !== 'support'
  const inv = await q<any>('select i.*, t.name, t.slug from invoices i join tenants t on t.id=i.tenant_id order by i.issued_at desc, i.id desc limit 300')
  const mrr = await q<any>("select coalesce(sum(p.price_month),0)::int as v from tenants t join plans p on p.id=t.plan_id where t.status='active'")
  const open = inv.filter((i: any) => i.status === 'open').reduce((n: number, i: any) => n + i.amount_usd, 0)
  const usage = await q<any>(`select t.name, t.slug, u.pages, u.staff, round(u.media_bytes/1048576.0)::int as media_mb, u.ai_requests, u.ai_cost_usd from tenants t join lateral (select * from usage_records where tenant_id=t.id order by day desc limit 1) u on true where t.status='active' order by u.ai_cost_usd desc limit 50`)
  return (
    <>
      <div className="d-h1"><h1>Billing &amp; usage</h1><span className="sub">Invoices are generated from each client&rsquo;s plan price. Mark them paid when the money arrives; connect a payment gateway later.</span><span className="sp" />
        {can && <form action={generate}><button className="d-btn pri">Generate invoices for {new Date().toISOString().slice(0, 7)}</button></form>}</div>
      <div className="d-grid d-kpis"><div className="d-kpi"><div><b>${mrr[0].v}</b><span>Monthly recurring (live clients)</span></div></div><div className="d-kpi"><div><b>${open}</b><span>Open invoices</span></div></div></div>
      <table className="d-tbl"><thead><tr><th>Invoice</th><th>Client</th><th>Period</th><th>Amount</th><th>Status</th><th>Issued</th><th /></tr></thead><tbody>
        {inv.map((i: any) => <tr key={i.id}><td>#{i.id}</td><td>{i.name}<br /><small>{i.slug}</small></td><td>{i.period}</td><td>${i.amount_usd}</td><td><span className={'d-badge ' + (i.status === 'paid' ? 'ok' : i.status === 'void' ? 'mute' : 'warn')}>{i.status}</span></td><td>{when(i.issued_at)}</td>
          <td>{can && i.status === 'open' && <div className="p-row"><form action={setStatus}><input type="hidden" name="id" value={i.id} /><input type="hidden" name="status" value="paid" /><button className="d-btn">Mark paid</button></form><form action={setStatus}><input type="hidden" name="id" value={i.id} /><input type="hidden" name="status" value="void" /><button className="d-btn bad">Void</button></form></div>}</td></tr>)}
      </tbody></table>
      {inv.length === 0 && <div className="d-card d-empty">No invoices yet.</div>}
      <h3 style={{ margin: '28px 0 12px' }}>Latest usage per client</h3>
      <table className="d-tbl"><thead><tr><th>Client</th><th>Pages</th><th>Team</th><th>Media</th><th>AI requests</th><th>AI cost</th></tr></thead><tbody>
        {usage.map((u: any) => <tr key={u.slug}><td>{u.name}</td><td>{u.pages}</td><td>{u.staff}</td><td>{u.media_mb} MB</td><td>{u.ai_requests}</td><td>${Number(u.ai_cost_usd).toFixed(2)}</td></tr>)}
      </tbody></table>
    </>
  )
}
