# Website Builder Platform — Enterprise Multi-Client Plan


## Implementation status (updated 2026-12-22)

| Area | State |
|---|---|
| Control plane: superadmin console at `/platform` (clients, plans, team & roles, audit log, own login with lock-out and sessions) | **Done, tested** |
| Provisioner: per-client database + role, secrets, owner account, starter page, start, health check, suspend / resume / restart / archive / delete, owner password reset | **Done, tested** (process and docker drivers) |
| Isolation: own database, media, secrets and logins per client; cross-login fails; control-plane credentials never reach client sites | **Tested** |
| `docker` driver (container per client, 768 MB / 1 CPU limits), prebuilt image (DB-independent build, ~3.6 GB) | **Done, tested** with live containers |
| S3 / MinIO media (bucket + scoped key per client) | **Done, tested** (upload, serve, backup, restore into a new bucket) |
| Plan limits (pages, seats, storage, AI credits), invite flow, owner role, support access (audited, single-use, client can switch off) | **Done**; seat limit, support login and usage endpoint tested, AI-credit cap and storage cap not exercised |
| Usage metering, invoices (generate, mark paid), billing page | **Done**; not exercised end-to-end |
| Backups (nightly + on demand, retention, off-site mirror hook), restore as a new client | **Done, tested** (dump + media, restored to a working new client) |
| Rolling upgrades: canary first, batches, pre-upgrade snapshot, health check, automatic rollback and halt | **Done, tested** (a deliberately broken image was rolled back; a good one rolled out to all clients) |
| Monitoring: health page, Prometheus `/platform/api/metrics`, self-healing restart, alert webhook | **Done**; health page and heal loop written, metrics endpoint not scraped yet |
| Staging copy / publish to live, idle sleep + wake on request | **Written, not tested** |
| Phase 1 theme layer: `starter` theme (header, footer, design tokens: colours, fonts, corners, header style; sections from the block library); AI Vastra keeps its own CSS and look | **Done, tested** visually on a new client; AI Vastra checked on the home page only |
| Caddy snippets, on-demand TLS, production compose stack in `deploy/` | **Written, not run** (needs a VPS and domain) |
| Self-service signup (`/platform/signup`): form with honeypot + timing check + per-IP/email/global rate limits, email verification link, Starter plan, owner chooses their own password (never stored after setup), live progress page | **Done, tested locally** (link shown on screen when no SMTP; real email needs `PLATFORM_SMTP_*`) |
| AI "build my whole site from a brief": client dashboard page **Build with AI** (preview → save as drafts or publish; existing pages never overwritten; sets menu, colours, fonts) and automatic first-site build right after signup | **Done, tested locally against a mock model**; not yet run with a real model (set `PLATFORM_AI_*`) |
| Site kits, SSO, payment gateway, Redis, Grafana/Loki | **Not started** |

## Context

Today `website-builder` (Next.js 16 + Payload 3 + Postgres, our own `/admin` dashboard, visual builder and AI assistant) serves **one** site: AI Vastra. Its brand, theme and settings are baked into the code and into one `.env`.

The goal is to turn this **same single project** into an AI website builder that runs on **our own VPS with Docker** for **100+ clients**.
- Each client gets their **own frontend (site + domain)** and their **own database**.
- Each client logs into **our CMS** with their own accounts.
- Clients come in **both ways**:
  - **Agency:** we create the site for them.
  - **Self-service:** they sign up and get a site automatically.

**Non-negotiables**
- Nothing that works today breaks. AI Vastra becomes **client #1** and keeps working exactly as now.
- There is one codebase, one Docker image and one migration set. Client differences are **data and configuration, never code forks**.
- Client data is fully isolated: separate database, media, users, secrets and AI keys.
- Payload stays as the backend for now. Removing it is not required for this plan.

---

## 1. Target architecture

```
                         ┌──────────────────────── VPS (Docker) ────────────────────────┐
 client domains  ──►  Caddy (auto-TLS, on-demand certs for custom domains)              │
 *.ourplatform.com       │                                                             │
                         ├─► platform  (same image, APP_MODE=platform)  → platform DB  │
                         │     signup, billing, client list, provisioning, domains     │
                         │                                                             │
                         ├─► site-acme     (same image, APP_MODE=site, TENANT=acme)    │
                         ├─► site-aivastra (… TENANT=aivastra)  ← today's site         │
                         └─► site-…        one container per client                    │
                                                                                       │
   Postgres 16 (one server, ONE DATABASE PER CLIENT + platform DB)                     │
   MinIO (S3-compatible, ONE BUCKET PER CLIENT)  ·  Redis (queues, rate limits, cache) │
   Backups → offsite (restic / S3)  ·  Monitoring (Prometheus + Grafana + Loki)        │
 └─────────────────────────────────────────────────────────────────────────────────────┘
```

