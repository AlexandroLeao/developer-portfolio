# DP-06 — Advanced accessibility evaluation (initial candidate)

Tracked by [Issue #140](https://github.com/AlexandroLeao/developer-portfolio/issues/140). Application baseline [`7adb157`](https://github.com/AlexandroLeao/developer-portfolio/commit/7adb1572601f7ccf60ca272c85805817b5f021a4) contains the accepted DP-05. Documentation-only closeout #141 is proceeding independently; synchronize main before final acceptance.

## Scope and method

Use [WCAG 2.2](https://www.w3.org/TR/WCAG22/) as reference and [Playwright accessibility testing guidance](https://playwright.dev/docs/accessibility-testing). Existing axe suite covers 13 scenarios per engine; preserve those and the rest of the 27-case functional suite. Add nine focused automated scenarios per engine to obtain evidence before changing runtime. The first candidate intentionally does not preemptively fix unverified findings.

| Criterion / concern | Initial assessment |
| --- | --- |
| 1.3.1 semantics / landmarks | Source inspection: header is inside main; verify exposed banner, main and contentinfo |
| 2.1.1, 2.1.2, 2.4.3 keyboard and focus | Exercise mobile menu keyboard entry and Escape focus restoration in PT/EN |
| 1.4.10 reflow | 320 CSS px viewport; section and modal horizontal overflow checks; not browser zoom |
| 1.4.12 text spacing | WCAG spacing values via injected test CSS, sampled overflow and reachable modal controls; not exhaustive clipping audit |
| 4.1.2 modal semantics | Dark mobile contact axe scan, focus containment and return; programmatic focus of background |
| 2.5.8 target size | Sample four header controls against 24 CSS px; no general conformance claim or spacing-exception audit |
| 1.4.3, 1.4.11 contrast | Existing and added axe rules; incomplete findings recorded as rule IDs/counts only, manual color/gradient checks pending |
| 2.4.7, 2.4.11 visible/unobscured focus | Further keyboard geometry and human review pending |
| 2.4.1 bypass blocks | Evaluate suitable bypass mechanism for this single-page portfolio |
| Assistive technology | Real NVDA/VoiceOver session not verified |

Automated tests are added to the existing cross-engine matrix, no new dependencies. Report rule IDs and counts only in new axe output; do not publish raw DOM, traces, certificate data or contact values. Do not click external contacts, verification URLs or download documents in the new suite. Existing visual snapshots must remain unchanged unless a separately reviewed intentional accessibility change warrants canonical regeneration. No blanket conformance assertion.

## Current state

Initial candidate tests are written, not yet executed. Record real findings, minimal remediation, re-tests and final candidate CI. Manual browser zoom (200% text resize and 400% zoom), screen reader, physical devices and full WCAG conformance remain NOT VERIFIED. No new paid services or public Storybook deployment. The accepted security exception #133 remains scoped and due for reassessment by 2027-01-03.

## Baseline execution and first remediation candidate

[Initial matrix](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47363254949) on `10dfa75`: each engine passed 31/36 and failed five cases (93 passed, 15 failed overall, repeated failures on retry). [Chromium](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47363254949/job/145146135737), [Firefox](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47363254949/job/145146136462), [WebKit](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47363254949/job/145146136542). Both locales reproduced loss of focus on mobile Escape and background focus escape during contact modal; the banner locator was absent. Both locales passed sampled 320 px reflow and text-spacing checks. New axe scans returned no violations but incomplete color-contrast nodes (two menu, one dialog per locale); these are not passes for manual contrast. Existing five other workflows and Vercel passed.

Correction candidate: move Header outside main; add a keyboard-visible bilingual skip link (benefit on single-page navigation, not a blanket 2.4.1 applicability claim); return focus to menu toggle on Escape when focus was in Header; make background sibling branches inert during the custom modal, preserving prior inert attributes and removing only newly added ones before restoring opener focus. Keep existing modal layout and Tab behavior. Add two bypass/focus cases and assert inert lifecycle. No baseline PNG, tolerance, dependency or existing test assertion changes. Retest all three engines, Vitest, Storybook and visual gate before acceptance. Sources: [banner landmark](https://www.w3.org/WAI/content-assets/wai-aria-practices/patterns/landmarks/examples/banner.html), [modal pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), [bypass blocks](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks). Synchronize with documentation-only main `37513d7` using a two-parent merge preserving the initial test commit.
