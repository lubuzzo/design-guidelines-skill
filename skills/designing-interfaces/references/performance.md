# Performance rules (PRF)

Applies to: any web UI; PRF-7 to PRF-9 also to native apps.

## Contents
- Thresholds and what you may claim
- PRF-1 LCP discovery · PRF-2 Server time · PRF-3 Layout stability · PRF-4 Interaction latency · PRF-5 Fonts · PRF-6 Images and weight · PRF-7 Perceived speed · PRF-8 Long lists · PRF-9 Native apps
- Impact evidence

## Thresholds and what you may claim

| Metric | Good | Poor | Measures |
|---|---|---|---|
| LCP | ≤ 2.5 s | > 4.0 s | Loading |
| INP | ≤ 200 ms | > 500 ms | Response to input |
| CLS | ≤ 0.1 | > 0.25 | Visual stability |
| [FCP](https://web.dev/articles/fcp) (diagnostic) | ≤ 1.8 s | > 3.0 s | First content |
| [TTFB](https://web.dev/articles/ttfb) (diagnostic) | ≤ 0.8 s | > 1.8 s | Server and network |

A page passes only at the **75th percentile of real visits**, mobile and desktop judged separately ([Web Vitals](https://web.dev/articles/vitals), [how the thresholds were set](https://web.dev/articles/defining-core-web-vitals-thresholds)).

- **Field data decides, lab data explains.** A local run or Lighthouse score shows likely causes; it never proves a pass or a failure ([lab vs field](https://web.dev/articles/lab-and-field-data-differences)). For public sites, get field data from PageSpeed Insights or CrUX. Say "not measured" when you have neither.
- INP cannot be measured in a lab without real interactions; total blocking time is the proxy.
- Dev servers are unrepresentative: unbundled, unminified, uncached. Measure a production build.

## PRF-1 Make the LCP element discoverable and first in line
- **Do**: put the hero image in the HTML as `<img>`/`<picture>` with `fetchpriority="high"`, never `loading="lazy"`, never `data-src`, and a CSS background only with a preload. Give high priority to one or two images only. If the LCP is text, remove whatever delays its render: blocking CSS/JS, client-only rendering, an entrance animation that starts at `opacity: 0`.
- **Check**: which element is the LCP; whether it is in the server HTML; what runs before it paints.
- **Why**: load *delay* is the usual culprit, compression rarely is. Target split: TTFB ~40%, load delay <10%, load duration ~40%, render delay <10%.
- **Who**: [web.dev, top fixes](https://web.dev/articles/top-cwv) · [web.dev, optimize LCP](https://web.dev/articles/optimize-lcp) · [Chrome, image priority](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/optimize-image-priority) · Vercel agrees.

## PRF-2 Serve HTML from the edge and keep back/forward instant
- **Do**: cache HTML on a CDN where content allows; avoid `Cache-Control: no-store` on pages that do not need it, since it can block the back/forward cache; add Speculation Rules for likely next pages as a progressive enhancement.
- **Who**: [web.dev, top fixes](https://web.dev/articles/top-cwv) · [Chrome, next page load](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/improve-next-page-load-performance), for Speculation Rules.

## PRF-3 Reserve space for everything that arrives late
- **Do**: `width`/`height` or `aspect-ratio` on images, video, embeds; `min-height` for ads, banners and async blocks; skeletons with the final outer size; animate `transform`/`opacity`, not layout properties. Keep reserved space when content does not come.
- **Check**: late banners, consent bars, fonts, client-only sections (`ClientOnly`, `onMounted`), accordions that open by themselves. Shifts within 500 ms of a tap or key press do not count; scroll and hover ones do.
- **Who**: [web.dev, optimize CLS](https://web.dev/articles/optimize-cls) · Vercel agrees.

## PRF-4 Answer input first, compute later
- **Do**: paint the visible response, then yield (`scheduler.yield()`, falling back to `setTimeout`) before heavy work; split tasks over 50 ms, move work over ~250 ms to a worker; ship less JavaScript (route splitting, native `<dialog>`, `popover`, `<details>` instead of libraries); audit tag managers and third parties.
- **Check**: typing in filters, opening heavy dialogs, toggling large tables, charts re-rendering on each keystroke.
- **Who**: [web.dev, optimize INP](https://web.dev/articles/optimize-inp) · [Chrome, long tasks](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/break-up-long-tasks) · [Chrome, performance](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/performance), for 250 ms · [web.dev, top fixes](https://web.dev/articles/top-cwv), for less JavaScript.

## PRF-5 Load fonts without hiding or moving text
- **Do**: few families and weights, subset, self-hosted WOFF2, preload only the one used above the fold, `font-display: swap` with a metric-matched fallback (`size-adjust`, or `font-size-adjust`); `optional` where the brand font is dispensable.
- **Why**: see decision D16. Third-party font CSS adds a connection and a third party; web.dev calls the speed gain from self-hosting "less clear cut" and expects a CDN and HTTP/2.
- **Who**: [web.dev, font best practices](https://web.dev/articles/font-best-practices) · [Chrome, font fallbacks](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/visually-stable-font-fallbacks), for the matched fallback · Vercel agrees on preload and subsets.

## PRF-6 Send the pixels and bytes the screen needs
- **Do**: AVIF/WebP with `srcset`/`sizes`; lazy-load below the fold; muted looping video instead of GIF; SVG for icons and logos.
- **Check**: natural width over twice the displayed width × DPR; images over ~200 KB on phones.
- **Who**: [Chrome, performance](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/performance), for formats, sizes and lazy loading · Vercel, for lazy loading and video over GIF. SVG is this guide's judgement.

## PRF-7 Make waits legible
- **Do**: respond visibly within ~100 ms; show an indicator only if the wait passes ~300 ms; real progress once it is long; let people keep working. Optimistic updates where failure is rare and reversible, with rollback.
- **Why**: see decision D11.
- **Who**: [HIG, loading](https://developer.apple.com/design/human-interface-guidelines/loading), for progress and working meanwhile, not the times · [Vercel](https://vercel.com/design/guidelines), for the delay and optimistic updates · [NN/g](https://www.nngroup.com/articles/response-times-3-important-limits/), for 100 ms.

## PRF-8 Keep long lists light without breaking them
- **Do**: paginate or "load more" first; then `content-visibility: auto` with `contain-intrinsic-size`; virtualise only when DOM size is the measured cost.
- **Why**: virtualisation breaks find-in-page, printing and screen-reader counts. See decision D15.
- **Who**: [Chrome, heavy content](https://developer.chrome.com/docs/modern-web-guidance/guides/performance/defer-rendering-heavy-content), for `content-visibility`. The order is this guide's judgement.

## PRF-9 Native apps: open fast, and where the person left off
- **Do**: show real structure at launch rather than a branded splash; restore the previous screen and scroll position; keep scrolling and gestures free of main-thread work.
- **Who**: [HIG, launching](https://developer.apple.com/design/human-interface-guidelines/launching), for launch and restore.

## Impact evidence

Quote these as precedent, never as a forecast. Google publishes them, and good results are likelier to be published.

| Study | Type | Result |
|---|---|---|
| [Vodafone Italy](https://web.dev/case-studies/vodafone) | A/B, identical pages | LCP 31% better → +8% sales. The cleanest one |
| [Rakuten 24](https://web.dev/case-studies/rakuten) | A/B, one month | Conversion +33%; unusually large, no confidence interval |
| [Trendyol](https://web.dev/case-studies/trendyol-inp) | A/B | INP halved → +1% click-through |
| [Renault](https://web.dev/case-studies/renault) | Correlation, 10M visits | LCP 1 s faster goes with +13% conversion |
| [redBus](https://web.dev/case-studies/redbus-inp) | Before/after | INP work, +7% sales, confounded |
