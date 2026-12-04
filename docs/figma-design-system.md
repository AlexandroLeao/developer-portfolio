# Figma Design System

## Delivery status

DP-02 has a real, editable [Figma Design file](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu). The owner completed native continuation on 2026-12-03 in Figma Desktop for Windows. Independent evidence validation matched the exports. The seven owner exports passed static visual review with minor differences. The owner reports successful playback of the five flows. Accepted by the maintainer on 2026-12-03 after independent technical review and integrated via [squash merge `47e7603`](https://github.com/AlexandroLeao/developer-portfolio/commit/47e7603a8728fe7417c7d5424799ca874818c096). Independent playback was outside this evidence set; acceptance retains the documented residual limitations. The editable file remains private and requires authorized access. [Native evidence and review matrix](evidence/dp-02/native-execution.md). The file uses the owner's existing Starter plan, with a Full seat and administrator access confirmed through the official connector on 2026-12-03. [Issue #128](https://github.com/AlexandroLeao/developer-portfolio/issues/128) · [PR #129](https://github.com/AlexandroLeao/developer-portfolio/pull/129)

The application baseline is [`a18645ebf12c3e7c9c2a6183f7314fc8e312b377`](https://github.com/AlexandroLeao/developer-portfolio/tree/a18645ebf12c3e7c9c2a6183f7314fc8e312b377). Its tree matches DP-01 candidate `39ef4e2b54ca4d53e37362a0412231ebf5c57316`. DP-01 was accepted and integrated via squash merge. [PR #127](https://github.com/AlexandroLeao/developer-portfolio/pull/127) · [Independent acceptance](https://github.com/AlexandroLeao/developer-portfolio/pull/127#issuecomment-7360184936) · [Production deployment](https://vercel.com/alexandroleaos-projects/developer-portfolio/DVKJyRts94acBWUsiMMpDnpshscx)

React and CSS define production behavior. The design model uses public application text, mascot artwork, project illustrations and icon sources. The [DP-01 captures](evidence/dp-01/README.md) provide the visual review reference.

## Native checkpoint and execution method

ChatGPT created the existing file, Foundations, styles, 11 native sets with 62 variants, and 27 supporting Lucide components. The [native control review](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu?node-id=16-378) documents prior PT/light and EN/dark review and successful label overrides in three sets. Exact focus ring offset, complete Header fidelity, and explicit icon swap properties remain review items. [ChatGPT checkpoint](https://github.com/AlexandroLeao/developer-portfolio/pull/129#issuecomment-7377655823)

Codex audited the file using the official MCP session, confirming page IDs and names, local style counts, the named sets and their variants, and the empty layout page. The first attempt to add native nodes was rejected by Figma's Starter tool-call quota. No Codex write to the canvas was confirmed. The offline plugin below is the fallback. Cost incurred was R$0. [Figma access and limits](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/) · [Starter comparison](https://help.figma.com/hc/en-us/articles/360040328273-Compare-Figma-plans-and-features)

| Verified page | Node ID | Native state confirmed |
| --- | --- | --- |
| Foundations | `0:1` | Five reference panels, 42 paint styles and 18 text styles in the file |
| Components | `1:85` | Original audit confirmed 11 sets, 62 variants and 27 auxiliary components. A later editor observation supplied by the owner identified additional ExperienceCard, ExperienceTimeline and CertificationCard sets. The diagnosis confirms seven additional sets and 84 pre-run variants. Their origin is unverified. The run reused them and added ContactModal, bringing the recorded total to 19 sets and 86 variants. |
| Responsive Layouts | `1:86` | Empty before continuation. The native receipt records 13 frames, ten links and five flow starts. |

## Historical continuation procedure

The native run is complete. Retain these instructions for provenance.

1. Download and extract the [ready-to-import ZIP](evidence/dp-02/figma-continuation.zip). In Figma Desktop for macOS or Windows, open the **existing** private [Developer Portfolio — Design System](https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu).
2. In **Plugins → Development → Import plugin from manifest**, select the extracted `manifest.json`. Run **Developer Portfolio — DP-02 Continuation**, paste the authorized Figma Design URL and select **Diagnose document**. Review or export the JSON. Select **Continue the design system** if enabled. If it is disabled, return the diagnostic JSON for review.
3. Copy the JSON receipt and return it for review with the file's existing permissions. The receipt includes actual node IDs and the AMI-108 panel height. No repository checkout, Node.js or npm is required to import the ZIP. [Figma development import](https://help.figma.com/hc/en-us/articles/360042786733-Create-a-classic-plugin-for-development)

The [manifest](figma-plugin/manifest.json) disables network access. Figma's standard development API can withhold the active file key. In that case the operator confirms the URL and the plugin independently checks the native page, foundation and checkpoint anchor IDs. The diagnostic records styles, component IDs, variant names and properties, nested instance dependencies, candidate reuse and conflicts. Diagnosis performs no canvas writes. Continuation rechecks the inventory and refuses changes made since diagnosis.

The first plugin release rejected every additional component set. The revised reconciler compares the eight in-scope family names and their expected variant axes, fixtures, Auto Layout, editable slots and applicable dependencies. A compatible set is reused. Missing variants are added inside that set while preserving its ID and existing variants. Unrelated families are retained. Relevant duplicates, incompatible variants, missing original anchors, and occupied layout pages block writes. The pre-run diagnostic reported an empty layout page; the completed run populated it. Do not rerun continuation as part of routine maintenance. Review the current inventory before any future extension.

A successful run records preserved, reused and created IDs, created connections and flow starts. It verifies that the editor retained all ten prototype connections and five flow starts before saving the receipt. Reruns return the stored receipt with no writes. A managed failure removes the run's nodes and restores any resized set bounds and flow list changed by the run.

Maintainers can reproduce the ZIP contents with `node docs/figma-plugin/build.mjs` using Node.js 24. The package at this checkpoint has SHA-256 `34e641c7e4b8b1ef845e67d35a9de840d783b51408ad1521064f8e8697fd746a`. The blank-file generator remains in candidate `57a93c50b47f4f99f7ae1e622a7e17f489917bc8`. The earlier continuation package remains in candidate `09b60e4653c25f5faa6c6349d6aa19503f8e0f06`.

## Foundations and responsive frames

| Page | Native checkpoint and continuation target |
| --- | --- |
| 01 — Foundations | Seven roles in each theme, typography styles, spacing and responsive notes. Fixed CTA, hover colors and chart series have separate paint styles. Secondary remains a declared role without a component consumer. |
| 02 — Components | The 11 original sets and seven additional compatible sets were reused; only ContactModal was created. The matrix below documents the resulting scope. Text, Auto Layout, style links, vector chart arcs and image fills are separate layers. Common controls expose editable label properties. |
| 03 — Responsive Layouts | Hero at 1440×900 in PT/light and EN/dark, 1024×768 in PT/light and 375×812 in both modes. Additional frames model the expanded mobile menu, selected/default catalog, project cards with open/closed AMI-108 and Adventure Files details, and contact dialog. |

The continuation checks the two semantic palettes directly from [index.css](../src/index.css). It preserves both distinct role names when Light Text and Secondary share a hex, and when Dark Text and Secondary share a hex. The primary CTA uses fixed `#0b3d3e` with white text in both themes, and `#082e2f` on hover. Overlays use 70% black. Chart colors are read from the React source. Technology tiles use the existing Devicon font subset and monochrome paths in role-colored image fills. Common control vectors use the Lucide 1.61.0 icon subset from the application lockfile. [Lucide license](figma-plugin/LUCIDE-LICENSE.txt) Inter and Outfit have local text styles, with line-height in px and tracking in percent. The foundations retain the 4px unit, radii, 1280px container and 640/768/1024/1280px transition points.

Figma Auto Layout represents arrangements and text wrapping for individual frames. React owns responsive breakpoints, focus trapping/restoration, keyboard and Escape, media queries, aria state, animation and real scroll behavior. The plugin checks the 752px height cap at 1024×768. The mobile Adventure Files frame models a bounded scroll region with a separate close row. Exact font metrics, focus outline offsets, browser-native rendering, icon treatments and visual alignment require an editor comparison. The plugin has no motion or runtime integration. Click targets demonstrate menu open/close, technology selection, project modal open/close and contact open/close through linked presentation frames.

## Figma–React traceability

The state column documents the existing and proposed design specification. The first seven continuation families were reused. ContactModal was created as set `37:1092`. Compare against the [component inventory](design-system-components.md) for additional production states.

| Figma component | React source | Props or state | Variants | Tokens | Verification |
| --- | --- | --- | --- | --- | --- |
| Header | [Header](../src/components/Header.tsx) | `language`, `onLanguageChange` | Wide, compact, menu open | Text, muted, primary | Hero frames and mobile menu |
| Desktop navigation | [Header](../src/components/Header.tsx) | Active section and locale | Default, selected | Text, primary underline | 1440px hero |
| Mobile menu | [Header](../src/components/Header.tsx) | `isMenuOpen` | Collapsed, expanded | Surface, border, text | 375px menu links |
| Language selector | [Header](../src/components/Header.tsx) | `language` | PT, EN | Fixed CTA and white, surface | Both hero locales |
| Theme selector | [Header](../src/components/Header.tsx) | Theme from local state | Default, focus-visible | Surface, text, primary | Light and Dark controls |
| Primary button | [App](../src/App.tsx), [ProjectCard](../src/components/ProjectCard.tsx) | Composition and label | Default, hover, focus-visible | Fixed CTA/hover and white | Hero and contact links |
| Secondary button | [App](../src/App.tsx), [ProjectCard](../src/components/ProjectCard.tsx) | Composition and label | Default, hover, focus-visible | Surface, border, text | Hero and details trigger |
| Icon button | [Header](../src/components/Header.tsx), [ProjectDetailsDialog](../src/components/ProjectDetailsDialog.tsx) | Contextual menu/close action | Default, hover, focus-visible | Surface, border, primary | Menu and dialog dismiss controls |
| Technology category | [App](../src/App.tsx) | Active category | Default, hover, focus-visible, selected | Background, border, primary | Sidebar selected state |
| Technology tile | [App](../src/App.tsx), [TechnologyIcon](../src/components/TechnologyIcon.tsx) | Selected ID, `icon` | Default, hover, focus-visible, selected | Background, text, primary glow | React tile and catalog icon fills |
| Technology details panel | [App](../src/App.tsx) | Selected technology and locale | Default, selected | Text, muted, border | Click-linked catalog frames |
| ProjectCard | [ProjectCard](../src/components/ProjectCard.tsx) | `project`, `language` | AMI-108 PT fixture, Adventure Files EN fixture | Surface, borders, type | Desktop compact and mobile cards |
| ProjectDetailsDialog | [ProjectDetailsDialog](../src/components/ProjectDetailsDialog.tsx) | `project`, `language`, open state | Desktop/mobile, open/closed | Surface, background, black overlay | AMI-108 and Adventure Files |
| ProjectStackChart | [ProjectStackChart](../src/components/ProjectStackChart.tsx) | `project`, `language` | Light PT and Dark EN sample | Series colors and text | Inspect editable arcs and legend |
| ExperienceCard | [ExperienceCard](../src/components/ExperienceCard.tsx) | `experience`, `language`, optional project callback | Light PT and Dark EN sample | Surface, primary, text | Inspect wrapping and hierarchy |
| ExperienceTimeline | [ExperienceTimeline](../src/components/ExperienceTimeline.tsx) | `language`, selected experience | Selected milestone sample | Background, primary | Inspect selected styling |
| CertificationCard | [CertificationCard](../src/components/CertificationCard.tsx) | `certification`, `language` | Collapsed preview in both themes | Surface, muted, primary | Inspect public metadata only |
| ContactModal | [ContactModal](../src/components/ContactModal.tsx) | `isOpen`, `onClose`, `language` | Open sample in both themes | Surface, backdrop, text | Desktop contact flow |
| ScrollProgress | [ScrollProgress](../src/components/ScrollProgress.tsx) | `language`, reading progress | At top, scrolled | Border, primary | Inspect 3px track |
| Hero frame | [App](../src/App.tsx), [HeroMascot](../src/components/HeroMascot.tsx) | App composition, mascot `language` and `alt` | Reference layouts | Type, canvas, CTA | Compare baseline captures |

## Validation and maintenance

The owner reproduced a native variant getter error in candidate `522d9ce`. The [native API audit](evidence/dp-02/native-api-audit.md) records the cause, the preventive review and the regression that fails against the earlier ZIP.

Run `node docs/figma-plugin/build.mjs`, `node --check ../dp02-figma-continuation/code.js` and `node docs/figma-plugin/verify.mjs`. The mock exercised exact target guards, diagnosis without writes, partial library reuse, missing variants, layouts-only generation, duplicate and incompatible nodes, stale diagnosis, 13 viewport frames, ten prototype links, five flow starts, rerun protection, and simulated rollback. Chromium checked confirmation, the offline PNG conversion of 47 image and icon inputs, and receipt display. None of these local tests measures native geometry or prototype playback. The seven DP-01 captures were reviewed as source references. The seven owner exports were compared against those references, with the results in the native evidence record.

See the [visual QA and prototype closure](evidence/dp-02/native-execution.md#visual-qa-and-prototype-closure) for the seven paired comparisons and the owner-reported functional results.

When changing this design representation, update the mapping and recheck the affected states against the current application SHA. A successful continuation keeps a receipt and groups the write in undo history. To reverse it immediately, use that undo action before further manual edits. After intervening edits, use the receipt to identify only the ContactModal set and its two variants, the 13 new frame IDs and new prototype flow entries. Review dependencies and subsequent edits before any separately authorized rollback; never remove the seven reused sets. The accepted repository delivery is integrated; any repository rollback must be reviewed as a new change.

DP-02 is accepted and integrated. [DP-03 — Storybook (Issue #130)](https://github.com/AlexandroLeao/developer-portfolio/issues/130) can use this reviewed mapping and the baseline component inventory. React/CSS remains authoritative; stories must use actual components and representative fixtures rather than reproducing Figma-only behavior. See the [acceptance record](evidence/dp-02/native-execution.md#integration-checkpoint--2026-12-03).
