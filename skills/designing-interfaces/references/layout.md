# Layout and form-factor rules (LAY)

Applies to: every interface. Form factor means available width + input device + viewing distance, not device name.

## Contents
LAY-1 Adapt to space · LAY-2 Same capability everywhere · LAY-3 Targets · LAY-4 Safe areas and viewport units · LAY-5 Hierarchy and alignment · LAY-6 Content first · LAY-7 Resilience · Form-factor table

## LAY-1 Adapt to available space and input, not to a device
- **Do**: container queries for components, width queries for page layout, `pointer`/`hover` queries for size and hover. Native: size classes / window size classes. Let content decide breakpoints.
- **Check**: 320, 390, 768, 1024, 1440 and ultra-wide; landscape phone; half-width desktop window; foldables.
- **Who**: [HIG, layout](https://developer.apple.com/design/human-interface-guidelines/layout) · [Chrome, form factor](https://developer.chrome.com/docs/modern-web-guidance/guides/user-experience/form-factor-adaptation) · Vercel, for testing up to ultra-wide.

## LAY-2 Resize what is visible, never what is possible
- **Do**: regroup, collapse or move to a sheet; keep every task available on a phone. If a task really belongs on desktop, say so and offer the handoff (this guide's exception; HIG makes none).
- **Check**: `hidden md:block` and its equivalents: is there another route on small screens?
- **Who**: [HIG, layout](https://developer.apple.com/design/human-interface-guidelines/layout).

## LAY-3 Size targets for the finger or the pointer
- **Do**: 44 on touch, 24 as the floor with a pointer (WCAG allows less with enough spacing), ~12 px around bordered controls and ~24 px around borderless ones. Label and checkbox are one target. No dead zones.
- **Check**: icon buttons, table row actions, pagination, close buttons, chips, footer links.
- **Expect**: fewer wrong taps, most of all with one hand, tremor or motion.
- **Who**: [HIG, accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) · [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) · Chrome · Vercel. Numbers settled in D1.

## LAY-4 Respect safe areas and the real viewport
- **Do**: `env(safe-area-inset-*)` with `viewport-fit=cover`; `dvh`/`svh` instead of `100vh`; `100%` instead of `100vw`; keep primary actions clear of the keyboard and home indicator.
- **Check**: bottom bars, full-height drawers, chat composers, sticky buy buttons.
- **Who**: [Chrome, layout](https://developer.chrome.com/docs/modern-web-guidance/guides/css/css-layout), for units, and [form factor](https://developer.chrome.com/docs/modern-web-guidance/guides/user-experience/form-factor-adaptation), for insets · [HIG, layout](https://developer.apple.com/design/human-interface-guidelines/layout) and Vercel, for safe areas · [Chrome, forms](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/forms), for the keyboard.

## LAY-5 Let position, size and space state the hierarchy
- **Do**: the most important thing first in reading order; one primary action per view; closer means related; one spacing scale; align to shared edges. Indentation reads as subordination.
- **Check**: blur the screenshot: does the main thing still stand out? Two buttons of equal weight? More gap inside a group than between groups?
- **Who**: [HIG, layout](https://developer.apple.com/design/human-interface-guidelines/layout) and [buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), which allows one or two prominent buttons per view · Vercel, for alignment. One spacing scale is this guide's judgement.

## LAY-6 Put content before frame
- **Do**: each fixed or sticky bar under ~12% of viewport height, and do not stack them; no newsletter or promo overlay on load; secondary content on request.
- **Check**: the phone's first screen: how much is header, banner, cookie bar, chat bubble?
- **Who**: [Chrome, noise reduction](https://developer.chrome.com/docs/modern-web-guidance/guides/user-experience/content-first-noise-reduction) · [HIG, branding](https://developer.apple.com/design/human-interface-guidelines/branding), for logos and brand elements.

## LAY-7 Hold together with real content
- **Do**: design for empty, one, many and very long; `min-width: 0` on flex children; wrap rather than clip; fix the element that overflows instead of hiding overflow on `body`.
- **Check**: 40-character names, 7-digit prices, no photo, 200% text, longest translation.
- **Who**: [Chrome, form factor](https://developer.chrome.com/docs/modern-web-guidance/guides/user-experience/form-factor-adaptation) · Vercel. Truncation settled in D28.

## Form-factor table

| | Phone | Tablet | Desktop |
|---|---|---|---|
| Use | Short, interrupted, one hand | Longer, touch + keyboard + pencil | Long, focused, several windows |
| Input | Touch; no hover | Mixed: never assume one | Pointer and keyboard; shortcuts pay off |
| Reach | Middle and bottom are easy | Sides, both hands | Anywhere; avoid long pointer trips |
| Navigation | Bottom bar, 3–5 | Tab bar or rail → sidebar | Sidebar or visible top nav |
| Detail | Push to a new screen | Two panes | Two or three panes |
| Overlays | Sheet, full screen | Sheet or popover | Popover, dialog, side panel |
| Tables | Priority columns, cards, or own scroller | Fewer columns | Full, sticky header |
| Density | Comfortable, targets 44 | Comfortable | By task, compact option |
| Text | 16–17, inputs ≥ 16 | 16–17 | 14–16 |

Use, input and phone reach are based on HIG, [iOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios), [iPadOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ipados) and [macOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos). The other rows apply D1, D9, D10, D21 and D23, or are this guide's judgement. On Android use the Material counterpart of each row: navigation bar, rail, drawer, bottom sheet.
