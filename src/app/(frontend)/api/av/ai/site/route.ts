import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { userCan } from '@/access/caps'
import { AiError } from '@/lib/ai/provider'
import { applySite, cleanBrief, proposeLogged } from '@/lib/ai/siteRun'

export const dynamic = 'force-dynamic'
export const maxDuration = 300

/** Editor-facing: POST {action:'plan', brief} → proposal; POST {action:'apply', proposal, publish} → saves it. */
export async function POST(req: Request) {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: req.headers })
  if (!user) return NextResponse.json({ error: 'Not logged in.' }, { status: 401 })
  if (!(await userCan(payload, user, 'use_ai')) || !(await userCan(payload, user, 'edit_theme_options')))
    return NextResponse.json({ error: 'Your role cannot build whole sites with the AI.' }, { status: 403 })
  const body: any = await req.json().catch(() => ({}))
  try {
    if (body.action === 'apply') {
      const r = await applySite(payload, body.proposal, { publish: body.publish === true })
      return NextResponse.json({ ok: true, ...r })
    }
    const brief = cleanBrief(body.brief)
    if (!brief) return NextResponse.json({ error: 'Describe the business in a sentence or two.' }, { status: 400 })
    const proposal = await proposeLogged(payload, brief, { id: user.id, email: (user as any).email })
    return NextResponse.json({ ok: true, proposal })
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || 'Something went wrong.' }, { status: e instanceof AiError ? e.status : 500 })
  }
}
