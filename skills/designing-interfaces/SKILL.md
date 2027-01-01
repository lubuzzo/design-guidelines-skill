---
name: designing-interfaces
description: Guides and equips the creation, design, prototype, mockup or build of any new screen, page, flow, app, landing page, form, onboarding, checkout or dashboard, any redesign from scratch, and any choice between layouts or interaction patterns. Use before writing the first line, even for small or casual requests such as "make a page for X" or "add a screen like the others". Goes from brief to structure, clickable prototype and implementation in the project's own stack, for web, mobile, tablet and desktop, with decisions grounded in Apple HIG, modern web guidance, WCAG, Core Web Vitals and behaviour-design evidence. To evaluate or fix an interface that already works, use auditing-interfaces.
license: Apache-2.0, except the parts based on Revenue-Centric Design (no gambling use); see LICENSE and NOTICE
---

# Designing interfaces

Decide **who, what task, on what device** before deciding how it looks. Most weak interfaces are a good-looking answer to a question nobody settled.

Copy this checklist and keep it current:

```
- [ ] 1 Brief: people, top task, context, content, constraints
- [ ] 2 Structure: flow, screens, states, priority per form factor
- [ ] 3 Direction: what this product should feel like, in tokens
- [ ] 4 Prototype: real content, working, alternatives where the choice is open
- [ ] 5 Apply: in the project's stack, with its components
- [ ] 6 Check: measure, walk the task, fix, repeat
- [ ] 7 Hand over: decisions, sources, open questions
```

Match effort to the request. A single form in an existing app needs steps 1–2 in your head, no alternatives, and goes straight to 5. A new product needs all seven.

## 1. Brief

Take it from the request and the repository first. Settle:
- **People and moment**: who, how often, how expert, in what situation (walking, at a desk all day, worried, in a hurry). Turn hard conditions into numbers now: distance sets letter size; gloves, wet hands or haste set targets above the 44 px floor (60 px or more, for every control used on the job) and taps that still count when the finger slides; noise or looking away sets a second signal.
- **Top task** and what success looks like, as something observable.
- **Form factors**: which first. Default: phone first for the public, desktop first for all-day work tools.
- **Content**: the real fields, data, lengths and extremes.
- **Constraints**: stack, design system, brand, language, law, deadline.

State assumptions in one short list and go on. Ask only when two answers would lead to different products; then ask one round of at most three questions.

In an existing project read its tokens, base components, two or three neighbouring screens and its docs before designing. New screens should look like they were always there.

For gambling, betting or prize-draw products, follow the note at the top of [conversion.md](references/conversion.md).

## 2. Structure

Write this down before any visual work, briefly:
1. **Life of the thing**: when people work on something that moves along (an order, a request, a patient, a repair), list the stages it passes through in the real world, who moves it, where it waits, and how it goes back or is cancelled. Each stage someone must tell apart or act on is visible in the interface; finished and waiting work leaves room for what comes next; whoever depends on a stage hears when it changes, also when it is reversed.
2. **Flow**: steps from entry to done, including the way back and the way out. Remove each step that serves only the organisation.
3. **Screens**: for each, the one question it answers, its primary action, and content in priority order.
4. **States**: loading, empty, one, many, error, offline, no permission, success. They are part of the design, not leftovers.
5. **Form factors**: what moves, collapses or changes pattern on phone, tablet and desktop. Start from the table in [layout.md](references/layout.md).

Read the references the work touches:

| Designing | Read |
|---|---|
| Anything | [layout.md](references/layout.md), [interaction.md](references/interaction.md), [accessibility.md](references/accessibility.md) |
| Look, type, colour, motion | [visual.md](references/visual.md) |
| Forms, sign-in, checkout | [forms.md](references/forms.md) |
| Words in the interface | [content.md](references/content.md) |
| Dashboards, tables, charts, admin | [data.md](references/data.md) |
| Landing, pricing, sign-up, onboarding, retention | [conversion.md](references/conversion.md) |
| Web pages with images, fonts, heavy scripts | [performance.md](references/performance.md) |
| Choosing between patterns (modal or page, tabs or menu, toast or banner…) | [decisions.md](references/decisions.md) |
| Backing a decision, looking up more | [sources.md](references/sources.md) |

## 3. Direction

