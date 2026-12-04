# DP-02 Native Execution Evidence

## Provenance and decision

On 2026-12-03 the owner ran candidate `b29aecce6cdce20a4da76b7f326026aee91acee0` in Figma Desktop for Windows on the existing Starter account. The receipt reports `completed` and source `a18645ebf12c3e7c9c2a6183f7314fc8e312b377`. The independent audit matched the original file hashes and checked both exports against the repository checkpoint and the expected layout and prototype matrix. The original exports are retained by the owner. The public repository records hashes and relevant IDs only. Additional cost was R$0.

| Owner export | SHA-256 |
| --- | --- |
| `dp02-diagnosis.json` | `3ed7f7931d64c4ed759b64304f18be6c449fcfca0bc95c6cfc77324217dbab7d` |
| `dp02-receipt.json` | `8a3af7c0fe990e6fc6bc8d90e1039e810d35a1bf682d385b65858ef9af4af368` |

**Acceptance recommendation: GO for owner and independent review.** The seven owner-supplied Figma exports were visually compared against the seven DP-01 application captures and the React/CSS baseline. The owner reports completing all five functional flows. The receipt supports their structure. Independent playback remains unverified. The prior access limitation delayed visual review until the owner supplied exports. [Official file](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu) · [Issue #128](https://github.com/AlexandroLeao/developer-portfolio/issues/128) · [Draft PR #129](https://github.com/AlexandroLeao/developer-portfolio/pull/129)

## Acceptance matrix

| Requirement | Acceptance criterion | Evidence | Result | Pending |
| --- | --- | --- | --- | --- |
| Provenance | Original hashes, same target and completed receipt | Both exports match their declared hashes and target. The receipt source matches the baseline. | PASS | |
| Pages and styles | Preserve three pages, 42 paint and 18 text styles | Page IDs and style names matched the checkpoint. Style IDs matched across the exports. | PASS | Exact applied style bindings require native layer inspection |
| Components | Preserve 18 families, 84 variants and 27 auxiliary components. Reach 19 families and 86 variants. | Preserved and reused IDs matched the diagnosis. The 11 original sets and 62 variants matched the checkpoint by ID and name. | PASS | Current live inventory after subsequent edits, if any |
| ContactModal | Create only the two missing variants | Set `37:1092`, Light/PT/Open `37:1072`, Dark/EN/Open `37:1082`. Missing and created variant names matched. | PASS | Exact native instance properties remain unverified |
| Dependencies and IDs | Resolve every recorded dependency and avoid ID collisions | 70 dependency references resolved by ID, name and owner set. 26 created IDs were unique and disjoint from the previous represented inventory. | PASS | |
| Responsive matrix | Verify 13 frame names, dimensions and IDs | Receipt matches the complete matrix below. | PASS | Visual review below |
| Prototype structure | Verify ten directed connections and five starts | Names, source and destination IDs and both directions of each route matched the plan. | PASS | Playback |
| Modal geometry | AMI-108 panel within 752px | Reported panel 634px, leaving 118px. Mobile Adventure Files body ID `I37:1926;32:628` recorded. | PASS | Inspect clipping and sticky access to Close |
| Visual fidelity | Compare all seven DP-01 captures | Seven paired comparisons below. Visible differences are minor or informational. | PASS | Native layer inspection for exact properties and numerical contrast |
| Prototype playback | Play all five flows and exercise the mobile scroll region | Owner reports completion of all five flows. Receipt confirms connectivity. | PASS (owner-reported) | Independent playback, scroll extent and persistent Close are not verified |
| Source mapping | Trace families back to React and CSS | [Design system and mapping](../../figma-design-system.md) and [code inventory](../../design-system-components.md). | PASS | |
| WCAG assessment | Separate production accessibility assessment | Browser and design evidence have separate scope. | NOT APPLICABLE | |

The seven additional families were reused. Their origin remains unverified. The receipt records only the plugin transaction and its structural checks. It does not provide a full live design export or establish visual fidelity. It records click routes while React owns keyboard, focus, scrolling and actual modal behavior.

## Visual QA and prototype closure

Compared the seven owner-supplied native exports in the review conversation with the matching [DP-01 application captures](../dp-01/README.md), the [React component inventory](../../design-system-components.md) and the [Figma–React mapping](../../figma-design-system.md). This is a static visual comparison at the named viewports. Apparent palette and legibility were checked visually. Exact pixel values, native style bindings, font metrics, numerical contrast, editability, focus behavior and Auto Layout settings require layer inspection or measurement. This audit recorded the visible results without copying the images or original JSON exports to the public repository.

| Figma export | Visual result | Severity and impact |
| --- | --- | --- |
| [Hero 1440×900 Light/PT](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1093) | Brand, Portuguese navigation and controls, occupation badge, title, subtitle, both pill CTAs and mascot retain the desktop hierarchy and horizontal composition. | MINOR. Application header divider is visible in the baseline and absent in the export. Controls and copy remain clear. |
| [Hero 1440×900 Dark/EN](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1144) | English copy and EN state, light foreground, dark surface, primary CTA and mascot with halo are visible. | MINOR. Header divider is absent. Halo presentation differs slightly from the browser. Neither affects legibility. |
| [Hero 375×812 Light/PT](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1241) | Compact header retains brand, language, theme and menu. CTAs stack in order above the mascot with readable Portuguese copy. | MINOR. Divider and vertical spacing differ from the browser capture. No content is hidden. |
| [Hero 375×812 Dark/EN](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1277) | English copy, compact controls, stacked actions and dark palette remain readable. The mascot fits the viewport. | MINOR. Divider and rhythm differ. The control group fits without overlap. |
| [Selected catalog 1440×900 Light/PT](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1482) | Selected category and React tile are distinguishable. Four-column icon grid, heading and React detail copy remain legible. | MINOR. The long Cloud & DevOps label approaches the sidebar edges. The detail card has a bordered treatment and inline status in place of the browser's pill and divider. The selected item and status remain readable. |
| [AMI-108 modal 1024×768 Light/PT](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1668) | Close, two content columns and all four engineering labs are visible. No clipping is visible. The receipt records a 634px panel within the 752px cap. | MINOR. Wrapping, dividers and laboratory card heights differ. Required content remains visible. |
| [Adventure Files modal 375×812 Dark/EN](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1899) | Close, title, primary sections and readable dark surfaces are visible. The lower references are clipped at the bounded viewport. | INFORMATIONAL. Visible clipping is consistent with the scroll-region representation. Reachability of all content and availability of Close during scrolling cannot be inferred from one export. |

The owner reports successful open and close for contact, mobile navigation and AMI-108, selection and clearing for React, and open, scroll and close for Adventure Files. The independent audit checked recorded nodes, dimensions, destinations and flow starts. No finding contradicts the owner report. Keyboard and focus, live scroll reach and the visual fidelity of unexported component states remain outside the independently observed playback evidence. The documented control review remains the prior source for editable label overrides and the outstanding focus offset and icon swap details.

## Rollback

The audit changed only documentation. Before integration, discard the audit commit through the existing PR review workflow. After integration, revert that documentation change through review. Leave the existing Figma file and its subsequent edits in place.

## Integration checkpoint — 2026-12-03

The preceding evidence and recommendation describe the pre-integration review. The maintainer subsequently accepted the representative DP-02 scope and its documented limitations. The [independent technical GO](https://github.com/AlexandroLeao/developer-portfolio/pull/129#issuecomment-7392098306) and [owner authorization and pre-merge gate](https://github.com/AlexandroLeao/developer-portfolio/pull/129#issuecomment-7392536396) precede the guarded squash merge of [PR #129](https://github.com/AlexandroLeao/developer-portfolio/pull/129).

| Checkpoint | Commit |
| --- | --- |
| Executed plugin | [`b29aecce`](https://github.com/AlexandroLeao/developer-portfolio/commit/b29aecce6cdce20a4da76b7f326026aee91acee0) |
| Accepted candidate | [`0b4e680`](https://github.com/AlexandroLeao/developer-portfolio/commit/0b4e68023ed5815a8307831d0fcccd0c00ff73ec) |
| Integrated commit | [`47e7603`](https://github.com/AlexandroLeao/developer-portfolio/commit/47e7603a8728fe7417c7d5424799ca874818c096) |

All 15 changed files matched the reviewed candidate by blob SHA after integration. [Issue #128](https://github.com/AlexandroLeao/developer-portfolio/issues/128) closed as completed; the [post-merge Vercel deployment](https://vercel.com/alexandroleaos-projects/developer-portfolio/E7bHUJL9rz3zKTyxdcwaWJ398uyy) reported success. No new application or Figma edits were part of this checkpoint. The owner-reported playback and unverified native layer properties remain explicitly limited evidence, not independently reproduced results. No new release tag was created. DP-03 is separately tracked in [Issue #130](https://github.com/AlexandroLeao/developer-portfolio/issues/130).
