# Developer Portfolio — Engineering Roadmap

**Scope:** `AlexandroLeao/developer-portfolio` only  
**Historical inventory baseline:** `a18645e` (2026-12-02); later integration checkpoints are identified below.

**Status:** Initial stable release and historical quality milestones recorded. All eight DP-01–DP-08 milestones were accepted and integrated by 2026-12-04. Scoped roadmap complete; maintenance remains open.

This roadmap tracks **work on the portfolio application and its supporting tooling**. Descriptions of other applications showcased in portfolio cards are content references, **not tasks or milestones for those repositories**.

## Engineering Principles

- Preserve the existing bilingual interface, visual identity, accessibility behavior, and Vercel deployment unless an approved requirement changes them.
- Prefer changes with evidence-based value; do not introduce infrastructure, dependencies, or recurring cost solely for résumé keywords.
- Distinguish **implemented**, **studied**, **studying**, and **planned** technology experience.
- Define scope and acceptance criteria before editing. Docs-only work may use direct commits or a separate branch without opening an Issue or PR, subject to review and the active `main` ruleset.
- Keep dated measurements and historical test counts in the [quality guide](performance-and-quality.md); do not report them as live metrics.

## Completed Portfolio Milestones

| ID | Scope | State | Evidence |
| --- | --- | --- | --- |
| Foundation | React/TypeScript/Vite frontend, bilingual content, responsive UI, themes, static deployment | Complete | [Release v1.0.0](https://github.com/AlexandroLeao/developer-portfolio/releases/tag/v1.0.0) |
| P1 | Technology catalog accuracy, content provenance, interaction and manual quality review | Complete | [PR #103](https://github.com/AlexandroLeao/developer-portfolio/pull/103), [Quality guide](performance-and-quality.md) |
| P2 | Functional Chromium browser regression suite | Complete | [PR #100](https://github.com/AlexandroLeao/developer-portfolio/pull/100), [PR #106](https://github.com/AlexandroLeao/developer-portfolio/pull/106) |
| P3 | Development-only axe-core accessibility regression checks | Complete | [PR #108](https://github.com/AlexandroLeao/developer-portfolio/pull/108) |
| P4 | Independent Lighthouse CI jobs, mobile/desktop audit profiles and retained artifacts | Complete | [PR #110](https://github.com/AlexandroLeao/developer-portfolio/pull/110), [archived evidence](evidence/lighthouse-ci-2026-11-11.md) |
| P6 | Optional local Docker/Nginx static image and smoke verification | Complete | [PR #116](https://github.com/AlexandroLeao/developer-portfolio/pull/116) |
| R7 | Consolidated **portfolio content/catalog** update and related regression checks | Complete | [PR #118](https://github.com/AlexandroLeao/developer-portfolio/pull/118) |
| Documentation closeout | Reconcile completed portfolio implementation and documented evidence | Complete | [PR #120](https://github.com/AlexandroLeao/developer-portfolio/pull/120) |

The R7 milestone concerns **content displayed by Developer Portfolio**. It does not extend this repository's roadmap to the implementation, hosting, tests, or maintenance of showcased applications.

## Known Evidence Gaps and Optional Improvements

| Item | State | Decision boundary |
| --- | --- | --- |
| Original 2026-11-09 PageSpeed Insights export / device profile | Not archived | The original 100/100 result is owner-reported. Do not claim independent reproduction; archive the original only if later available |
| Direct production-site visual/accessibility audit for the cited historical PRs | Not independently documented | Deployment success is not proof of a complete live-site audit |
| P5: Firefox/WebKit regression coverage | Historical gap, addressed by DP-04 | [Automated engine matrix](evidence/dp-04/README.md). Real Safari and physical-device coverage remain separate. |
| P5: Visual snapshot regression | Historical gap, addressed by DP-05 | [Canonical baseline suite](evidence/dp-05/README.md). Reliability follow-up remains open in #143. |
| Future frameworks, cloud experiments or paid services | Not approved | Scope and zero-new-cost safeguards require a separate decision |

An unchecked item here denotes a **documentation/evidence limitation or candidate**, not an automatically authorized development task.

## Developer Portfolio Design and Quality Roadmap

Use a dedicated Issue, branch and PR for each DP stage. Obtain independent technical review and maintainer acceptance before integration or beginning the next stage. Preserve the static deployment and target zero additional spend.

| ID | Scope | State and prerequisite |
| --- | --- | --- |
| DP-01 | Design system inventory, tokens, components and reference captures | Complete via squash merge `a18645e`. [PR #127](https://github.com/AlexandroLeao/developer-portfolio/pull/127), [acceptance](https://github.com/AlexandroLeao/developer-portfolio/pull/127#issuecomment-7360184936), [closed Issue #126](https://github.com/AlexandroLeao/developer-portfolio/issues/126) and [evidence](evidence/dp-01/README.md) |
| DP-02 | Figma foundations and representative component variants | Complete via squash merge [`47e7603`](https://github.com/AlexandroLeao/developer-portfolio/commit/47e7603a8728fe7417c7d5424799ca874818c096). [PR #129](https://github.com/AlexandroLeao/developer-portfolio/pull/129), [technical acceptance](https://github.com/AlexandroLeao/developer-portfolio/pull/129#issuecomment-7392098306), [closed Issue #128](https://github.com/AlexandroLeao/developer-portfolio/issues/128) and [Figma evidence](evidence/dp-02/native-execution.md). |
| DP-03 | Storybook stories for existing UI and interaction states | Complete via [PR #132](https://github.com/AlexandroLeao/developer-portfolio/pull/132), squash [`5f69636`](https://github.com/AlexandroLeao/developer-portfolio/commit/5f696368572e9f6d8f07a408c8ddcce86eb3b1c4); [evidence](evidence/dp-03/README.md). Historical dev-only risk tracked in [#133](https://github.com/AlexandroLeao/developer-portfolio/issues/133). |
| DP-04 | Playwright cross-browser coverage | Complete via [PR #136](https://github.com/AlexandroLeao/developer-portfolio/pull/136), squash [`1fcf351`](https://github.com/AlexandroLeao/developer-portfolio/commit/1fcf351394c0773068919223863d405953c05067). [Technical review](https://github.com/AlexandroLeao/developer-portfolio/pull/136#issuecomment-7414375067), [closed Issue #134](https://github.com/AlexandroLeao/developer-portfolio/issues/134) and [evidence](evidence/dp-04/README.md). |
| DP-05 | Automated visual regression | Complete via [PR #139](https://github.com/AlexandroLeao/developer-portfolio/pull/139), squash [`7adb157`](https://github.com/AlexandroLeao/developer-portfolio/commit/7adb1572601f7ccf60ca272c85805817b5f021a4); [maintainer acceptance](https://github.com/AlexandroLeao/developer-portfolio/pull/139#issuecomment-7415556065), [evidence](evidence/dp-05/README.md). One-time author-review exception only. |
| DP-06 | Advanced accessibility | Complete via [PR #142](https://github.com/AlexandroLeao/developer-portfolio/pull/142), squash [`46ee827`](https://github.com/AlexandroLeao/developer-portfolio/commit/46ee82730455b9837f438a96a24d6164ac77f9fb); [maintainer acceptance](https://github.com/AlexandroLeao/developer-portfolio/pull/142#issuecomment-7421199005), [evidence](evidence/dp-06/README.md). Scoped evaluation, not WCAG conformance. Visual reliability tracked in #143. |
| DP-07 | Core Web Vitals and performance budgets | Complete via [PR #146](https://github.com/AlexandroLeao/developer-portfolio/pull/146), squash [`bcf6235`](https://github.com/AlexandroLeao/developer-portfolio/commit/bcf62359cee2d807b416b4bd2351daaed5ee3959); [acceptance](https://github.com/AlexandroLeao/developer-portfolio/pull/146#issuecomment-7422076438), [evidence](evidence/dp-07/README.md). Lab and budget scope; field CWV not verified. |
| DP-08 | Competency consolidation | Complete via [PR #149](https://github.com/AlexandroLeao/developer-portfolio/pull/149), squash [`608585c`](https://github.com/AlexandroLeao/developer-portfolio/commit/608585c1757dd53138a652be7b5da65355a2e064); [acceptance](https://github.com/AlexandroLeao/developer-portfolio/pull/149#issuecomment-7423018921), [evidence](evidence/dp-08/README.md), [competency matrix](engineering-competencies.md), [case study](engineering-case-study.md) and [maintenance handover](maintenance-runbook.md). |

The historical P5 entries above record earlier evidence gaps. DP-04 closes cross-browser coverage and DP-05 closes the scoped automated visual-regression milestone. [Issue #124](https://github.com/AlexandroLeao/developer-portfolio/issues/124) remains a separate portfolio content verification item.

## Maintenance after roadmap completion

Verify the disposition of the time-bound [dependency risk review #133](https://github.com/AlexandroLeao/developer-portfolio/issues/133) by 2027-01-03 and the [visual reliability investigation #143](https://github.com/AlexandroLeao/developer-portfolio/issues/143) in separate branches/PRs. Keep [showcase content #124](https://github.com/AlexandroLeao/developer-portfolio/issues/124) distinct. See the [maintenance runbook](maintenance-runbook.md). Completion of this scoped roadmap does not close those issues or constitute a new versioned release. The [Storybook 11 migration record](evidence/maintenance-133/README.md) documents removal of the affected development dependency chain; issue closure requires verified integration. The [bounded visual investigation](evidence/maintenance-143/README.md) is integrated via PR #152; its result is inconclusive and #143 remains open.

Before implementing new features, agree on a **portfolio-specific** objective, record acceptance criteria in change notes (or an optional Issue), and evaluate performance, accessibility, hosting and cost. For application changes, an isolated branch and independent validation remain recommended regardless of the platform's dated ruleset settings; verify the active rules before integration. Résumé and external professional-profile updates require verified source material and separate approval.

## Traceability and Ownership

- [GitHub Issues](https://github.com/AlexandroLeao/developer-portfolio/issues) and [Pull Requests](https://github.com/AlexandroLeao/developer-portfolio/pulls) preserve historical reviews when used; neither is mandatory to **prepare** new documentation.
- [Changelog](../CHANGELOG.md) records user-visible and engineering changes.
- [Architecture decisions](decisions/0001-client-side-architecture.md) explain technical trade-offs.
- [Performance and Quality](performance-and-quality.md) records validation method, provenance and known limits.

This file is **not** a cross-repository program plan. Each showcased project maintains its own scope and engineering documentation.