With a design system: use it, and skip to 4. Without one:
- Name three adjectives from the product's world and one thing it must not feel like. Derive type, colour, shape and imagery from the subject, not from the current fashion.
- Fix tokens first: 5–7 text sizes, one spacing scale, neutral ramp, one accent, status colours, radius, two motion durations. Semantic names, light and dark if both are wanted.
- Put the boldness in **one** place. Everything else quiet.
- Check contrast of every text and control pair while choosing colours, not afterwards.

## 4. Prototype

- **Working, not a picture**: a file that opens in a browser, or a route in the app, where the top task can be completed and states can be reached. Progress survives reload and Back. Native: the platform's own preview, or HTML at device size if that is faster to judge; say which.
- **Real content** in the product's language, including the long name and the empty list. Mark invented facts (prices, numbers, testimonials, logos) as placeholders: never pass off made-up proof.
- **One decision at a time**: ask each question once (period above the plans, then one button per plan, not a button per combination). If two controls lead to the same place, drop one.
- **Answer in words**: when the screen exists to answer a question (who is slow, am I on track), state the answer in one sentence above the evidence, with any caveat beside the figure it affects, and make sure sentence and table agree.
- **Keep the scaffolding out of the design**: state switches, demo data and notes to the client sit outside the screen, in one quiet place, and leave no trace in the product's own copy.
- **Alternatives** only when the choice is truly open (a new product, a key screen): two or three that differ in *structure*, not in colour, each with what it is best at. Recommend one.
- Build it with native elements and right semantics from the start; the prototype usually becomes the product.

Show it and get a reaction before step 5 when the direction is new. Go straight on when the user asked for the finished thing.

## 5. Apply

- Reuse before creating: existing component → variant of it → new one in the same style and folder. Values from tokens. No new dependency without asking.
- Follow the project's naming, file layout, i18n, data fetching and test habits.
- Implement every state from step 2 against the real data layer. A failed request must look like a failure, never like an empty list.
- Prefer native web features (`<dialog>`, `popover`, `<details>`, container queries) over scripts, with the fallback stated in the references.

## 6. Check

Scripts are in this skill's `scripts/` folder. Render the result and measure it:
```bash
node <skill>/scripts/probe.mjs <url or file:///path/index.html> --out /tmp/probe
```
It needs Chrome, plus `playwright-core` and `axe-core`; if missing it prints the one install command, which leaves the project untouched.

Then use it: `scripts/stage.mjs` (its header shows the API) opens it with simulated answers and blocks everything else. Finish the top task, then break it: slow answer, failure, double press, Back, reload, saving with nothing filled in, an error message after its field is fixed, pasted and odd values, smallest phone (press the main button in its middle: does it work?). For work that piles up, run a busy hour: with the realistic maximum, one huge item and several items in each stage, is the next thing to do still in full view, and the most overdue not hidden? If one person's change affects another's health, money or access, the affected person sees it and confirms it before it takes effect.

Repeat until all of these hold:
- No axe violation at A/AA; visible focus on every stop; no sideways scroll at 320 px, nor with the browser text at 200%.
- Touch targets of 44 px on phones, or the larger size set in the brief; no informative text under 12 px.
- **You have looked at the screenshots** on each form factor: is the most important thing the most visible? Is anything cramped, orphaned, clipped, misaligned?
- The top task works by keyboard alone, and in each state from step 2.
- Every rule in the references you read was considered; exceptions are deliberate and noted.
- The project's lint, types and tests pass.

Fix and measure again after each change. If it cannot be rendered, say what remains unchecked.

## 7. Hand over

Short, in the user's language, readable in two minutes:
- What was built, where, and how to open it.
- **Key decisions**: 3–7 rows of decision · why · who recommends it (link) · expected impact and how sure. Credit a source only with what its page says; what goes beyond it is "our judgement". Links and numbers come from the references or pages opened now. An impact figure describes the study, never a promise for this product.
- What is a placeholder or an assumption; what was not verified; what to test first with real people.

## When part of the request would work against the people using it

Separate two cases:
- **It deceives or hides**: fake countdown, invented scarcity or reviews, pre-ticked paid extra or consent, cost revealed late, hard cancellation, shaming copy. Build the honest version that serves the same goal (real deadline with date, true saving, the extra offered unticked with its benefit), and say in two sentences what changed and why: law, and the evidence in conversion.md that the gain is small. Real deadlines and real stock are fine: ask for the data source.
- **It is a business or taste choice** you would make differently: annual plan selected first, a strong colour, a longer page. Do it as asked, in its most honest form (annual selected, total charged today in plain sight, monthly equally easy), and mention the trade-off in one line.

Either way, deliver the rest of the request in full.
