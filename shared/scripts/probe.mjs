#!/usr/bin/env node
// Measures rendered pages: axe-core, target sizes, overflow, text sizes, enlarged text, focus visibility,
// reduced motion, layout shift, LCP element, page weight and screenshots, per form factor.
// It loads pages, scrolls and presses Tab. It never clicks, types or submits.
import { createRequire } from 'node:module'
import { mkdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

const DEPS = process.env.PROBE_DEPS || path.join(tmpdir(), 'interface-probe-deps')
const HELP = `Usage: node probe.mjs <url> [<url>...] [options]

  --out <dir>          where report.json and screenshots go (default: ./probe-output)
  --viewports <list>   phone,tablet,desktop (default: all three)
  --tabs <n>           how many Tab presses to follow (default: 30)
  --storage <file>     Playwright storageState JSON, for pages behind a login
  --scheme <s>         light | dark | both (default: both)
  --wait <ms>          extra settle time after load (default: 800)

Needs playwright-core (or playwright) and axe-core. If they are not in the project:
  npm i --prefix "${DEPS}" playwright-core axe-core
It uses the installed Chrome, or Playwright's Chromium if Chrome is missing.`

const VIEWPORTS = {
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  tablet: { viewport: { width: 820, height: 1180 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
}

function parseArgs(argv) {
  const o = { urls: [], out: 'probe-output', viewports: Object.keys(VIEWPORTS), tabs: 30, scheme: 'both', wait: 800 }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a === '--help' || a === '-h') { console.log(HELP); process.exit(0) }
    else if (a === '--out') o.out = argv[++i]
    else if (a === '--viewports') o.viewports = argv[++i].split(',')
    else if (a === '--tabs') o.tabs = Number(argv[++i])
    else if (a === '--storage') o.storage = argv[++i]
    else if (a === '--scheme') o.scheme = argv[++i]
    else if (a === '--wait') o.wait = Number(argv[++i])
    else if (/^(https?|file):/.test(a)) o.urls.push(a)
    else { console.error(`Unknown argument: ${a}\n\n${HELP}`); process.exit(1) }
  }
  const bad = o.viewports.filter((v) => !VIEWPORTS[v])
  if (bad.length) { console.error(`Unknown viewport: ${bad.join(', ')}. Use phone, tablet or desktop.`); process.exit(1) }
  if (!o.urls.length) { console.error(HELP); process.exit(1) }
  return o
}

function loadDeps() {
  const roots = [process.cwd(), DEPS, path.dirname(new URL(import.meta.url).pathname)]
  const find = (names) => {
    for (const r of roots) {
      const req = createRequire(path.join(r, 'noop.js'))
      for (const n of names) { try { return { mod: req(n), file: req.resolve(n), req } } catch {} }
    }
  }
  const pw = find(['playwright-core', 'playwright', '@playwright/test'])
  const axe = find(['axe-core'])
  if (!pw || !axe) {
    console.error(`Missing ${!pw ? 'playwright-core ' : ''}${!axe ? 'axe-core' : ''}. Install once, outside the project:\n  npm i --prefix "${DEPS}" playwright-core axe-core`)
    process.exit(2)
  }
  return { chromium: pw.mod.chromium, axeSource: axe.mod.source, axeVersion: axe.mod.version }
}

// Runs before any page script, so early paints and shifts are caught.
const observe = () => {
  const p = (window.__probe = { cls: 0, shifts: [], lcp: null, long: 0 })
  const name = (n) => n?.nodeType === 1 ? n.tagName.toLowerCase() + (n.id ? `#${n.id}` : '') + (typeof n.className === 'string' && n.className ? '.' + n.className.trim().split(/\s+/).slice(0, 3).join('.') : '') : String(n?.nodeName || '?')
  const on = (type, fn) => { try { new PerformanceObserver((l) => l.getEntries().forEach(fn)).observe({ type, buffered: true }) } catch {} }
  on('layout-shift', (e) => {
    if (e.hadRecentInput) return
    p.cls += e.value
    if (e.value > 0.005) p.shifts.push({ value: +e.value.toFixed(4), at: Math.round(e.startTime), nodes: (e.sources || []).slice(0, 3).map((s) => name(s.node)) })
  })
  on('largest-contentful-paint', (e) => {
    p.lcp = { ms: Math.round(e.startTime), element: name(e.element), url: (e.url || '').slice(0, 200), loading: e.element?.getAttribute?.('loading') || null, fetchpriority: e.element?.getAttribute?.('fetchpriority') || null }
  })
  on('longtask', (e) => { p.long += Math.max(0, e.duration - 50) })
}

// Serialized into the page.
const inspect = ({ kind }) => {
  const vw = document.documentElement.clientWidth
  const sel = (e) => {
    const t = e.tagName.toLowerCase()
    if (e.id) return `${t}#${e.id}`
    const c = typeof e.className === 'string' ? e.className.trim().split(/\s+/).filter(Boolean).slice(0, 4).join('.') : ''
    return t + (c ? `.${c}` : '')
  }
  const label = (e) => (e.getAttribute('aria-label') || e.innerText || e.getAttribute('title') || e.getAttribute('placeholder') || e.getAttribute('name') || '').trim().replace(/\s+/g, ' ').slice(0, 50)
  const shown = (e) => {
    const r = e.getBoundingClientRect()
    if (r.width < 1 || r.height < 1) return false
    if (e.checkVisibility && !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false
    return true
  }
  const srOnly = (e) => { const r = e.getBoundingClientRect(); return r.width <= 2 || r.height <= 2 }
  const fixedOrClipped = (e) => {
    for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) {
      const o = getComputedStyle(p).overflowX
      if (o !== 'visible') return true
    }
    return false
  }
  const out = { kind, vw }

  // Overflow: elements past the right edge that no ancestor clips or scrolls.
  out.scrollsSideways = document.documentElement.scrollWidth > vw + 1
  out.overflowing = out.scrollsSideways
    ? [...document.body.querySelectorAll('*')].filter((e) => shown(e) && e.getBoundingClientRect().right > vw + 1 && !fixedOrClipped(e)).slice(0, 8).map((e) => ({ el: sel(e), right: Math.round(e.getBoundingClientRect().right) }))
    : []

  // Targets. A link inside running text is exempt (WCAG 2.5.8 inline exception).
  const inlineLink = (e) => e.tagName === 'A' && getComputedStyle(e).display === 'inline' && e.parentElement && e.parentElement.innerText.trim().length > e.innerText.trim().length + 12
  const controls = [...document.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=link],[role=tab],[role=switch],[role=checkbox],[role=menuitem],[onclick]')]
    .filter((e) => shown(e) && !srOnly(e) && !inlineLink(e) && !e.disabled)
  const size = (e) => {
    let r = e.getBoundingClientRect(), w = r.width, h = r.height
    if (e.labels?.length) for (const l of e.labels) { const q = l.getBoundingClientRect(); if (/checkbox|radio/.test(e.type)) { w = Math.max(w, q.width); h = Math.max(h, q.height) } }
    // Padding added with a pseudo-element also enlarges the hit area.
    for (const pe of ['::before', '::after']) {
      const s = getComputedStyle(e, pe)
      if (s.content !== 'none' && s.position === 'absolute') { w = Math.max(w, parseFloat(s.width) || 0); h = Math.max(h, parseFloat(s.height) || 0) }
    }
    return { w: Math.round(w), h: Math.round(h) }
  }
  const sized = controls.map((e) => ({ el: sel(e), label: label(e), ...size(e) }))
  const uniq = (xs, key) => { const m = new Map(); for (const x of xs) { const k = key(x); m.has(k) ? m.get(k).count++ : m.set(k, { ...x, count: 1 }) } return [...m.values()].sort((a, b) => b.count - a.count) }
  const under = (n) => sized.filter((s) => s.w < n || s.h < n)
  const byShape = (s) => `${s.el}|${s.w}x${s.h}`
  out.targets = { total: sized.length, under24: under(24).length, under44: under(44).length, under24Samples: uniq(under(24), byShape).slice(0, 10), under44Samples: uniq(under(44).filter((s) => s.w >= 24 && s.h >= 24), byShape).slice(0, 10) }

  // Text sizes, by characters, so a stray label does not outweigh body copy.
  const sizes = {}, small = []
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  const long = []
  while (walk.nextNode()) {
    const n = walk.currentNode, t = n.textContent.trim(), e = n.parentElement
    if (!t || !e || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(e.tagName) || !shown(e) || srOnly(e)) continue
    const cs = getComputedStyle(e), px = Math.round(parseFloat(cs.fontSize) * 10) / 10
    sizes[px] = (sizes[px] || 0) + t.length
    if (px < 12) small.push({ el: sel(e), px, text: t.slice(0, 40) })
    if (t.length > 160) {
      const r = e.getBoundingClientRect(), lh = parseFloat(cs.lineHeight) || px * 1.2
      const lines = Math.max(1, Math.round(r.height / lh)), cpl = Math.round(e.innerText.length / lines)
      if (lines > 1 && cpl > 85) long.push({ el: sel(e), charsPerLine: cpl })
    }
  }
  out.textSizes = Object.entries(sizes).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([px, chars]) => ({ px: +px, chars }))
  out.smallText = { count: small.length, samples: uniq(small, (s) => `${s.el}|${s.px}`).slice(0, 8) }
  out.longLines = long.slice(0, 5)

  // Safari on iPhone zooms the page when a focused field is under 16px. iPad does not.
  out.zoomingInputs = kind !== 'phone' ? [] : [...document.querySelectorAll('input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=range]),select,textarea')].filter((e) => shown(e) && parseFloat(getComputedStyle(e).fontSize) < 16).slice(0, 8).map((e) => ({ el: sel(e), px: parseFloat(getComputedStyle(e).fontSize) }))

  const imgs = [...document.images].filter(shown)
  out.images = {
    total: imgs.length,
    noReservedSpace: imgs.filter((i) => i.clientHeight > 48 && !(i.getAttribute('width') && i.getAttribute('height')) && getComputedStyle(i).aspectRatio === 'auto' && !/^(absolute|fixed)$/.test(getComputedStyle(i).position)).slice(0, 8).map((i) => i.currentSrc.split('/').pop().slice(0, 60)),
    oversized: imgs.filter((i) => i.naturalWidth > i.clientWidth * devicePixelRatio * 2 && i.naturalWidth > 400).slice(0, 8).map((i) => ({ src: i.currentSrc.split('/').pop().slice(0, 60), natural: i.naturalWidth, shown: i.clientWidth })),
    lazyInFirstScreen: imgs.filter((i) => i.loading === 'lazy' && i.getBoundingClientRect().top + scrollY < innerHeight && i.getBoundingClientRect().width > 100).slice(0, 5).map((i) => i.currentSrc.split('/').pop().slice(0, 60)),
  }

  out.doc = {
    title: document.title, lang: document.documentElement.lang || null,
    viewportMeta: document.querySelector('meta[name=viewport]')?.content || null,
    h1: document.querySelectorAll('h1').length,
    headings: [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(shown).slice(0, 30).map((h) => `${h.tagName} ${label(h)}`),
    landmarks: ['header', 'nav', 'main', 'footer'].filter((t) => document.querySelector(`${t},[role=${({ header: 'banner', nav: 'navigation', main: 'main', footer: 'contentinfo' })[t]}]`)),
    fonts: [...new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family} ${f.weight}`))].slice(0, 12),
    bg: getComputedStyle(document.body).backgroundColor,
  }
  const res = performance.getEntriesByType('resource')
  const kb = (t) => Math.round(res.filter(t).reduce((a, r) => a + (r.transferSize || r.encodedBodySize || 0), 0) / 1024)
  out.weightKB = { total: kb(() => true), js: kb((r) => /\.m?js(\?|$)/.test(r.name) || r.initiatorType === 'script'), css: kb((r) => /\.css(\?|$)/.test(r.name)), img: kb((r) => r.initiatorType === 'img' || /\.(png|jpe?g|webp|avif|svg|gif)(\?|$)/.test(r.name)), font: kb((r) => /\.(woff2?|ttf|otf)(\?|$)/.test(r.name)), requests: res.length, thirdPartyHosts: [...new Set(res.map((r) => new URL(r.name).host).filter((h) => h && h !== location.host))].slice(0, 15) }
  const nav = performance.getEntriesByType('navigation')[0]
  out.ttfb = nav ? Math.round(nav.responseStart) : null
  return out
}

const focusProps = ['outlineStyle', 'outlineWidth', 'outlineColor', 'boxShadow', 'borderTopColor', 'borderTopWidth', 'backgroundColor', 'color', 'textDecorationLine', 'transform']

async function tabWalk(page, n) {
  // Resting styles are recorded first, then compared with the focused ones.
  await page.evaluate((props) => {
    document.activeElement?.blur?.()
    window.__rest = new WeakMap()
    for (const e of document.querySelectorAll('a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]')) {
      const grab = (x) => { const s = getComputedStyle(x); return props.map((p) => s[p]).join('|') }
      window.__rest.set(e, grab(e) + '^' + (e.parentElement ? grab(e.parentElement) : ''))
    }
  }, focusProps)
  const stops = []
  for (let i = 0; i < n; i++) {
    await page.keyboard.press('Tab')
    const s = await page.evaluate(async (props) => {
      const e = document.activeElement
      if (!e || e === document.body) return null
      const grab = (x) => { const s = getComputedStyle(x); return props.map((p) => s[p]).join('|') }
      await Promise.all([e, e.parentElement].filter(Boolean).flatMap((x) => x.getAnimations()).filter((a) => a.effect?.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => {})))
      for (let y = -1, same = 0, k = 0; same < 3 && k < 90; k++) { same = scrollY === y ? same + 1 : 0; y = scrollY; await new Promise(requestAnimationFrame) }
      const now = grab(e) + '^' + (e.parentElement ? grab(e.parentElement) : '')
      const r = e.getBoundingClientRect()
      const cx = Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), cy = Math.min(innerHeight - 1, Math.max(0, r.top + r.height / 2))
      const top = document.elementFromPoint(cx, cy)
      const t = e.tagName.toLowerCase()
      return {
        el: e.id ? `${t}#${e.id}` : `${t}${typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).slice(0, 3).join('.') : ''}`,
        name: (e.getAttribute('aria-label') || e.innerText || e.getAttribute('title') || e.getAttribute('name') || '').trim().replace(/\s+/g, ' ').slice(0, 40),
        changes: window.__rest.has(e) ? window.__rest.get(e) !== now : null,
        offscreen: r.width < 2 || r.height < 2 || r.right < 0 || r.left > innerWidth,
        covered: !!top && top !== e && !e.contains(top) && !top.contains(e) && !(e.labels && [...e.labels].some((l) => l.contains(top))),
      }
    }, focusProps)
    if (!s) break
    stops.push(s)
  }
  return { stops: stops.length, noVisibleChange: stops.filter((s) => s.changes === false && !s.offscreen), covered: stops.filter((s) => s.covered && !s.offscreen), offscreen: stops.filter((s) => s.offscreen), order: stops.map((s) => s.name || s.el).slice(0, 30) }
}

