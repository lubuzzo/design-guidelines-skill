# Visual rules: type, colour, theme, motion, icons (VIS)

Applies to: every interface. When a design system exists, apply these through its tokens.

## Contents
VIS-1 Type scale · VIS-2 Readable text · VIS-3 Colour roles · VIS-4 Dark theme · VIS-5 Motion · VIS-6 Icons · VIS-7 Depth and shape · VIS-8 Consistency through tokens · VIS-9 A point of view

## VIS-1 Few sizes, clear steps
- **Do**: a scale of about 5–7 sizes with visible jumps; weight and colour before another size; no thin weights at small sizes; `rem`, or text styles with Dynamic Type on Apple platforms and `sp` on Android.
- **Who**: [HIG, typography](https://developer.apple.com/design/human-interface-guidelines/typography), for weights and text styles · [Chrome, typography](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/typography), for `rem`. The 5–7 sizes are this guide's judgement.

## VIS-2 Set text to be read
- **Do**: sizes from D21; paragraphs at 60–65ch; line height ~1.5 for prose and tighter for headings; `text-wrap: balance` on headings, `pretty` on prose; tabular numerals in columns; left-align prose; avoid all-caps beyond short labels.
- **Check**: text under 12 px that carries information; lines over ~85 characters.
- **Who**: [Chrome, typography](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/typography), 60ch, and [legibility](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/improve-text-layout-and-legibility), for `text-wrap` · [Baymard](https://baymard.com/research-articles/line-length-readability), about 70ch · Vercel, for numerals.

## VIS-3 Give each colour one job
- **Do**: brand or accent for the main action and selection; separate success, warning, danger and info; keep the action colour off static text; contrast per A11-5; never colour alone.
- **Check**: the brand red used for both primary and error; grey text that looks disabled.
- **Who**: [HIG, colour](https://developer.apple.com/design/human-interface-guidelines/color) · [Chrome, colour](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/color), for contrast and never colour alone.

## VIS-4 Design dark as a theme, not an inversion
- **Do**: semantic tokens; dark grey surfaces that get lighter as they rise; desaturate accents; check images, charts, logos and third-party widgets; `color-scheme` on `:root`; no flash on load.
- **Who**: [HIG, dark mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode) · [Chrome, dark mode](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/dark-mode) · [Material](https://codelabs.developers.google.com/codelabs/design-material-darktheme), for desaturated accents. Whether to have it, and the switch: D19.

## VIS-5 Move to explain
- **Do**: motion shows cause, continuity or state; short and interruptible; nothing on actions repeated all day; start from where it came; list properties instead of `transition: all`.
- **Check**: entrance animations that delay reading; looping decoration; reduced motion ignored.
- **Who**: [HIG, motion](https://developer.apple.com/design/human-interface-guidelines/motion) · [Chrome, motion](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/motion), for what to animate and reduced motion · Vercel. Numbers in D14.

## VIS-6 Use icons people already know, with words
- **Do**: one family, one stroke weight, one meaning each; label unless universal (search, close, play); match icon weight to text; icons that carry meaning scale with text.
- **Who**: [NN/g](https://www.nngroup.com/articles/icon-usability/), for visible labels (it counts only home, print and search as universal) · [HIG, icons](https://developer.apple.com/design/human-interface-guidelines/icons), for weight, and [typography](https://developer.apple.com/design/human-interface-guidelines/typography), for scaling · [Chrome, icons](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-atoms/icons) and Vercel, for the accessible name.

## VIS-7 Use depth and boxes sparingly
- **Do**: space and alignment before borders, borders before shadows, cards only for things that can be picked up or opened; inner radius ≤ outer radius; state survives forced-colors mode (a transparent border or outline does).
- **Who**: [Vercel](https://vercel.com/design/guidelines), for radii · [Chrome, colour](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/color), for forced colors. The order and the limit on cards are this guide's judgement; Vercel combines borders and shadows.

## VIS-8 Same meaning, same look
- **Do**: one component per job, values from tokens; the same action has the same name, place and style everywhere.
- **Check**: count distinct greys, radii, button styles, date formats. Report the cause (no token, two libraries), not each instance.
- **Who**: [HIG, design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles) (familiarity).

## VIS-9 Have a point of view
- **Do**: choose type, colour and imagery from the product's own subject and audience; spend boldness in one place and keep the rest quiet; real content over filler.
- **Avoid as defaults**: gradient hero with three icon cards, everything in a rounded card, emoji as icons, purple on white because nothing else was decided.
- **Who**: [HIG, branding](https://developer.apple.com/design/human-interface-guidelines/branding) for restraint. The rest is this guide's judgement: raise it as a suggestion, never as a defect.
