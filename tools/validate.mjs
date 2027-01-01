#!/usr/bin/env node
// Checks the skills: frontmatter, size, local links, rule IDs, contents lists. With --links, also every external URL.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const err = []
const refs = path.join(root, 'shared/references')
const md = readdirSync(refs).filter((f) => f.endsWith('.md'))
const text = Object.fromEntries(md.map((f) => [f, readFileSync(path.join(refs, f), 'utf8')]))
const PREFIX = 'LAY|INT|FRM|VIS|CNT|DAT|A11|PRF|CNV'
const ids = new Set()
for (const t of Object.values(text)) for (const m of t.matchAll(new RegExp(`^## ((?:${PREFIX})-\\d+|D\\d+) `, 'gm'))) { if (ids.has(m[1])) err.push(`Duplicate ID ${m[1]}`); ids.add(m[1]) }
const docs = { ...text }
for (const s of readdirSync(path.join(root, 'skills'))) {
  if (s.endsWith('-workspace')) continue
  const dir = path.join(root, 'skills', s)
  const t = readFileSync(path.join(dir, 'SKILL.md'), 'utf8')
  docs[`${s}/SKILL.md`] = t
  const name = t.match(/^name: (.+)$/m)?.[1], desc = t.match(/^description: (.+)$/m)?.[1] || ''
  if (name !== s || !/^[a-z0-9-]{1,64}$/.test(name) || /claude|anthropic/.test(name)) err.push(`${s}: bad name`)
  if (!desc || desc.length > 1024 || /[<>]/.test(desc) || /: /.test(desc)) err.push(`${s}: description is ${desc.length} characters, or has < > or ": "`)
  if (t.split('\n').length > 500) err.push(`${s}: SKILL.md over 500 lines`)
  for (const m of t.matchAll(/\]\((?!https?:|#)([^)]+)\)/g)) if (!existsSync(path.join(dir, m[1]))) err.push(`${s}: broken link ${m[1]}`)
  for (const f of md) if (!t.includes(`references/${f}`)) err.push(`${s}: ${f} is not linked from SKILL.md`)
}
docs['scan.mjs'] = readFileSync(path.join(root, 'skills/auditing-interfaces/scripts/scan.mjs'), 'utf8')
for (const [f, t] of Object.entries(docs)) {
  for (const m of t.matchAll(new RegExp(`\\b(?:(?:${PREFIX})-\\d+|D\\d{1,2})\\b`, 'g'))) if (!ids.has(m[0])) err.push(`${f}: unknown rule ${m[0]}`)
  if (f in text && t.split('\n').length > 100 && !/^## Contents/m.test(t)) err.push(`${f}: over 100 lines without a contents list`)
}
console.log(`${ids.size} rules and decisions, ${md.length} references`)
if (process.argv.includes('--links')) {
  const urls = [...new Set(Object.values(docs).flatMap((t) => [...t.matchAll(/\]\((https?:\/\/[^\s]+?)\)(?=[\s.,;:|)*]|$)/gm)].map((m) => m[1])))]
  const queue = [...urls], odd = []
  await Promise.all(Array.from({ length: 16 }, async () => {
    while (queue.length) {
      const u = queue.shift()
      const hig = u.match(/developer\.apple\.com\/design\/human-interface-guidelines(?:\/([\w-]+))?/)
      const target = hig ? `https://developer.apple.com/tutorials/data/design/human-interface-guidelines${hig[1] ? `/${hig[1]}` : ''}.json` : u
      // ftc.gov answers automated requests with 403 or a false 404: check those by hand.
      try {
        const r = await fetch(target, { redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'Mozilla/5.0 (link check)' } })
        await r.body?.cancel()
        if ((r.status === 404 || r.status === 410) && !/ftc\.gov/.test(u)) err.push(`Dead link ${u}`)
        else if (!r.ok) odd.push(`${r.status} ${u}`)
      } catch (e) { odd.push(`${e.name} ${u}`) }
    }
  }))
  console.log(`${urls.length} URLs checked. Could not be confirmed (often bot protection): ${odd.length}\n${odd.join('\n')}`)
}
if (err.length) { console.error(`\n${err.length} problem(s):\n${[...new Set(err)].join('\n')}`); process.exit(1) }
console.log('OK')
