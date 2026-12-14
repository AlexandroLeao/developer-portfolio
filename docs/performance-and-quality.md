# Performance and Quality — Developer Portfolio

## Purpose and Evidence Policy

This guide explains how quality is checked **for Developer Portfolio**, what the existing automation covers, and how to interpret historical results. It does not document the development or operations of applications showcased in portfolio cards.

**Evidence rules:** always distinguish an inspected report, a successful CI status, a manual owner report, and an unverified claim. Date numerical results; identify the tested commit, environment and profile when known. Historical values are **not current guarantees**.

## Automated Validation

| Layer | Entry point | Scope | Important limitation |
| --- | --- | --- | --- |
| Lint and type/build | `npm run lint`, `npm run build` | ESLint, TypeScript and Vite output | Does not verify browser rendering |
| Unit/component | `npm run test` | Vitest with React Testing Library and jsdom | Does not replicate all real browsers |
| Browser E2E | `npm run test:e2e` | Playwright Chromium, Firefox and WebKit; navigation, themes, dialogs, links and downloads | Managed headless versions and representative viewports |
| Storybook | `npm run test:storybook` after the [static workshop build](storybook.md) | Indexed stories, manager, Docs, asset loading and isolated browser interactions | App-owned compositions are checked by the application suite |
| Automated accessibility | Same Playwright command | axe-core WCAG A/AA rule checks on representative states | Does not certify WCAG conformance |
| Visual regression | `npm run test:visual` after `npm run build` | Nine representative production viewport snapshots, canonical Chromium Linux | See [DP-05 evidence and maintenance](evidence/dp-05/README.md); not cross-engine visual equivalence |
| Build budgets | `npm run test:performance` after `npm run build` | Seven deterministic byte limits for JS, CSS, fonts and hero images | Build size is not browser transfer |
| Lighthouse CI | `.github/workflows/lighthouse.yml` | Local static production build; mobile and desktop | Not the public site or field Core Web Vitals |
| Docker smoke | `bash docker/smoke.sh` | Optional non-root Nginx static image, routes and assets | Not a production container deployment |

The [six workflows](../.github/workflows/) run independently on pull requests targeting `main`; Docker also runs on configured `main` push paths. The workflows use Node.js 24 where relevant. A documentation-only edit can be reviewed with path, Markdown and consistency checks; **do not claim application tests were run unless they were executed**.

### Recommended Local Checks for Code Changes

```bash
npm ci --strict-peer-deps
npm run lint
npm run test
npm run build
npm run test:performance
```

For browser-affecting changes, run `npm run test:e2e` or use the per-engine PR checks if local resources are constrained. The [DP-04 evidence](evidence/dp-04/README.md) records the matrix and its limits.

### Lighthouse Setup

- CLI: `@lhci/cli@0.16.0`, configured in [lighthouserc.cjs](../lighthouserc.cjs).
- Input: locally served compiled `dist/` from Vite.
- Profiles: three mobile and three desktop samples in separate GitHub Actions matrix jobs.
- Advisory median thresholds: Performance **0.85**, Accessibility **0.95**, Best Practices **0.90**, SEO **0.90**.
- Advisory median numeric limits: LCP 3000 ms mobile / 1000 ms desktop; CLS 0.03; TBT 200 ms mobile / 100 ms desktop; transfer 450000 bytes mobile / 525000 bytes desktop. These are laboratory guardrails, not field CWV thresholds.
- Enforced checks: document title, description, viewport-related metadata and successful collection.
- Storage: filesystem reports uploaded as GitHub Actions artifacts with **seven-day retention**; no third-party Lighthouse server.

Reproduction requires Node.js 24 and Chrome:

```bash
npm ci
npm run build
npm install --global @lhci/cli@0.16.0
LHCI_DEVICE=mobile lhci autorun
# Archive the first profile's report files before running the next.
LHCI_DEVICE=desktop lhci autorun
```

Category scores are **warnings**, not hard pass/fail budgets. The workflow can still fail because collection or enforced metadata checks fail. Audit numbers vary with Chrome, runner load and simulation settings.

