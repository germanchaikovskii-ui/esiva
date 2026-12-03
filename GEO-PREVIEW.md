# ESIVA website review · 3 December 2026

## Information architecture and editorial decisions

| Destination | Reader’s task | Evidence |
| --- | --- | --- |
| Home | Identify the product, see the mascot, then explore the day film and existing interface gallery | Website FAQ, APP-SCREENSHOTS.md, Creative Studio visual guidelines |
| How It Works | Follow a shorter night, later lunch and revised evening session through ARC | FAQ on sleep, late meals and missed sessions, Today and Metabolism education views |
| Features | Find nutrition, expenditure, training, recovery, Watch, voice and assistant boundaries | Creative Studio product guide, Lab, Meals and Trainings education views, custom-workout capture |
| In-house Research | Understand the pilot’s role and what an estimate means | Existing ARC pilot caption and meal glucose forecast screen. No sample size, accuracy or outcome claim |
| Use Cases | Apply one planning loop to weight, strength or a recovery-aware day | Lab, readiness, muscle selection and adaptive target captures |
| Insights | Distinguish observed, scheduled and forecast events | PhoneMetabolismEducationView.swift and product guide |
| Resources | Reach FAQ, ten existing tutorials, support, policies and merchandise | Existing routes and Creative Studio website-instructions.md. Lesson-to-topic correspondence remains unverified |

Source folders: ESIVA-Creative-Studio/library/brand/visual-guidelines.md and library/product/features/product-guide.md; BitFitClean/BitFitClean and the separate today-ai-chat development checkout. Contextual chat is development work. Wearable copy covers Apple Watch. Refer to APP-SCREENSHOTS.md for the approved presentation assets. The example day illustrates possible choices, without reporting a participant’s data.

## Review and next stages

1. Review all seven navigation destinations on phone and desktop. Accept when a reader can identify ESIVA from the first screen, follow an example day into a feature and reach a real interface, tutorial or answer. Confirm release/entitlement details against the intended build before publication.
2. Resolve the launch conflict with the owner. The source countdown targets 24 December 2026, noon Helsinki; the audit records 1 January 2027 in the brief. Preserve countdown, legal pages and commercial terms pending confirmation.
3. Validate tutorial topics against each actual recording before naming lessons. Split features or scenarios into additional pages only when each has a distinct user question, demonstrable flow, approved capture and documented limitation.
4. For each change check local HTTP status, internal destinations and fragments, unique title and H1, canonical URL, sitemap membership, visible copy and truthful schema. Check mobile menu, disclosures and horizontal overflow in a browser. Preview locally with python3 -m http.server 8765 --bind 127.0.0.1 from this worktree.
5. After explicit publication approval, compare the production baseline to the audit’s 50 queries under recorded engine, date, locale and retrieval settings. Track mentions, recommendations, citations and factual accuracy separately. Review coverage and referral/outbound metrics where owner access permits. Unknown figures stay unmeasured. Audit readiness was 56/100, not a measured mention or recommendation rate.

## Visual review revision

The first screen pairs static product copy with the original day film and poster. Resources retains a direct landing link and adds a native disclosure for six existing destinations. Header and footer use common labels across the site, including the 404 template. Guide screenshots reuse the homepage iPhone frame. Footer social links have individual dark buttons.

Reviewed all 14 templates at 1440 and 390 CSS pixels via localhost in WebKit. Checks cover resource disclosure, Escape focus restoration, outside clicks, mobile navigation, screenshot proportions and hero visibility. Existing privacy and terms article HTML matched the parent commit.

## Warm-cache visual regression

A WebKit fixture served the 522fa94 HTML with styles from 60ded08 under their shared historical URLs. The heading computed to rgb(8,10,44), the pre-film intro measured 246px and the information-page social group painted a dark background. Local CSS and JS references now carry their content digests. Ordinary reload in the same WebKit session fetched the new styles. The film leads the hero with static text immediately below. Resources uses a single disclosure button, one CSS chevron and an overview link in its panel. Footer checks at 1440 and 390 CSS pixels found a transparent group, individual dark buttons and an 8px gap. Archive: sibling directory esiva-visual-qa-CRwdiA (full-size PNGs and geometry.log).
