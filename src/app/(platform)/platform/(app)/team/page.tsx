import { when } from '@/components/platform/Status'
import { Confirm } from '@/components/platform/Bits'
import { requireSuper } from '@/platform/auth'
import { q } from '@/platform/db'
import { addStaffAction, changeOwnPasswordAction, staffAction } from '../../actions'

export default async function Team({ searchParams }: { searchParams: Promise<{ msg?: string; error?: string }> }) {
  const me = await requireSuper(); const sp = await searchParams; const owner = me.role === 'owner'
  const users = await q<any>('select id, email, name, role, active, last_login_at from platform_users order by id')
  return (
    <>
      {sp.msg && <div className="d-msg" style={{ wordBreak: 'break-all' }}>{sp.msg}</div>}{sp.error && <div className="d-msg err">{sp.error}</div>}
      <div className="d-h1"><h1>Team &amp; security</h1><span className="sub">Who can sign in to this console. Roles: owner (everything), support (clients), billing (plans, read-only clients).</span></div>
      <table className="d-tbl"><thead><tr><th>Person</th><th>Role</th><th>Status</th><th>Last sign-in</th><th /></tr></thead><tbody>
        {users.map((u: any) => (
          <tr key={u.id}><td><b>{u.name || u.email}</b><br /><small>{u.email}</small></td><td>{u.role}</td><td><span className={'d-badge ' + (u.active ? 'ok' : 'mute')}>{u.active ? 'Active' : 'Disabled'}</span></td><td>{when(u.last_login_at)}</td>
            <td>{owner && <div className="p-row">
              <form action={staffAction}><input type="hidden" name="id" value={u.id} /><input type="hidden" name="op" value="reset" /><Confirm message={`Create a new one-time password for ${u.email}?`}>Reset password</Confirm></form>
              {u.id !== me.id && <form action={staffAction}><input type="hidden" name="id" value={u.id} /><input type="hidden" name="op" value="toggle" /><button className="d-btn">{u.active ? 'Disable' : 'Enable'}</button></form>}
            </div>}</td></tr>))}
      </tbody></table>
      <div className="p-grid2" style={{ marginTop: 18 }}>
        {owner && <form action={addStaffAction} className="d-card p-form"><h3>Add a team member</h3>
          <div className="p-two"><label>Name<input className="d-in" name="name" /></label><label>Email<input className="d-in" type="email" name="email" required /></label></div>
          <label>Role<select className="d-in" name="role"><option value="support">Support — manage clients</option><option value="billing">Billing — plans</option><option value="owner">Owner — everything</option></select></label>
          <div className="p-actions"><button className="d-btn pri">Create account</button><small>A one-time password is shown once.</small></div></form>}
        <form action={changeOwnPasswordAction} className="d-card p-form"><h3>Change my password</h3>
          <label>New password (12+ characters)<input className="d-in" type="password" name="password" minLength={12} autoComplete="new-password" required /></label>
          <div className="p-actions"><button className="d-btn pri">Change password</button><small>You will be signed out everywhere.</small></div></form>
      </div>
    </>
  )
}