**Tenancy model: one container per client, same image.** This is the recommended model.
- Payload stays untouched. It binds one database at startup, which fits one client per container. Today's working mechanism is kept as it is.
- Isolation is strong. A crash, a heavy job or a leak in one client cannot touch another.
- It works at 100+ clients. With a standalone Next build, each container is about 200–350 MB of RAM. One 64 GB VPS holds roughly 120–150 active sites, and we add VPS nodes to grow.
- Idle sites can later **sleep and wake on request** (phase 6).

**One project, two modes.** The same image starts as:
- `APP_MODE=site`: one client's site, CMS, builder and AI (today's app).
- `APP_MODE=platform`: the control plane, serving our own staff and the signup flow.

---

## 2. Phase 0 — Make the single image tenant-ready (no behaviour change)

This phase removes everything that ties the build to one client. AI Vastra must look and behave identically afterwards.

| Task | Where | Notes |
|---|---|---|
| **Build once, run anywhere.** `next build` currently runs at container start against the DB (`docker/entrypoint.sh`). Make the build DB-independent: dynamic rendering + ISR on demand, `generateStaticParams` → `[]`, and `output: 'standalone'` in `next.config.mjs`. The image is built once in CI, and containers only run `migrate` then `start`. | `next.config.mjs`, `docker/entrypoint.sh`, `Dockerfile`, frontend `page.tsx` files | This change is what makes 100 containers practical. |
| **Runtime site URL.** `NEXT_PUBLIC_SITE_URL` is inlined at build time (`src/lib/urls.ts` `SITE_URL`). Read it at runtime from `SITE_URL`, with Site settings → domain as the source of truth. | `src/lib/urls.ts`, `src/payload.config.ts` (serverURL, cors, csrf), `src/proxy.ts` | |
| **Tenant config module.** Add `src/lib/tenant.ts` with `TENANT_ID`, `TENANT_NAME`, plan, feature flags and limits, read from env plus the platform API. Replace hard-coded `'AI Vastra'` / `'Website Builder'` strings with it. | `src/payload.config.ts` (`defaultFromName`, admin meta, SEO `generateTitle`), about 32 files containing brand strings | Today's values become AI Vastra's tenant config. |
| **Media storage driver.** Implement `STORAGE_DRIVER=s3` in `src/storage.ts` with `@payloadcms/storage-s3` (MinIO locally, R2 or S3 later). Use one bucket per tenant. | `src/storage.ts`, `src/collections/Media.ts` | Local stays the default, so nothing changes for dev. |
| **Catch up migrations.** Create the pending migration for `pages.domEdits`, `pages.hideContactBand`, `media.title/description` and the new block `style` fields. | `src/migrations/` | Every tenant DB is migrated by the same set. |
| **Health and readiness endpoints.** Add `/api/av/health` (DB, storage, version) for Caddy and monitoring. | `src/app/(frontend)/api/av/health/route.ts` | |

**Exit check:** AI Vastra runs from the prebuilt image with an S3 or local driver, and a crawl diff (`pnpm crawl:diff`) shows 0 regressions.

---

## 3. Phase 1 — Themes become data (make the frontend dynamic)

The AI Vastra look lives in code today: `src/ui/*`, `src/components/theme/pages/*`, `theme.css`, `design.css` and the ACF templates. Clients need their own look without code forks.

1. **Theme registry** in `src/themes/<id>/`, where each theme is `{ manifest, templates, css, sections }`.
   - Move the current code into **`themes/aivastra`** unchanged.
   - Add **`themes/starter`**: a clean, generic theme built **only from the block/section library** (`src/blocks/config.ts`, `src/components/Blocks.tsx`). This is the default for new clients and the one the AI builds with.
2. **Site settings gains `theme`** (select from the registry) plus **design tokens**:
   - colours, fonts, radius, spacing, button style, header and footer layout, logo and favicon.
   - Tokens render as CSS variables in the frontend layout (`src/app/(frontend)/layout.tsx`).
3. **Template resolver** `src/lib/templates.tsx` asks the active theme for a page's template, with a fallback to the starter theme's `DefaultPage`.
4. **Header and footer** come from the `navigation` and `global-content` globals for every theme.
   - Today `src/ui/shell.tsx` hard-codes the AI Vastra logo path, so the logo moves into settings.
