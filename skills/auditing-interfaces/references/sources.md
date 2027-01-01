# Sources: who recommends this, and how far to trust it

Read this to explain a recommendation, to answer "says who?", or to go deeper on a topic. Rule files link to the exact page.

## Contents
Design practice · Performance · Accessibility · Behaviour and conversion · Tie-breakers · Looking up more · Agreement between sources

## Design practice, in order of weight

| Source | Who and why listen | Strong on | Watch out for |
|---|---|---|---|
| [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines) | Apple's design team; decades of platform practice and App Review | Layout, modality, navigation, writing, privacy, touch | Some rules are Apple-platform conventions, not universal. Gives no breakpoints, animation durations, line lengths or loading thresholds: never attribute those to Apple |
| [Modern Web Guidance](https://developer.chrome.com/docs/modern-web-guidance/guides) | Google Chrome, with Microsoft Edge, Mozilla and MDN | Native web features, browser support, forms, dialogs | Recent features need the stated fallback |
| [Web Interface Guidelines](https://vercel.com/design/guidelines) | Vercel's design engineers | Interaction detail, states, URL state | Its copywriting section is labelled as Vercel's own brand choice. Some numbers assume React |

## Performance

| Source | Who and why listen | Watch out for |
|---|---|---|
| [Web Vitals](https://web.dev/articles/vitals) | Google Chrome; the metrics behind Search Console and CrUX | Thresholds are achievable compromises, not perceptual ideals. Case studies are published by the vendor |

## Accessibility

| Source | Who and why listen | Watch out for |
|---|---|---|
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | W3C; the standard laws cite, often still version 2.1 | AA is a floor |
| [axe-core](https://github.com/dequelabs/axe-core) | Deque; the engine inside Lighthouse and most tools | Finds about half of issues by volume, a third of criteria ([Deque](https://www.deque.com/automated-accessibility-coverage-report/)). `target-size` off by default |
| [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/) | W3C; keyboard and role patterns | Some patterns predate native `<dialog>` and `popover` |

## Behaviour and conversion

| Source | Who and why listen | Watch out for |
|---|---|---|
| [Fogg Behavior Model](https://www.behaviormodel.org/) | BJ Fogg, Stanford | A way to think, not an effect size |
| [EAST](https://www.bi.team/publications/east-four-simple-ways-to-apply-behavioural-insights/) | Behavioural Insights Team, UK | Revised in 2024; the page itself names the replication crisis as a challenge to the field |
| [Revenue-Centric Design](https://github.com/heliocosta-dev/revenue-centric-design) | Richard ([@richardrx](https://x.com/richardrx)), product designer, conversion and retention; curated by Hélio Costa ([@heliocosta](https://x.com/heliocosta)) | Practitioner experience, mostly grade C; several second-hand statistics did not check out. **Not for gambling or games of chance** |
| [Behavioral Design Skills](https://github.com/rastian/behavioral-design-skills) | Diagnosis before technique, ethics check | States effects without sizes; no licence found, so cite it, do not copy it |
| [Baymard Institute](https://baymard.com/) | Large-scale e-commerce usability research | Sells the full research |

## Tie-breakers
[NN/g](https://www.nngroup.com/articles/) (usability research) · [GOV.UK Design System](https://design-system.service.gov.uk/) (tested with the whole public) · [Android](https://developer.android.com/design/ui) and [Material](https://m3.material.io/) (Android conventions) · [Microsoft](https://learn.microsoft.com/en-us/windows/apps/design/) (Windows conventions).

## Looking up more
- Chrome guide on a web feature: `npx -y modern-web-guidance@latest search "<2–5 words>"`, then `retrieve "<id>"`. Needs network; otherwise open `https://developer.chrome.com/docs/modern-web-guidance/guides/<category>/<slug>`.
- HIG page: `https://developer.apple.com/design/human-interface-guidelines/<topic>`. The site needs JavaScript; the text is also at `https://developer.apple.com/tutorials/data/design/human-interface-guidelines/<topic>.json`.
- axe rule: `https://dequeuniversity.com/rules/axe/latest/<rule-id>`.
- WCAG criterion: `https://www.w3.org/WAI/WCAG22/Understanding/<name>`.

Cite only pages listed in these files or opened in the session. If a page cannot be opened, say so rather than quoting it from memory.

## Agreement between sources
Strongest ground, where HIG, Chrome, Vercel and WCAG point the same way when they cover the point (not all cover each one): native controls first; visible focus; enough contrast (the method differs, D2); never colour alone; a label on every control; errors at the field with a fix; nothing behind hover or gesture only; reduced motion; never block zoom or paste; adapt to available space; undo or confirm destructive actions; every state designed; one primary action; reserve space for late content.

Where they differ, `decisions.md` gives the default and the reason.
