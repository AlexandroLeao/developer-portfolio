# Developer Portfolio — Documentation

This index is the entry point for the **engineering documentation of this repository only**: `AlexandroLeao/developer-portfolio`.

The root [README](../README.md) introduces the product and local setup. The documents below describe the implementation, engineering decisions, quality methods, and historical evidence. Links to other software projects are **portfolio content references**; they do not expand the scope of this documentation set.

## Documentation Map

| Document | Purpose | Source of truth |
| --- | --- | --- |
| [Root README](../README.md) | Product overview, stack, installation and entry points | Current source/configuration |
| [Design system](design-system.md) | DP-01 tokens, components, interaction and visual references | CSS, React source and SHA-linked captures |
| [Figma design system](figma-design-system.md) | Accepted DP-02 Figma representation, React traceability and historical tooling | Figma audit, plugin sources and application baseline |
| [Component inventory](design-system-components.md) | Component responsibilities, states and tests | React source and tests |
| [Storybook workshop](storybook.md) | Component examples, Docs, local commands and maintenance | Storybook configuration and indexed stories |
| [DP-03 validation evidence](evidence/dp-03/README.md) | Browser execution, dependency audit, bundle comparison and captures | CI logs and inspected local builds |
| [DP-02 acceptance evidence](evidence/dp-02/native-execution.md) | Native execution, static visual review and acceptance limits | Dated diagnostic, receipt and review records |
| [Architecture](architecture.md) | Component boundaries, state, data flow, delivery architecture | `src/`, `package.json`, workflows |
| [Visitor use cases](use-cases.md) | Supported visitor interactions and constraints | App/components and browser tests |
| [Engineering case study](engineering-case-study.md) | Decisions, verified outcomes and evidence limits | Integrated milestone records |
| [Engineering competencies](engineering-competencies.md) | Demonstrated activities, evidence and verification scope | Source and dated validation |
| [Maintenance runbook](maintenance-runbook.md) | Local gates, operations and rollback | Manifest, workflows and ruleset |
| [Storybook dependency maintenance #133](evidence/maintenance-133/README.md) | Migration, audit checkpoints and compatibility evidence | Lockfile and CI runs |
| [Visual reliability maintenance #143](evidence/maintenance-143/README.md) | Reproduced intermittency, bounded experiments and inconclusive disposition | CI logs and preserved snapshot inventory |
| [DP-08 reconciliation](evidence/dp-08/README.md) | Milestone ledger and documentary acceptance | GitHub and repository evidence |
| [DP-07 performance](evidence/dp-07/README.md) | Lab baseline, field availability, runtime diagnostics and regression budgets | Integrated milestone and measured build evidence |
| [DP-06 advanced accessibility](evidence/dp-06/README.md) | Review, contrast samples, keyboard findings and WCAG coverage | Integrated milestone and review evidence |
| [DP-05 visual regression](evidence/dp-05/README.md) | Snapshot provenance, comparison policy and maintenance | Versioned PNGs, manifest and visual CI |
| [DP-04 browser matrix](evidence/dp-04/README.md) | Compatibility coverage, execution evidence and CI policy | Playwright and workflow reports |
| [Performance and quality](performance-and-quality.md) | Test strategy, audit interpretation, dated baseline links | Test code, CI configuration, archived reports |
| [Engineering roadmap](engineering-roadmap.md) | Completed roadmap and subsequent **portfolio-only** maintenance | Source, commit history and historical PRs |
| [Architecture decisions](decisions/0001-client-side-architecture.md) | Decision rationale, constraints and consequences | Current code and historical decision context |
| [Changelog](../CHANGELOG.md) | Dated changes to Developer Portfolio | Releases, commits and historical PRs |
| [Contributing](../CONTRIBUTING.md) | Contribution, integration, local tooling and validation | Current branch ruleset and workflow files |
| [Lighthouse CI evidence — 2026-11-11](evidence/lighthouse-ci-2026-11-11.md) | Immutable historical summary with source and measurement boundaries | Inspected historical CI reports |

## Architecture Decisions

- [ADR 0001 — Client-side React architecture](decisions/0001-client-side-architecture.md)
- [ADR 0002 — Issue-driven workflow and CI/CD](decisions/0002-ci-cd-workflow.md)
- [ADR 0003 — Local fonts and optimized assets](decisions/0003-local-assets-performance.md)
- [ADR 0004 — Accessible motion and mobile navigation](decisions/0004-accessible-motion-mobile-navigation.md)

## Diagrams

- [Component diagram (SVG)](diagrams/components.svg) · [PlantUML source](diagrams/components.puml)
- [Use-case diagram (SVG)](diagrams/use-cases.svg) · [PlantUML source](diagrams/use-cases.puml)

The diagrams show **selected core relationships**; the component table and use-case catalog provide greater detail. When changing a PlantUML model, regenerate and review the matching SVG in the **same change**.

## Documentation Conventions

1. **Scope:** state facts about Developer Portfolio. A showcased project may be named to explain the portfolio UI, but its own roadmap, test totals, operations, and milestones belong in its separate repository.
2. **Accuracy:** verify commands, runtime requirements, dependencies, workflows, and file paths against the code before editing documentation.
3. **Evidence:** date numerical claims and identify the environment, source report, and limitations. Do not present older test counts or Lighthouse results as current measurements.
4. **Information architecture:** the root README stays concise; put setup and contribution rules in the contributing guide, design decisions in ADRs, audit methodology in the quality guide, and dated raw-report provenance in `evidence/`.
5. **Formatting:** use descriptive Markdown headings, clear tables, fenced code with language tags, relative links for internal files, and consistent terminology. Preserve historical ADR/evidence records rather than silently changing the past.
6. **Review:** documentation-only changes require link/path checks and technical review. Record any skipped application tests accurately; do not claim tests were executed.

## Maintenance Checklist

- Does the change describe **this** repository and the correct implementation state?
- Do all referenced local paths and relative Markdown links resolve?
- Are observed results distinguished from plans, historical observations and unverified claims?
- Are the README, index, architecture, roadmap and changelog consistent without unnecessary duplication?
- If a diagram source changed, was its rendered artifact updated?
- Were code, workflow and deployment changes excluded from a documentation-only scope?

See [Contributing](../CONTRIBUTING.md) for documentation branches, scoped direct commits, dated `main` ruleset evidence and validation requirements.
