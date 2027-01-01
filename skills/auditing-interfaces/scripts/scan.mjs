#!/usr/bin/env node
// Lists code patterns that often signal an interface problem. Output is a list of leads, not findings:
// each one still has to be opened and confirmed.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'

const HELP = `Usage: node scan.mjs <dir|file> [<dir|file>...] [--max <n>] [--json]
  --max <n>   examples shown per pattern (default 6)
  --json      full machine-readable list`
const args = process.argv.slice(2)
if (!args.length || args.includes('--help')) { console.log(HELP); process.exit(args.length ? 0 : 1) }
const json = args.includes('--json')
const max = args.includes('--max') ? Number(args[args.indexOf('--max') + 1]) : 6
const roots = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--max')

const SKIP = /^(node_modules|\.git|dist|build|out|coverage|vendor|Pods|DerivedData|target|__tests__|tests?|e2e|\.[a-z].*)$/
const MARKUP = /\.(vue|svelte|astro|html?|jsx|tsx|blade\.php|erb|hbs|twig)$/
const STYLE = /\.(css|scss|sass|less|vue|svelte|astro|html?|jsx|tsx)$/
const CODE = /\.(vue|svelte|astro|html?|jsx?|tsx?|mjs)$/
const SWIFT = /\.swift$/, KOTLIN = /\.kt$/, DART = /\.dart$/

