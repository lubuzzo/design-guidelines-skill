// A safe stage for using an interface: opens a page in Chrome with simulated answers and
// blocks every request that is neither the page's own origin nor simulated. Nothing real is touched.
//
//   import { stage } from '<skill>/scripts/stage.mjs'
//   const s = await stage('http://localhost:3000/cart', {
//     device: 'phone',                       // small (320×568), phone (390×664), tablet, desktop
//     mocks: {
//       'GET /api/cart': { items: [] },                       // JSON, status 200
//       'POST /api/pay': { status: 402, body: { code: 'declined' } },
//       '/api/slow': { delay: 4000, body: {} },               // slow answer
//       '/api/down': { fail: true },                          // network failure
//       'GET /api/search': (req) => ({ body: find(req.url) }),// decided per request
//     },
//     storage: { token: 'demo' },            // localStorage, invented values only
//     out: '/tmp/stage',
//   })
//   await s.page.getByRole('button', { name: 'Pay' }).click()
//   s.mock('POST /api/pay', { ok: true })    // change an answer midway
//   await s.shot('after-pay')                // screenshot of what a person sees now
//   s.sent('POST')                           // what the page tried to send
//   s.report()                               // blocked, unanswered, script errors
//   await s.close()
import { createRequire } from 'node:module'
import { mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

const DEPS = process.env.PROBE_DEPS || path.join(tmpdir(), 'interface-probe-deps')
const DEVICES = {
  small: { viewport: { width: 320, height: 568 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  phone: { viewport: { width: 390, height: 664 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, // height left by the browser bars
  tablet: { viewport: { width: 820, height: 1106 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  desktop: { viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 },
}

function chromiumFrom() {
  for (const root of [process.cwd(), DEPS, path.dirname(new URL(import.meta.url).pathname)]) {
    const req = createRequire(path.join(root, 'noop.js'))
    for (const n of ['playwright-core', 'playwright', '@playwright/test']) try { return req(n).chromium } catch {}
  }
  throw new Error(`playwright-core not found. Install it outside the project:\n  npm i --prefix "${DEPS}" playwright-core axe-core`)
}

export async function stage(url, { device = 'phone', mocks = {}, storage = {}, out = 'stage-output', allow = [], context: extra = {} } = {}) {
  if (!DEVICES[device]) throw new Error(`Unknown device "${device}". Use ${Object.keys(DEVICES).join(', ')}.`)
  const chromium = chromiumFrom()
  const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch())
  const context = await browser.newContext({ ...DEVICES[device], serviceWorkers: 'block', ...extra })
  const own = url.startsWith('file:') ? 'file://' : new URL(url).origin
  const answers = new Map(Object.entries(mocks))
  const log = { sent: [], blocked: [], unanswered: [], errors: [] }
  const matches = (key, method, full) => {
    const [, m, p] = key.match(/^(?:([A-Z]+)\s+)?(.+)$/)
    if (m && m !== method) return false
    if (/^https?:/.test(p)) return full.startsWith(p)
    const { pathname, search } = new URL(full)
    const target = p.includes('?') ? pathname + search : pathname
    return p.includes('*') ? new RegExp(`^${p.replace(/[.+^${}()|[\]\\?]/g, '\\$&').replace(/\*/g, '.*')}$`).test(target) : target === p
  }
  await context.route('**/*', async (route) => {
    const r = route.request(), full = r.url(), method = r.method()
    if (/^(data|blob|about):/.test(full)) return route.continue()
    const isCall = ['fetch', 'xhr', 'ping', 'eventsource'].includes(r.resourceType()) || method !== 'GET'
    if (isCall && method !== 'OPTIONS') log.sent.push({ method, url: full, body: r.postData() })
    const key = [...answers.keys()].reverse().find((k) => matches(k, method, full))
    const cors = { 'access-control-allow-origin': r.headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': r.headers()['access-control-request-headers'] || '*', 'access-control-allow-methods': 'GET,POST,PUT,PATCH,DELETE' }
    if (key === undefined && method === 'OPTIONS' && [...answers.keys()].some((k) => matches(k.replace(/^[A-Z]+\s+/, ''), method, full))) return route.fulfill({ status: 204, headers: cors })
    if (key !== undefined) {
      let a = answers.get(key)
      if (typeof a === 'function') a = await a({ method, url: full, body: r.postData(), headers: r.headers() })
      const shaped = a && typeof a === 'object' && !Array.isArray(a) && ['status', 'body', 'delay', 'fail'].some((k) => k in a) && Object.keys(a).every((k) => ['status', 'body', 'delay', 'fail', 'headers'].includes(k))
      const { status = 200, body = shaped ? null : a, delay = 0, fail = false, headers = {} } = shaped ? a : {}
      if (delay) await new Promise((ok) => setTimeout(ok, delay))
      if (fail) return route.abort('connectionfailed').catch(() => {})
      const text = typeof body === 'string'
      return route.fulfill({ status, headers: { ...cors, 'content-type': text ? 'text/plain; charset=utf-8' : 'application/json', ...headers }, body: body == null ? '' : text ? body : JSON.stringify(body) }).catch(() => {})
    }
    const same = full.startsWith(own)
    // A call to the page's own origin may reach a real backend through a proxy: answer 501 until it is simulated.
    if (same && isCall) { log.unanswered.push(`${method} ${full}`); return route.fulfill({ status: 501, headers: cors, body: '' }) }
    if (same || allow.some((a) => full.startsWith(a))) return route.continue()
    log.blocked.push(`${method} ${full}`)
    return route.abort('blockedbyclient')
  })
  if (context.routeWebSocket) await context.routeWebSocket(/.*/, (ws) => { log.blocked.push(`WS ${ws.url()}`) })
  if (Object.keys(storage).length) await context.addInitScript((kv) => { for (const [k, v] of Object.entries(kv)) if (localStorage.getItem(k) === null) localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)) }, storage)
  const page = await context.newPage()
  page.setDefaultTimeout(6000)
  page.on('pageerror', (e) => log.errors.push(String(e.message).split('\n')[0]))
  page.on('dialog', (d) => { log.errors.push(`Browser ${d.type()}: "${d.message()}" (dismissed)`); d.dismiss().catch(() => {}) })
  mkdirSync(out, { recursive: true })
  await page.goto(url, { waitUntil: 'load', timeout: 20000 })
  await page.waitForTimeout(500)
  const uniq = (xs) => [...new Set(xs)]
  return {
    page, context, log,
    mock: (key, answer) => { answers.delete(key); answers.set(key, answer) },
    sent: (method) => log.sent.filter((x) => !method || x.method === method),
    offline: (on = true) => context.setOffline(on),
    shot: async (name, full = false) => { const file = path.resolve(out, `${name}.png`); await page.screenshot({ path: file, fullPage: full }); return file },
    report: () => { const r = { unanswered: uniq(log.unanswered), blocked: uniq(log.blocked), errors: uniq(log.errors) }; console.log(JSON.stringify(r, null, 1)); return r },
    close: () => browser.close(),
  }
}
