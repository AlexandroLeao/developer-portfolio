# DP-02 Native Execution Evidence

## Provenance and decision

On 2026-12-03 the owner ran candidate `b29aecce6cdce20a4da76b7f326026aee91acee0` in Figma Desktop for Windows on the existing Starter account. The receipt reports `completed` and source `a18645ebf12c3e7c9c2a6183f7314fc8e312b377`. The independent audit matched the original file hashes and checked both exports against the repository checkpoint and the expected layout and prototype matrix. The original exports are retained by the owner. The public repository records hashes and relevant IDs only. Additional cost was R$0.

| Owner export | SHA-256 |
| --- | --- |
| `dp02-diagnosis.json` | `3ed7f7931d64c4ed759b64304f18be6c449fcfca0bc95c6cfc77324217dbab7d` |
| `dp02-receipt.json` | `8a3af7c0fe990e6fc6bc8d90e1039e810d35a1bf682d385b65858ef9af4af368` |

**Acceptance recommendation: BLOCKED** pending independent visual comparison and prototype playback. Native execution is complete. Figma's Starter quota blocked an independent screenshot. This session provided no authenticated browser or Computer Use surface for the private file. The existing permissions must be preserved. [Official file](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu) · [Issue #128](https://github.com/AlexandroLeao/developer-portfolio/issues/128) · [Draft PR #129](https://github.com/AlexandroLeao/developer-portfolio/pull/129)

## Acceptance matrix

| Requirement | Acceptance criterion | Evidence | Result | Pending |
| --- | --- | --- | --- | --- |
| Provenance | Original hashes, same target and completed receipt | Both exports match their declared hashes and target. The receipt source matches the baseline. | PASS | |
| Pages and styles | Preserve three pages, 42 paint and 18 text styles | Page IDs and style names matched the checkpoint. Style IDs matched across the exports. | PASS | Visual review of applied styles |
| Components | Preserve 18 families, 84 variants and 27 auxiliary components. Reach 19 families and 86 variants. | Preserved and reused IDs matched the diagnosis. The 11 original sets and 62 variants matched the checkpoint by ID and name. | PASS | Current live inventory after subsequent edits, if any |
| ContactModal | Create only the two missing variants | Set `37:1092`, Light/PT/Open `37:1072`, Dark/EN/Open `37:1082`. Missing and created variant names matched. | PASS | Inspect native instance |
| Dependencies and IDs | Resolve every recorded dependency and avoid ID collisions | 70 dependency references resolved by ID, name and owner set. 26 created IDs were unique and disjoint from the previous represented inventory. | PASS | |
| Responsive matrix | Verify 13 frame names, dimensions and IDs | Receipt matches the complete matrix below. | PASS | Visual fidelity |
| Prototype structure | Verify ten directed connections and five starts | Names, source and destination IDs and both directions of each route matched the plan. | PASS | Playback |
| Modal geometry | AMI-108 panel within 752px | Reported panel 634px, leaving 118px. Mobile Adventure Files body ID `I37:1926;32:628` recorded. | PASS | Inspect clipping and sticky access to Close |
| Visual fidelity | Compare all seven DP-01 captures and verify native properties | Source references reviewed. Live Figma captures unavailable. | BLOCKED | Seven paired comparisons and layout/property checks below |
| Prototype playback | Play all five flows and exercise the mobile scroll region | Structural route evidence only. | NOT VERIFIED | Playback evidence for each route |
| Source mapping | Trace families back to React and CSS | [Design system and mapping](../../figma-design-system.md) and [code inventory](../../design-system-components.md). | PASS | |
| WCAG assessment | Separate production accessibility assessment | Browser and design evidence have separate scope. | NOT APPLICABLE | |

The seven additional families were reused. Their origin remains unverified. The receipt records only the plugin transaction and its structural checks. It does not provide a full live design export or establish visual fidelity. It records click routes while React owns keyboard, focus, scrolling and actual modal behavior.

## Responsive matrix and one-pass review

Open the [Responsive Layouts page](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=1-86) in a signed-in Figma web session or request access from the owner through the existing sharing arrangement. An authorized reviewer can complete this pass without installing anything or running the plugin again.

| Review group | Figma frames | Expected evidence |
| --- | --- | --- |
| Hero and contact | [1440 Light/PT](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1093), [1440 Dark/EN](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1144), [1024 Light/PT](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1204), [Contact open](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1959) | Export the two 1440 heroes at 1×. Inspect the compact Header. Play contact open and close. |
| Mobile navigation | [375 Light/PT](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1241), [375 Dark/EN](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1277), [Menu open](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1322) | Export both 375 heroes at 1×. Play mobile menu open and close. |
| Technology selection | [Catalog default](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1392), [Catalog selected](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1482) | Export the selected frame at 1×. Play selection and clearing. Inspect icon and focus states. |
| Desktop project | [1024 Projects](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1573), [AMI-108 details](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1668) | Export the open modal frame at 1×. Check all four labs and absence of truncation. Play open and close. |
| Mobile project | [375 Projects](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1801), [Adventure Files details](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=37-1899) | Export the open modal frame at 1×. Play open, scroll the body, check Close remains reachable and play close. |

Compare the seven exports to the [DP-01 application captures](../dp-01/README.md). Log typography, spacing, alignment, theme, locale, asset choice, contrast, wrapping and clipping by frame. In the [control review](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=16-378), inspect Header fidelity, focus offset, local style bindings, Auto Layout and an editable label. Report whether an explicit icon swap is exposed where applicable. Return the seven captures and one checklist with pass/fail per flow and any discrepancies. Keep evidence in an owner-approved channel.

## Rollback

The audit changed only documentation. Before integration, discard the audit commit through the existing PR review workflow. After integration, revert that documentation change through review. Leave the existing Figma file and its subsequent edits in place.
