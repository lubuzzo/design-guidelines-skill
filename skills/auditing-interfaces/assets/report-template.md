# Report template

Write in the user's language. Drop sections that would be empty, except "Not checked". Aim for 1,200–2,200 words in all.

```markdown
# <Product or screen>: interface audit

**Verdict.** <2–3 sentences: overall state, the one thing that matters most, what to do first.>

**Do first**
1. <fix> → <problem it removes> (<finding numbers>, effort S/M/L)
2. …
3. …

**Scope.** <screens and tasks, form factors, how: used with simulated answers / measured / read.> Critical n · High n · Medium n · Low n

## Critical and high

### 1. <What goes wrong, in words a product owner understands>
**Critical** · seen · effort S · `src/checkout/Summary.tsx:42`

<What happens, to whom, when. The evidence: value, step to reproduce, screenshot.>

**Fix.** <Concrete change; a short snippet if it settles doubt.>

**Why.** [<Source>](link): <what it says, in one sentence>. <"Our judgement: …" for what goes beyond it.>

**Expect.** <What improves, for whom>. <Certain / Likely / Plausible>: <basis>. <!-- rule CNV-3 -->

## Medium

| # | Where | Problem → fix | Source |
|---|---|---|---|

## Low
- <one line each, at most five>

## Keep
- <What works and should survive the next change; at most five>

## Decisions for you
- <Documented or product choices that conflict with a rule: both sides, a recommendation>

## Repair and measure
- <Past damage to look for; two or three events that show the fixes worked>

## Not checked
- <What could not be verified and why; manual checks that remain>
```

Keep rule IDs (`CNV-3`, `D8`) out of the visible text: readers do not know them. They stay in the comment, for whoever applies the fixes.
