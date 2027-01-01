// Builds the README list of every external page cited by the references and the skills.
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

// Publisher name by host. A host that is missing here is listed under its own name, in "Research, law and others".
const GROUPS = [
  ['Apple Human Interface Guidelines', /^developer\.apple\.com$/],
  ['Google Chrome: Modern Web Guidance', /^developer\.chrome\.com$/],
  ['web.dev: Web Vitals and performance', /^web\.dev$/],
  ['W3C: WCAG 2.2, WAI-ARIA', /^www\.w3\.org$/],
  ['Nielsen Norman Group', /^www\.nngroup\.com$/],
  ['Baymard Institute', /^baymard\.com$/],
  ['Revenue-Centric Design: Richard and Hélio Costa', /^x\.com$|revenue-centric-design/],
  ['Design systems and platform guides', /vercel\.com|design-system\.service\.gov\.uk|developer\.android\.com|material|learn\.microsoft\.com|primer\.style|support\.google\.com|webkit\.org/],
]
const OTHER = 'Research, law and others'
// Pages whose link text makes sense only inside its sentence.
const TITLES = {
  'https://www.evanmiller.org/how-not-to-run-an-ab-test.html': 'How not to run an A/B test (evanmiller.org)',
  'https://webkit.org/blog/7367/new-interaction-behaviors-in-ios-10/': 'WebKit: new interaction behaviours in iOS 10',
  'https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md': 'axe-core: rule descriptions',
  'https://www.smashingmagazine.com/2016/03/pagination-infinite-scrolling-load-more-buttons/': 'Smashing Magazine: Baymard study on pagination, infinite scrolling and load more',
  'https://www.ftc.gov/news-events/news/press-releases/2022/09/ftc-report-shows-rise-sophisticated-dark-patterns-designed-trick-trap-consumers': 'FTC: report on dark patterns, 2022',
  'https://www.ftc.gov/news-events/news/press-releases/2025/09/ftc-secures-historic-25-billion-settlement-against-amazon': 'FTC: settlement with Amazon, 2025',
  'https://support.google.com/accessibility/android/answer/7101858': 'Android Accessibility Help: touch target size',
  'https://learn.microsoft.com/en-us/windows/apps/design/': 'Microsoft: Windows app design',
  'https://www.deque.com/automated-accessibility-coverage-report/': 'Deque: automated accessibility coverage report',
  'https://gdpr-info.eu/recitals/no-32/': 'GDPR recital 32',
}
const NAMES = { 'design-system.service.gov.uk': 'GOV.UK', 'developer.android.com': 'Android', 'm3.material.io': 'Material 3', 'codelabs.developers.google.com': 'Material', 'learn.microsoft.com': 'Microsoft', 'primer.style': 'GitHub Primer', 'cheatsheetseries.owasp.org': 'OWASP' }
const fix = (t) => t.replace(/\b(fcp|ttfb|cls|inp|lcp|cwv|f shaped)\b/gi, (m) => (m.length > 4 ? 'F-shaped' : m.toUpperCase())).replace(/\bcore web vitals\b/i, 'Core Web Vitals').replace(/^Redbus/, 'redBus').replace(/\b(ios|ipados|macos)\b/gi, (m) => ({ ios: 'iOS', ipados: 'iPadOS', macos: 'macOS' })[m.toLowerCase()])
const words = (s) => { const t = decodeURIComponent(s).replace(/[-_]+/g, ' ').trim(); return t[0].toUpperCase() + t.slice(1) }

export function linkList(root) {
  const refs = path.join(root, 'shared/references'), skills = path.join(root, 'skills')
  const files = [...readdirSync(refs).filter((f) => f.endsWith('.md')).map((f) => path.join(refs, f)), ...readdirSync(skills).map((s) => path.join(skills, s, 'SKILL.md'))]
  const pages = new Map()
  for (const f of files) {
    let rule = ''
    for (const line of readFileSync(f, 'utf8').split('\n')) {
      rule = line.match(/^## (.+)/)?.[1] ?? rule
      for (const [, label, url] of line.matchAll(/\[([^\]]+)\]\((https?:\/\/[^\s]+?)\)(?=[\s.,;:|)*]|$)/g)) {
        const p = pages.get(url) ?? pages.set(url, { label, rule }).get(url)
        if (label.length > p.label.length) p.label = label
      }
    }
  }
  const out = new Map([...GROUPS.map(([n]) => [n, []]), [OTHER, []]])
  for (const [url, { label, rule }] of pages) {
    const u = new URL(url), last = u.pathname.split('/').filter(Boolean).pop()
    const group = GROUPS.find(([, re]) => re.test(u.host) || re.test(url))?.[0] ?? OTHER
    let text = label
    if (/developer\.apple|developer\.chrome|web\.dev|nngroup|baymard/.test(u.host) && last) text = words(last)
    if (u.host === 'www.w3.org' && /Understanding/.test(url)) text = `${label.replace(/^WCAG /, '')} ${words(last)}`
    if (/\/status\//.test(url)) text = `Post behind ${rule}`
    if (group === OTHER || group.startsWith('Design systems')) text = `${label[0].toUpperCase()}${label.slice(1)}${/vercel|^www\.behaviormodel|github/.test(u.host) ? '' : ` (${u.host.replace(/^www\./, '')})`}`
    if (NAMES[u.host]) text = last ? `${NAMES[u.host]}: ${words(last.replace(/\.html$/, '')).toLowerCase()}` : NAMES[u.host]
    out.get(group).push([TITLES[url] ?? fix(text), url])
  }
  return [...out].map(([name, list]) => `<details>\n<summary>${name} (${list.length})</summary>\n\n${list.sort((a, b) => a[0].localeCompare(b[0], 'en', { numeric: true })).map(([t, u]) => `- [${t}](${u})`).join('\n')}\n\n</details>\n`).join('\n')
}
