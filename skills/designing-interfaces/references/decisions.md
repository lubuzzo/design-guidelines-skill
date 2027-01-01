# Decisions where the sources disagree (D)

Each entry: the default to apply, when to deviate, why the sources differ, and who says what. Use it to settle a conflict, to answer "but X says otherwise", and before reporting as a defect something a credible source recommends.

Four rules settle most conflicts:
1. Law and WCAG AA set the floor; platform guidance sets the target above it.
2. The input device decides size and hover. Available width decides layout. The device name decides neither.
3. On a native platform follow that platform. The web is its own platform, not an iOS lookalike.
4. Prefer what can be undone, stays visible and does not time out.

## Contents
D1 target size · D2 contrast method · D3 submit button · D4 validation timing · D5 zoom · D6 destructive actions · D7 casing · D8 equal prominence · D9 navigation · D10 overlays · D11 waiting · D12 labels · D13 choice controls · D14 motion · D15 long lists · D16 fonts and LCP image · D17 toasts · D18 tooltips · D19 dark mode · D20 focus · D21 text size · D22 platform vs brand · D23 density · D24 bars on scroll · D25 invalid characters · D26 error tone · D27 announcing loading · D28 truncation

## D1 Target size
- **Default**: touch 44×44 (48 dp on Android). Pointer 28–32, never under 24 on the web unless spacing excuses it. Switch on `pointer: coarse`, not width. Enlarge the hit area before the icon.
- **Deviate**: dense desktop tools may use 24 px. Native iOS may use 28 pt for secondary, well-spaced controls.
- **Why they differ**: 24 is a conformance floor ([WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)); 44 and 48 are comfort for fingers ([HIG: 44 default, 28 minimum](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Android](https://support.google.com/accessibility/android/answer/7101858), [NN/g: 1 cm](https://www.nngroup.com/articles/touch-target-size/)).
- **Confidence**: high.

## D2 Contrast: WCAG 2 or APCA
- **Default**: WCAG 2 AA decides pass or fail. APCA is a second look for dark themes and thin text.
- **Why they differ**: [Vercel](https://vercel.com/design/guidelines) prefers APCA as the better perceptual model; laws and axe use WCAG 2, and the [WCAG 3 draft](https://www.w3.org/TR/wcag-3.0/) has not chosen an algorithm. Apple's table allows 3:1 for any bold text; WCAG does not.
- **Confidence**: high.

## D3 Submit button: enabled or disabled until valid
- **Default**: enabled. On press show the errors and move focus to them. While sending: block repeats, keep the label, add a spinner, make the call idempotent.
- **Deviate**: disable when the missing step is obvious on the same screen: one field, a fixed-length code, nothing selected, an empty composer, type-to-confirm. That covers most one- or two-field native sheets. Otherwise state the reason next to the button.
- **Why they differ**: [Apple](https://developer.apple.com/design/human-interface-guidelines/entering-data) enables Next only once the required data is in, so people know it is needed; [Chrome](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/forms) and Vercel let the press show what is wrong; [GOV.UK](https://design-system.service.gov.uk/components/button/) avoids disabled buttons because they have poor contrast and confuse some users.
- **Confidence**: high on web, medium on native.

## D4 When to validate
- **Default**: nothing while first typing; check an edited field on blur; clear its error as soon as it is valid; check everything on submit. Message beside the field. On a form that fits one screen focus the first invalid field; on a longer one focus a linked summary at the top.
- **Deviate**: live feedback for password rules, limits and name availability.
- **Why they differ**: [GOV.UK](https://design-system.service.gov.uk/patterns/validation/) validates on submit only, unless research shows a need, and starts from [one question per page](https://design-system.service.gov.uk/patterns/question-pages/); [Baymard](https://baymard.com/research-articles/inline-form-validation) found inline validation speeds recovery in long checkouts.
- **Confidence**: medium-high.

## D5 Input zoom on iPhone
- **Default**: inputs at 16 px or more on touch; viewport `width=device-width, initial-scale=1` and nothing else.
- **Why they differ**: Vercel's page offers `maximum-scale=1` as an alternative and forbids blocking zoom in the next rule. On iPhone it stops only the focus zoom, because [Safari ignores it for pinch](https://webkit.org/blog/7367/new-interaction-behaviors-in-ios-10/), but other browsers can obey it, and it fails axe.
- **Confidence**: high.

## D6 Destructive actions: confirm or undo
- **Default**: reversible → do it and offer undo. Irreversible or costly → confirm, naming object and consequence, with verb buttons ("Delete project" / "Cancel"). Rare and catastrophic → type the name. Destructive style, never primary style; initial focus on the safe action.
- **Order**: native follows the platform. Web dialogs put the primary last (trailing); page forms put it left, under the fields. One order per product.
- **Who**: [HIG, alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), which drops the destructive style when the person chose the action deliberately · [NN/g](https://www.nngroup.com/articles/confirmation-dialog/) · Vercel, for confirm or undo. Focus on the safe action: [Chrome](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/dialog), [APG](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/); Apple would not make Cancel the default button and NN/g prefers no default. Left-aligned form buttons: [GOV.UK](https://design-system.service.gov.uk/components/button/). Repeated confirmations stop being read.
- **Confidence**: high; medium on web order.

## D7 Title Case or sentence case
- **Default**: sentence case. Always in languages without title case, such as Portuguese ("Salvar alterações").
- **Deviate**: native Apple apps in English use title case for buttons and menus. An established house style wins if consistent.
- **Why they differ**: [Apple](https://developer.apple.com/design/human-interface-guidelines/buttons) and Vercel (labelled as its own brand choice) use title case; [Microsoft](https://learn.microsoft.com/en-us/style-guide/capitalization) and GOV.UK use sentence case. No controlled evidence favours either, so report only inconsistency.
- **Confidence**: high for the web.

## D8 One emphasised action, or equal prominence
- **Default**: one emphasised action per view for ordinary tasks. For consent, tracking and cancellation: accept and decline on the same layer, same component, size and contrast, in plain words.
- **Why they differ**: emphasis speeds ordinary work and steers a choice people have a right to make freely. Regulators: [EDPB](https://www.edpb.europa.eu/system/files/2023-01/edpb_20230118_report_cookie_banner_taskforce_en.pdf), for reject on the same layer as accept, with colour and contrast judged case by case; [CNIL](https://www.cnil.fr/en/dark-patterns-cookie-banners-cnil-issues-formal-notice-website-publishers), for rejecting as easily as accepting. Identical components, and the same for cancellation, are this guide's judgement.
- **Confidence**: high.

## D9 Tab bar, hamburger or sidebar

| Width | App | Website |
|---|---|---|
| Phone | Bottom bar, 3–5 labelled items | Up to 4 visible links; beyond that key links plus a labelled "Menu" |
| Tablet | Tab bar or rail, may become a sidebar | Visible links if they fit |
| Desktop | Sidebar, at most two levels | Always visible |

- **Deviate**: over five phone destinations, regroup first. Immersive tasks may hide navigation.
- **Evidence**: [NN/g, 179 people](https://www.nngroup.com/articles/hamburger-menus/): on phones hidden navigation was used in 57% of cases against 86% when partly visible; discoverability fell over 20%. [HIG](https://developer.apple.com/design/human-interface-guidelines/tab-bars) · [Android](https://developer.android.com/develop/ui/compose/components/navigation-bar).
- **Confidence**: high.

## D10 Inline, panel, modal or page
- **Default**, first that fits: **inline** (small edit, detail) → **non-modal popover or side panel** (the page must stay usable) → **modal** (short, self-contained, must be finished or cancelled) → **page** (several steps, long form, needs a URL or other information). On phones the middle two become sheets. Never stack modals.
- **Who**: [HIG, modality](https://developer.apple.com/design/human-interface-guidelines/modality), which also accepts a full-screen modal for a multistep task · [NN/g](https://www.nngroup.com/articles/modal-nonmodal-dialog/).
- **Confidence**: high.

## D11 Nothing, spinner, skeleton or progress

| Expected wait | Show |
|---|---|
| Any | Pressed state within 100 ms |
| Under ~300 ms | Nothing more |
| ~300 ms to 10 s | Skeleton for a known layout; spinner for one module or button |
| Over 10 s | Real progress, cancel, freedom to leave |

- Keep an indicator at least 300 ms once shown. Name the work: "Importing contacts…". When refreshing, keep the old content.
- **Why they differ**: Apple fears a blank screen; [NN/g](https://www.nngroup.com/articles/response-times-3-important-limits/) needs no indicator under 1 s; Vercel delays it 150–300 ms to avoid flicker, hence ~300 ms here. Justify skeletons by layout stability: evidence that they *feel* faster is mixed.
- **Confidence**: high on thresholds.

## D12 Labels and placeholders
- **Default**: visible label above; format help as persistent text linked with `aria-describedby`; a placeholder only as an extra example, at 4.5:1. Avoid floating labels.
- **Deviate**: search fields and chat composers may use a placeholder plus an accessible name. Native grouped forms may put the label at the leading edge.
- **Who**: [NN/g](https://www.nngroup.com/articles/form-design-placeholders/) · [Baymard](https://baymard.com/research-articles/mobile-forms-avoid-inline-labels), which finds floating labels promising but untested · [HIG, text fields](https://developer.apple.com/design/human-interface-guidelines/text-fields), which only calls a separate label useful.
- **Confidence**: high.

## D13 Which choice control

| Options | Control |
|---|---|
| On/off, immediate effect | Switch |
| 2–5 short, changes a view | Segmented control |
| 2–6 in a form | Radio buttons |
| 7–15 | Select or native picker |
| Over 15 | Searchable combobox |
| Known value (birth date) | Typed input |

- **Deviate**: in toolbars and table filters a select is fine from 3 options.
- **Who**: [NN/g](https://www.nngroup.com/articles/dropdown-list/) · [Baymard](https://baymard.com/research-articles/drop-down-usability) · Chrome · HIG. All agree on the shape; exact cut-offs vary, so never report a select with 6 options as a defect.
- **Confidence**: high on shape, medium on numbers.

## D14 Motion
- **Default**: ~100 ms for toggles, 200–300 ms for dialogs and sheets, 400 ms at most. `transform` and `opacity`. Never block input. Reduced motion replaces movement with a short fade and keeps colour feedback; loading indicators slow down rather than freeze.
- **Deviate**: one small user-triggered disclosure may animate height.
- **Who**: [NN/g](https://www.nngroup.com/articles/animation-duration/) · [Chrome, motion](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/motion) · [HIG, motion](https://developer.apple.com/design/human-interface-guidelines/motion), which gives no durations.
- **Confidence**: high.

## D15 Long lists
- **Default**: find and compare (tables, admin) → pagination with page and filters in the URL. Shop listings and shop search → "Load more", position kept on Back. Passive feed → infinite scroll, no footer.
- **Rendering**: `content-visibility` first; virtualise near 1,000 rows, or earlier when measured slow.
- **Why they differ**: Vercel's 50 (in its review command, not on its page) suits heavy React rows; Chrome's 1,000 suits plain DOM. Virtualised rows vanish from find-in-page and screen readers.
- **Who**: [Baymard study](https://www.smashingmagazine.com/2016/03/pagination-infinite-scrolling-load-more-buttons/), for "Load more" and Back in shops, where it beat pagination in search too · [NN/g](https://www.nngroup.com/articles/infinite-scrolling-tips/), for where infinite scroll fits · Vercel, for page and filters in the URL. Pagination for tables and admin is judgement.
- **Confidence**: high on pattern, medium on the number.

## D16 Fonts and the LCP image
- **Default**: product UI may use system fonts. Otherwise self-hosted WOFF2, one or two preloads, `swap` with a metric-matched fallback. LCP image in the HTML with `fetchpriority="high"`; preload only when it comes from CSS or JS.
- **Why they differ**: `swap` protects the brand, `optional` protects stability.
- **Who**: [web.dev](https://web.dev/articles/font-best-practices), which finds the speed gain of self-hosting unclear and leaves `swap` or `optional` to the case · [web.dev, LCP](https://web.dev/articles/optimize-lcp).
- **Confidence**: high.

## D17 Toasts
- **Default**: no toast when the result is already visible. Auto-dismiss only minor confirmations, after 5–6 s or more, pausing on hover and focus. **Never an error**: field errors by the field, page errors in a persistent banner, blocking ones in a dialog. An undo toast stays ~10 s and undo exists elsewhere too.
- **Who**: [Primer](https://primer.style/accessibility/patterns/accessible-notifications-and-messages/), which advises against toasts altogether · [Chrome](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/persistent-toast-notifications), which prefers toasts that stay until dismissed · HIG, feedback, for not confirming routine success. The durations are this guide's judgement.
- **Confidence**: high on errors, medium on durations.

## D18 Tooltips
- **Default**: needed to act → inline text. Useful to some → a real "i" button that opens on tap. Name of an icon-only control → tooltip on hover and keyboard focus. Assume tooltips do not exist on touch.
- **Who**: [NN/g](https://www.nngroup.com/articles/tooltip-guidelines/) · [WCAG 1.4.13](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus), which adds that a tooltip must be dismissible, hoverable and persistent · Chrome · Vercel.
- **Confidence**: high.

## D19 Dark mode
- **Default**: support both and follow the system. Native: no in-app switch. Web: if an override is needed, System/Light/Dark in settings, applied before first paint.
- **Deviate**: a visible toggle suits developer, reading and design tools. Light-only is acceptable: declare `color-scheme: light`. No standard requires dark mode, so its absence is a suggestion, never a defect.
- **Who**: [HIG](https://developer.apple.com/design/human-interface-guidelines/dark-mode) · [Chrome](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/dark-mode-toggle) · [NN/g](https://www.nngroup.com/articles/dark-mode/).
- **Confidence**: high.

## D20 Autofocus and focus in dialogs
- **Default**: no autofocus on load, except single-purpose pages (search, sign-in, code) on desktop. In dialogs: first field in short forms, safe action in destructive ones, heading when there is text to read. Native `<dialog>` needs no trap; custom overlays need `inert` outside plus managed focus.
- **Who**: page load, Vercel and HIG, focus and selection · dialogs, [Chrome](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/dialog) and [APG](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).
- **Confidence**: high.

## D21 Text size and measure

| Context | Body | Smallest | Line height |
|---|---|---|---|
| Web reading | 16–18 px in `rem` | 12 px, non-essential only | 1.5 |
| Web dense UI | 14 px | 12 px | 1.3–1.45 |
| iOS, iPadOS | 17 pt, Dynamic Type | 11 pt | System |
| macOS | 13 pt | 10 pt | System |

- Paragraphs at 60–65ch. Tables and code may run wider. Pixel sizes on the web and the dense line height are this guide's judgement: no standard sets a minimum.
- **Who**: [HIG, typography](https://developer.apple.com/design/human-interface-guidelines/typography) · [Chrome, typography](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/typography) · [Baymard](https://baymard.com/research-articles/line-length-readability).
- **Confidence**: high on native and measure, medium on the web minimum.

## D22 Platform convention or brand
- **Default**: the platform decides navigation position, back, gestures, dialogs, pickers, permissions and shortcuts. The brand decides accent colour, headline type, illustration and voice. Terms, structure and icon meaning are shared everywhere.
- **Deviate**: games and creative tools. One shared codebase (Flutter, React Native): customise the look, map navigation, pickers and dialogs to each platform.
- **Who**: [HIG, branding](https://developer.apple.com/design/human-interface-guidelines/branding) · [NN/g](https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/).
- **Confidence**: high on principle.

## D23 Density
- **Default**: by task. Executive view → about 5–9 figures, each with a comparison. Daily tool → dense tables, few cards, secondary controls on selection. Remove decoration before data. Offer comfortable and compact in professional tools; comfortable on touch.
- **Who**: [NN/g](https://www.nngroup.com/articles/complex-application-design/), for cutting clutter and decoration, not capability · [HIG, macOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-macos), for more content at a comfortable density. The 5–9 figures and the density setting are judgement.
- **Confidence**: medium. No controlled study of expert performance was found, so "too dense" alone is not a defect.

## D24 Hide bars on scroll
- **Default**: content sites hide the header on the way down and return it on the way up. Apps keep the tab bar. Show it on keyboard focus.
- **Who**: Chrome (reading) vs HIG (moving around an app; a tab bar with an accessory, like a mini player, may minimise) · [NN/g](https://www.nngroup.com/articles/sticky-headers/). **Confidence**: medium-high.

## D25 Block invalid characters or explain
- **Default**: right keyboard, accept any input and paste, strip separators, format on blur, explain real errors. No `type="number"` for codes, cards or postal codes.
- **Who**: Vercel · [GOV.UK](https://design-system.service.gov.uk/patterns/validation/); Apple recommends number formatters that accept only numeric values. **Confidence**: high on web. An input mask that accepts paste is not a defect.

## D26 Error tone
- **Default**: what failed, why if known, what to do: "Payment declined by the bank. Try another card." Calm, no blame, code last. Vague only for security.
- **Who**: [NN/g](https://www.nngroup.com/articles/error-message-guidelines/) · HIG; Vercel's "Something went wrong" is its brand voice. **Confidence**: high.

## D27 Announce loading
- **Default**: silent for short waits; announce once when a wait the person asked for outlasts the show-delay; always announce the outcome ("24 results").
- **Who**: two Chrome guides disagree; this reconciles them. **Confidence**: medium.

## D28 Truncate or wrap
- **Default**: wrap headings, labels, buttons, errors and prices. Truncate only repeated secondary text in rows, with the full text one action away. Test with real translations: Portuguese and German run longer than English.
- **Who**: [Chrome](https://developer.chrome.com/docs/modern-web-guidance/guides/user-experience/form-factor-adaptation) · HIG, typography. **Confidence**: high.
