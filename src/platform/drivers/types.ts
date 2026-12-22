import type { Tenant } from '../tenants'

export type RunCtx = { tenant: Tenant; env: Record<string, string>; log: (m: string) => Promise<unknown> | void }
export type Started = { container?: string; pid?: number }

/** How a client's site is run. `process` = local development, `docker` = production (one container per client, same image). */
export interface Driver {
  name: 'process' | 'docker'
  /** One-off run after the database exists: migrations (docker) + owner account + starter content. */
  init(ctx: RunCtx, opts?: { resetOwner?: boolean }): Promise<void>
  start(ctx: RunCtx): Promise<Started>
  stop(t: Tenant): Promise<void>
  running(t: Tenant): Promise<boolean>
  /** Remove everything the driver created for this client (container, volumes, files). */
  remove(t: Tenant): Promise<void>
  /** Last lines of the site's log. */
  logs(t: Tenant, lines?: number): Promise<string>
}