5. **Section library growth.** Aim for 40–60 well-designed, token-driven sections (hero, feature grids, pricing, testimonials, FAQ, CTA, gallery, team, stats, logos, blog feed, contact, footer variants). This is what the AI composes sites from.
6. **Starter templates (site kits):** JSON exports of full sites, made of pages, sections, menus and settings, for each industry. They are applied at provisioning with the existing Export & Import tool (`src/components/admin/ExportImport.tsx`).

**Exit check:** AI Vastra unchanged on `themes/aivastra`. A fresh tenant on `starter` with tokens changed looks fully branded, with no code edits.

---

## 4. Phase 2 — Control plane (`APP_MODE=platform`)

The control plane has its own small database and runs from the same codebase. In platform mode it uses its own Payload config that loads only these platform collections, under `src/platform/*`.

**Platform collections**
- `tenants`: slug, name, status (`provisioning` / `active` / `suspended` / `archived`), plan, theme, domains, database name, bucket, container node, created by, owner email, feature flags, limits.
- `plans`: price, limits (pages, storage GB, team seats, AI credits per month, custom domain, white-label).
- `platform-users`: our staff, with roles owner / support / billing. Separate from client users.
- `subscriptions`, `invoices`, `usage-records` (AI tokens, storage, bandwidth, per tenant per day).
- `site-kits`: the starter templates.
- `audit-events`: every platform action, with who, what and when.

**Platform screens** (same `(dash)` UI style)
- Clients list and detail: status, plan, domains, usage, "Open CMS as support" (audited impersonation), suspend or resume, delete.
- New client wizard for the agency flow: name → domain → kit/theme → owner email → **Create**.
- Public **signup** for the self-service flow: email verify → choose kit → AI brief (optional) → site live on `name.ourplatform.com`.
- Plans and billing (Razorpay / Stripe), usage dashboards, AI cost per client.
- Nodes and health: containers per VPS, failing sites, backup status.

**Exit check:** creating a tenant from the UI produces a working site plus CMS login in under 2 minutes.

---

## 5. Phase 3 — Provisioning and lifecycle (the "one click")

A `provisioner` service runs inside platform mode as a job queue on Redis. It talks to the Docker Engine API on each node through a restricted socket proxy, never the raw socket.

**Create tenant**
1. `CREATE DATABASE t_<slug>` and a dedicated DB role with access to that DB only.
2. Create a MinIO bucket and an access key scoped to it.
3. Generate per-tenant secrets: `PAYLOAD_SECRET`, `REVALIDATE_SECRET`, AI encryption key. Store them encrypted in the platform DB, never in git.
4. Start container `site-<slug>` from the current image tag with its env. The entrypoint runs `payload migrate` on its own DB.
5. Seed the site: apply the chosen site kit, Site settings (name, domain, theme, tokens) and the owner **admin user**. Email the owner a set-password link.
6. Register the domain in Caddy (`<slug>.ourplatform.com` immediately; custom domain after DNS check).
7. Mark the tenant `active` and write audit events.

**Other lifecycle actions**
- **Suspend:** stop the container, and Caddy serves a "site paused" page.
- **Resume:** start it again.
- **Delete:** archive first, with a 30-day grace period holding a final backup. After that, drop the DB, the bucket and the secrets.
- **Rename or change domain:** update Caddy and Site settings. The old domain 301-redirects for 90 days.

**Upgrades (rolling release of new versions)**
1. Build image `vX.Y.Z` once.
2. Platform upgrades a **canary group** first (internal + AI Vastra). Each container runs migrations on start; health is checked; the canary is watched for 30 minutes.
3. Then batches of 10. A failed migration or health check stops the rollout and rolls back that tenant to the previous tag and its pre-upgrade DB snapshot.
4. Platform shows the version per tenant.

**Migration rule:** migrations must be **backward-compatible across one version** (expand → migrate → contract), so old and new containers both work during a rollout.

---

## 6. Phase 4 — Accounts, logins and permissions

