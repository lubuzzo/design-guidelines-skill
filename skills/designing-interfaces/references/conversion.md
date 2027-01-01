# Behaviour and conversion rules (CNV)

Applies to: landing, pricing, sign-up, checkout, onboarding, activation, retention, cancellation, and any flow people abandon.

> **Licence boundary.** Items marked **[RCD]**, and those that name RCD under *Who*, draw on Revenue-Centric Design by Richard ([@richardrx](https://x.com/richardrx)), curated by Hélio Costa ([@heliocosta](https://x.com/heliocosta)), used with attribution under the terms in [LICENSE-revenue-centric-design.txt](LICENSE-revenue-centric-design.txt). Those terms forbid use for **gambling, betting, casino, loot boxes or other real-money games of chance, including prize-draw products**. For such a product skip every item credited to RCD, say so in the report, and use the rest of this file.

## Contents
- Order of precedence · Evidence grades · How behaviour fails (B = MAP)
- CNV-1 Clear offer · CNV-2 Costs early · CNV-3 No deception · CNV-4 Less effort · CNV-5 First value fast · CNV-6 Proof near doubt · CNV-7 Pricing people can compare · CNV-8 Honest defaults · CNV-9 Leaving is as easy as joining · CNV-10 Retention from value
- What the evidence does not support · Law in one line each · Deciding without traffic

## Order of precedence
Law → accessibility → comprehension → platform convention → conversion. A conversion gain never justifies going back up this list.

## Evidence grades
- **A** meta-analysis or replicated field experiments · **B** some controlled studies, or large-scale usability research · **C** practitioner report, correlation, single study · **D** contested or failed to replicate.
- Real effects are small: nudges averaged 1.4 points in 126 government trials against 8.7 in academic papers ([DellaVigna & Linos](https://www.nber.org/papers/w27594)); 90% of ~6,700 e-commerce tests moved revenue by less than 1.2% ([Qubit, vendor data](https://gwern.net/doc/economics/advertising/2017-browne.pdf)).
- Wording: A or B → "likely to help; typical effect is small to moderate". C → "worth trying if cheap and reversible". D → do not recommend. **Never forecast a lift for this product from someone else's case study.**

## How behaviour fails: B = MAP
Behaviour needs **Motivation**, **Ability** and a **Prompt** at the same moment ([Fogg Behavior Model](https://www.behaviormodel.org/)). Diagnose in this order, since the first two are cheaper to fix:
1. **Prompt**: is there a clear cue at the right moment? Seen on a phone?
2. **Ability**: what is scarce here: time, money, attention, a document at hand? Shrink the step.
3. **Motivation**: only then work on the reason, the proof, the fear.

Define the behaviour so it can be observed ("connects the first number within 24 h"), not "engages more". [EAST](https://www.bi.team/publications/east-four-simple-ways-to-apply-behavioural-insights/) (Easy, Attractive, Social, Timely) is a good second lens; start with Easy (this guide's judgement).

## CNV-1 Make the offer clear in five seconds
- **Do**: what it is, for whom, and the next step, in the first screen and in words the audience uses; one visible primary action that fits how ready they are; specific claims over adjectives [RCD].
- **Check**: show the first screen to someone for five seconds and ask those three questions.
- **Expect**: C. A comprehension check, not a conversion predictor. Clear labels help people; button colour and wording alone average ~0% ([Qubit](https://gwern.net/doc/economics/advertising/2017-browne.pdf)).
- **Who**: [RCD](https://x.com/richardrx/status/2060409264683044995) · HIG, writing.

## CNV-2 Show the full cost early
- **Do**: total, fees, delivery and renewal before personal data; no new cost at the last step; returns policy and delivery time beside the decision; identify the company.
- **Expect**: B. Extra cost is the top stated reason for abandoning a cart (40%), then slow delivery (20%), not trusting the site with card details (19%), forced account (18%), long checkout (17%). Self-reported ([Baymard](https://baymard.com/lists/cart-abandonment-rate), average abandonment 70.22%).
- **Who**: Baymard · [RCD](https://x.com/richardrx/status/1999584679247134761).

## CNV-3 Never deceive or press
- **Do**: real deadlines and live stock only, as static text with date and time zone; nothing pre-ticked that adds cost or consent; neutral decline wording; genuine, attributable reviews including bad ones; no disguised ads; no invented progress.
- **Check**: where does the timer or the "3 left" come from? Does it restart on reload? What does "no" say? What is ticked before anyone touches the form?
- **Expect**: real urgency and scarcity add little (+1.5% and +2.9% revenue per visitor, B). Fake ones are illegal in many markets. Treat them as **critical** in an audit, whatever they convert.
- **Who**: [UK CMA v Emma](https://www.gov.uk/government/news/court-endorses-cma-action-as-emma-sleep-agrees-to-change-sales-practices) · [FTC](https://www.ftc.gov/news-events/news/press-releases/2022/09/ftc-report-shows-rise-sophisticated-dark-patterns-designed-trick-trap-consumers) · [Mathur et al., 11K shops](https://arxiv.org/pdf/1907.07032) · [Luguri & Strahilevitz](https://oag.ca.gov/sites/all/files/agweb/pdfs/privacy/shining-a-light-on-dark-patterns.pdf).

## CNV-4 Ask for less effort
- **Do**: cut fields that do not serve this step; guest checkout as the most visible route, account offered after purchase; autofill, right keyboard, on-blur validation; reassurance exactly where the risk is felt.
- **Steps**: one page for short forms; one topic per step for long or branching ones. Multi-step against single page is **not settled** (C): measure completion end to end.
- **Expect**: B. Checkouts averaged 11.3 fields in 2024 and most sites need only 8; field count matters more than step count ([Baymard](https://baymard.com/blog/checkout-flow-average-form-fields)). Cutting fields people *want* to fill can hurt.
- **Who**: Baymard, [guest checkout](https://baymard.com/blog/make-guest-checkout-prominent) · [RCD](https://x.com/richardrx/status/2087502085151424711) · forms.md.

## CNV-5 Get people to one real result fast
- **Do**: find the action that delivers value and remove what stands before it; start with one small real step; replace blank screens with the next action or sample data; save state and offer "continue where you left off"; credit only finished steps.
- **Block** only on what the product cannot work without; the rest can be skipped and resumed.
- **Expect**: C for specific tactics. Goal proximity speeds effort (C+). An activation threshold ("2,000 messages") is a correlation until an experiment moves it.
- **Who**: [HIG, onboarding](https://developer.apple.com/design/human-interface-guidelines/onboarding) · [RCD](https://x.com/richardrx/status/2044785090832543998) · [resuming tasks, meta-analysis](https://www.nature.com/articles/s41599-025-05000-w).

## CNV-6 Put proof beside the doubt
- **Do**: relevant peers, specific results, name and source next to the claim they support; counts and distribution for reviews; security cues around the card fields; exact numbers when true and dated.
- **Expect**: B for social proof, small (+2.3% revenue per visitor). C for reviews and badges (badges raise *perceived* security; no conversion effect measured).
- **Who**: [NN/g, social proof](https://www.nngroup.com/articles/social-proof-ux/), for familiar people and the risk of low counts · [Spiegel, reviews](https://spiegel.medill.northwestern.edu/how-online-reviews-influence-sales/), for showing reviews, bad ones included · [Baymard, payment security](https://baymard.com/blog/perceived-security-of-payment-form) · RCD.

## CNV-7 Make prices easy to compare
- **Do**: few plans along one value axis [RCD]; period chosen once, above the plans, then one button per plan; same attributes in the same order; who each plan is for; total charged today, period and renewal; a recommended plan only if it suits most people; say the limits before they are hit.
- **Expect**: fewer options help only when comparing is hard or preferences are unclear: A as a conditional effect, D as "less is always more" ([Scheibehenne 2010](https://api.openalex.org/works/doi:10.1086/651235), [Chernev 2015](https://www.kellogg.northwestern.edu/academics-research/research/detail/2015/when-product-assortment-leads-to-choice-overload-a-conceptual/)).
- **Who**: [RCD](https://x.com/richardrx/status/2018357024543715480), for the single axis · research above. The same post suggests a decoy plan: overridden here.

## CNV-8 Set defaults people would choose themselves
- **Do**: preselect the safe, common or cheaper option; keep the default visible and easy to change. Annual or monthly first is a business choice: our default is the shorter commitment, and annual first is acceptable when the total charged today, the renewal and the monthly option are equally plain. Paid extras and consent are never preselected.
- **Expect**: A. Defaults are the strongest lever here (d ≈ 0.68 over 58 studies), which is why misuse does the most harm: a default can move the recorded choice without moving the outcome you care about.
- **Who**: [Jachimowicz 2019](https://ideas.repec.org/a/cup/bpubpo/v3y2019i02p159-186_00.html), for the effect · [UK DBT, harm of defaults](https://www.gov.uk/government/publications/the-prevalence-and-potential-harm-of-defaults-in-online-shopping), for the harm. What to preselect is this guide's judgement. RCD suggests annual by default: allowed under the conditions above.

## CNV-9 Make leaving as easy as joining
- **Do**: cancel in the same channel and about as many steps as joining; decline as a real button or link, readable, same size, neutral; at most one skippable offer with "Continue to cancel" equally visible; state consequences once, factually; trial with card needs amount and date beside the button and a reminder before charging.
- **Expect**: in an experiment with over a million readers, auto-renewing offers cut take-up by 35% and eventual paid subscribers by 23% ([Miller et al.](https://marketing.wharton.upenn.edu/wp-content/uploads/2026/02/Strulov-Shlain-Avner-PAPER-Subscriptions.pdf)). B.
- **Who**: law below · [HIG, in-app purchase](https://developer.apple.com/design/human-interface-guidelines/apple-in-app-purchase). RCD suggests a ghost-styled Cancel in ordinary dialogs: do not carry that over to leaving or declining (D8).

## CNV-10 Keep people through value, not obstruction
- **Do**: show progress and results really achieved; reminders on a schedule the person chose ("When will you do this?" is grade A); treat early churn as an onboarding problem first and support volume as design feedback [RCD]; easy export.
- **Avoid**: streaks that punish, variable rewards, withheld data.
- **Who**: [implementation intentions, 642 tests](https://api.openalex.org/works/doi:10.1080/10463283.2024.2334563) · [RCD](https://x.com/richardrx/status/2046212675017887881).

## What the evidence does not support
Do not recommend these, and correct them politely when asked:

| Claim | Status |
|---|---|
| A decoy plan sells its neighbour | D: 11 reliable effects in 91 attempts ([Yang & Lynn 2014](https://doi.org/10.1509/jmr.14.0020)); little outside abstract number tables ([Frederick 2014](https://marketing.wharton.upenn.edu/wp-content/uploads/2016/10/The-Limits-of-Attraction.pdf)) |
| Hard-to-read type makes prices feel better | D, and inaccessible |
| Unfinished tasks are remembered better (Zeigarnik) | D; people do tend to *resume* them |
| A contrasting button colour converts more | ~0% on average. Use one clear primary action for findability |
| "Losses hurt twice as much", so loss copy doubles action | λ ≈ 2 for valuation (A); no such effect shown for copy |
| Put the KPI top-left because of the F-pattern | The F-pattern is a symptom of poor formatting ([NN/g](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)). Put it first because it matters most |
| Opt-out multiplies organ donors | It changes recorded consent; transplant evidence is mixed |
| Start the progress bar at 20% | Fictional progress. Count "account created" as step 1 if it is one |

## Law in one line each
Not legal advice; checked January 2027, recheck before relying on it.
- **EU**: platforms may not deceive or impair free choice by design ([DSA art. 25](https://www.eu-digital-services-act.com/Digital_Services_Act_Article_25.html)); withdrawing consent must be as easy as giving it ([GDPR art. 7](https://gdpr-info.eu/art-7-gdpr/)); pre-ticked boxes are not consent ([recital 32](https://gdpr-info.eu/recitals/no-32/)).
- **US**: the FTC's click-to-cancel rule was vacated in 2025, but enforcement goes on: Amazon settled for $2.5 billion over Prime sign-up and cancellation ([FTC](https://www.ftc.gov/news-events/news/press-releases/2025/09/ftc-secures-historic-25-billion-settlement-against-amazon)).
- **UK**: false timers and demand claims are illegal (CMA, above).
- **Brazil**: 7-day withdrawal for online purchases ([CDC art. 49](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm)); company name, CNPJ and itemised extra costs shown, and withdrawal through the same tool used to buy ([Decreto 7.962](https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2013/decreto/d7962.htm)); consent free, informed and revocable ([LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)).

## Deciding without traffic
Users needed **per variant** (5% significance, 80% power):

| Baseline | +10% | +20% | +50% |
|---|---|---|---|
| 2% | 80,682 | 21,109 | 3,826 |
| 5% | 31,234 | 8,158 | 1,471 |
| 10% | 14,751 | 3,841 | 686 |
| 30% | 3,763 | 963 | 163 |

1. **Fix without testing**: deception, accessibility blockers, broken flows, wrong or hidden prices.
2. **Find the leak**: the step losing the most people who showed intent, split by device.
3. **Diagnose with people**: five users per audience doing real tasks, repeated in rounds ([NN/g](https://www.nngroup.com/articles/how-many-test-users/)); support tickets; cancellation reasons.
4. **Hypothesis before building**: "Because [evidence], if we [change], then [audience] will [observable behaviour], measured by [metric]. We revert if [guardrail] worsens by [amount]."
5. **Strongest design affordable**: enough traffic → fixed-length A/B test, no early stopping ([why](https://www.evanmiller.org/how-not-to-run-an-ab-test.html)). Little → bold, reversible changes in sequence, and say "consistent with", never "caused".
6. **Guardrails**: refunds, complaints, cancellations at 30 and 90 days, task errors.
