# Developer Portfolio Design System

## Purpose and scope

DP-01 records the interface implemented at [`d24c4491db3b5115f6b68e8abfd6e42d6c9fea7d`](https://github.com/AlexandroLeao/developer-portfolio/tree/d24c4491db3b5115f6b68e8abfd6e42d6c9fea7d). It covers the four project records and the 76-entry, seven-category technology catalog in both locales and themes. The [component inventory](design-system-components.md) and [reference captures](evidence/dp-01/README.md) complete the record. Track review in [Issue #126](https://github.com/AlexandroLeao/developer-portfolio/issues/126).

## Design principles

Use semantic foreground, background and border roles so a component inherits the active theme. Keep the hierarchy consistent with Outfit headings, Inter content, and primary accents for actions and selection. Preserve content, interaction and keyboard access as layouts switch between stacked, horizontal and multicolumn forms. Preserve Portuguese and English text lengths when checking fit. Keep motion supplemental to the content and controls.

## Semantic design tokens

[Global CSS](../src/index.css) assigns the following variables on `:root` and `:root.dark`. Tailwind classes such as `bg-(--color-surface)` consume the variables. Equal values still serve distinct roles.

| CSS variable | Light | Dark | Usage |
| --- | --- | --- | --- |
| `--color-background` | `#f5f5dc` | `#090c0b` | Canvas, inset panels, scrolled header |
| `--color-surface` | `#fffef2` | `#161c1a` | Cards, dialogs and control surfaces |
| `--color-text` | `#173b38` | `#f5f5dc` | Main text |
| `--color-text-muted` | `#355c57` | `#c3d3cb` | Descriptions, inactive controls, technology icons |
| `--color-primary` | `#0b3d3e` | `#51c7b8` | Accent text, borders, indicators, focus outlines |
| `--color-secondary` | `#173b38` | `#f5f5dc` | Declared for both themes with no current component consumer |
| `--color-border` | `#d4d9c6` | `#34423d` | Dividers, resting outlines and progress track |

| Treatment | Implemented value and state |
| --- | --- |
| Filled CTA / selected language | Fixed `#0b3d3e` with white `#fff` in both themes. Filled CTA hover uses fixed `#082e2f`. |
| Active navigation | Desktop primary text and 2px primary underline. Responsive menu primary text on semantic background. |
| Catalog selection | Active category uses primary border, background fill and text. Selected technology uses primary border, a 1px ring at 45% primary and a 20px glow at 22% primary. Icon switches from muted/grayscale to primary with a 6px drop shadow at 55% primary. Fine-pointer hover applies the same visual treatment plus lift. |
| Other selected controls | Project pills and timeline controls use primary accent with the existing bordered treatment. Certification view uses background fill and primary text. Category filters use primary border/text and surface fill. |
| Focus-visible | Typically 2px solid primary with offset 2px or 4px. Controls preserve their local corner radius where specified. |
| Modal overlays | Tailwind `bg-black/70` or `backdrop:bg-black/70` (70% black). Contact overlay adds `backdrop-blur-sm` (8px). |
| Dark hero glow | Fixed `#235d59` at 35% with a 55px blur. |
| Shadows | Tailwind `shadow-sm` (0 1px 3px at 10% black, 0 1px 2px -1px at 10%), `shadow-md` (0 4px 6px -1px, 0 2px 4px -2px, both 10%), `shadow-lg` (0 10px 15px -3px, 0 4px 6px -4px, both 10%) and `shadow-2xl` (0 25px 50px -12px at 25%). Back-to-top hover uses `0 8px 24px -14px var(--color-primary)`. |
| Chart and icon colors | [Chart series](../src/components/ProjectStackChart.tsx) use fixed per-technology sRGB values with the fixed fallback `#668d83`. Devicon glyphs can carry their brand colors when grayscale is removed. Lucide and local monochrome SVGs inherit the local foreground. |

## Typography

[Local font faces](../src/styles/local-fonts.css) are upright variable WOFF2, 100–900, with `font-display: swap`. Tailwind `font-sans` resolves to Inter and `font-display` to Outfit. Body copy uses the normal 400 weight. Explicit weights in production JSX are 500, 600 and 700. Inline verification codes use the platform monospace stack through the Tailwind preflight `code` rule.

| Role | Size and treatment |
| --- | --- |
| Hero title | Outfit 700, 36/48/60px at base/`sm`/`lg`, tracking `-0.025em` |
| Section and card titles | Outfit, often 700 with tight tracking. Section headings share the 36→48px `sectionHeadingClass` in [App](../src/App.tsx), while subsections use 20→24px at weight 600. Project title 20→24px at `sm`, dialog title uses tight line-height (1.25). |
| Content | Inter 14–18px. Hero introduction 18px with relaxed line-height (1.625). Project card body uses 28px line-height. Dialog content uses 13→14px, 24px line-height, compacted to 20px at `lg`. |
| Labels and captions | 10px chart legend, 11px chart snapshot and modal eyebrow, 12px pills and action labels, 13px category labels. Uppercase eyebrow tracking uses `0.12em`, `0.15em` or `0.2em` by context. |
| Utility scale | `xs` 12/16, `sm` 14/20, `base` 16/24, `lg` 18/28, `xl` 20/28, `2xl` 24/32, `3xl` 30/36, `4xl` 36/40, `5xl` 48/48 and `6xl` 60/60 (size/default line-height in px at 16px root). `leading-4` through `leading-8` map to 16–32px in 4px increments. `leading-snug` is 1.375. |

## Spacing and layout

Tailwind's spacing unit is 0.25rem. Examples use a 16px root. These values are current utilities or local literals.

| Pattern | Geometry |
| --- | --- |
| Main sections | Centered `max-w-7xl` (80rem/1280px), typically `px-6` (24px). Content widths use `max-w-xl` (36rem), `2xl` (42rem), `3xl` (48rem). Hero top padding 128px, column gap 48px, desktop gap 64px. |
| Sections and repeated cards | Section margins/gaps commonly 12, 16, 24 and 32px. Project cards use 20→28px padding and 16px internal gap. Catalog panel 16→20px padding, grid 10px gap, technology tile 80px minimum height. Project media 16:9, mascot 4:3 capped at 32rem. |
| Corners and borders | Standard 1px borders, desktop nav 2px underline. Tailwind lg/xl/2xl/3xl radii are 8/12/16/24px. Pills and icon buttons use `rounded-full`. |
| Controls and icons | Project/cat selector pills and project actions min-height 40px. Certification filters and close buttons commonly 36px. Header icon buttons 40px, back-to-top 44px, project arrows 48px. Project actions use 14px icons, project dialog close 18px, catalog 28px, contact icons 23px by default. Progress track is 3px. |
| Modal geometry | Projects use width `100vw - 1.5rem` capped at 48rem, at `lg` use `100vw - 3rem` capped at 72rem. Max height `100dvh - 1rem`, vertical overflow auto, sticky title row. Certification uses `min(94vw,54rem)`, contact max 36rem, both max height `100dvh - 1.5rem` with overflow auto. |

## Responsive behavior

| Threshold | Existing layout and interaction |
| --- | --- |
| Base, below 640px | Stacked hero, two-column technology grid, horizontal category/project/timeline selectors, one project panel and one certification card per grid row. Dialog body stacks. |
| `sm` ≥ 640px | Side-by-side hero actions, technology columns based on category size (2–5), wrapping certification filters and two-column results. Project dialog gains two columns. |
| `md` ≥ 768px | Hero scroll hint becomes available while at top. Certification dialog verification column moves beside the topic lists. |
| `lg` ≥ 1024px | Hero and about switch to side-by-side layouts. Catalog sidebar is 13.625rem, experience sidebar is 17rem. Project carousel replaces selection pills, with 48% card basis and 3rem arrow columns. Certification grid becomes three columns and project details use denser text/spacing. |
| `xl` ≥ 1280px | Inline primary navigation replaces menu toggle, carousel card basis drops to 31.5%, five-item catalog category can use five columns. |
| Width ≤639px and height ≤620px | CSS declares a hide rule for `.project-dialog-secondary`, which has no JSX consumers. Project details continue to use their viewport height cap and vertical overflow. |

## Interaction and accessibility patterns

Native links and buttons use ordinary Tab navigation and button activation. The header marks the current section with `aria-current="location"`; the responsive menu uses `aria-expanded` and `aria-controls`. Selectors expose `aria-pressed` for locale, catalog, project, experience and certification state. Theme toggle exposes a localized action label that reflects the next theme. Locale and theme are persisted in local storage. Source labels and the document language update alongside localized content.

Project and certification details use native `dialog.showModal()`, native Escape handling and close buttons. Project dialogs are portaled to `document.body` to escape carousel clipping. Certification dialogs are colocated with their cards. Contact uses a custom modal with focus containment, Escape and outside click, body scroll lock and focus restoration. Native dialogs rely on browser focus restoration. Icons next to text and decorative marks use `aria-hidden`; chart labels and legend convey the technology names alongside color. The mascot has a localized action and status. The progress bar announces a localized label and numerical progress.

The checked states include default, hover, focus-visible, current location, selected, expanded/collapsed and open/closed. There is no shared disabled style or active-press variant. Text contrast relies on the semantic pairings above and the fixed white-on-green buttons. [Axe checks](../e2e/axe-accessibility.e2e.ts) sample the two themes, locales and dialog states. Their scope is automated checks, with manual contrast, zoom and assistive-technology review reserved for DP-06.

## Motion system

| Pattern | Timing and reduced-motion behavior |
| --- | --- |
| Theme and controls | Body background/text 300ms ease, header/app/theme controls commonly 300ms, CTAs and navigation lift 200ms and -3px for hover-capable devices with motion allowed. Body/header transitions are removed under reduced motion, while individual color transitions can still apply. |
| Catalog and cards | Technology border, shadow, transform and icon transitions 180ms ease. Fine-pointer hover lifts technology cards 3px. Reduced motion removes the lift and transition. Project image scales to 1.025 over 300ms on group hover, suppressed under reduced motion. Chart opacity hover 200ms, no transition under reduced motion. |
| Mascot | Base and wave alternate every half-cycle of a 540ms stepped animation. Reduced motion keeps the base frame. Activation still displays the poke frame and status for 500ms. |
| Hero scroll hint | Letters loop at 3.4s with per-index staggering, arrow at 2.4s, visibility transition 500ms. Reduced motion stops the loops and leaves steady letters/arrow. |
| Scroll reveal | IntersectionObserver threshold 0.08 and root margin `-3% 0px -10% 0px`. Sections enter from ±16px with opacity at 850ms and transform at 950ms, delays 0/110/180ms. Reduced motion bypasses reveals on initialization and CSS shows the content directly. |
| Desktop carousel | 10px/s leftward wrap, 30ms timer; pauses offscreen, when hidden, over chart/actions or arrows, on keyboard focus within projects, during manual movement or with a native dialog open. Arrow motion uses a 600ms cubic ease-out step. Reduced motion stops autoplay and makes arrows immediate. |
| Scroll and return to top | CSS smooth anchor scrolling and utility-assisted centering on applicable selectors. Reduced-motion branches use immediate movement. Back-to-top has a 300ms transition removed under reduced motion. |

## Reference screenshots

See the [capture matrix and reproduction procedure](evidence/dp-01/README.md) for seven Chromium images tied to the baseline build.

## Maintenance and change guidelines

Update this inventory when changing an existing visual role, breakpoint, component input or interaction. Verify the values against source, and exercise affected combinations of theme, locale and viewport. The unused short-mobile selector is a low-priority cleanup candidate. Repeated fixed CTA colors and repeated pill/focus class strings are candidates for a later cleanup if changes become difficult to keep aligned. Their current duplication has low priority. The secondary color is declared without current consumers. Keep both themes' values traceable if the role is adopted.

## Figma and Storybook readiness

DP-02 can use the seven current CSS roles with both modes, local font roles and reference frames. Resolve how to represent fixed CTA and chart colors before promoting any to semantic variables. DP-03 should start with the component inputs and states in the [inventory](design-system-components.md). Use actual project fixtures and publication-safe certification fixtures, a theme/locale context, and a browser viewport for native dialog, focus and carousel behavior. The [roadmap](engineering-roadmap.md#developer-portfolio-design-and-quality-roadmap) tracks review and future acceptance.

## Integrated accessibility checkpoint

The DP-01 inventory above remains tied to its original source and captures. DP-06 adds a keyboard-visible skip link and a Header sibling of `main` with banner semantics. The mobile disclosure restores focus on Escape when focus is inside, can scroll in a short viewport and closes when focus moves outside. The dark language control uses an inset selected-state indicator separate from the keyboard focus outline. The contact dialog restores focus and only removes the background `inert` attributes it added. See [component behavior](design-system-components.md#dp-06-component-states) and [DP-06 evidence](evidence/dp-06/README.md).
