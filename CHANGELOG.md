# Changelog

Notable changes to **Developer Portfolio** are recorded here. The file follows the spirit of [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) while distinguishing **post-release changes** from officially published version tags. Commit history provides the implementation record; Issues and Pull Requests provide additional traceability where used.

## Unreleased

### Security

- Migrate the three pinned Storybook development packages to 11.0.2, removing the affected glob/minimatch chain without changing production dependencies. Preserve the workshop navigation assertions; see [maintenance #133](docs/evidence/maintenance-133/README.md) for audit checkpoints and validation limits.

- Resolve patched `cross-spawn` and `minimatch` versions for lint tooling. Record the remaining Storybook build-tooling advisories in the [DP-03 dependency review](docs/evidence/dp-03/README.md#dependency-hardening--2026-12-04).

### Added

- Add Go (Golang), CSS Modules and Go Testing to the existing bilingual technology catalog, with implemented evidence and matching local icons. Keep the seven categories and project showcase unchanged.

- Add DP-07 deterministic build budgets and profile-specific Lighthouse warnings with numerical artifacts. The integrated build remains byte-identical to its reference. Field CWV remains unverified and public Lighthouse was blocked in the measuring environment. [DP-07 evidence](docs/evidence/dp-07/README.md)

### Changed

- Remove the visible historical snapshot date from the AMI-108 project chart in both languages; retain source provenance and documented chart counts. Review both featured project stacks against current source without claiming a fresh file count.

- Refresh the bilingual technology catalog with ten evidenced portfolio engineering skills and local verified icons. Update existing delivery and testing descriptions; retain seven categories, existing interactions, evidence distinctions, showcased project records and visual baselines.

- Integrate DP-06 keyboard, landmark, dialog isolation and rendered-contrast remediations. Review covered selected flows and criteria. [DP-06 evidence](docs/evidence/dp-06/README.md)

### Quality

- Extend the portfolio Playwright suite to Chromium, Firefox and WebKit with independent CI jobs and per-engine results. [DP-04 evidence](docs/evidence/dp-04/README.md)

- Add a dedicated [visual regression suite](docs/evidence/dp-05/README.md) for nine public production viewport states in canonical Chromium Linux; no new dependencies.
- Add an isolated [Storybook workshop](docs/storybook.md) for the existing portfolio components with Canvas examples, Docs, locale and theme controls, and Chromium checks.

### Documentation

- Preserve the bounded visual reliability investigation in [PR #152](https://github.com/AlexandroLeao/developer-portfolio/pull/152). The cause remains unverified; no runtime, baseline or tolerance change. [Maintenance evidence](docs/evidence/maintenance-143/README.md)
- Reconcile the DP-06 and DP-07 closeouts. DP-08 integrated a reviewed engineering case study, competency matrix and maintenance runbook, completing the scoped eight-stage roadmap. Visual reliability and time-bound dependency risk remain separately tracked. These records accompany the existing v1.0.0 release history. [DP-08 evidence](docs/evidence/dp-08/README.md)

- Add the DP-01 design system and component inventory with SHA-linked Chromium reference captures. Record DP-01 through DP-08 in the engineering roadmap.
- Complete and integrate the representative editable Figma design system (DP-02), with [native execution and acceptance evidence](docs/evidence/dp-02/native-execution.md), via [PR #129](https://github.com/AlexandroLeao/developer-portfolio/pull/129). Prototype playback is owner-reported; residual evidence limitations remain documented.
- Streamline the README, surface the design system and public application capture, and consolidate maintenance instructions in the contribution guide. No application, dependency or hosting configuration changes.

## 2026-12-02 — AMI-108 showcase refresh

### Changed

- Update AMI-108 bilingual architecture and engineering evidence, including 352 application tests at the documented checkpoint and a separate engineering-labs section in the existing responsive details dialog.
- Expand the existing catalog with verified observability, performance, infrastructure and AI technologies; distinguish validated labs from implemented runtime capabilities and preserve all previous entries.
- Preserve the dated AMI-108 core stack chart, existing images, links, other projects and design system. No new dependency or workflow configuration.
- Keep technology descriptions focused on actual usage and studies rather than project names or negative disclaimers. Use verified local brand paths and descriptive concept icons with source attribution. Expand the existing project details modal at desktop widths, with readable compact spacing and four laboratory columns when applicable. Retain scrolling as an accessibility fallback for short viewports and mobile.
- Add regression and responsive browser checks for the expanded bilingual catalog and all four desktop dialogs, including representative axe-core checks.

Source: [AMI-108 engineering documentation](https://github.com/AlexandroLeao/ami-108/blob/4cff7e7878393a263f0c905c4fc168086c03fabf/README.md). The displayed laboratory results belong to AMI-108, not the portfolio runtime.

## 2026-11-29 — Adventure Files showcase refresh

### Changed

- Update the bilingual Adventure Files description and details with Google sign-in and scoped engineering laboratory experience. Keep the existing project card, chart snapshot, image, links and visual references.
- Extend the existing technology catalog with verified OAuth/OIDC, API testing, BDD, browser automation, passive security assessment and Jira/Kanban experience. Clarify Java test automation and SQL experiments without claiming Java backend or production optimization experience.
- Update portfolio content regression expectations. No dependency, workflow, deployment configuration or other project content changes.

Source for the showcased project's evidence: [Adventure Files quality engineering](https://github.com/AlexandroLeao/rpg-character-creator/blob/1c14a6df5c52806c721b61db940c862d90e8cd32/docs/quality-engineering.md). The portfolio does not import its tooling or test results as portfolio CI results.

## 2026-11-23 — Documentation standards and direct-commit workflow

### Documentation

- Standardize the README, documentation navigation, portfolio-specific roadmap, contribution guidance, architecture/quality descriptions and CI/CD decision record.
- Separate historical evidence from current operational instructions and remove cross-repository planning from portfolio documentation.
- Clarify documentation-only review and validation without modifying application code or CI workflows.
- Record the 2026-11-23 `main` ruleset: deletion protection, linear history and force-push blocking remain active, while PR and mandatory status-check requirements are disabled. Document scoped direct commits and validation expectations.

This is a **documentation-only repository update**, not a new version tag, product feature, independent application test, production verification or new quality audit.

## 2026-11-12 — Post-release portfolio updates

### Added

- Optional multi-stage Docker build with a non-root Nginx static runtime and HTTP smoke check, independent of Vercel hosting ([PR #116](https://github.com/AlexandroLeao/developer-portfolio/pull/116)).
- OpenAPI and Nginx technology entries in the bilingual catalog; updated catalog evidence descriptions and regression coverage ([PR #118](https://github.com/AlexandroLeao/developer-portfolio/pull/118)).

### Changed

- Refresh selected **portfolio project descriptions and stack-chart associations**, including the featured Adventure Files project, as application content. The showcased project's own delivery process is outside the scope of this changelog.
- Correct bilingual QA wording after a regression test identified an omitted phrase; the corrected PR passed before merge ([PR #118](https://github.com/AlexandroLeao/developer-portfolio/pull/118)).
- Update Portuguese and English résumé PDF assets ([PR #122](https://github.com/AlexandroLeao/developer-portfolio/pull/122)).
- Complete portfolio documentation closeout ([PR #120](https://github.com/AlexandroLeao/developer-portfolio/pull/120)).

### Verification

- The corrected R7 PR head passed CI with **74 Vitest tests across 14 files**, **21 Chromium Playwright scenarios** (10 functional and 11 axe-core), Lighthouse checks and Docker smoke. These are **dated 2026-11-12 results**, not guaranteed current totals. Sources: [CI](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/43242952577), [Playwright](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/43242952037), [Lighthouse](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/43242952404), [Docker](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/43242952375).
- No independent, later production-site visual audit or new numerical Lighthouse baseline is claimed here.

## 2026-11-11 — Automated quality and verification

### Added

- Ten Chromium functional browser scenarios covering language/theme changes, dialogs, résumé downloads, mobile navigation, keyboard focus, reduced motion, links and horizontal overflow ([PR #100](https://github.com/AlexandroLeao/developer-portfolio/pull/100), [PR #106](https://github.com/AlexandroLeao/developer-portfolio/pull/106)).
- Eleven automated axe-core accessibility checks on representative interface states ([PR #108](https://github.com/AlexandroLeao/developer-portfolio/pull/108)).
- Lighthouse CI on the local production build, collecting three runs per device profile and retaining reports for seven days ([PR #110](https://github.com/AlexandroLeao/developer-portfolio/pull/110)).
- Historical Lighthouse evidence archive, including inspected mobile/desktop medians and provenance ([evidence record](docs/evidence/lighthouse-ci-2026-11-11.md)).

### Changed

- Correct accessible-name mismatches without redesigning the interface.
- Expand the technology catalog with evidence labels for implemented, studied, studying and planned tools ([PR #103](https://github.com/AlexandroLeao/developer-portfolio/pull/103)).
- Configure the Vitest `vmThreads` pool; environment-specific timings are in [Performance and Quality](docs/performance-and-quality.md).

### Documentation

- Clarify historical PageSpeed results, limitations of automated accessibility checks and the difference between local Lighthouse audits and public-site performance.

## 2026-11-09 — Interface and performance refinements

### Added

- Optimized full-frame Hero mascot animation with an interactive reaction pose.
- Responsive project/detail interactions, horizontal selection tracks and related-project navigation.
- Language-specific PDF résumé downloads and curated certification presentation.
- Reduced-motion-aware section reveals and responsive WebP asset variants.

### Changed

- Improve mobile viewport containment, certification card consistency, and locally hosted fonts/icons.
- Expand application and component regression tests.

### Evidence boundary

The owner reported 100/100 in four PageSpeed Insights categories on 2026-11-09, but the original report URL and device profile are not archived. This remains a **historical owner-reported observation**, not an independent or current measurement. See [Performance and Quality](docs/performance-and-quality.md).

## [1.0.0] — First stable release

- Publish the bilingual responsive React/TypeScript portfolio with project, experience, technology, education, certification and contact sections.
- Deploy to Vercel Production and connect `alexandroleao.com.br`.
- Establish GitHub issue tracking, Pull Request review, automated CI and Preview/Production deployment.

**Official release:** [v1.0.0](https://github.com/AlexandroLeao/developer-portfolio/releases/tag/v1.0.0).
