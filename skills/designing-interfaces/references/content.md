# Content rules (CNT)

Applies to: all words in the interface. Write in the product's language and follow its glossary and voice first.

## Contents
CNT-1 Buttons and links · CNT-2 Errors · CNT-3 Empty states · CNT-4 Plain words · CNT-5 Formats and languages · CNT-6 Help where it is needed · CNT-7 Inclusion · CNT-8 Onboarding

## CNT-1 Name the action
- **Do**: verb plus object ("Save address", "Salvar endereço"); the same verb on button, title and confirmation; links that make sense out of context; an ellipsis when more input follows; "tap" or "select" on touch, never "click here".
- **Who**: [HIG, writing](https://developer.apple.com/design/human-interface-guidelines/writing) · Vercel. Casing: D7.

## CNT-2 Write errors that get people out
- **Do**: what happened, why if known, what to do now. No blame, no "oops", no raw exception, status code last. Say whether the work was saved.
- **Check**: `catch` blocks, HTTP error mapping, validation library defaults left in another language.
- **Who**: [HIG, writing](https://developer.apple.com/design/human-interface-guidelines/writing) · [NN/g](https://www.nngroup.com/articles/error-message-guidelines/). Settled in D26.

## CNT-3 Use the empty state
- **Do**: say what will be here and give the action that fills it; tell apart "nothing yet", "no results" and "could not load"; no crucial information that vanishes with the state.
- **Who**: [HIG, writing](https://developer.apple.com/design/human-interface-guidelines/writing) · Vercel.

## CNT-4 Say it in the user's words
- **Do**: one term per concept; front-load the point; short sentences; no internal jargon, system names or status codes; no claim the product cannot prove.
- **Check**: placeholder copy, "lorem", stale years, English left in a translated UI.
- **Who**: [HIG, writing](https://developer.apple.com/design/human-interface-guidelines/writing) · Vercel.

## CNT-5 Format for the reader's locale
- **Do**: `Intl` or platform formatters for dates, numbers and currency; time zone where it matters; unit next to number with a non-breaking space; language from settings, never from location; layouts that survive longer translations and right-to-left; `translate="no"` on brand names and codes.
- **Who**: [Vercel](https://vercel.com/design/guidelines) · [HIG, right to left](https://developer.apple.com/design/human-interface-guidelines/right-to-left), for direction and numerals.

## CNT-6 Put help where the question arises
- **Do**: inline hint first, disclosure second, tooltip last; link straight to the setting instead of describing the route.
- **Who**: [HIG, offering help](https://developer.apple.com/design/human-interface-guidelines/offering-help) · Vercel. Settled in D18.

## CNT-7 Write for everyone it reaches
- **Do**: ask for gender only if needed, with open options; names of any length and script; examples that do not assume family, money, body or schooling; people-first wording.
- **Who**: [HIG, inclusion](https://developer.apple.com/design/human-interface-guidelines/inclusion) · [Chrome, address form](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/autofill-address-form), for names and addresses.

## CNT-8 Teach by doing
- **Do**: reach first value before sign-up or setup where possible; contextual tips over a tour; every guided flow can be skipped and found again; defaults instead of a setup wizard; ask for ratings after success, rarely.
- **Who**: [HIG, onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding). Activation evidence: CNV-5.
