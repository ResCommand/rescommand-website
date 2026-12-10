import { NextResponse } from 'next/server'
import { demoFormSchema, type DemoFormValues } from '@/lib/demoSchema'
import { SITE } from '@/lib/constants'

/**
 * Demo booking endpoint.
 *
 * Validates the submission, emails the lead to the team (DEMO_NOTIFY_EMAIL) and
 * sends the visitor a short confirmation, both through Resend. If the request
 * cannot be delivered the route says so: the form then tells the visitor to
 * email us instead of promising a reply that would never come.
 */

const RESEND_URL = 'https://api.resend.com/emails'

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

async function sendEmail(apiKey: string, payload: Record<string, unknown>) {
  const res = await fetch(RESEND_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) {
    throw new Error(`Resend responded ${res.status}: ${await res.text()}`)
  }
}

function teamEmail(lead: DemoFormValues) {
  const rows: [string, string][] = [
    ['Name', `${lead.firstName} ${lead.lastName}`],
    ['Email', lead.email],
    ['Restaurant', lead.restaurantName],
    ['Locations', lead.locations],
    ['Biggest pain point', lead.painPoint],
    ['Notes', lead.message || '—'],
  ]
  return {
    subject: `Demo request: ${lead.restaurantName} (${lead.firstName} ${lead.lastName})`,
    text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
    html: `<table cellpadding="6">${rows
      .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v)}</td></tr>`)
      .join('')}</table>`,
  }
}

function visitorEmail(lead: DemoFormValues) {
  const text = [
    `Hi ${lead.firstName},`,
    '',
    `Thanks for asking for a ResCommand demo for ${lead.restaurantName}. We'll email you within one business day to set a time.`,
    '',
    `If you'd like a head start, the 2-minute demo is at ${SITE.url}/demo, and you can reply to this email with any questions.`,
    '',
    'The ResCommand team',
  ].join('\n')
  return { subject: 'We got your ResCommand demo request', text }
}

export async function POST(request: Request) {
  let json: unknown
  try {
    json = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const parsed = demoFormSchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', issues: parsed.error.flatten() },
      { status: 422 },
    )
  }

  const lead = parsed.data
  const apiKey = process.env.RESEND_API_KEY
  const notifyTo = process.env.DEMO_NOTIFY_EMAIL
  const from = process.env.EMAIL_FROM

  if (!apiKey || !notifyTo || !from) {
    // Never report success for a lead nobody will see.
    console.error('[demo] RESEND_API_KEY, DEMO_NOTIFY_EMAIL or EMAIL_FROM is not set; lead not delivered', {
      restaurant: lead.restaurantName,
    })
    return NextResponse.json({ error: 'Demo requests are not being delivered right now' }, { status: 503 })
  }

  try {
    const team = teamEmail(lead)
    await sendEmail(apiKey, { from, to: [notifyTo], reply_to: lead.email, ...team })
  } catch (error) {
    console.error('[demo] could not deliver lead to the team', error)
    return NextResponse.json({ error: 'Could not deliver the request' }, { status: 502 })
  }

  // The team has the lead; a failed courtesy email must not fail the request.
  try {
    const visitor = visitorEmail(lead)
    await sendEmail(apiKey, { from, to: [lead.email], reply_to: notifyTo, ...visitor })
  } catch (error) {
    console.error('[demo] lead delivered, confirmation email failed', error)
  }

  return NextResponse.json({ ok: true }, { status: 200 })
}
