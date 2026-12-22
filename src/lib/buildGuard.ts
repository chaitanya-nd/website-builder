import { connection } from 'next/server'

/**
 * The production image is compiled WITHOUT a database (one image serves every client; each client's data lives in
 * its own database). With WB_BUILD_NO_DB=1 every route that needs the database opts out of prerendering during
 * `next build` and renders on request instead (the data layer is cached with unstable_cache either way).
 * Normal builds against a real database are unaffected.
 */
export async function skipPrerender() {
  if (process.env.WB_BUILD_NO_DB === '1' && process.env.NEXT_PHASE === 'phase-production-build') await connection()
}
export const guarded = <A extends unknown[], R>(fn: (...a: A) => Promise<R>) => async (...a: A): Promise<R> => { await skipPrerender(); return fn(...a) }