// tag: match whole opening tags, so attributes on other lines are seen.
const P = [
  { id: 'zoom-blocked', rule: 'A11-9', files: /\.(html?|vue|[jt]sx?|astro|php)$/, re: /user-scalable\s*[=:]\s*["']?(no|0)|maximum-scale\s*[=:]\s*["']?1(\.0)?\b|maximumScale\s*:\s*1\b/g, hint: 'Blocks or limits zoom' },
  { id: 'outline-removed', rule: 'A11-4', files: STYLE, re: /outline\s*:\s*(none|0)\b|(?<![\w-])(focus:|focus-visible:)?outline-none\b/g, hint: 'Fine if a visible focus style replaces it, or on a tabindex="-1" container' },
  { id: 'click-on-non-control', rule: 'A11-2', files: MARKUP, tag: /^<(div|span|li|tr|td|p|img|section|article|svg)\b/, test: (t) => /(@click|v-on:click|on:click|onclick|onClick)(\.[a-z.]+)?\s*=/.test(t) && !/role\s*=\s*["'](presentation|none)/.test(t), hint: 'No keyboard or screen-reader access unless role, tabindex and key handling exist. Ignore pure @click.stop wrappers' },
  { id: 'icon-button-unnamed', rule: 'A11-1', files: MARKUP, block: /<(button|Button)\b((?:"[^"]*"|'[^']*'|\{[^}]*\}|[^>"'])*)>([\s\S]*?)<\/\1>/g, test: (attrs, inner) => !/aria-label|aria-labelledby|title\s*=|v-bind\s*=|\{\.\.\./.test(attrs) && !/sr-only|visually-hidden|<slot|\{children|v-html|v-text/.test(attrs + inner) && inner.replace(/<[^>]*>/g, '').trim() === '', hint: 'Icon-only button with no accessible name' },
  { id: 'img-no-alt', rule: 'A11-11', files: MARKUP, tag: /^<(img|NuxtImg|Image)\b/, test: (t) => /\s/.test(t) && !/(^|[\s:])alt\b/.test(t) && !/v-bind\s*=|\{\.\.\./.test(t), hint: 'Image without alt' },
  { id: 'img-no-size', rule: 'PRF-3', files: MARKUP, tag: /^<(img|NuxtImg)\b/, test: (t) => /\s/.test(t) && !/\bwidth\b/.test(t) && !/aspect-|\b(size|h)-(\d|\[|full)/.test(t), hint: 'No width/height or aspect ratio: can shift the layout' },
  { id: 'positive-tabindex', rule: 'A11-3', files: MARKUP, re: /tab[iI]ndex\s*=\s*["'{]+\s*[1-9]/g, hint: 'Breaks natural focus order' },
  { id: 'paste-blocked', rule: 'FRM-5', files: CODE, re: /@paste\.prevent|onpaste\s*=\s*["']return false|addEventListener\(\s*['"]paste['"][^\n]{0,80}preventDefault/g, hint: 'Paste refused. A mask that handles the pasted value is fine' },
  { id: 'input-no-autocomplete', rule: 'FRM-5', files: MARKUP, tag: /^<(input|Input|UiInput)\b/, test: (t) => /(type|name|id)\s*=\s*["'](email|e-mail|tel|phone|telefone|celular|password|senha|cep|zip|name|nome|cpf|cnpj|address|endereco)["']/i.test(t) && !/autocomplete/i.test(t), hint: 'Counts only for data about the person filling it in, not for records about others' },
  { id: 'placeholder-no-label', rule: 'FRM-2', files: MARKUP, tag: /^<(input|Input|textarea|Textarea)\b/, test: (t) => /placeholder\s*=/.test(t) && !/aria-label|\bid\s*=|v-bind\s*=|\{\.\.\./.test(t), hint: 'Placeholder but no id or aria-label: is there a wrapping label?' },
  { id: 'transition-all', rule: 'VIS-5', files: STYLE, re: /transition\s*:\s*all\b|(?<![\w-])transition-all\b/g, hint: 'Animates layout properties by accident' },
  { id: 'viewport-units', rule: 'LAY-4', files: STYLE, re: /(?<![\w.-])100vh\b|(?<![\w-])(min-)?h-screen\b|(?<![\w-])w-screen\b|(?<![\w.-])100vw\b/g, hint: 'Mobile browser bars or scrollbar: dvh/svh, 100%' },
  { id: 'tiny-text', rule: 'VIS-2', files: STYLE, re: /text-\[(?:[0-9]|1[01])(?:\.\d+)?px\]|font-size\s*:\s*(?:[0-9]|1[01])(?:\.\d+)?px|text-\[0\.[0-6]\d*rem\]/g, hint: 'Under 12px: does it carry information?' },
  { id: 'native-alert', rule: 'INT-6', files: CODE, re: /(?<![\w.$])(?:window\.)?(alert|confirm|prompt)\(\s*[`'"a-zA-Z]/g, hint: 'Blocking browser dialog' },
  { id: 'silent-catch', rule: 'INT-4', files: CODE, re: /catch\s*(\([^)]*\))?\s*\{\s*(\/\/[^\n]*\s*)*(console\.\w+\([^\n]*\)\s*;?\s*)?\}|\.catch\(\s*\(\s*\w*\s*\)\s*=>\s*(\{\s*\}|null|undefined|\[\])\s*\)/g, hint: 'Failure may be invisible, or look like an empty result' },
  { id: 'hover-only', rule: 'INT-5', files: MARKUP, re: /(?:opacity-0|invisible|hidden)[^"'`\n]{0,120}group-hover:(?:opacity-100|visible|block|flex)(?![^"'`\n]*(?:focus|pointer-coarse|hover-none))/g, hint: 'Shown on hover: keyboard and touch route?' },
  { id: 'no-reduced-motion', rule: 'A11-10', files: STYLE, project: (all) => { const moves = all.filter((f) => /@keyframes|animate-\[|animate-(bounce|ping|spin|pulse)/.test(f.text)); const guard = all.some((f) => /prefers-reduced-motion|motion-reduce:|motion-safe:/.test(f.text)); return moves.length && !guard ? moves.map((f) => ({ file: f.file, line: 1 + f.text.slice(0, f.text.search(/@keyframes|animate-/)).split('\n').length - 1, text: '(no prefers-reduced-motion anywhere in the scanned files)' })) : [] }, hint: 'Animations without a reduced-motion alternative' },
  { id: 'timer-or-scarcity', rule: 'CNV-3', oncePerFile: true, files: CODE, re: /countdown|contagem\s*regressiva|[uú]ltimas?\s+(vagas|unidades)|only\s+\d+\s+left|restam\s+(apenas|s[oó])|oferta\s+expira|offer\s+(ends|expires)/gi, hint: 'Real deadline or stock? Check where the value comes from' },
  { id: 'preselected', rule: 'CNV-3', files: MARKUP, tag: /^<(input|Checkbox)\b/, test: (t) => /(type\s*=\s*["']checkbox|<Checkbox)/.test(t) && /\s(checked|default-checked|defaultChecked)(\s|>|\/|=\s*["'{]+true)/.test(t), hint: 'Pre-ticked: does it add cost or consent?' },
  // Native
  { id: 'swift-fixed-font', rule: 'A11-9', files: SWIFT, re: /\.font\(\s*\.system\(\s*size:/g, hint: 'Ignores Dynamic Type unless scaled' },
  { id: 'swift-tap-gesture', rule: 'A11-2', files: SWIFT, re: /\.onTapGesture/g, hint: 'Prefer Button, or add the button trait' },
  { id: 'compose-clickable', rule: 'A11-2', files: KOTLIN, re: /\.clickable\s*(\{|\((?![^)]*role))/g, hint: 'No role for TalkBack' },
  { id: 'flutter-gesture', rule: 'A11-2', files: DART, re: /GestureDetector\s*\(/g, hint: 'Needs Semantics, or use a button widget' },
  { id: 'rn-touchable', rule: 'A11-1', files: /\.(jsx|tsx)$/, tag: /^<(Pressable|TouchableOpacity|TouchableHighlight)\b/, test: (t) => !/accessibilityRole|\brole=/.test(t), hint: 'No accessibilityRole' },
]

const files = []
const walk = (p) => {
  const s = statSync(p)
  if (s.isFile()) { if (s.size < 800_000 && /\.(vue|svelte|astro|html?|jsx?|tsx?|mjs|css|scss|sass|less|php|erb|hbs|twig|swift|kt|dart)$/.test(p) && !/\.(min|spec|test|stories)\./.test(p)) files.push({ file: path.relative(process.cwd(), p), text: readFileSync(p, 'utf8') }); return }
  for (const e of readdirSync(p, { withFileTypes: true })) if (!SKIP.test(e.name) && !e.isSymbolicLink()) walk(path.join(p, e.name))
}
for (const r of roots) { try { walk(path.resolve(r)) } catch (e) { console.error(`Cannot read ${r}: ${e.message}`); process.exit(1) } }

// Comments are blanked, keeping line numbers.
for (const f of files) f.text = f.text.replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '))
const lineAt = (t, i) => t.slice(0, i).split('\n').length
const TAG = /<[A-Za-z][\w.-]*(?:"[^"]*"|'[^']*'|\{(?:[^{}]|\{[^{}]*\})*\}|[^>"'{])*>/g

const hits = P.map((p) => {
  const found = []
  if (p.project) found.push(...p.project(files.filter((f) => p.files.test(f.file))))
  else for (const f of files) {
    if (!p.files.test(f.file)) continue
    if (p.re) for (const m of f.text.matchAll(p.re)) found.push({ file: f.file, line: lineAt(f.text, m.index), text: m[0].replace(/\s+/g, ' ').slice(0, 110) })
    if (p.tag) for (const m of f.text.matchAll(TAG)) if (p.tag.test(m[0]) && p.test(m[0])) found.push({ file: f.file, line: lineAt(f.text, m.index), text: m[0].replace(/\s+/g, ' ').slice(0, 110) })
    if (p.block) for (const m of f.text.matchAll(p.block)) if (p.test(m[2], m[3])) found.push({ file: f.file, line: lineAt(f.text, m.index), text: m[0].replace(/\s+/g, ' ').slice(0, 110) })
  }
  if (p.oncePerFile) { const seen = new Set(); for (let i = 0; i < found.length; i++) if (seen.has(found[i].file)) found.splice(i--, 1); else seen.add(found[i].file) }
  return { id: p.id, rule: p.rule, hint: p.hint, count: found.length, files: new Set(found.map((x) => x.file)).size, found }
}).filter((h) => h.count)

if (json) { console.log(JSON.stringify({ scanned: files.length, hits }, null, 1)); process.exit(0) }
console.log(`# Scan: ${files.length} files. These are leads: open each before reporting it.`)
for (const h of hits) {
  console.log(`\n## ${h.id} · ${h.rule} · ${h.count} in ${h.files} file(s)\n${h.hint}`)
  for (const x of h.found.slice(0, max)) console.log(`- ${x.file}:${x.line}  ${x.text}`)
  if (h.count > max) console.log(`- … ${h.count - max} more (--max, --json)`)
}
console.log(`\nNo leads for: ${P.filter((p) => !hits.some((h) => h.id === p.id) && files.some((f) => p.files.test(f.file))).map((p) => p.id).join(', ') || 'none'}`)
