---
name: auditing-interfaces
description: Guides and equips any review, audit, critique, improvement, polish or fix of an existing screen, page, form, flow, dashboard, app or its UI code (web, mobile, desktop). Use before opening the files, even for small or casual requests and when the word "audit" is never used, such as why people abandon, misuse or struggle with a screen, whether it is accessible, fast or fair, or how it compares with Apple HIG, WCAG or Core Web Vitals. Measures the interface with bundled scripts, uses it with simulated answers, and delivers prioritised findings that each cite who recommends the fix, why, and what impact to expect; then applies the fixes on request. For an interface that does not exist yet or a full redesign, use designing-interfaces.
license: Apache-2.0, except the parts based on Revenue-Centric Design (no gambling use); see LICENSE and NOTICE
---

# Auditing interfaces

An audit is worth what its weakest finding is worth: one false alarm and the reader stops trusting the rest. So **measure, then use it, then try to refute each finding**, and report only what survives, with its evidence, source and expected impact.

Copy this checklist and keep it current:

```
- [ ] 1 Scope: product, people, top tasks, form factors, project rules, what may run
- [ ] 2 Measure: scan the code; probe the rendered pages
- [ ] 3 Use: do each top task on a simulated backend, and break it on purpose
- [ ] 4 Judge: read the lenses; check every rule against what you saw
- [ ] 5 Refute: open the evidence for each finding; drop or downgrade
- [ ] 6 Report: short, prioritised, sourced, with what was not checked
- [ ] 7 Apply (when asked) and re-measure
```

## 1. Scope

Find out from the repository, and ask only what it cannot tell you:
- **What it is for and who uses it**, and the 2–4 tasks that matter most. For a product with money or sign-up, one of them is that path.
- **Form factors** really used. Default: phone, tablet and desktop for public sites; for internal tools, desktop first.
- **Project rules**: README, CLAUDE.md, AGENTS.md and the files they point to (`.agents/`, `docs/`, marketing and copy guides), design-system docs, glossary, decision records, and comments above the code you are about to criticise. A documented decision is not a defect. If it conflicts with a rule here, report it once as a trade-off with both sides.
- **What is safe to run.** Before starting any dev server, check what it connects to. If it writes to production, needs real credentials or shows real people's data, use a static build with simulated answers (step 3), and say so.
- **Licence boundary**: for gambling, betting or prize-draw products, follow the note at the top of [conversion.md](references/conversion.md).

If the request is narrow ("is this form OK?"), do a narrow audit: same steps, only the lenses that apply, no full-site report.

## 2. Measure

Scripts live in this skill's `scripts/` folder; run them from the project folder using their full path.

**Scan** (always, seconds, no dependencies):
```bash
node <skill>/scripts/scan.mjs src/            # leads with file:line and rule ID
```

**Probe** (whenever a page can be rendered: running app, preview build, static file, Storybook):
```bash
node <skill>/scripts/probe.mjs http://localhost:3000/ http://localhost:3000/pricing --out /tmp/probe
```
It needs Chrome, plus `playwright-core` and `axe-core`; if missing it prints the one install command, which goes to a temp folder and leaves the project untouched. It loads, scrolls and presses Tab; it never clicks or submits. For pages behind a login pass `--storage state.json` only if the user gives you one. **Look at the screenshots it saves**: hierarchy, density, tone and emptiness are judged by eye, not by numbers.

Lab timings show causes, not Core Web Vitals. Field data comes from CrUX, Search Console or the product's own monitoring.

## 3. Use

The defects that hurt most are invisible to scanners and easy to miss when reading: they appear when someone acts, waits, fails, goes back or does it twice. So use the interface. `scripts/stage.mjs` opens it in Chrome with simulated answers and blocks every other request, so nothing real is touched; its header shows the whole API.

```js
// run with node from a temp folder
import { stage } from '<skill>/scripts/stage.mjs'
const s = await stage('http://localhost:4173/cart', { device: 'phone', mocks: {
  'GET /api/cart': { items: [] }, 'POST /api/pay': { status: 500, body: {} } } })
await s.page.getByRole('button', { name: 'Pay' }).click()
await s.shot('pay-failed'); s.report(); await s.close()
```

Build the simulated answers from the project's types, contracts, fixtures or the code that reads them, with invented data. **If the app will not run or needs a login**, mount the real components in a small throwaway page outside the project (its bundler, an alias to its source, simulated API) before settling for reading. If nothing may be mounted, walk the lists below against the code and run its formatters, masks, validators and date functions on their own with the odd inputs.

Follow the whole job to its end, including what people do just before and after this screen: can the outcome be recorded here, and does someone see it? Do it as each kind of person who arrives: new, returning, overdue or suspended. The first time through, act like the least experienced of them: take the most obvious click, skip what looks optional, then check whether the result is what that person thinks they did. For each top task:
- **Every state**: loading, empty, one, many, failed, offline, forbidden, done. Is a failure or a wait shown as "nothing here"?
- **Time**: slow answer; the same action twice; trying again right after an error; a second search before the first answers; leaving before it finishes, then Back, reload, another tab.
- **Input**: nothing at all, pasted and autofilled values, country codes, long, accented and near-identical names, the 31st of the month, midnight, zero, very large amounts.
- **Surroundings**: a third-party font, script or live connection that is blocked, slow or refused once; the smallest phone, landscape, a width between the usual breakpoints.
- **Place**: after each action, what is on screen, what moved under the finger, what covers a control, where did focus go?
- **Downstream**: what breaks elsewhere when this item is renamed, removed or edited? What silently leaves a list?
- **Truth**: do counters, totals, dates, labels and promises match what the code does? Does a recorded fact (read, agreed, paid) match what the person really did?

