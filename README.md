# Developer Portfolio

A bilingual, responsive developer portfolio built with **React, TypeScript, Vite and Tailwind CSS**. It presents projects, professional experience, technical skills, education and certifications as a static client-side application, without a dedicated backend or database.

[Live site](https://alexandroleao.com.br/) · [Stable release v1.0.0](https://github.com/AlexandroLeao/developer-portfolio/releases/tag/v1.0.0) · [Documentation](docs/README.md)

![Developer Portfolio desktop hero in Portuguese and light theme](docs/evidence/dp-01/home-1440-light-pt.png)

*Application reference capture (DP-01); see the [capture matrix and provenance](docs/evidence/dp-01/README.md) for mobile, dark theme and interaction states.*

## Features

- Portuguese and English content, with language-specific PDF résumés.
- Light and dark themes, responsive navigation and keyboard-accessible interactions.
- Project cards with source/demo links, technical details and illustrative stack charts.
- Technology catalog with evidence labels distinguishing implementation, completed study, ongoing study and plans.
- Professional experience timeline, education, curated certifications and the full qualification catalog.
- Contact dialog, professional links, optimized local assets and reduced-motion-aware animations.

The catalog describes experience and learning, not a claim of production use for every technology. Project charts show manually maintained technology/source-file associations, not measured language percentages. See [quality and evidence](docs/performance-and-quality.md).

## Technology Stack

| Concern | Technology |
| --- | --- |
| Application | React 19, TypeScript, Tailwind CSS v4 |
| Build tooling | Vite 8, Node.js 24, npm |
| Assets | Responsive WebP, self-hosted fonts, Lucide and local/inline icons |
| Unit/component tests | Vitest, React Testing Library, jsdom |
| Browser/accessibility checks | Playwright (Chromium, Firefox, WebKit), axe-core |
| Code quality | ESLint, TypeScript compiler |
| Design and component tooling | Figma and Storybook (separate from the application runtime) |
| CI and hosting | GitHub Actions, Vercel |
| Optional local container | Docker, non-root Nginx |

See [package.json](package.json) and [architecture](docs/architecture.md) for implementation details.

## Design System

The interface is documented through its actual React components and CSS tokens, with a corresponding editable Figma design system for representative desktop/mobile layouts, themes, locales and interaction flows.

- [Design system and tokens](docs/design-system.md) · [Component inventory](docs/design-system-components.md)
- [Figma design system and React mapping](docs/figma-design-system.md) — includes the private design file link (authorized access required).
- [Storybook workshop](docs/storybook.md) — run the React components in isolation and inspect their documented states.
- [Reference captures](docs/evidence/dp-01/README.md) · [Native Figma execution and acceptance evidence](docs/evidence/dp-02/native-execution.md)

React and CSS define production behavior. Figma represents the design and prototype states. Storybook renders the actual components in a separate development build.

## Getting Started

Prerequisites: Node.js **24** (CI baseline), npm and Git.

```bash
git clone https://github.com/AlexandroLeao/developer-portfolio.git
cd developer-portfolio
npm ci --strict-peer-deps
npm run dev
```

Open the local URL printed by Vite.

### Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run lint` | ESLint |
| `npm run test` | Vitest once |
| `npm run test:watch` | Vitest in watch mode |
| `npm run test:e2e` | Cross-browser and axe-core checks |
| `npm run test:visual` | Production visual snapshots (canonical Linux environment; build first) |
| `npm run build` | Type-check and build into `dist/` |
| `npm run test:performance` | Enforce the seven byte budgets after the production build |
| `npm run preview` | Preview the production build |
| `npx playwright test --list` | List browser tests |

Install the required browsers before local tests. Run `npm run test:e2e -- --project=chromium` for the single-engine fast path. For optional Docker/Nginx usage and validation by change type, see [Contributing](CONTRIBUTING.md).

## Repository Layout

| Path | Purpose |
| --- | --- |
| `src/` | Application, components, typed content, styles and unit tests |
| `public/` | Static assets and résumés |
| `e2e/` | Browser and accessibility regression tests |
| `.storybook/`, `stories/`, `storybook-tests/` | Isolated component workshop and browser checks |
| `visual-tests/` | Canonical visual comparisons, integrity checks and negative proofs |
| `docs/` | Architecture, design system, decisions, roadmap and evidence |
| `scripts/performance/` | Build budgets and numerical Lighthouse summaries |
| `docker/`, `Dockerfile` | Optional local static container |
| `.github/` | Workflows and issue templates |

## Quality & Delivery

The repository uses six independent GitHub Actions workflows for pull requests to `main`: [CI](.github/workflows/ci.yml), [Playwright](.github/workflows/playwright.yml), [Lighthouse](.github/workflows/lighthouse.yml), [Docker](.github/workflows/docker.yml), [Storybook](.github/workflows/storybook.yml) and [Visual Regression](.github/workflows/visual-regression.yml). Vercel provides separate preview and production deployment checks.

Lighthouse results are laboratory measurements; automated accessibility checks do not certify WCAG conformance. See [Performance and Quality](docs/performance-and-quality.md) for methodology and dated results, and [Contributing](CONTRIBUTING.md) for workflow triggers and integration rules.

## Documentation

- [Engineering case study](docs/engineering-case-study.md), [competency matrix](docs/engineering-competencies.md) and [maintenance runbook](docs/maintenance-runbook.md).
- [Documentation index](docs/README.md) — complete navigation.
- [Architecture](docs/architecture.md) and [visitor use cases](docs/use-cases.md).
- [Architecture decisions](docs/README.md#architecture-decisions) and [engineering roadmap](docs/engineering-roadmap.md).
- [Contributing](CONTRIBUTING.md) and [changelog](CHANGELOG.md).

The documentation and roadmap cover this portfolio repository only; showcased applications have their own engineering records. The DP-01–DP-08 roadmap is complete. Subsequent maintenance and evidence limitations are tracked in the [maintenance runbook](docs/maintenance-runbook.md) and changelog; integrated PRs do not constitute new release tags.

## Author and License

**Alexandro Milhomes Leão** — [GitHub](https://github.com/AlexandroLeao) · [LinkedIn](https://www.linkedin.com/in/alexandroleao/)

**License:** No open-source license has been selected. Do not assume permission to reuse the source code or assets.
