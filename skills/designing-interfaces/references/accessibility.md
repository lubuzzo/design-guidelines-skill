# Accessibility rules (A11)

Applies to: every interface. WCAG 2.2 AA is the floor. On native apps the same outcomes hold through platform APIs (UIKit/SwiftUI accessibility, Compose semantics).

## Contents
- What tools can and cannot tell you
- A11-1 Names · A11-2 Native elements · A11-3 Keyboard · A11-4 Focus visible · A11-5 Contrast · A11-6 Colour is not the only cue · A11-7 Structure · A11-8 Announcements · A11-9 Zoom and reflow · A11-10 Motion and time · A11-11 Media and images · A11-12 Authentication and repeated entry
- axe rule map · Manual pass

## What tools can and cannot tell you

axe finds roughly half of issues **by volume** and touches about a third of the **criteria** ([Deque's own report](https://www.deque.com/automated-accessibility-coverage-report/): 57% of issues, 16 of 50 criteria). Write "no automated violations", never "accessible" or "compliant".

- `target-size` is **off by default** in axe: turn it on. It checks 24 px, never 44.
- Read `incomplete` too: it holds what axe could not decide, such as text over images.
- axe sees only the DOM it is given. Scan each state: menu open, form in error, dialog open, dark mode.
- axe impact is not user harm. `meta-viewport` is "moderate", yet blocked zoom fails AA. `heading-order` and `region` are best practice, not WCAG failures: say so.

## A11-1 Give every control a correct name
- **Do**: visible text or `<label>`; `aria-label` for icon-only buttons, in the interface language, naming the action and its object ("Delete card ending 4242"). The visible label must be part of the accessible name.
- **Who**: [WCAG 4.1.2](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value), [2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name) · axe `button-name`, `label`, `label-content-name-mismatch` · HIG, Chrome and Vercel agree.

## A11-2 Use the native element before ARIA
- **Do**: `<button>` acts, `<a href>` navigates, `<dialog>`, `<details>`, `<select>`, `<table>`. A headless library (Radix, Reka, React Aria) that implements the pattern counts as native; check how it is used, not whether it is native. Name a `showModal()` dialog, but add no role, focus trap or Escape handler: it already manages focus, Escape and inertness.
- **Check**: `onclick`/`@click`/`onTap` on a `div`, `span`, `tr`, card; clickable rows with no link inside.
- **Who**: [Chrome, accessibility](https://developer.chrome.com/docs/modern-web-guidance/guides/accessibility/accessibility) · [Chrome, dialog](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/dialog) · [W3C, first rule of ARIA](https://www.w3.org/TR/using-aria/#rule1) · Vercel agrees.

## A11-3 Make every task work from the keyboard
- **Do**: logical order that matches what is seen; no positive `tabindex`; composite widgets use one tab stop plus arrows; modals hold focus, close on Escape and return focus to the opener; drag has a button alternative.
- **Who**: [WCAG 2.1.1](https://www.w3.org/WAI/WCAG22/Understanding/keyboard), [2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements) · Chrome and Vercel agree. Apple's advice not to add focus support to buttons ([HIG, focus](https://developer.apple.com/design/human-interface-guidelines/focus-and-selection)) is for iPadOS and macOS apps, where Full Keyboard Access reaches them; never apply it to the web.

## A11-4 Keep focus visible and uncovered
- **Do**: `:focus-visible` ring, about 2 px with an offset and 3:1 against its surroundings; `scroll-padding` at least as tall as sticky bars. `outline: none` is fine only with a replacement, or on a container focused by script (`tabindex="-1"`).
- **Who**: [WCAG 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible), [2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum) · [Chrome, interactions](https://developer.chrome.com/docs/modern-web-guidance/guides/user-experience/natural-interactions), for the ring · Vercel agrees.

## A11-5 Meet contrast in every state and theme
- **Do**: text 4.5:1; large text 3:1 (24 px, or 18.66 px bold); icons, field borders and focus rings 3:1. In dark mode aim for 7:1 on small text. Check placeholder, hover, text over images. Truly disabled controls and logos are exempt.
- **Why**: WCAG 2 ratios decide pass or fail; APCA is a design aid (decision D2).
- **Who**: [WCAG 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum), [1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast) · [HIG, dark mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode) · [Chrome, colour](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/color).

## A11-6 Never let colour carry meaning alone
- **Do**: pair it with text, icon, shape or pattern: status pills, chart series, invalid fields, links inside text, required marks.
- **Who**: [WCAG 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color) · [HIG, accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) · Chrome and Vercel agree.

## A11-7 Expose the structure people can see
- **Do**: correct `lang`; a `<title>` that says where you are, updated on client-side navigation; one `main`; headings in order; real lists and tables with `<th scope>`; a skip link when a block repeats across pages.
- **Who**: [WCAG 1.3.1](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships), [2.4.2](https://www.w3.org/WAI/WCAG22/Understanding/page-titled), [3.1.1](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page) · Vercel agrees.

## A11-8 Announce what changes without a page load
- **Do**: one polite live region, present before the message arrives; `aria-invalid` and `aria-describedby` on the field only while the error applies; on SPA route changes move focus to the new heading or `main`.
- **Who**: [WCAG 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages) · [Chrome, error announcement](https://developer.chrome.com/docs/modern-web-guidance/guides/accessibility/accessible-error-announcement) · Vercel agrees on live regions. Focus on route change is this guide's judgement, extended from [Chrome, forms](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/forms), which says it for form steps.

## A11-9 Survive zoom, large text and narrow screens
- **Do**: never block zoom; work at 320 CSS px without sideways scroll (tables, maps and diagrams excepted, in their own scroller); text in `rem`; `min-height` rather than `height` on text boxes; on iOS and Android honour system text size.
- **Who**: [WCAG 1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text), [1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow) · [HIG, accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) · Chrome and Vercel agree.

## A11-10 Let people stop motion and take their time
- **Do**: honour reduced motion by replacing movement with a fade, not by removing feedback; pause control for anything moving over 5 s; nothing flashes over 3 times per second; errors and messages with actions stay until dismissed.
- **Who**: [WCAG 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide), [2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable) · [Chrome, motion](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/motion) · HIG and Vercel agree.

## A11-11 Describe meaning, silence decoration
- **Do**: `alt` says what the image does here; `alt=""` for decoration; charts get a text summary or table; text drawn on a canvas or as an image (a contract, a PDF preview) has a real text version; captions on speech.
- **Who**: [WCAG 1.1.1](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content), [1.2.2](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded) for captions · [HIG, VoiceOver](https://developer.apple.com/design/human-interface-guidelines/voiceover).

## A11-12 Do not test memory
- **Do**: allow paste and password managers; one field for a one-time code with `autocomplete="one-time-code"`; do not ask twice for the same data in a flow; no puzzle as the only way in.
- **Who**: [WCAG 3.3.8](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum), [3.3.7](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry) · [Chrome, OTP form](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/sms-otp-form) · Vercel agrees.

## axe rule map

| Theme | Rules worth reading first | Rule |
|---|---|---|
| Names | `button-name`, `label`, `select-name`, `link-name`, `image-alt`, `aria-command-name`, `label-content-name-mismatch` | A11-1, A11-11 |
| ARIA | `aria-required-attr`, `aria-required-children`, `aria-hidden-focus`, `nested-interactive` | A11-2 |
| Colour | `color-contrast`, `link-in-text-block` | A11-5, A11-6 |
| Keyboard | `scrollable-region-focusable`, `tabindex` | A11-3 |
| Structure | `document-title`, `html-has-lang`, `list`, `definition-list` | A11-7 |
| Zoom | `meta-viewport`, `avoid-inline-spacing` | A11-9 |
| Targets | `target-size` (enable it) | LAY-3 |

Rule pages: `https://dequeuniversity.com/rules/axe/latest/<rule-id>`. Source: [axe-core](https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md).

## Manual pass

Deque reports 0% automated detection for focus order, visible focus and non-text contrast. Walk these by hand or mark them not verified:

1. Main task from start to finish with Tab, Enter, Space, arrows, Escape.
2. Focus: visible, never under a sticky bar, back to the opener when a dialog closes.
3. Form in error: what is announced, where focus lands.
4. 320 px wide, then 200% text.
5. Names and alt text: correct, not just present.
6. Reduced motion on; dark mode on.
7. A screen reader on the main task. Code reading does not replace this one: say when it was not done.
