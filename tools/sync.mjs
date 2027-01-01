#!/usr/bin/env node
// Copies shared/, LICENSE and NOTICE into each skill, so every skill folder can be installed alone,
// and lists every page the references cite in the README.
// node tools/sync.mjs          write the copies and the list
// node tools/sync.mjs --check  fail if anything is out of date
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { linkList } from './links.mjs'
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const check = process.argv.includes('--check')
let bad = 0
for (const skill of ['auditing-interfaces', 'designing-interfaces']) for (const dir of ['references', 'scripts']) {
  const from = path.join(root, 'shared', dir), to = path.join(root, 'skills', skill, dir)
  const names = readdirSync(from)
  for (const n of names) {
    const a = path.join(from, n), b = path.join(to, n)
    if (!check) cpSync(a, b)
    else if (!existsSync(b) || readFileSync(a, 'utf8') !== readFileSync(b, 'utf8')) { console.error(`Out of sync: ${path.relative(root, b)}`); bad++ }
  }
  if (dir === 'references') for (const n of existsSync(to) ? readdirSync(to) : []) if (!names.includes(n)) { if (check) { console.error(`Not in shared/: ${path.relative(root, path.join(to, n))}`); bad++ } else rmSync(path.join(to, n)) }
}
for (const skill of ['auditing-interfaces', 'designing-interfaces']) for (const n of ['LICENSE', 'NOTICE']) {
  const a = path.join(root, n), b = path.join(root, 'skills', skill, n)
  if (!check) cpSync(a, b)
  else if (!existsSync(b) || readFileSync(a, 'utf8') !== readFileSync(b, 'utf8')) { console.error(`Out of sync: ${path.relative(root, b)}`); bad++ }
}
const readme = path.join(root, 'README.md'), old = readFileSync(readme, 'utf8')
const next = old.replace(/(<!-- links:start[^>]*-->\n)[\s\S]*?(<!-- links:end -->)/, (_, a, b) => a + linkList(root) + b)
if (next !== old) { if (check) { console.error('Out of date: list of sources in README.md'); bad++ } else writeFileSync(readme, next) }
if (bad) { console.error('Edit the files in shared/ (or LICENSE and NOTICE), then run: node tools/sync.mjs'); process.exit(1) }
console.log(check ? 'In sync.' : 'Synced.')