- **Client users live in the client's own DB.** The existing `users` collection and roles (`admin`, `seo`, `editor`, subscriber), `requireStaff()` (`src/lib/dash/session.ts`), 2FA (`src/lib/totp.ts`) and API keys are all unchanged.
- A client logs in at **`https://their-domain/admin`** or `https://<slug>.ourplatform.com/admin`.
- **Owner role:** add `owner` above `admin` per site. Owners can manage billing (linked to the platform), team seats and domains. The plan's seat limit is enforced on user create.
- **Team invites:** email invite → set password → role. Extend `src/collections/Users.ts`.
- **Platform support access:** "Open CMS as support" issues a short-lived signed token (platform-signed JWT, 15 min) that the site accepts for a read/write **support** session.
  - Every support session is logged in the site's `activity-log` and in the platform `audit-events`.
  - The client can switch support access off.
- **Optional enterprise SSO** (per tenant, plan-gated): OIDC/SAML login (Google Workspace, Azure AD) mapped to roles.
- **Self-service account page:** profile, password, 2FA, sessions (sign out everywhere), API keys, login history.

---

## 7. Phase 5 — AI builder at platform scale

- **Per-tenant AI settings stay in the tenant DB.** This is the existing encrypted `AiSettings` global, `src/collections/AiSessions.ts`.
- **Plan-based AI.** Use the client's own key, or the **platform key** with monthly credits.
- **Metering.** Every call through `src/lib/ai/provider.ts` reports tokens and images to the platform (`usage-records`). The site enforces the plan's monthly cap and shows remaining credits in Settings → AI.
- **Generate a full site from a brief.** Business, audience, tone and pages produce pages, sections, menus, SEO and images (`gen://` images via `src/lib/ai/images.ts`). The result is a preview first, then "Apply" creates drafts. This flow is also used in signup.
- **Guardrails** (already in place):
  - selection-scoped edits
  - library-validated images
  - honest "could not do that" replies
  - Undo
  - activity log for every AI change
  - plan limits on what the AI may publish (draft-only by default)

---

## 8. Phase 6 — Enterprise operations

| Area | Plan |
|---|---|
| **Backups** | Nightly `pg_dump` per tenant DB plus MinIO bucket sync, encrypted with restic to an offsite target. Retention: 7 daily, 4 weekly, 6 monthly. WAL archiving for point-in-time restore on the Postgres server. "Restore to new site" is available from the platform. The quarterly restore drill is documented. |
| **Monitoring** | Prometheus (container CPU/RAM, Postgres, Caddy), Grafana dashboards, Loki for logs tagged with `tenant`, and alerts (site down, 5xx rate, disk > 80%, backup failed) to email or Slack. |
| **Security** | Per-tenant DB roles, MinIO keys and secrets. Docker socket only through a proxy. Containers run non-root with read-only filesystems and resource limits (`mem_limit`, `cpus`). Caddy adds HSTS and security headers, plus CSP per site. Login rate limits, which Payload already has, plus Redis-backed IP limits. Secrets are encrypted at rest. Dependencies are scanned in CI. |
| **Domains and TLS** | Caddy `on_demand_tls` asks the platform `/api/platform/domain-allowed?host=` before issuing, so only registered domains get certificates. A DNS-check wizard guides clients to add a CNAME or A record. |
| **Email** | Platform SMTP by default (per-tenant from-name and reply-to). The client can bring their own SMTP (existing `SMTP_*` per tenant). SPF/DKIM guidance is included in the domain wizard. |
| **Environments** | Every client gets **staging**: a second DB `t_<slug>_staging` on its own staging domain. "Push staging → live" copies content. Indexing stays blocked everywhere except live (existing `src/lib/env.ts` rules). |
| **Scale** | Add VPS nodes, and the platform places new tenants on the least-loaded node. Sleep idle sites by stopping the container after N hours idle, with Caddy waking it on the next request. Large clients get a dedicated node. |
| **Compliance** | Data export per tenant (existing Export & Import plus media zip), "delete my data", audit trail, and privacy tools (existing `src/components/admin/Privacy.tsx`). |

---

## 9. WordPress-parity backlog (per site, after phases 0–4)

- **Already built:** posts and pages, taxonomies, media gallery, menus, roles, comments, forms, SEO (Rank Math style), redirects, sitemaps, revisions, drafts and scheduling, trash, import/export, visual builder, classic editor, backups, site health.
- **To build, in priority order:**
  1. **Custom content types and fields** (ACF / CPT UI), defined per site as data and stored as JSON fields so no DB migration is needed per client.
  2. **Site search** (Postgres full-text).
  3. **Multi-language** (per-page translations and hreflang).
  4. **Webhooks + public API keys** (per site).
  5. **Theme customizer** (live token editor).
  6. **Widgets areas.**
  7. **Extensions/apps** (feature flags per plan, shown as installable apps).
  8. **E-commerce** (later, optional).

