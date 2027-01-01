# Interaction and navigation rules (INT)

Applies to: every interface.

## Contents
INT-1 Navigation · INT-2 URL and state · INT-3 Overlays · INT-4 Every state visible · INT-5 Hover, gesture, shortcut · INT-6 Feedback · INT-7 Destructive actions and undo · INT-8 Search and filters · INT-9 Permissions · INT-10 Notifications · INT-11 Settings · INT-12 AI features

## INT-1 Keep navigation visible, stable and honest about where you are
- **Do**: 3–5 top destinations on phones in a bottom bar; visible sidebar or top nav on wide screens; mark the current place with more than colour (`aria-current="page"`); tabs navigate, toolbars act; no destination appears and disappears. An empty or locked section explains itself.
- **Check**: main destinations behind a hamburger on desktop; more than two sidebar levels; the same name for different places.
- **Expect**: visible navigation is used more and makes content easier to find ([NN/g, 179 people](https://www.nngroup.com/articles/hamburger-menus/)).
- **Who**: [HIG, tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars) and [sidebars](https://developer.apple.com/design/human-interface-guidelines/sidebars) · [Chrome, navbar](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/navbar). The 3–5 range: [Android](https://developer.android.com/develop/ui/compose/components/navigation-bar). By form factor: D9.

## INT-2 Keep state across Back, reload and share
- **Do**: links are `<a href>`; filters, tabs, page, search and open record live in the URL; Back restores scroll and results; native apps restore the last screen; drafts survive an accident.
- **Check**: filter a list, open an item, go back. Reload. Ctrl/⌘-click a card.
- **Who**: [Vercel](https://vercel.com/design/guidelines) · [HIG, launching](https://developer.apple.com/design/human-interface-guidelines/launching).

## INT-3 Interrupt only for a clear reason
- **Do**: prefer inline, then panel, then modal, then page. Every modal has a title, a visible way out, Escape, and warns before discarding input. One at a time. `overscroll-behavior: contain` inside.
- **Check**: long forms in modals, a modal opened from a modal, a click outside that loses typed text.
- **Who**: [HIG, modality](https://developer.apple.com/design/human-interface-guidelines/modality) · [Chrome, dialog](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-components/dialog), for title, Escape, unsaved input and scroll. Order settled in D10.

## INT-4 Design every state, not the happy one
- **Do**: for controls: rest, hover, pressed, focus, disabled, busy. For views: loading, empty, partial, error, offline, no permission, no results. Each one says what happened and offers a next step.
- **Check**: search the code for what renders when the request fails or returns `[]`. A failed fetch shown as "no items" is a serious defect: it states something false.
- **Who**: [Vercel](https://vercel.com/design/guidelines) · [HIG, buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) and [Chrome, interactions](https://developer.chrome.com/docs/modern-web-guidance/guides/user-experience/natural-interactions), for control states.

## INT-5 Never make hover, gesture or shortcut the only path
- **Do**: a visible control for everything reachable by hover, swipe, long press, drag, right click or key. Show row actions on `:focus-within` and always under `hover: none`. Leave standard shortcuts alone.
- **Who**: [HIG, accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) and [context menus](https://developer.apple.com/design/human-interface-guidelines/context-menus) · [Chrome, interactions](https://developer.chrome.com/docs/modern-web-guidance/guides/user-experience/natural-interactions) · Vercel. Agreed.

## INT-6 Answer at once, in proportion
- **Do**: pressed state within 100 ms ([NN/g](https://www.nngroup.com/articles/response-times-3-important-limits/)); busy state on the control that was used; status stays passive, data loss interrupts; no toast for what is already visible; errors persist next to their cause.
- **Check**: double submission; a silent `catch`; `alert()`; an error toast that vanishes.
- **Who**: [HIG, feedback](https://developer.apple.com/design/human-interface-guidelines/feedback) · [Vercel](https://vercel.com/design/guidelines). Waits D11, toasts D17.

## INT-7 Make mistakes cheap
- **Do**: undo for reversible actions, a specific confirmation for the rest, drafts autosaved, bulk actions that state the count and the scope.
- **Check**: delete, cancel, send, publish, pay, bulk edit, remove member. What happens on a mis-tap?
- **Who**: [HIG, undo](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo) and [alerts](https://developer.apple.com/design/human-interface-guidelines/alerts) · Vercel. Settled in D6.

## INT-8 Make things easy to find
- **Do**: one obvious search with its scope stated; results as people type when cheap; recent or suggested terms; tolerate accents and typos; show active filters, the count, and one "clear all"; no-results offers a way out.
- **Who**: [HIG, searching](https://developer.apple.com/design/human-interface-guidelines/searching), for one place, scope and suggestions, and [search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields), for results while typing. The rest is this guide's judgement.

## INT-9 Ask for permission at the moment of use
- **Do**: request location, camera, notifications or contacts when the person uses the feature, after saying why in one sentence; work without it if denied, with the way back to settings. Never on page load.
- **Who**: [HIG, privacy](https://developer.apple.com/design/human-interface-guidelines/privacy), which allows asking at launch only when the app cannot work without it. What to do when denied is this guide's judgement.

## INT-10 Notify only what deserves it
- **Do**: one notification per event; no sensitive content on a locked screen; marketing needs its own opt-in and an off switch; badges count real unread items.
- **Who**: [HIG, notifications](https://developer.apple.com/design/human-interface-guidelines/notifications) and [managing them](https://developer.apple.com/design/human-interface-guidelines/managing-notifications).

## INT-11 Prefer good defaults to settings
- **Do**: task options inside the task; do not duplicate system settings; group by what people want to change; say when a change applies.
- **Who**: [HIG, settings](https://developer.apple.com/design/human-interface-guidelines/settings). Saying when a change applies is this guide's judgement.

## INT-12 Keep people in charge of AI output
- **Do**: say it is AI; edit, undo and retry beside the result; confirm before anything consequential or irreversible; narrate long work in specific terms; starter prompts; a path without AI; show sources or uncertainty in words, not percentages.
- **Who**: [HIG, generative AI](https://developer.apple.com/design/human-interface-guidelines/generative-ai) and [machine learning](https://developer.apple.com/design/human-interface-guidelines/machine-learning).