Done when each top task has been finished once and broken in each of these ways, or you know why not. What you could only read stays marked as read.

## 4. Judge

Read the lenses that apply and check every rule in them against what you saw:

| Lens | Read | When |
|---|---|---|
| Layout, form factors | [layout.md](references/layout.md) | Always |
| Navigation, feedback, states, undo, AI features | [interaction.md](references/interaction.md) | Always |
| Accessibility | [accessibility.md](references/accessibility.md) | Always |
| Words | [content.md](references/content.md) | Always |
| Forms | [forms.md](references/forms.md) | Any input |
| Type, colour, dark, motion, icons | [visual.md](references/visual.md) | Rendered pages, or design-system code |
| Speed and stability | [performance.md](references/performance.md) | Web; native start-up and lists |
| Dashboards, tables, charts | [data.md](references/data.md) | BI, admin, back office |
| Behaviour, conversion, pricing, cancellation, law | [conversion.md](references/conversion.md) | Landing, pricing, sign-up, checkout, onboarding, retention |
| Conflicts between sources | [decisions.md](references/decisions.md) | Before reporting anything a credible source might defend |
| Who is behind a recommendation | [sources.md](references/sources.md) | Explaining authority, looking up more |

Look for the **cause** behind repeated symptoms. Forty inputs without `autocomplete` are one finding about one component.

Also note what works well: it tells the team what to keep, and stops a later change from breaking it.

## 5. Refute

Before a finding enters the report, try to prove it wrong:
1. Open the file at that line, or the screenshot. Does it say what you claim? Is that code reachable?
2. Is it handled elsewhere: a parent, the base component, a global style, a wrapper label, a slot?
3. Does someone credible recommend what the code does? Check decisions.md.
4. Is a documented project decision behind it?
5. What would a person actually suffer? If you cannot finish "someone trying to … will …", it is at most a suggestion.
6. Does the fix work? Try it on the very case in the evidence (a style override, a patched copy, the function alone) when that takes minutes; otherwise write "not tried".

Mark how each survivor is known: **Seen** (reproduced or measured), **Read** (in the code, path followed), or **Likely** (needs a check you could not do; say which). Scan leads and axe "needs review" items are never findings on their own. An axe rule tagged best practice is not a WCAG failure.

## 6. Report

**Severity**, by harm to people and not by ease of detection:

| Level | Meaning |
|---|---|
| Critical | Blocks a top task for some people, loses data or money, deceives, states something false, or breaks the law |
| High | Many fail, abandon or err; WCAG A/AA failure on a top task |
| Medium | Slows or confuses; there is a way round |
| Low | Polish, consistency |

Order by severity, then reach, then effort. Use [assets/report-template.md](assets/report-template.md), in the user's language and the product's vocabulary, and answer the question they asked in their own terms ("why is it slow", "why do they give up").

**Length is a cost to the reader.** Critical and High get a full entry of roughly 80–150 words; Medium one table row; Low only if cheap to fix, at most five, in one line. Merge symptoms that one fix removes; a symptom that needs its own fix is its own finding. Shorten a confirmed Medium as much as you like, but keep it: leaving it out hides a real problem. Save on prose, never on what the fixer needs: every item, table rows included, keeps its file and line, the project's own component or function to use, and the exact new value (text, colour pair with its ratio, size). A reader with five minutes should be able to act on the first page alone.

**Sources.** Each full entry names who recommends the fix, with a link, and the reason.
- Credit a source only with what its page says. The reference files state what each link supports; when the fix goes further than the source, split it: "WCAG asks for X; doing it with Y is our suggestion". If you are unsure, open the page.
- For Critical and High, look in the references for the principle behind the fix before settling for "our judgement"; there usually is one (feedback, error recovery, keyboard access). If there is none, "our judgement" and the reason is honest and enough.

**Expected impact.** Say what improves and for whom, then how sure that is and why: *certain* (direct consequence of removing the defect), *likely* (usability research or experiments, grade A–B) or *plausible* (practice or judgement, grade C). Numbers come from the references or a page opened now, describe the study, and are never a promise for this product.

**Evidence.** Include a screenshot when the problem is visible. Suggested copy states only facts you verified.

Also tell the reader, when it applies: what damage already done can be repaired (wrong charges, lost leads, bad records), and which two or three events would show that the fixes worked.

State what was not checked, and which manual checks remain (screen reader, real devices, real users).

One audit does not find everything: two careful passes over the same screen usually share the gravest problems and differ on the rest. For a launch or a path that moves money, offer a second, independent pass.

Save the report where the user asks. Default: reply with it, and offer to save it if it is long.

## 7. Apply and re-measure

Audit only changes nothing. When the user asks for fixes:
1. Agree the set if it was not given: default is Critical and High.
2. Fix causes at the shared component or token first. Use the project's own components, tokens, naming and language; add no dependency without asking.
3. Keep each fix small and separable. Behaviour, prices, legal text and anything that removes a feature need the user's decision.
4. Run the project's lint, types and tests, then **repeat the same scan, probe and stage runs** and compare. If something got worse or did not change, fix it and repeat.
5. Report per finding: fixed (with the before/after measure), not fixed (why), needs a decision.

When the problem is the structure itself (wrong navigation model, flow or screen concept), patches will not do: say so and hand over to designing-interfaces with the audit as its brief.
