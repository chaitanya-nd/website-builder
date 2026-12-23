/**
 * The product landing page ("/" on the platform host).
 *
 * Only the platform host (PLATFORM_ENABLED=true, not a client site) shows it. Client sites run with APP_MODE=site
 * and keep their own home page, so nothing here ever leaks into a client's website.
 * Env is read at request time (not at build time) so one prebuilt image works everywhere.
 */
export const landingEnabled = () => process.env.PLATFORM_ENABLED === 'true' && process.env.APP_MODE !== 'site'

/** Show "Create your site" (self-service signup) when the operator has turned signup on. */
export const landingSignupOn = () => process.env.PLATFORM_SIGNUP === 'true'

/** Where "/" is internally rewritten to on the platform host. A namespaced path so it can never shadow a client's CMS page. */
export const LANDING_PATH = '/platform/home'