const runAxe = (page, axeSource, only) => page.evaluate(async ({ src, only }) => {
  if (!window.axe) (0, eval)(src)
  const opts = only ? { runOnly: { type: 'rule', values: only } } : { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }, rules: { 'target-size': { enabled: true } } }
  const r = await window.axe.run(document, { ...opts, resultTypes: ['violations', 'incomplete'] })
  const pick = (v) => ({ id: v.id, impact: v.impact, help: v.help, url: v.helpUrl, wcag: v.tags.filter((t) => /^wcag\d{3,}/.test(t)), count: v.nodes.length, nodes: v.nodes.slice(0, 5).map((n) => ({ target: n.target.join(' '), html: n.html.slice(0, 160), why: (n.any[0] || n.all[0] || n.none[0])?.message?.slice(0, 220) })) })
  return { violations: r.violations.map(pick), needsReview: r.incomplete.map(pick) }
}, { src: axeSource, only })

async function visit(browser, deps, url, kind, o, scheme) {
  const ctx = await browser.newContext({ ...VIEWPORTS[kind], colorScheme: scheme, storageState: o.storage, bypassCSP: true })
  const page = await ctx.newPage()
  page.on('dialog', (d) => d.dismiss().catch(() => {}))
  const errors = [], failed = []
  page.on('pageerror', (e) => errors.push(String(e.message).slice(0, 200)))
  page.on('response', (r) => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url().slice(0, 140)}`) })
  await page.addInitScript(observe)
  const slug = (new URL(url).pathname.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'home').slice(0, 60)
  const shot = (s) => path.join(o.out, `${slug}-${kind}-${scheme}-${s}.jpg`)
  try {
    const resp = await page.goto(url, { waitUntil: 'load', timeout: 30000 })
    await page.waitForLoadState('networkidle', { timeout: 4000 }).catch(() => {})
    await page.waitForTimeout(o.wait)
    const landedOn = page.url()
    await page.screenshot({ path: shot('fold'), type: 'jpeg', quality: 70 })
    const vitals = await page.evaluate(() => window.__probe)
    if (scheme === 'dark') {
      // Second scheme: only colour can differ, so only colour is checked again.
      const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)
      return { url, kind, scheme, landedOn, bg, axe: await runAxe(page, deps.axeSource, ['color-contrast']) }
    }
    // Scroll through once so lazy content and scroll-driven shifts show up.
    await page.evaluate(async () => { const step = innerHeight * 0.8, end = Math.min(document.documentElement.scrollHeight, 15000); for (let y = 0; y < end; y += step) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)) } scrollTo(0, 0); await new Promise((r) => setTimeout(r, 200)) })
    const afterScroll = await page.evaluate(() => ({ cls: window.__probe.cls, shifts: window.__probe.shifts }))
    const data = await page.evaluate(inspect, { kind })
    const axe = await runAxe(page, deps.axeSource)
    await page.screenshot({ path: shot('full'), type: 'jpeg', quality: 55, fullPage: true }).catch(() => {})
    const keyboard = kind === 'desktop' ? await tabWalk(page, o.tabs) : undefined
    let reflow, bigText, motion
    if (kind === 'phone') {
      await page.setViewportSize({ width: 320, height: 640 })
      await page.waitForTimeout(150)
      reflow = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, sideways: document.documentElement.scrollWidth > 321 }))
      // Larger text set by the person: only sizes in rem, em or % follow it.
      await page.setViewportSize(VIEWPORTS.phone.viewport)
      bigText = await page.evaluate(async () => {
        const els = [...document.querySelectorAll('body *')].filter((e) => e.checkVisibility?.() && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()))
        const size = (e) => parseFloat(getComputedStyle(e).fontSize), before = els.map(size)
        document.documentElement.style.setProperty('font-size', '200%', 'important')
        await new Promise((ok) => setTimeout(ok, 400))
        const fixed = els.filter((e, i) => size(e) < before[i] * 1.2).length
        const w = document.documentElement.scrollWidth, vw = document.documentElement.clientWidth
        document.documentElement.style.removeProperty('font-size')
        return { scrollWidth: w, sideways: w > vw + 1, vw, fixedShare: els.length ? Math.round((fixed / els.length) * 100) : 0 }
      })
    }
    if (kind === 'desktop') {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.reload({ waitUntil: 'load' }).catch(() => {})
      await page.waitForTimeout(500)
      motion = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && a.effect?.getKeyframes().some((k) => 'transform' in k || 'translate' in k || 'scale' in k || 'rotate' in k)).slice(0, 8).map((a) => ({ name: a.animationName || a.transitionProperty || 'script', el: a.effect.target?.className?.toString().slice(0, 60) || a.effect.target?.tagName, loops: a.effect.getTiming().iterations === Infinity })))
    }
    return { url, kind, scheme, status: resp?.status(), landedOn, ...data, vitals: { lcp: vitals.lcp, clsOnLoad: +vitals.cls.toFixed(3), clsAfterScroll: +afterScroll.cls.toFixed(3), shifts: afterScroll.shifts.sort((a, b) => b.value - a.value).slice(0, 5), blockingMs: Math.round(vitals.long) }, axe, keyboard, reflow320: reflow, text200: bigText, movingUnderReducedMotion: motion, errors: errors.slice(0, 5), failedRequests: failed.slice(0, 10) }
  } catch (e) {
    return { url, kind, scheme, error: String(e.message).split('\n')[0] }
  } finally { await ctx.close() }
}

async function pool(jobs, n) {
  const res = []; let i = 0
  await Promise.all(Array.from({ length: Math.min(n, jobs.length) }, async () => { while (i < jobs.length) { const k = i++; res[k] = await jobs[k]() } }))
  return res
}

function summarize(rs) {
  const L = []
  const axeByUrl = new Map()
  for (const r of rs) {
    if (!r.axe || r.scheme === 'dark') continue
    const m = axeByUrl.get(r.url) || axeByUrl.set(r.url, new Map()).get(r.url)
    for (const v of r.axe.violations) { const e = m.get(v.id) || m.set(v.id, { ...v, kinds: [] }).get(v.id); e.kinds.push(`${r.kind} ×${v.count}`) }
  }
  const seen = new Set()
  const list = (xs, f, n = 4) => xs.slice(0, n).map(f).join('; ') + (xs.length > n ? `; +${xs.length - n} more` : '')
  for (const r of rs) {
    if (!seen.has(r.url) && axeByUrl.has(r.url)) {
      seen.add(r.url)
      L.push(`\n# ${r.url}`)
      const vs = [...axeByUrl.get(r.url).values()].sort((a, b) => ['critical', 'serious', 'moderate', 'minor'].indexOf(a.impact) - ['critical', 'serious', 'moderate', 'minor'].indexOf(b.impact))
      L.push(vs.length ? 'axe violations:' : 'axe violations: none')
      for (const v of vs) L.push(`- ${v.impact}: ${v.id} [${v.kinds.join(', ')}] (${v.wcag.join(',') || 'best practice, not WCAG'}): ${v.nodes.slice(0, 2).map((n) => n.target).join(' | ')} · ${v.nodes[0]?.why || v.help}`)
    }
    L.push(`\n## ${r.url} · ${r.kind} · ${r.scheme}`)
    if (r.error) { L.push(`- NOT MEASURED: ${r.error}`); continue }
    if (r.landedOn && r.landedOn.replace(/\/$/, '') !== r.url.replace(/\/$/, '')) L.push(`- Redirected to ${r.landedOn}: everything below describes that page`)
    if (r.scheme === 'dark') for (const v of r.axe.violations) L.push(`- axe ${v.impact}: ${v.id} ×${v.count} (${v.wcag.join(',') || 'best practice'}): ${v.nodes[0]?.target} · ${v.nodes[0]?.why || v.help}`)
    if (r.scheme === 'dark') { if (!r.axe.violations.length) L.push('- No contrast violation in this scheme'); continue }
    if (r.axe.needsReview.length) L.push(`- axe could not decide (check by eye): ${list(r.axe.needsReview, (v) => `${v.id} ×${v.count}`, 8)}`)
    if (r.scrollsSideways) L.push(`- Page scrolls sideways: ${list(r.overflowing, (x) => `${x.el} reaches ${x.right}px of ${r.vw}px`)}`)
    if (r.reflow320?.sideways) L.push(`- At 320px the page is ${r.reflow320.scrollWidth}px wide (WCAG 1.4.10 reflow)`)
    if (r.text200?.sideways) L.push(`- With the browser text size at 200%, the page is ${r.text200.scrollWidth}px wide on a ${r.text200.vw}px screen: look for clipped or overlapping text`)
    if (r.text200?.fixedShare > 20) L.push(`- ${r.text200.fixedShare}% of text elements ignore the browser text size (set in px; page zoom still works)`)
    L.push(`- Targets: ${r.targets.total}; smaller than 24px: ${r.targets.under24}${r.targets.under24 ? ` (${list(r.targets.under24Samples, (x) => `${x.el} "${x.label}" ${x.w}×${x.h}${x.count > 1 ? ` ×${x.count}` : ''}`)})` : ''}${r.kind !== 'desktop' ? `; under 44px: ${r.targets.under44}${r.targets.under44Samples.length ? ` (${list(r.targets.under44Samples, (x) => `"${x.label}" ${x.w}×${x.h}${x.count > 1 ? ` ×${x.count}` : ''}`)})` : ''}` : ''}`)
    L.push(`- Text sizes by volume: ${list(r.textSizes, (x) => `${x.px}px (${x.chars})`, 6)}${r.smallText.count ? `; under 12px: ${r.smallText.count} (${list(r.smallText.samples, (x) => `${x.px}px "${x.text}"`)})` : ''}`)
    if (r.longLines.length) L.push(`- Lines over 85 characters: ${list(r.longLines, (x) => `${x.el} ${x.charsPerLine}`)}`)
    if (r.targets.under24 && !r.axe.violations.some((v) => v.id === 'target-size')) L.push('  (axe target-size passes: spacing excuses the ones under 24px for WCAG AA. Comfort on touch is a separate judgement)')
    if (r.zoomingInputs.length) L.push(`- Fields under 16px (iPhone zooms on focus): ${list(r.zoomingInputs, (x) => `${x.el} ${x.px}px`)}`)
    if (r.images.noReservedSpace.length) L.push(`- Images without reserved space: ${list(r.images.noReservedSpace, (x) => x)}`)
    if (r.images.oversized.length) L.push(`- Oversized images: ${list(r.images.oversized, (x) => `${x.src} ${x.natural}px shown at ${x.shown}px`)}`)
    if (r.images.lazyInFirstScreen.length) L.push(`- Lazy-loaded in the first screen: ${list(r.images.lazyInFirstScreen, (x) => x)}`)
    if (r.keyboard) {
      L.push(`- Keyboard: ${r.keyboard.stops} stops followed; no visible focus change on ${r.keyboard.noVisibleChange.length}${r.keyboard.noVisibleChange.length ? ` (${list(r.keyboard.noVisibleChange, (x) => `${x.el} "${x.name}"`)})` : ''}; covered by another element: ${r.keyboard.covered.length}${r.keyboard.covered.length ? ` (${list(r.keyboard.covered, (x) => `${x.el} "${x.name}"`)})` : ''}`)
      L.push(`- Tab order: ${r.keyboard.order.slice(0, 14).join(' → ')}`)
    }
    if (r.movingUnderReducedMotion?.length) L.push(`- Still moving with reduced motion on: ${list(r.movingUnderReducedMotion, (x) => `${x.name} on ${x.el}${x.loops ? ' (loops)' : ''}`)}`)
    L.push(`- Lab timing: LCP ${r.vitals.lcp ? `${r.vitals.lcp.ms}ms on ${r.vitals.lcp.element}${r.vitals.lcp.loading === 'lazy' ? ' (LAZY)' : ''}` : 'n/a'}; CLS ${r.vitals.clsOnLoad} on load, ${r.vitals.clsAfterScroll} after scroll${r.vitals.shifts.length ? ` (${list(r.vitals.shifts, (s) => `${s.value} ${s.nodes.join(', ')}`, 2)})` : ''}; main thread blocked ${r.vitals.blockingMs}ms; TTFB ${r.ttfb}ms`)
    L.push(`- Weight KB: total ${r.weightKB.total}, js ${r.weightKB.js}, css ${r.weightKB.css}, img ${r.weightKB.img}, font ${r.weightKB.font}; ${r.weightKB.requests} requests; third parties: ${r.weightKB.thirdPartyHosts.join(', ') || 'none'}`)
    L.push(`- Document: title "${r.doc.title}", lang ${r.doc.lang}, h1 ×${r.doc.h1}, landmarks ${r.doc.landmarks.join('/') || 'none'}, viewport "${r.doc.viewportMeta}"`)
    if (r.errors.length) L.push(`- Script errors: ${list(r.errors, (x) => x)}`)
    if (r.failedRequests.length) L.push(`- Failed requests: ${list(r.failedRequests, (x) => x)}`)
  }
  return L.join('\n')
}