---

## 10. Roadmap and order

| Phase | Outcome | Rough size |
|---|---|---|
| 0 | Single prebuilt image, runtime config, S3 media, migrations caught up | 1–2 weeks |
| 1 | Theme registry + starter theme + design tokens + site kits | 2–3 weeks |
| 2 | Control plane (tenants, plans, platform users, screens) | 2–3 weeks |
| 3 | Provisioner + Caddy domains + rolling upgrades | 2 weeks |
| 4 | Owner role, invites, support access, account page | 1–2 weeks |
| 5 | AI metering + full-site generation in signup | 2 weeks |
| 6 | Backups, monitoring, staging, security hardening, idle sleep | 2–3 weeks |
| 7+ | WordPress-parity backlog | ongoing |

Each phase ships separately, and AI Vastra keeps running on every step. Each phase gets its own detailed task list before work starts.

---

## 11. Key files to touch (representative)

- Config and runtime:
  - `src/payload.config.ts` (brand strings, URL/CORS/CSRF from runtime config, platform-mode config split)
  - `src/lib/urls.ts`
  - `src/lib/env.ts`
  - new `src/lib/tenant.ts`
- Build and deploy:
  - `next.config.mjs`
  - `Dockerfile`
  - `docker/entrypoint.sh`
  - `docker-compose.yml` (add Caddy, MinIO, Redis, platform service)
  - `Makefile` (`make tenant-create SLUG=…` for ops)
- Storage: `src/storage.ts`, `src/collections/Media.ts`.
- Themes:
  - move `src/ui/*` and `src/components/theme/*` → `src/themes/aivastra/`
  - new `src/themes/starter/`
  - `src/lib/templates.tsx`
  - `src/app/(frontend)/layout.tsx`
  - `src/globals/index.ts` (SiteSettings: theme + tokens)
- Platform: new `src/platform/*` (collections, provisioner, API), `src/app/(platform)/*` (screens), `src/app/(frontend)/api/platform/*`.
- Accounts: `src/collections/Users.ts`, `src/lib/dash/session.ts`, `src/access/*`.
- AI: `src/lib/ai/provider.ts` (metering hook), `src/lib/ai/*`.

**Reuse, don't rebuild**
- `requireStaff()` and the `(dash)` UI.
- Export & Import for site kits.
- `crawlersBlocked()` rules for staging.
- Activity log and `AiSettings` encryption.
- Backups tool (`src/components/admin/Backups.tsx`) logic for per-tenant dumps.

---

## 12. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Container count and RAM at 100+ clients | Standalone build, memory limits, idle sleep, multi-node placement. |
| A migration breaks some tenants mid-rollout | Expand/contract migrations, canary + batches, per-tenant pre-upgrade snapshot and auto-rollback. |
| Moving the AI Vastra theme breaks the live look | Move files unchanged, then run `pnpm crawl:diff` + visual screenshot diff before release. |
| Secrets leakage across tenants | Per-tenant DB roles, buckets and keys, secrets encrypted in the platform DB, never shared env files. |
| Payload's one-DB-per-process limit | Accepted by design (container per tenant). Revisit a shared runtime only if cost demands it. |

---

## 13. Verification (per phase)

- **Phase 0:**
  - Build the image once and run AI Vastra from it.
  - `pnpm crawl:diff` shows 0 regressions.
  - Admin, builder, AI chat, media gallery and the editor all work.
  - Upload goes to MinIO when `STORAGE_DRIVER=s3`.
- **Phase 1:**
  - AI Vastra pixel-diff matches.
  - A new tenant on the starter theme with custom tokens renders correctly on desktop and mobile (Playwright screenshots).
- **Phases 2–3:**
  - Create 3 tenants from the platform UI. Each has its own DB (`\l`), bucket and container.
  - Each site and `/admin` login works with its own owner account.
  - Users and content are not visible across tenants (cross-login attempt fails).
  - Suspend, resume and delete work.
  - Rolling upgrade across the 3 tenants with one forced-failing migration rolls that tenant back.
- **Phase 4:** invite flow, owner role, seat limits, support session appears in both audit logs.
- **Phase 5:** AI usage appears in the platform per tenant, and the cap blocks further calls with a clear message.
- **Phase 6:**
  - A backup restored to a new site is identical.
  - Alerts fire on a stopped container.
  - Idle site sleeps and wakes on request.
  - Staging stays `noindex`.
