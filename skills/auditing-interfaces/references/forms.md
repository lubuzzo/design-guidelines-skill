# Form rules (FRM)

Applies to: sign-up, sign-in, checkout, settings, data entry, filters, composers.

## Contents
FRM-1 Ask less · FRM-2 Labels · FRM-3 Submit · FRM-4 Errors · FRM-5 Types, keyboards, autofill · FRM-6 Right control · FRM-7 Order and steps · FRM-8 Never lose input · FRM-9 Passwords and codes · FRM-10 Money and consequence

## FRM-1 Ask only for what this step needs
- **Do**: remove, infer, default or postpone fields; mark what is optional; say why for anything sensitive (phone, tax ID, birth date).
- **Check**: for each field: what breaks if it is gone? Is it already known?
- **Who**: [HIG, entering data](https://developer.apple.com/design/human-interface-guidelines/entering-data) and [privacy](https://developer.apple.com/design/human-interface-guidelines/privacy), for saying why. Marking the optional fields is this guide's judgement; Chrome marks the required ones. Evidence on field count: CNV-4.

## FRM-2 Label every field, visibly and permanently
- **Do**: label above, tied to the input (`for`/`id`); format hint as persistent text; groups in `fieldset`/`legend`.
- **Check**: placeholder used as the label; a label that is a sibling `<p>`; icon as the only label.
- **Who**: [HIG, text fields](https://developer.apple.com/design/human-interface-guidelines/text-fields), which only calls a separate label useful · [Chrome, forms](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/forms) · [WCAG 3.3.2](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions) · Vercel, for the tied label, not for showing it. Details D12.

## FRM-3 Keep submit alive, and honest while it works
- **Do**: enabled until the request starts; then busy, same label, no second submission; Enter submits; ⌘/Ctrl+Enter in multi-line composers; guard Enter with `event.isComposing`.
- **Who**: [Chrome, forms](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/forms) · [Vercel](https://vercel.com/design/guidelines). Apple differs: D3.

## FRM-4 Put the error at the field and say how to fix it
- **Do**: validate on blur once edited, clear when fixed, check all on submit, move focus to the first error or to a summary. Text plus `aria-invalid` and `aria-describedby`, not just a red border. Map server errors back to their fields.
- **Check**: submit empty; submit with one bad value; make the server refuse.
- **Who**: [Chrome, validation](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/validate-input-after-interaction) · [HIG, writing](https://developer.apple.com/design/human-interface-guidelines/writing) · [WCAG 3.3.1](https://www.w3.org/WAI/WCAG22/Understanding/error-identification), for naming the field and the error in text · [Baymard](https://baymard.com/research-articles/inline-form-validation). Timing D4, tone D26.

## FRM-5 Bring the right keyboard and let autofill work
- **Do**: `type`, `inputmode`, `autocomplete` and `name` on every personal field (`email`, `tel`, `name`, `street-address`, `postal-code`, `cc-number`, `cc-exp`, `cc-csc`, `organization`, `username`); native: content types. `type="number"` only for quantities. Inputs ≥ 16 px on phones. Never block paste. Spellcheck off for codes and e-mail.
- **Check**: fill it with the browser's autofill and a password manager. Masks must accept a pasted value.
- **Who**: [Chrome, forms](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/forms) · [WCAG 1.3.5](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose), for `autocomplete` · Vercel. Agreed.

## FRM-6 Offer the control that shows the options
- **Do**: few options visible, many searchable; typed input for known dates; steppers for small counts; sensible default where one fits most people.
- **Who**: [HIG, entering data](https://developer.apple.com/design/human-interface-guidelines/entering-data), for choices over typing and for defaults · [Chrome, forms](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/forms), for the control by number of options. Table in D13.

## FRM-7 One column, easy first, sized to the task
- **Do**: one column (short related pairs may share a row); group by meaning; split when there are natural stages or branching, not to hide length. In steps: say where you are, allow Back without loss, summarise before committing.
- **Who**: [Chrome, forms](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/forms), for one column, progress and Back. Easy first, when to split and the summary are this guide's judgement. Evidence on steps: CNV-4.

## FRM-8 Never make people type it twice
- **Do**: keep values after an error, Back, session expiry or reload; warn before leaving with unsaved work; autosave long forms; reuse what was already given ("same as billing").
- **Who**: [HIG, modality](https://developer.apple.com/design/human-interface-guidelines/modality) and Vercel, for the warning · [WCAG 3.3.7](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry), for reuse within one process · [HIG, files](https://developer.apple.com/design/human-interface-guidelines/file-management), for autosave.

## FRM-9 Make signing in easy for people and managers
- **Do**: passkeys or a provider where possible; `autocomplete="username"`, `current-password`, `new-password`; show-password toggle; rules visible before typing; one field for codes (`one-time-code`), resend with a timer; the same neutral message for wrong user and wrong password; sign-in only when needed; account deletion where accounts are created.
- **Who**: [HIG, managing accounts](https://developer.apple.com/design/human-interface-guidelines/managing-accounts) · [Chrome, sign-in form](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/autofill-sign-in-form), for autofill and the toggle, [validation](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/validate-input-after-interaction), for the rules, and [codes](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/sms-otp-form) · [OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html), for the neutral message. The resend timer is this guide's judgement.

## FRM-10 Say what the button will do, and what it costs
- **Do**: specific verb and amount ("Pay R$ 129,90"); total, recurrence and cancellation terms beside the button; nothing pre-ticked that adds cost or consent.
- **Who**: [Chrome, forms](https://developer.chrome.com/docs/modern-web-guidance/guides/forms/forms) · Vercel, for the verb. Law and evidence: CNV-3, CNV-9.
