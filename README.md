# Design guidelines skills

Two skills that teach AI coding agents to **audit** existing interfaces and **design** new ones, with every recommendation traced to who made it, why, and what impact to expect.

[![License: Apache 2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)
[![Agent Skills](https://img.shields.io/badge/format-Agent%20Skills-5b4ee6.svg)](https://agentskills.io)

> [!IMPORTANT]
> Free to use, change and share, with credit. One exception: the parts based on Revenue-Centric Design **may not be used for betting, casino, gambling or other real-money games of chance**. See [License](#license).

![The same fictional checkout on a phone. Before: the prices in the order summary are cut off at the edge of the screen and a paid extra is already ticked. After: every price is visible, a hidden $1.90 fee is listed, the extra is unticked and the button says Pay $10.90.](docs/checkout-before-after.webp)

*A fictional checkout from the tests, before and after one request: "too many people drop out on this page, fix what really matters". The prices did not change; the $1.90 fee was already being charged without being shown.*

[Why](#why) · [Results](#results) · [Install](#install) · [Use](#use) · [How it works](#how-it-works) · [Credits and sources](#credits-and-sources) · [Limits](#limits) · [Contributing](#contributing) · [License](#license)

## Why

Ask an agent to review a screen and you get reasonable opinions. It is harder to know which ones matter, where they come from, and whether anyone checked them. Good guidance exists, but it is spread over Apple, Google, W3C, Vercel and conversion research, and the sources sometimes disagree.

These skills bring it together and add a method:

| Skill | Use it to |
|---|---|
| [`auditing-interfaces`](skills/auditing-interfaces/SKILL.md) | Evaluate what exists: measure it, use it, rank the problems, fix them, measure again |
| [`designing-interfaces`](skills/designing-interfaces/SKILL.md) | Start from zero or redesign: brief, structure, clickable prototype, implementation, check |

They cover layout, interaction, forms, visual design, writing, data, accessibility, performance and conversion, on phone, tablet and desktop. They share one body of 113 rules and decisions. Where sources agree, the rule is stated once. Where they disagree, [`decisions.md`](shared/references/decisions.md) recommends one path and says when to leave it.

## Results

Each task was done twice from the same request, with and without the skill. A separate judge then compared the two results, without being told which was which, by checking claims against the code and using the screens. The 14 cases cover lead generation, checkout and payment, e-signature, analytics, internal tools, messaging, and new products from scratch. Nine use real products, five are fictional.

| | With the skill | Without |
|---|---:|---:|
| **Preferred by the judge**, first time each case was tried | **12 of 14** | 2 of 14 |
| **Auditing**, 9 cases | | |
| Quality criteria met | **97%** | 71% |
| Critical and high problems found¹ | **92%** (130 of 142) | 85% (121 of 142) |
| Reports that state expected impact and its certainty² | **8 of 8** | 0 of 8 |
| Reports where every serious finding has a supporting source² | **5 of 8** | 0 of 8 |
| Average time and tokens | 10.0 min, 268k | **8.0 min, 227k** |
| **Designing**, 5 cases | | |
| Quality criteria met | **100%** | 87% |
| Average time and tokens | 15.6 min, 226k | **9.4 min, 142k** |

<sub>¹ Of all those confirmed in either report, over 12 comparisons. ² The eight audits of real products.</sub>

**How to read this**

- The agent already finds most serious problems by itself. The skill adds most in evidence, correct priority, respect for the project's own decisions, and states that are easy to forget.
- Sources and expected impact are things the skill explicitly asks for, so they favour it. Without those two criteria, the audits of real products score 100% against 86%.
- The skills were revised between rounds using these cases, and the percentages come from the latest run of each. Three cases were new to the skills when first tried: they won two and lost one, a kitchen display that had no "in the oven" stage. That became a rule, and the next version won.
- It is a small test: one run per case and version, done and judged by Claude Opus 5.6. One of the 12 wins was not blind, because folder names gave it away.

**Does the agent pick the right skill by itself?** Over 28 requests, some of which should trigger neither: Claude Opus 5.6 and Sonnet 5.6 got 28 right, Haiku 5.5 got 18. With small models, call the skill by name.

The public cases, with their grading criteria, are in each skill's `evals/` folder, in the layout `claude plugin eval` reads. Results from private products are only reported as totals.

## Install

With the [skills](https://skills.sh) installer, for Claude Code, Cursor, Codex and other agents that read `SKILL.md`:

```bash
npx skills add lubuzzo/design-guidelines-skill
```

Or by hand, for Claude Code:

```bash
git clone https://github.com/lubuzzo/design-guidelines-skill.git
mkdir -p ~/.claude/skills
cp -R design-guidelines-skill/skills/* ~/.claude/skills/
```

Use `<project>/.claude/skills/` instead to install for one project. Each skill works alone.

**Requirements.** None to read and apply the rules. The measuring scripts need Node 18+ and Chrome, plus `playwright-core` and `axe-core`. If those packages are missing, the scripts print one command that installs them in a temporary folder, outside your project.

## Use

Ask in your own words, in any language:

```text
Audit our checkout on phones. Don't change the code, just tell me what to fix first.
People start the sign-up and give up at step 2. Find out why and fix it.
Design an onboarding for a medication reminder app, as a prototype I can click.
Add a refunds page to the admin that looks like the other screens.
```

Or call a skill by name: `/auditing-interfaces`, `/designing-interfaces`.

A finding looks like this (shortened, from the fictional checkout):

> **1. People are charged $1.90 more than the total they see**
>
> **Critical** · seen · effort S · `app.js:2`, `app.js:48`
>
> With Home and Nimbo Care the page says $12.00 and sends $13.90. The code calls the difference a processing fee, but the page never mentions it.
>
> **Fix.** Drop the fee or build it into the prices. If it must stay, show it beside the plan prices and in the summary.
>
> **Why.** [Baymard](https://baymard.com/lists/cart-abandonment-rate): extra costs are the top stated reason for abandoning a cart (40%, self-reported).
>
> **Expect.** No more charges that differ from the page. Certain: the mismatch is gone.

## How it works

**Auditing**: agree the scope → measure → use the screen as different people would, with failures, slowness and odd input → compare with the rules → try to refute each finding → report → fix and measure again, if you asked for fixes.

**Designing**: brief → stages, screens and states → visual direction → working prototype → implementation with the project's own components → use it and try to break it → hand over decisions, sources and open questions.

The agent loads only the references a task needs. Three scripts do the measuring:

| Script | What it does |
|---|---|
| `scan.mjs` | Reads the code and lists leads to check. Needs only Node. Auditing only |
| `probe.mjs` | Opens pages and measures accessibility, sizes, overflow, focus, motion and loading. Never clicks or submits |
| `stage.mjs` | Lets the agent use a page with simulated answers, including failures and slowness, and blocks every other request |

Every rule names its source, or says that it is our own judgement. Impact is graded by the strength of the evidence, and a figure from a study is never presented as a promise for your product.

## Credits and sources

This work stands on other people's. Thank you.

| Area | Sources, in order of weight |
|---|---|
| Design | [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines) · [Modern Web Guidance](https://developer.chrome.com/docs/modern-web-guidance/guides), Google Chrome · [Web Interface Guidelines](https://vercel.com/design/guidelines), Vercel |
| Performance | [Web Vitals](https://web.dev/articles/vitals), Google |
| Accessibility | [WCAG 2.2](https://www.w3.org/TR/WCAG22/), W3C · [axe-core](https://github.com/dequelabs/axe-core), Deque |
| Behaviour and conversion | [Fogg Behavior Model](https://www.behaviormodel.org/) · [EAST](https://www.bi.team/publications/east-four-simple-ways-to-apply-behavioural-insights/), Behavioural Insights Team · published experiments · [Revenue-Centric Design](https://github.com/heliocosta-dev/revenue-centric-design) · [Behavioral Design Skills](https://github.com/rastian/behavioral-design-skills), rastian |

**Revenue-Centric Design** is the work of **Richard** ([@richardrx](https://x.com/richardrx)), who created the ideas and the term, and was curated as an agent skill by **Hélio Costa** ([@heliocosta](https://x.com/heliocosta)).

None of these authors or organisations endorses this project. How far to trust each source, and where it is weak, is in [`sources.md`](shared/references/sources.md).

### Every page cited

<!-- links:start (generated by tools/sync.mjs, do not edit) -->
<details>
<summary>Apple Human Interface Guidelines (46)</summary>

- [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)
- [Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts)
- [Apple in app purchase](https://developer.apple.com/design/human-interface-guidelines/apple-in-app-purchase)
- [Branding](https://developer.apple.com/design/human-interface-guidelines/branding)
- [Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons)
- [Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data)
- [Charts](https://developer.apple.com/design/human-interface-guidelines/charts)
- [Color](https://developer.apple.com/design/human-interface-guidelines/color)
- [Context menus](https://developer.apple.com/design/human-interface-guidelines/context-menus)
- [Dark mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode)
- [Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles)
- [Designing for iOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios)
- [Designing for iPadOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados)
- [Designing for macOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos)
- [Entering data](https://developer.apple.com/design/human-interface-guidelines/entering-data)
- [Feedback](https://developer.apple.com/design/human-interface-guidelines/feedback)
- [File management](https://developer.apple.com/design/human-interface-guidelines/file-management)
- [Focus and selection](https://developer.apple.com/design/human-interface-guidelines/focus-and-selection)
- [Generative ai](https://developer.apple.com/design/human-interface-guidelines/generative-ai)
- [Human interface guidelines](https://developer.apple.com/design/human-interface-guidelines)
- [Icons](https://developer.apple.com/design/human-interface-guidelines/icons)
- [Inclusion](https://developer.apple.com/design/human-interface-guidelines/inclusion)
- [Keyboards](https://developer.apple.com/design/human-interface-guidelines/keyboards)
- [Launching](https://developer.apple.com/design/human-interface-guidelines/launching)
- [Layout](https://developer.apple.com/design/human-interface-guidelines/layout)
- [Loading](https://developer.apple.com/design/human-interface-guidelines/loading)
- [Machine learning](https://developer.apple.com/design/human-interface-guidelines/machine-learning)
- [Managing accounts](https://developer.apple.com/design/human-interface-guidelines/managing-accounts)
- [Managing notifications](https://developer.apple.com/design/human-interface-guidelines/managing-notifications)
- [Modality](https://developer.apple.com/design/human-interface-guidelines/modality)
- [Motion](https://developer.apple.com/design/human-interface-guidelines/motion)
- [Notifications](https://developer.apple.com/design/human-interface-guidelines/notifications)
- [Offering help](https://developer.apple.com/design/human-interface-guidelines/offering-help)
- [Onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding)
- [Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy)
- [Right to left](https://developer.apple.com/design/human-interface-guidelines/right-to-left)
- [Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields)
- [Searching](https://developer.apple.com/design/human-interface-guidelines/searching)
- [Settings](https://developer.apple.com/design/human-interface-guidelines/settings)
- [Sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars)
- [Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars)
- [Text fields](https://developer.apple.com/design/human-interface-guidelines/text-fields)
- [Typography](https://developer.apple.com/design/human-interface-guidelines/typography)
- [Undo and redo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo)
- [Voiceover](https://developer.apple.com/design/human-interface-guidelines/voiceover)
- [Writing](https://developer.apple.com/design/human-interface-guidelines/writing)

</details>

<details>
<summary>Google Chrome: Modern Web Guidance (30)</summary>

- [Accessibility](https://developer.chrome.com/docs/modern-web-guidance/guides/accessibility/accessibility)
- [Accessible error announcement](https://developer.chrome.com/docs/modern-web-guidance/guides/accessibility/accessible-error-announcement)
- [Autofill address form](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/autofill-address-form)
- [Autofill sign in form](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/autofill-sign-in-form)
- [Break up long tasks](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/break-up-long-tasks)
- [Color](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/color)
- [Content first noise reduction](https://developer.chrome.com/docs/modern-web-guidance/guides/user-experience/content-first-noise-reduction)
- [Css layout](https://developer.chrome.com/docs/modern-web-guidance/guides/css/css-layout)
- [Dark mode](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/dark-mode)
- [Dark mode toggle](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/dark-mode-toggle)
- [Defer rendering heavy content](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/defer-rendering-heavy-content)
- [Dialog](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/dialog)
- [Form factor adaptation](https://developer.chrome.com/docs/modern-web-guidance/guides/user-experience/form-factor-adaptation)
- [Forms](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/forms)
- [Guides](https://developer.chrome.com/docs/modern-web-guidance/guides)
- [Icons](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-atoms/icons)
- [Improve next page load performance](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/improve-next-page-load-performance)
- [Improve text layout and legibility](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/improve-text-layout-and-legibility)
- [Motion](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/motion)
- [Natural interactions](https://developer.chrome.com/docs/modern-web-guidance/guides/user-experience/natural-interactions)
- [Navbar](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/navbar)
- [Optimize image priority](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/optimize-image-priority)
- [Performance](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/performance)
- [Persistent toast notifications](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/persistent-toast-notifications)
- [Responsive table](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-atoms/responsive-table)
- [Sms otp form](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/sms-otp-form)
- [Sortable table](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/sortable-table)
- [Typography](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/typography)
- [Validate input after interaction](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/validate-input-after-interaction)
- [Visually stable font fallbacks](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/visually-stable-font-fallbacks)

</details>

<details>
<summary>web.dev: Web Vitals and performance (15)</summary>

- [Defining Core Web Vitals thresholds](https://web.dev/articles/defining-core-web-vitals-thresholds)
- [FCP](https://web.dev/articles/fcp)
- [Font best practices](https://web.dev/articles/font-best-practices)
- [Lab and field data differences](https://web.dev/articles/lab-and-field-data-differences)
- [Optimize CLS](https://web.dev/articles/optimize-cls)
- [Optimize INP](https://web.dev/articles/optimize-inp)
- [Optimize LCP](https://web.dev/articles/optimize-lcp)
- [Rakuten](https://web.dev/case-studies/rakuten)
- [redBus INP](https://web.dev/case-studies/redbus-inp)
- [Renault](https://web.dev/case-studies/renault)
- [Top CWV](https://web.dev/articles/top-cwv)
- [Trendyol INP](https://web.dev/case-studies/trendyol-inp)
- [TTFB](https://web.dev/articles/ttfb)
- [Vitals](https://web.dev/articles/vitals)
- [Vodafone](https://web.dev/case-studies/vodafone)

</details>

<details>
<summary>W3C: WCAG 2.2, WAI-ARIA (31)</summary>

- [1.1.1 Non text content](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content)
- [1.2.2 Captions prerecorded](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded)
- [1.3.1 Info and relationships](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships)
- [1.3.5 Identify input purpose](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose)
- [1.4.1 Use of color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color)
- [1.4.3 Contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum)
- [1.4.4 Resize text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text)
- [1.4.10 Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow)
- [1.4.11 Non text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast)
- [1.4.13 Content on hover or focus](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus)
- [2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard)
- [2.2.1 Timing adjustable](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable)
- [2.2.2 Pause stop hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide)
- [2.4.2 Page titled](https://www.w3.org/WAI/WCAG22/Understanding/page-titled)
- [2.4.7 Focus visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible)
- [2.4.11 Focus not obscured minimum](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum)
- [2.5.3 Label in name](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name)
- [2.5.7 Dragging movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements)
- [2.5.8 Target size minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)
- [3.1.1 Language of page](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page)
- [3.3.1 Error identification](https://www.w3.org/WAI/WCAG22/Understanding/error-identification)
- [3.3.2 Labels or instructions](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions)
- [3.3.7 Redundant entry](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry)
- [3.3.8 Accessible authentication minimum](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum)
- [4.1.2 Name role value](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value)
- [4.1.3 Status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages)
- [APG](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- [W3C, first rule of ARIA](https://www.w3.org/TR/using-aria/#rule1)
- [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [WCAG 3 draft](https://www.w3.org/TR/wcag-3.0/)

</details>

<details>
<summary>Nielsen Norman Group (20)</summary>

- [Animation duration](https://www.nngroup.com/articles/animation-duration/)
- [Articles](https://www.nngroup.com/articles/)
- [Complex application design](https://www.nngroup.com/articles/complex-application-design/)
- [Confirmation dialog](https://www.nngroup.com/articles/confirmation-dialog/)
- [Dark mode](https://www.nngroup.com/articles/dark-mode/)
- [Dropdown list](https://www.nngroup.com/articles/dropdown-list/)
- [Error message guidelines](https://www.nngroup.com/articles/error-message-guidelines/)
- [F-shaped pattern reading web content](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)
- [Form design placeholders](https://www.nngroup.com/articles/form-design-placeholders/)
- [Hamburger menus](https://www.nngroup.com/articles/hamburger-menus/)
- [How many test users](https://www.nngroup.com/articles/how-many-test-users/)
- [Icon usability](https://www.nngroup.com/articles/icon-usability/)
- [Infinite scrolling tips](https://www.nngroup.com/articles/infinite-scrolling-tips/)
- [Modal nonmodal dialog](https://www.nngroup.com/articles/modal-nonmodal-dialog/)
- [Ok cancel or cancel ok](https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/)
- [Response times 3 important limits](https://www.nngroup.com/articles/response-times-3-important-limits/)
- [Social proof ux](https://www.nngroup.com/articles/social-proof-ux/)
- [Sticky headers](https://www.nngroup.com/articles/sticky-headers/)
- [Tooltip guidelines](https://www.nngroup.com/articles/tooltip-guidelines/)
- [Touch target size](https://www.nngroup.com/articles/touch-target-size/)

</details>

<details>
<summary>Baymard Institute (9)</summary>

- [Baymard Institute](https://baymard.com/)
- [Cart abandonment rate](https://baymard.com/lists/cart-abandonment-rate)
- [Checkout flow average form fields](https://baymard.com/blog/checkout-flow-average-form-fields)
- [Drop down usability](https://baymard.com/research-articles/drop-down-usability)
- [Inline form validation](https://baymard.com/research-articles/inline-form-validation)
- [Line length readability](https://baymard.com/research-articles/line-length-readability)
- [Make guest checkout prominent](https://baymard.com/blog/make-guest-checkout-prominent)
- [Mobile forms avoid inline labels](https://baymard.com/research-articles/mobile-forms-avoid-inline-labels)
- [Perceived security of payment form](https://baymard.com/blog/perceived-security-of-payment-form)

</details>

<details>
<summary>Revenue-Centric Design: Richard and Hélio Costa (9)</summary>

- [@heliocosta](https://x.com/heliocosta)
- [@richardrx](https://x.com/richardrx)
- [Post behind CNV-1 Make the offer clear in five seconds](https://x.com/richardrx/status/2060409264683044995)
- [Post behind CNV-2 Show the full cost early](https://x.com/richardrx/status/1999584679247134761)
- [Post behind CNV-4 Ask for less effort](https://x.com/richardrx/status/2087502085151424711)
- [Post behind CNV-5 Get people to one real result fast](https://x.com/richardrx/status/2044785090832543998)
- [Post behind CNV-7 Make prices easy to compare](https://x.com/richardrx/status/2018357024543715480)
- [Post behind CNV-10 Keep people through value, not obstruction](https://x.com/richardrx/status/2046212675017887881)
- [Revenue-Centric Design](https://github.com/heliocosta-dev/revenue-centric-design)

</details>

<details>
<summary>Design systems and platform guides (14)</summary>

- [Android Accessibility Help: touch target size](https://support.google.com/accessibility/android/answer/7101858)
- [Android: navigation bar](https://developer.android.com/develop/ui/compose/components/navigation-bar)
- [Android: ui](https://developer.android.com/design/ui)
- [GitHub Primer: accessible notifications and messages](https://primer.style/accessibility/patterns/accessible-notifications-and-messages/)
- [GOV.UK](https://design-system.service.gov.uk/)
- [GOV.UK: button](https://design-system.service.gov.uk/components/button/)
- [GOV.UK: question pages](https://design-system.service.gov.uk/patterns/question-pages/)
- [GOV.UK: validation](https://design-system.service.gov.uk/patterns/validation/)
- [Material 3](https://m3.material.io/)
- [Material: design material darktheme](https://codelabs.developers.google.com/codelabs/design-material-darktheme)
- [Microsoft: capitalization](https://learn.microsoft.com/en-us/style-guide/capitalization)
- [Microsoft: Windows app design](https://learn.microsoft.com/en-us/windows/apps/design/)
- [Web Interface Guidelines](https://vercel.com/design/guidelines)
- [WebKit: new interaction behaviours in iOS 10](https://webkit.org/blog/7367/new-interaction-behaviors-in-ios-10/)

</details>

<details>
<summary>Research, law and others (34)</summary>

- [Axe-core](https://github.com/dequelabs/axe-core)
- [axe-core: rule descriptions](https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md)
- [Behavioral Design Skills](https://github.com/rastian/behavioral-design-skills)
- [CDC art. 49 (planalto.gov.br)](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm)
- [Chernev 2015 (kellogg.northwestern.edu)](https://www.kellogg.northwestern.edu/academics-research/research/detail/2015/when-product-assortment-leads-to-choice-overload-a-conceptual/)
- [CNIL (cnil.fr)](https://www.cnil.fr/en/dark-patterns-cookie-banners-cnil-issues-formal-notice-website-publishers)
- [Decreto 7.962 (planalto.gov.br)](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm)
- [DellaVigna & Linos (nber.org)](https://www.nber.org/papers/w27594)
- [Deque: automated accessibility coverage report](https://www.deque.com/automated-accessibility-coverage-report/)
- [DSA art. 25 (eu-digital-services-act.com)](https://www.eu-digital-services-act.com/Digital_Services_Act_Article_25.html)
- [EAST (bi.team)](https://www.bi.team/publications/east-four-simple-ways-to-apply-behavioural-insights/)
- [EDPB (edpb.europa.eu)](https://www.edpb.europa.eu/system/files/2023-01/edpb_20230118_report_cookie_banner_taskforce_en.pdf)
- [Fogg Behavior Model](https://www.behaviormodel.org/)
- [Frederick 2014 (marketing.wharton.upenn.edu)](https://marketing.wharton.upenn.edu/wp-content/uploads/2016/10/The-Limits-of-Attraction.pdf)
- [FTC: report on dark patterns, 2022](https://www.ftc.gov/news-events/news/press-releases/2022/09/ftc-report-shows-rise-sophisticated-dark-patterns-designed-trick-trap-consumers)
- [FTC: settlement with Amazon, 2025](https://www.ftc.gov/news-events/news/press-releases/2025/09/ftc-secures-historic-25-billion-settlement-against-amazon)
- [GDPR art. 7 (gdpr-info.eu)](https://gdpr-info.eu/art-7-gdpr/)
- [GDPR recital 32](https://gdpr-info.eu/recitals/no-32/)
- [How not to run an A/B test (evanmiller.org)](https://www.evanmiller.org/how-not-to-run-an-ab-test.html)
- [Implementation intentions, 642 tests (api.openalex.org)](https://api.openalex.org/works/doi:10.1080/10463283.2024.2334563)
- [Jachimowicz 2019 (ideas.repec.org)](https://ideas.repec.org/a/cup/bpubpo/v3y2019i02p159-186_00.html)
- [LGPD (planalto.gov.br)](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- [Luguri & Strahilevitz (oag.ca.gov)](https://oag.ca.gov/sites/all/files/agweb/pdfs/privacy/shining-a-light-on-dark-patterns.pdf)
- [Mathur et al., 11K shops (arxiv.org)](https://arxiv.org/pdf/1907.07032)
- [Miller et al. (marketing.wharton.upenn.edu)](https://marketing.wharton.upenn.edu/wp-content/uploads/2026/02/Strulov-Shlain-Avner-PAPER-Subscriptions.pdf)
- [OWASP: authentication cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [Qubit, vendor data (gwern.net)](https://gwern.net/doc/economics/advertising/2017-browne.pdf)
- [Resuming tasks, meta-analysis (nature.com)](https://www.nature.com/articles/s41599-025-05000-w)
- [Scheibehenne 2010 (api.openalex.org)](https://api.openalex.org/works/doi:10.1086/651235)
- [Smashing Magazine: Baymard study on pagination, infinite scrolling and load more](https://www.smashingmagazine.com/2016/03/pagination-infinite-scrolling-load-more-buttons/)
- [Spiegel, reviews (spiegel.medill.northwestern.edu)](https://spiegel.medill.northwestern.edu/how-online-reviews-influence-sales/)
- [UK CMA v Emma (gov.uk)](https://www.gov.uk/government/news/court-endorses-cma-action-as-emma-sleep-agrees-to-change-sales-practices)
- [UK DBT, harm of defaults (gov.uk)](https://www.gov.uk/government/publications/the-prevalence-and-potential-harm-of-defaults-in-online-shopping)
- [Yang & Lynn 2014 (doi.org)](https://doi.org/10.1509/jmr.14.0020)

</details>
<!-- links:end -->

## Limits

- Tested on web interfaces only. The rules cover iOS and Android conventions, but no native app was tested.
- Automated checks find part of the accessibility problems. Nothing here replaces testing with people, real devices and screen readers.
- Notes on law are pointers, not legal advice.
- An audit is not exhaustive: two runs on the same screen find slightly different things. For a critical flow, run a second one.

## Contributing

Corrections are welcome, above all a source that says something different from what a rule claims. Open an issue or a pull request with the link.

```text
shared/   rules and scripts: edit here
skills/   what gets installed; references/, probe.mjs, stage.mjs, LICENSE and NOTICE are copies
tools/    sync.mjs copies shared/ and updates the list above; validate.mjs checks the result
docs/     images for this page
```

```bash
node tools/sync.mjs               # after editing shared/
node tools/sync.mjs --check       # nothing out of date?
node tools/validate.mjs --links   # rule IDs, sizes, local and external links
```

A new rule needs a source that says what you claim, or the label "our judgement".

## License

[Apache License 2.0](LICENSE), © 2027 Lucas Buzzo. You may use, change, sell and share this work, including in commercial and closed products. In return, keep the licence and the [NOTICE](NOTICE) file, which carries the credits, and say what you changed.

**The exception.** The parts of [`conversion.md`](shared/references/conversion.md) based on Revenue-Centric Design keep [their own licence](shared/references/LICENSE-revenue-centric-design.txt), which this project cannot loosen. It requires credit to Richard, must travel with every copy, and forbids use for betting, casino, gambling and other real-money games of chance, loot boxes included. The skills are distributed with those parts inside, so do not use them for such products.