const o = parseArgs(process.argv.slice(2))
const deps = loadDeps()
mkdirSync(o.out, { recursive: true })
let browser
try { browser = await deps.chromium.launch({ channel: 'chrome' }) } catch {
  try { browser = await deps.chromium.launch() } catch (e) { console.error(`No browser could be started (${String(e.message).split('\n')[0]}). Install Chrome, or run: npx playwright install chromium`); process.exit(3) }
}
const started = Date.now()
const jobs = []
for (const u of o.urls) for (const k of o.viewports) {
  if (o.scheme !== 'dark') jobs.push(() => visit(browser, deps, u, k, o, 'light'))
}
if (o.scheme !== 'light') for (const u of o.urls) jobs.push(() => visit(browser, deps, u, o.viewports.includes('desktop') ? 'desktop' : o.viewports[0], o, 'dark'))
const results = await pool(jobs, 4)
await browser.close()
writeFileSync(path.join(o.out, 'report.json'), JSON.stringify({ axe: deps.axeVersion, results }, null, 1))
console.log(`# Probe · axe-core ${deps.axeVersion} · ${((Date.now() - started) / 1000).toFixed(1)}s\nLab numbers from this machine: use them to find causes, not to claim Core Web Vitals. A dev server is not representative for timing or weight.`)
console.log(summarize(results))
console.log(`\nDetails and screenshots: ${path.resolve(o.out)}`)
