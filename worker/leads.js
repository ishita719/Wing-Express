/**
 * Lead counting without cookies (OpsVera SEO plan, task 10).
 *
 * Counts, per month: quote form submissions that were sent, and taps on the phone
 * number and email links. Only the month, the kind of lead and a number are stored:
 * no IP address, no cookie, no personal details, so the privacy policy is unchanged.
 *
 * Storage: one SQLite-backed Durable Object (binding LEADS, free plan).
 * Abuse limits on /api/event: only "call" or "email" is counted (anything else is
 * ignored), only from a page on our own site (Origin header), and at most 3 per
 * visitor per minute (EVENT_LIMITER), so bots cannot inflate the monthly counts.
 *
 * Report: /api/leads shows a small page where the owner types the key; the page sends
 * it in the X-Leads-Key request header, never in the web address, so it does not end
 * up in browser history or logs. Switched off (404) until the account owner adds a
 * LEADS_KEY secret in Cloudflare; the key is never stored in code.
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

const EVENT_TYPES = ['call', 'email']

/** POST /api/event {"type":"call"|"email"}: sent by the browser when a phone or email link is tapped. */
export async function handleEvent(request, env) {
  if (request.method !== 'POST') return new Response(null, { status: 405 })
  // Only beacons from our own pages: browsers send Origin on POST; other origins are ignored.
  if (request.headers.get('Origin') !== new URL(request.url).origin) return new Response(null, { status: 204 })
  const limiter = env.EVENT_LIMITER || env.QUOTE_LIMITER
  if (limiter) {
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown'
    const { success } = await limiter.limit({ key: `event:${ip}` })
    if (!success) return new Response(null, { status: 204 })
  }
  let type = ''
  try {
    const body = await request.text()
    if (body.length <= 200) type = JSON.parse(body)?.type
  } catch {
    type = ''
  }
  if (EVENT_TYPES.includes(type)) await countLead(env, type)
  return new Response(null, { status: 204 })
}

/** Same length and same characters, compared without stopping at the first difference. */
function sameKey(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

const noStore = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow', 'Referrer-Policy': 'no-referrer' }

// The owner's page: a key box; the script sends the key in the X-Leads-Key header (never in the URL).
const REPORT_PAGE = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>EagleWing leads</title>
<style>body{font-family:system-ui,sans-serif;margin:24px;color:#1b1f27}table{border-collapse:collapse;margin-top:16px}td,th{padding:6px 14px;border-bottom:1px solid #ddd;text-align:left}th{font-size:12px;text-transform:uppercase;color:#5b6472}input{padding:8px;font-size:15px;width:260px}button{padding:8px 14px;font-size:15px}.note{color:#5b6472;font-size:13px}</style></head>
<body><h1>Website leads by month</h1>
<form id="f"><label>Report key <input id="k" type="password" autocomplete="off" required></label> <button>Show</button></form>
<p id="msg" class="note"></p><div id="out"></div>
<p class="note">Counts only: no names, numbers or IP addresses are stored. A tap means someone opened the phone or email link; it does not prove a call was made.</p>
<script>
document.getElementById('f').addEventListener('submit', async (e) => {
  e.preventDefault()
  const msg = document.getElementById('msg'), out = document.getElementById('out')
  msg.textContent = 'Loading…'; out.textContent = ''
  const r = await fetch('/api/leads', { method: 'POST', headers: { 'X-Leads-Key': document.getElementById('k').value } })
  if (r.status === 429) { msg.textContent = 'Too many tries. Wait a minute, then try again.'; return }
  if (!r.ok) { msg.textContent = 'Wrong key.'; return }
  const rows = await r.json(); msg.textContent = ''
  const months = [...new Set(rows.map((x) => x.month))]
  const n = (m, t) => (rows.find((x) => x.month === m && x.type === t) || {}).n || 0
  const t = document.createElement('table')
  t.innerHTML = '<tr><th>Month</th><th>Quote forms sent</th><th>Phone taps</th><th>Email taps</th></tr>'
  if (!months.length) t.insertRow().insertCell().textContent = 'No leads counted yet.'
  for (const m of months) { const tr = t.insertRow(); for (const v of [m, n(m, 'quote'), n(m, 'call'), n(m, 'email')]) tr.insertCell().textContent = v }
  out.appendChild(t)
})
</script></body></html>`

/**
 * /api/leads: GET shows the key page; POST with the X-Leads-Key header returns the
 * monthly totals as JSON. Off (404) until the LEADS_KEY secret is set. A key in the
 * web address is not accepted.
 */
export async function handleReport(request, env) {
  if (!env.LEADS || !env.LEADS_KEY) return new Response('Not found', { status: 404 })
  if (request.method === 'GET') {
    return new Response(REPORT_PAGE, { headers: { 'Content-Type': 'text/html; charset=utf-8', ...noStore } })
  }
  if (request.method !== 'POST') return new Response(null, { status: 405 })
  // Slow down key guessing: the same per-visitor limit as the beacons.
  const limiter = env.EVENT_LIMITER || env.QUOTE_LIMITER
  if (limiter) {
    const { success } = await limiter.limit({ key: `report:${request.headers.get('CF-Connecting-IP') || 'unknown'}` })
    if (!success) return new Response(JSON.stringify({ ok: false }), { status: 429, headers: { 'Content-Type': 'application/json', ...noStore } })
  }
  if (!sameKey(request.headers.get('X-Leads-Key') || '', env.LEADS_KEY)) {
    return new Response(JSON.stringify({ ok: false }), { status: 403, headers: { 'Content-Type': 'application/json', ...noStore } })
  }
  const rows = await counter(env).report()
  return new Response(JSON.stringify(rows), { headers: { 'Content-Type': 'application/json', ...noStore } })
}