## Dated Verification Baselines

| Date / source | Observation | Verification boundary |
| --- | --- | --- |
| 2026-11-12 — [PR #118 CI](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/43242952577) | **74 passing Vitest tests in 14 files**, lint and build passed | Corrected PR head `beaae21`; historical |
| 2026-11-12 — [PR #118 Playwright](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/43242952037) | **21 Chromium checks**: 10 functional E2E and 11 axe-core | Historical, one browser engine and representative cases |
| 2026-11-12 — [Docker post-merge](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/43243406342) | Static image smoke passed, including HTML/assets, both résumé PDFs and missing-path 404s | Local/CI container, **not** Vercel origin |
| 2026-11-11 — [PR #112 Lighthouse raw-report inspection](evidence/lighthouse-ci-2026-11-11.md) | Median Performance **97 mobile / 98 desktop**; other category medians **100** | Three runs per profile on a local CI build; reports have expired from Actions |
| 2026-11-11 — owner-reported Cloud Shell Lighthouse | Median Performance **96 mobile / 100 desktop**; other category medians **100** | Owner's local output; original JSON files are not preserved in this repository |
| 2026-11-09 — owner-reported PageSpeed Insights | **100/100** in Performance, Accessibility, Best Practices and SEO | Original URL, device mode and report export **not archived**; not independently verified |

The [dated Lighthouse evidence file](evidence/lighthouse-ci-2026-11-11.md) preserves the six CI sample scores, report timestamps, version information, source run, ZIP hashes, report expiry and limitations. Do not treat an expired artifact link as currently downloadable.

Later successful workflows or deployments do not establish a later **numerical** Lighthouse score unless the corresponding reports are actually inspected. Successful Vercel status likewise does not prove a complete live-site visual audit.

## Test Coverage and Accessibility Boundaries

### Vitest

The suite covers core application components and data relationships, including language/theme behavior, dialogs, navigation, portfolio content, the Hero mascot, certification filtering and mobile selection helpers. The `vmThreads` pool is configured in [vite.config.ts](../vite.config.ts). A historical 2026-11-11 Cloud Shell comparison of the 71-test baseline reported wall-clock times of **38.11 seconds** for the default pool and **15.27–15.79 seconds** for two configured runs. This was a machine-specific test-runner observation, **not** application runtime performance; it should not be extrapolated to future environments.

### Playwright and axe-core

- Functional browser tests cover representative language/theme changes, project details, PT/EN résumé downloads, mobile navigation, keyboard-operated dialogs, link targets, reduced motion and horizontal overflow.
- Automated axe-core tests inspect representative PT/EN homepage/theme states, selected dialogs and mobile layout under applicable WCAG Level A/AA rule tags.
- Tests inspect external link destinations but do not operate other services or authenticate against showcased applications.
- Automated audits do **not** prove complete WCAG conformance, screen-reader experience, cross-browser consistency or third-party availability.

### Performance-Oriented Implementation

| Technique | Implemented location |
| --- | --- |
| Responsive WebP artwork and full-frame mascot poses | `public/images/`, `src/components/HeroMascot.tsx` |
| Locally hosted fonts and icon subset | `public/fonts/`, `src/styles/`, `src/components/TechnologyIcon.tsx` |
| Contained mobile horizontal selectors | `src/App.tsx`, `src/utils/centerMobileSelection.ts` |
| Reduced-motion-aware reveals | `src/App.tsx`, `src/index.css` |
| Static Vite build served by Vercel | `package.json`, `vite.config.ts` |

The architecture itself does not guarantee a specific Core Web Vitals or Lighthouse result.

## Portfolio Chart-Data Provenance

The project charts in the portfolio use `stackFileCounts` entries from [src/data/projects.ts](../src/data/projects.ts). They are **manually curated file/tool associations**, can overlap across technologies, and are not automatically scanned on each page load. They must not be described as exclusive language percentages, coverage metrics or real-time repository statistics.

The chart for the featured Adventure Files project was refreshed on **2026-11-12** from an identified snapshot of that project's source tree; other displayed project charts retained an earlier **2026-11-07** inventory. This statement explains **portfolio display data only**. The November 29 showcase refresh preserves the Adventure Files chart snapshot and presents later verified skills in the catalog and project details, not as new chart slices. See its [accepted delivery evidence](https://github.com/AlexandroLeao/rpg-character-creator/blob/1c14a6df5c52806c721b61db940c862d90e8cd32/docs/quality-engineering.md). The referenced application's test plan, infrastructure, maintenance and release history belong to its own repository.

The AMI-108 core chart preserves its 2026-11-23 snapshot (`05acde1`) with the snapshot date retained in source comments and this record, not shown on the project card. The 2026-12-02 content refresh adds verified engineering labs to the bilingual catalog and project details rather than inventing new chart weights. Source: [AMI-108 verified README](https://github.com/AlexandroLeao/ami-108/blob/4cff7e7878393a263f0c905c4fc168086c03fabf/README.md). The new `lab` evidence label distinguishes validated experiments from production adoption; AMI-108 application test counts are not Developer Portfolio test counts. The experimental AWS deployment remains deferred, and generation in LangChain/LangGraph is simulated.

### December 14, 2026 chart review

The repository comparison from AMI-108 `05acde1` to [`4cff7e7`](https://github.com/AlexandroLeao/ami-108/compare/05acde1...4cff7e7878393a263f0c905c4fc168086c03fabf) (10 commits) and Adventure Files `3fe824b` to [`1c14a6d`](https://github.com/AlexandroLeao/rpg-character-creator/compare/3fe824b...1c14a6df5c52806c721b61db940c862d90e8cd32) (17 commits) confirms that the existing chart technology selections remain representative of the core stack. AMI-108 gained API/AI logging, metrics and telemetry files and separate labs. Adventure Files gained OAuth broker and authentication-flow source and tests, as well as separate review artifacts. The original weights are historical, not current inventories. Exact original per-technology file membership rules are not fully documented here, so do not claim fresh counts or increment the weights by guesswork. A future recount should specify reproducible file selection rules, distinguish runtime from tests and labs, and record exact revisions and per-technology file lists. This review changes only the visible date, not chart values or selections.

The first two visual checks reproduced six raw differing pixels at the catalog progress-bar endpoint (maximum channel delta 177), and 340 raw differing pixels near the AMI-108 dialog header/shadow (maximum channel delta 2). A shorter card changes the page's scroll geometry; the exact cause of every pixel is not independently isolated. The [canonical capture and review](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/49347117551) at `197c4ac2ef71e47d513ba9fe11993f8d95332126` plus an isolated capture workflow reproduced both differences. The old and new images were visually compared, only those two PNGs and manifest entries were refreshed, and all nine states and negative/recovery proofs passed without tolerance changes. The WebKit test had a 30-second cumulative timeout in a long multi-viewport scenario, with retry succeeding but the flaky-test gate rejecting the result. The same assertions and both languages are now tested independently for each of three viewports, with the original timeout and flaky-test policy retained.

## Technology Icon Provenance

The portfolio-only catalog refresh adds ten implemented skills based on [the engineering competency evidence](engineering-competencies.md), including development tools, design-system work, browser accessibility checks, visual regression and build budgets. The descriptions are bilingual and describe usage rather than naming showcased projects. Figma, Storybook, Vite, ESLint, Testing Library and Lighthouse use verified paths from the pinned Simple Icons snapshot below. axe-core, visual regression, performance budgets and design systems use neutral Lucide concept icons; no unrelated logo or new dependency is used. Existing broader UX/UI study status is retained. Lighthouse measurements remain laboratory evidence, and automated accessibility does not establish conformance.

The December 14 catalog update adds Go (including standard-library HTTP), CSS Modules and native Go testing with evidence from the [verified calculator revision](https://github.com/AlexandroLeao/sezzle-calculator/commit/f324c9b5b9355f49336da216400fd2e5f10b0290) and its [test results](https://github.com/AlexandroLeao/sezzle-calculator/actions/runs/49337843212). The descriptions remain project-neutral and bilingual. Go and CSS Modules use the same pinned Simple Icons artwork; Go Testing uses a neutral test-tube icon. This is catalog evidence, not an addition to the portfolio runtime or a new showcased project. The [initial visual check](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/49341190672) passed eight of nine states; only the intentionally changed catalog screenshot differed. Reviewed the original and regenerated catalog images from the [isolated canonical capture](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/49341367398) based on `5416e204b79d799178a244e90bb7dba25ac841fb` (Ubuntu 24.04 x64, Node 24.22.3). Only `catalog-react.png` and its manifest record were refreshed; the other eight PNGs, tolerances and permanent visual workflow remain unchanged.

The catalog uses local Devicon glyphs, Lucide concept icons and locally embedded monochrome brand paths. The December 2 refresh pins the added brand artwork to [Simple Icons `94f1d4f`](https://github.com/simple-icons/simple-icons/tree/94f1d4f0b5290f62551268b1283b5a120c135763/icons), including Neon, Redis, LangChain, LangGraph, Linux, Terraform, k6, OpenTelemetry, Prometheus, Grafana, NGINX, Postman, Cypress, Selenium, Jira and ZAP. Simple Icons' collection is [CC0](https://github.com/simple-icons/simple-icons/blob/94f1d4f0b5290f62551268b1283b5a120c135763/LICENSE.md). Individual brand rights and [guidelines](https://github.com/simple-icons/simple-icons/blob/94f1d4f0b5290f62551268b1283b5a120c135763/DISCLAIMER.md) remain applicable. OpenTelemetry artwork is attributed to OpenTelemetry/CNCF under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), from the [CNCF branding artwork](https://cncf-branding.netlify.app/projects/opentelemetry/), adapted as a monochrome SVG path in the catalog. Brand marks identify technologies and do not imply endorsement. Bash uses a terminal symbol, pgvector a database symbol and Grafana Tempo a trace-route symbol. Concepts such as embeddings, RAG and correlation IDs use descriptive Lucide icons instead of unrelated brand marks. There are no new icon dependencies or remote image requests.

## Manual QA and New Measurement Procedure

1. Identify the exact portfolio commit/deployment and environment under review.
2. Review a mobile and a desktop viewport, both languages and themes, keyboard focus and dialogs, external-link destinations, résumé downloads, and `prefers-reduced-motion`.
3. Verify horizontal overflow and important visual states on supported device sizes; perform screen-reader testing when claiming accessibility readiness.
4. For public-site performance claims, run PageSpeed Insights or Lighthouse against the **intended deployment URL** for each relevant device profile. Save the report URL or JSON, run date, tested URL, browser settings and scores.
5. For built-site CI claims, cite the specific workflow run and **inspected artifact**; do not substitute deployment status for an audit.
6. Preserve links, screenshots and limitations in a dated evidence document, commit message or related portfolio Issue/PR when one exists.

## Interpretation and Further Reading

- Historical results are retained for traceability, not promises about the current deployed page.
- A perfect accessibility audit score is **not** WCAG certification; manual and assistive-technology checks remain necessary.
- Reports can vary by browser version, runner conditions, simulated network and device profile.
- The optional Docker/Nginx smoke path is separate from public Vercel hosting.

The [visual reliability maintenance record](evidence/maintenance-143/README.md) documents the bounded investigation after DP-08, including a reproduced failure and an inconclusive paired experiment. No threshold change was made.

See the [evidence archive](evidence/lighthouse-ci-2026-11-11.md), [architecture](architecture.md), [roadmap](engineering-roadmap.md) and [documentation index](README.md).

## Performance budgets

Run `npm run build` followed by `npm run test:performance`. The build gate checks raw and gzip JavaScript/CSS totals and raw local font and hero asset sizes. Lighthouse retains profile-specific advisory timing and transfer limits. [DP-07 baseline, methodology and negative proof](evidence/dp-07/README.md).
