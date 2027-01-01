# Data-dense rules: dashboards, tables, charts (DAT)

Applies to: BI, admin, back office, reports, monitoring, CRM.

## Contents
DAT-1 Question first · DAT-2 Numbers with context · DAT-3 Tables · DAT-4 Charts · DAT-5 Filters and time · DAT-6 Trust in the data · DAT-7 Work at speed · DAT-8 Small screens

## DAT-1 Start from the decision
- **Do**: name who looks, how often, and what they do next; most important answer first; one topic per view; detail on demand. Different roles, different defaults.
- **Check**: for each block: what would someone do differently after reading it? If nothing, move it down or out.
- **Who**: [NN/g, complex applications](https://www.nngroup.com/articles/complex-application-design/), for detail on demand and making key items stand out. The rest is judgement. Density: D23.

## DAT-2 Never show a number alone
- **Do**: unit, period, and a comparison (target, previous period, peer); say whether up is good, in words or an icon as well as colour; same precision within a group; full value one action away from "1.2M".
- **Who**: [HIG, charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data) for stating the takeaway.

## DAT-3 Make tables easy to scan and act on
- **Do**: real `<table>` with `<th scope>`; text left, numbers right with tabular numerals; sticky header and first column when it scrolls; sort shown with a button and `aria-sort`; row opens through a real link; bulk actions state the count; columns resizable or choosable in daily tools.
- **Check**: clickable `<tr>` with no link; totals that ignore the filter; sort or page lost on Back.
- **Who**: [Chrome, sortable table](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/sortable-table), for markup and sorting · [Chrome, responsive table](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-atoms/responsive-table), for sticky headers · Vercel, for tabular numerals and real links. Alignment, bulk actions and column choice are judgement.

## DAT-4 Choose the chart for the comparison
- **Do**: line for time, bar for categories from a zero baseline, table for exact lookup; about 5–6 series at most, then group or split; label directly when it fits; colour-blind-safe palette plus shape or label; title states the finding or the question; text alternative with the main figures.
- **Check**: truncated bar axis, dual axes, pies with many slices, legend far from the data, values only in a hover tooltip.
- **Who**: [HIG, charts](https://developer.apple.com/design/human-interface-guidelines/charts) · [WCAG 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content), for the text alternative · Vercel (palettes). Series count is judgement.

## DAT-5 Keep filters visible, shared and reversible
- **Do**: active period and filters always in sight and in the URL; they apply to everything on the page or say where they do not; presets for common periods; one reset; results keep their place while updating.
- **Who**: [Vercel](https://vercel.com/design/guidelines) (state in URL) · HIG, searching, for showing the current scope. Presets, reset and stable results are judgement.

## DAT-6 Show how far the data can be trusted
- **Do**: last update time, source, definition of each metric one tap away; tell apart zero, missing, still loading and failed; mark partial periods ("today, until 14:00") and estimates.
- **Check**: what does the card show when the query fails? "0" or "R$ 0,00" on failure is a serious defect.
- **Who**: judgement built on INT-4 and CNT-3; no single source states it in full.

## DAT-7 Serve people who do this all day
- **Do**: shortcuts for the top actions, multi-select, inline edit with undo, remembered columns and filters, compact density, no confirmation on routine reversible actions, little motion.
- **Who**: for shortcuts and customisation, [HIG, macOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos) and [keyboards](https://developer.apple.com/design/human-interface-guidelines/keyboards) · for teaching faster methods, [NN/g](https://www.nngroup.com/articles/complex-application-design/). Confirmation: D6. Inline edit, remembered filters and compact density are judgement.

## DAT-8 Decide what the phone is for
- **Do**: on phones answer "is everything all right?" and allow urgent action; priority columns or cards; wide tables in their own focusable scroller with a visible edge; charts with fewer ticks and tap instead of hover.
- **Who**: [Chrome, responsive table](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-atoms/responsive-table), for cards and the focusable scroller · [HIG, charts](https://developer.apple.com/design/human-interface-guidelines/charts), for compact charts and large touch areas. What the phone is for is judgement.
