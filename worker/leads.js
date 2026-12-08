/**
 * Lead counting without cookies (OpsVera SEO plan, task 10).
 *
 * Counts, per month: quote form submissions that were sent, and taps on the phone
 * number and email links. Only the month, the kind of lead and a number are stored:
 * no IP address, no cookie, no personal details, so the privacy policy is unchanged.
 *
 * Storage: one SQLite-backed Durable Object (binding LEADS, free plan).
 * Report: GET /api/leads?key=… shows the monthly totals. It stays switched off (404)
 * until the account owner adds a LEADS_KEY secret in Cloudflare; the key is never
 * stored in code.
 */
import { DurableObject } from 'cloudflare:workers'

export const LEAD_TYPES = ['quote', 'call', 'email']

export class LeadCounter extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env)
    ctx.storage.sql.exec(
      'CREATE TABLE IF NOT EXISTS counts (month TEXT NOT NULL, type TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (month, type))',
    )
  }

  add(type) {
    const month = new Date().toISOString().slice(0, 7)
    this.ctx.storage.sql.exec(
      'INSERT INTO counts (month, type, n) VALUES (?, ?, 1) ON CONFLICT (month, type) DO UPDATE SET n = n + 1',
      month,
      type,
    )
  }

  report() {
    return this.ctx.storage.sql.exec('SELECT month, type, n FROM counts ORDER BY month DESC, type').toArray()
  }
}

const counter = (env) => env.LEADS.get(env.LEADS.idFromName('all'))

/** Add one lead of this type. Never throws: counting must not break the form. */
export async function countLead(env, type) {
  if (!env.LEADS || !LEAD_TYPES.includes(type)) return
  try {
    await counter(env).add(type)
  } catch (err) {
    console.error('lead count failed', err)
  }
}

/** POST /api/event {"type":"call"|"email"}: sent by the browser when a phone or email link is tapped. */
export async function handleEvent(request, env) {
  if (request.method !== 'POST') return new Response(null, { status: 405 })
  if (env.QUOTE_LIMITER) {
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown'
    const { success } = await env.QUOTE_LIMITER.limit({ key: `event:${ip}` })
    if (!success) return new Response(null, { status: 204 })
  }
  let type = ''
  try {
    const body = await request.text()
    if (body.length <= 200) type = JSON.parse(body)?.type
  } catch {
    type = ''
  }
  if (type === 'call' || type === 'email') await countLead(env, type)
  return new Response(null, { status: 204 })
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

/** GET /api/leads?key=…: monthly totals for the owner. Off (404) until LEADS_KEY is set. */
export async function handleReport(request, env) {
  const key = new URL(request.url).searchParams.get('key') || ''
  if (!env.LEADS || !env.LEADS_KEY || key.length !== env.LEADS_KEY.length || key !== env.LEADS_KEY) {
    return new Response('Not found', { status: 404 })
  }
  const rows = await counter(env).report()
  const months = [...new Set(rows.map((r) => r.month))]
  const get = (m, t) => rows.find((r) => r.month === m && r.type === t)?.n ?? 0
  const body = months.length
    ? months
        .map((m) => `<tr><td>${esc(m)}</td>${LEAD_TYPES.map((t) => `<td>${get(m, t)}</td>`).join('')}</tr>`)
        .join('')
    : '<tr><td colspan="4">No leads counted yet.</td></tr>'
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>EagleWing leads</title>
<style>body{font-family:system-ui,sans-serif;margin:24px;color:#1b1f27}table{border-collapse:collapse}td,th{padding:6px 14px;border-bottom:1px solid #ddd;text-align:left}th{font-size:12px;text-transform:uppercase;color:#5b6472}</style></head>
<body><h1>Website leads by month</h1><table><tr><th>Month</th><th>Quote forms sent</th><th>Phone taps</th><th>Email taps</th></tr>${body}</table>
<p style="color:#5b6472;font-size:13px">Counts only: no names, numbers or IP addresses are stored. A tap means someone opened the phone or email link; it does not prove a call was made.</p></body></html>`
  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' },
  })
}
