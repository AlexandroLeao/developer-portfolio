# Figma Design System

## Delivery status

DP-02 is blocked on Figma Desktop execution and review. The local plugin package can be built and checked from this branch. A Figma file URL, editor screenshots, measured visual comparisons and owner acceptance are pending. [Issue #128](https://github.com/AlexandroLeao/developer-portfolio/issues/128)

The application baseline is [`a18645ebf12c3e7c9c2a6183f7314fc8e312b377`](https://github.com/AlexandroLeao/developer-portfolio/tree/a18645ebf12c3e7c9c2a6183f7314fc8e312b377). Its tree matches DP-01 candidate `39ef4e2b54ca4d53e37362a0412231ebf5c57316`. DP-01 was accepted and integrated via squash merge. [PR #127](https://github.com/AlexandroLeao/developer-portfolio/pull/127) · [Independent acceptance](https://github.com/AlexandroLeao/developer-portfolio/pull/127#issuecomment-7360184936) · [Production deployment](https://vercel.com/alexandroleaos-projects/developer-portfolio/DVKJyRts94acBWUsiMMpDnpshscx)

React and CSS define production behavior. The design model uses public application text, mascot artwork, project illustrations and icon sources. The [DP-01 captures](evidence/dp-01/README.md) provide the visual review reference.

## Free plan and integration

| Check | Finding |
| --- | --- |
| Starter workspace | Free. Starter teams permit a total of three Figma Design/Sites files and three pages per Design file. The owner must verify one available file slot and edit access. [Starter](https://help.figma.com/hc/en-us/articles/13838684089751-Starter-plan-overview) · [Pages](https://help.figma.com/hc/en-us/articles/360038511293-Create-and-manage-pages) |
| Styles and components | Use file-local paint/text styles and component variants. The plan comparison lists multiple variable modes from Professional. This package uses separate Light and Dark styles and zero variable modes. [Plan comparison](https://help.figma.com/hc/en-us/articles/360040328273-Compare-Figma-plans-and-features) · [Local variants](https://help.figma.com/hc/en-us/articles/360056440594-Create-and-use-variants) |
| MCP write to canvas | The remote Figma server supports native writing for an authorized editor. The documentation describes a free beta and future usage-based billing. No Figma connector was available in this Codex session. Starter read quotas depend on seat and service policy. [Write to canvas](https://developers.figma.com/docs/figma-mcp-server/write-to-canvas/) · [Rate limits](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/) |
| Code to canvas | The Starter plan supports the capture workflow subject to its access and quota rules. The local generator explicitly creates native styles, component sets and instances through the Plugin API. [Code to canvas](https://developers.figma.com/docs/figma-mcp-server/code-to-canvas/) |
| Local development plugin | The official import workflow requires Figma Desktop for Windows or macOS. The Linux execution workspace had three CPUs, about 9 GiB available memory and 6.9 GiB free disk. It can build the local package and run offline checks. [Plugin quickstart](https://developers.figma.com/docs/plugins/plugin-quickstart-guide/) · [Development import](https://help.figma.com/hc/en-us/articles/360042786733-Create-a-classic-plugin-for-development) |
| Cost | R$0 additional spend for preparation. The editor run requires an existing free Starter slot and permissions. |

## Local execution

1. Obtain the [DP-02 branch](https://github.com/AlexandroLeao/developer-portfolio/tree/docs/dp-02-figma-design-system) by downloading its ZIP or checking it out. From the repository root with Node.js 24, run `node docs/figma-plugin/build.mjs`. This makes `../dp02-figma-local`. The builder uses Node built-ins and tracked public assets. An optional directory argument changes the output location.
2. In Figma Desktop for macOS or Windows, open a **new private blank Figma Design file** named `Developer Portfolio — Design System`. Confirm one empty page, no local styles/variables and edit access. In **Plugins → Development → Import plugin from manifest**, select `dp02-figma-local/manifest.json`.
3. Run **Developer Portfolio — DP-02**, type the design file name in the plugin dialog and select **Create the design system**. Share the URL using the owner's review permissions and capture the evidence listed below. The owner retains control of file visibility.

The [manifest](figma-plugin/manifest.json) disables network access. [Plugin code](figma-plugin/plugin.js) writes to the currently open blank file only after explicit confirmation. The preflight checks for prior generation, existing content, styles and variables. It requires Inter Regular/Medium/Semi Bold and Outfit Semi Bold/Bold in the active editor. A missing weight stops generation. The title confirmation is operator-supplied, and the blank-file checks validate the active document. No account token or external service is required. The plugin runs locally as a development import.

## Foundations and responsive frames

| Page | Generated structure |
| --- | --- |
| 01 — Foundations | Seven roles in each theme, typography styles, spacing and responsive notes. Fixed CTA, hover colors and chart series have separate paint styles. Secondary remains a declared role without a component consumer. |
| 02 — Components | Natively editable sets for the matrix below. Text, Auto Layout, style links, vector chart arcs and image fills are separate layers. Common controls expose editable label properties. |
| 03 — Responsive Layouts | Hero at 1440×900 in PT/light and EN/dark, 1024×768 in PT/light and 375×812 in both modes. Additional frames model the expanded mobile menu, selected/default catalog, project cards with open/closed AMI-108 and Adventure Files details, and contact dialog. |

The generator reads the two semantic palettes directly from [index.css](../src/index.css). It preserves both distinct role names when Light Text and Secondary share a hex, and when Dark Text and Secondary share a hex. The primary CTA uses fixed `#0b3d3e` with white text in both themes, and `#082e2f` on hover. Overlays use 70% black. Chart colors are read from the React source. Technology tiles use the existing Devicon font subset and monochrome paths in role-colored image fills. Common control vectors use the Lucide 1.61.0 icon subset from the application lockfile. [Lucide license](figma-plugin/LUCIDE-LICENSE.txt) Inter and Outfit have local text styles, with line-height in px and tracking in percent. The foundations retain the 4px unit, radii, 1280px container and 640/768/1024/1280px transition points.

Figma Auto Layout represents arrangements and text wrapping for individual frames. React owns responsive breakpoints, focus trapping/restoration, keyboard and Escape, media queries, aria state, animation and real scroll behavior. The desktop AMI-108 generation checks the 752px height cap at 1024×768. The mobile Adventure Files frame models a bounded scroll region with a separate close row. Exact font metrics, focus outline offsets, browser-native rendering, icon treatments and visual alignment require an editor comparison. The plugin has no motion or runtime integration. Click targets demonstrate menu open/close, technology selection, project modal open/close and contact open/close through linked presentation frames.

## Figma–React traceability

The state column documents the generated specification. Compare against the [component inventory](design-system-components.md) for additional production states.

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

Run `node docs/figma-plugin/build.mjs`, `node --check ../dp02-figma-local/code.js` and `node docs/figma-plugin/verify.mjs`. The mock checks the requested node graph, component sets, instances, styles, prototype destinations, refusal of a nonblank file and rollback after a simulated error. Chromium checked the explicit confirmation and offline PNG conversion of 47 image and icon inputs. JavaScript syntax, relative links and diff scope were checked locally. These checks exercise generation logic. Native node creation, visual fidelity and prototype usability still require the editor.

After execution, record the private URL, editor version/date, page names, style samples in each theme, an example component set and an instance with an edited label, Auto Layout settings, and presentation playback. Compare all seven DP-01 reference states to the generated frames at their exact dimensions. Confirm 1024×768 AMI-108 fit, 375×812 Adventure Files overflow, and label wrapping in both locales. Inspect contrast against the original tokens and record representation gaps. Capture the review evidence under owner permissions. Keep private documents, credentials and verification codes outside the file.

When changing this design representation, update the source mapping and recheck the affected designs against the current application SHA. Build into a new private blank draft for regeneration. Successful reruns against the generated file are refused to protect manual edits. A failed run attempts to clean up its pages, nodes and styles. If the draft is rejected, discard the dedicated design file and close the PR. After repository integration, revert the tooling/documentation through review.

DP-03 needs an approved native Figma file, a reviewed mapping and representative fixtures with verified component states. The baseline inventory and this matrix are available for planning once DP-02 is accepted.
