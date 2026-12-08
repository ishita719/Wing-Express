/**
 * EagleWing Express — Cloudflare Worker entry.
 *
 * - www.eaglewingexpress.ca → 301 redirect to https://eaglewingexpress.ca
 * - http://, trailing slash, .html and /index.html → 301 to the clean https URL
 * - /api/quote → quote form handler (validated + rate limited)
 * - /api/event, /api/leads → cookie-free lead counts (worker/leads.js)
 * - known pages → the static site in /dist (Workers Static Assets)
 * - unknown pages → the site's 404 page with a real 404 status
 * - *.workers.dev → X-Robots-Tag: noindex so only the real domain is indexed
 */
import { handleQuote, json } from './quote.js'
import { handleEvent, handleReport } from './leads.js'

// Durable Object class for the lead counter (binding LEADS in wrangler.jsonc)
export { LeadCounter } from './leads.js'

const PRIMARY_HOST = 'eaglewingexpress.ca'
const ROUTES = new Set([
  '/', '/about', '/services', '/how-it-works', '/coverage', '/faq', '/contact', '/terms', '/privacy',
  '/tailgate-delivery', '/mainland-freight', '/freight/nanaimo', '/freight/victoria',
])

function withHeaders(res, extra) {
  const out = new Response(res.body, res)
  for (const [k, v] of Object.entries(extra)) out.headers.set(k, v)
  return out
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const isWorkersDev = url.hostname.endsWith('.workers.dev')

    if (url.hostname === `www.${PRIMARY_HOST}`) {
      url.hostname = PRIMARY_HOST
      url.protocol = 'https:'
      return Response.redirect(url.toString(), 301)
    }

    // One address per page for Google: http → https, and /about/, /about.html, /index.html
    // → the clean URL, all as permanent (301) redirects.
    if (url.hostname === PRIMARY_HOST && (request.method === 'GET' || request.method === 'HEAD')) {
      let clean = url.pathname
      if (clean === '/index.html') clean = '/'
      else if (clean.length > 1 && clean.endsWith('/')) clean = clean.replace(/\/+$/, '')
      else if (clean.endsWith('.html') && ROUTES.has(clean.slice(0, -5))) clean = clean.slice(0, -5)
      if (url.protocol === 'http:' || clean !== url.pathname) {
        url.protocol = 'https:'
        url.pathname = clean
        return Response.redirect(url.toString(), 301)
      }
    }

    // The custom domain is live: send visitors of the production workers.dev address there
    // (one address for search engines). Preview URLs (<id>-wing-express.…) are left alone.
    if (isWorkersDev && url.hostname.startsWith('wing-express.') && env.REDIRECT_WORKERS_DEV === 'true') {
      url.hostname = PRIMARY_HOST
      url.protocol = 'https:'
      return Response.redirect(url.toString(), 301)
    }

    if (url.pathname === '/api/quote') {
      if (request.method !== 'POST') return json({ ok: false, error: 'Method not allowed' }, 405)
      return handleQuote(request, env)
    }

    // Public settings for the quote form: the Turnstile site key (empty until the
    // TURNSTILE_SITE_KEY secret is set; then the form shows the bot check).
    if (url.pathname === '/api/config') {
      // Only offer the widget when the server can also verify it (both keys set).
      const key = env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET ? env.TURNSTILE_SITE_KEY : ''
      return new Response(JSON.stringify({ turnstileSiteKey: key }), {
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
      })
    }

    if (url.pathname === '/api/event') return handleEvent(request, env)
    if (url.pathname === '/api/leads') return handleReport(request, env)

    if (url.pathname.startsWith('/api/')) return json({ ok: false, error: 'Not found' }, 404)

    // Paths without a file extension that are not real pages get the 404 page (noindex) with status 404.
    const path = url.pathname.replace(/\/+$/, '') || '/'
    const looksLikePage = !/\.[a-z0-9]+$/i.test(path)
    let res
    if (looksLikePage && !ROUTES.has(path) && path !== '/index.html') {
      const notFound = await env.ASSETS.fetch(new Request(new URL('/404', url), request))
      res = new Response(notFound.body, { status: 404, headers: notFound.headers })
    } else {
      res = await env.ASSETS.fetch(request)
    }

    if (isWorkersDev) res = withHeaders(res, { 'X-Robots-Tag': 'noindex, nofollow' })
    return res
  },
}
