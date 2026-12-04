# Storybook

The workshop renders the 13 exported portfolio components with React/Vite and the application's CSS, tokens, fonts and images. React and CSS define production behavior. The [Figma design system](figma-design-system.md) documents visual specifications and prototype states. [Issue #130](https://github.com/AlexandroLeao/developer-portfolio/issues/130) tracks DP-03 and [PR #132](https://github.com/AlexandroLeao/developer-portfolio/pull/132) was squash-merged on 2026-12-04. See the [integration checkpoint](evidence/dp-03/README.md#integration-checkpoint--2026-12-04).

## Run the workshop

Use Node.js 24 and npm from the repository root.

```bash
npm ci --strict-peer-deps
npm run storybook
```

The development manager runs on port 6006. Select a component in **Portfolio**, then open its Docs or a Canvas example. The toolbar defaults to Light and PT-BR. It offers Dark and EN, plus Mobile (375×812), Compact (1024×768) and Desktop (1440×900). A story can fix the viewport for a specific layout. Storybook toolbar settings carry between Canvas examples. Preferences set with the Header itself are local to that example.

| Command | Purpose |
| --- | --- |
| `npm run typecheck:storybook` | Check the workshop config, stories and browser test types. |
| `npm run build-storybook` | Build the static workshop in `storybook-static/`. |
| `npm run preview:storybook` | Serve the built workshop on `127.0.0.1:6007`. |
| `npx playwright install --only-shell chromium` | Install the Chromium binary used by the browser tests. |
| `npm run test:storybook` | Start and stop the preview automatically, then exercise the built workshop. |

Build before running the browser suite and stop any manual preview on port 6007 first. For startup diagnostics, run `DEBUG=pw:webserver npm run test:storybook`. The runner starts the preview from the repository root and checks `/iframe.html` for readiness. To check the server directly, request `/index.html`, `/iframe.html` and `/index.json` on port 6007.

## Stories and fixtures

| Component | Indexed examples | What to inspect |
| --- | --- | --- |
| Header | Navigation, Mobile | In-page anchors, scroll state, menu disclosure and local preferences. |
| HeroMascot | Interactive | Responsive image frames, reduced motion and timed activation. |
| ProjectCard | Ami 108, Adventure Files | Responsive artwork, repository and demo URLs, chart and details trigger. Both current projects have demos. |
| ProjectDetailsDialog | Ami 108, Adventure Files | Native dialog, compact height, mobile scrolling, sticky close and focus return. |
| ProjectStackChart | Ami 108, Adventure Files | Legend and manually curated file/tool associations that can overlap. |
| ExperienceCard | First Experience, Volunteer Experience | Public experience fixtures and the related-project callback. |
| ExperienceTimeline | Timeline, Mobile | Milestone selection and responsive navigation. |
| CertificationCard | No Verification, Direct Verification, Manual Verification | Synthetic credential data, dialog and copy feedback. |
| ContactModal | Closed, Open | Focus trap, Escape and scroll lock. Open the closed example with its button to check focus restoration. |
| ContactIcon | Mail, Message, Github, Linkedin | Icon choice and size controls. The surrounding element provides the accessible name. |
| TechnologyIcon | Concept, Brand Vector, Local Font | Lucide, local SVG and the subset Devicon font. |
| ScrollProgress | Scrollable | Reading progress from 0 to 100. |
| Footer | Footer Links, Mobile | Existing public links and responsive layout. |

Add colocated examples in `stories/<Component>.stories.tsx` using typed CSF `Meta` and `StoryObj`. Import the existing component, select a representative fixture, and document its contract or state in Docs. Wire real callbacks with `fn()` and prefer observable interactions. The browser suite compares exact index IDs, so update its matrix when adding or renaming an example. Keep the already-open ContactModal example in Canvas so its focus trap does not activate while reading Docs. Use synthetic certificates and avoid opening external contact, demo or verification destinations during tests.

The hero, catalog, project carousel and certification filters are compositions owned by `App.tsx`. The [application browser suite](../e2e/) exercises the integrated flow. The workshop shows the exported components inside small fixtures.

## Build, isolation and maintenance

The three Storybook packages are pinned to 11.0.2 as development dependencies. `@storybook/react-vite` supports the installed Vite 8, React 19 and TypeScript 6. Review published peer contracts and advisories when updating the packages together, then reinstall from the lockfile and run both browser suites. [Storybook React/Vite](https://storybook.js.org/docs/get-started/frameworks/react-vite)

Both server docgen and legacy React docgen are disabled. The [maintenance record](evidence/maintenance-133/README.md) documents the version migration and its validation limits.

The Storybook Vite configuration uses Tailwind without the application's Vitest settings. The preview imports the production stylesheet and adds `stories/` to its Tailwind sources. The production entry scans application sources and `index.html`. The preview hook sets and restores root theme and language, portfolio preferences, scroll position and body overflow between examples. The modal and other production components own their focus and event cleanup.

The workshop serves public fonts and images with their existing URLs. Both résumé PDFs and the application's social preview stay in the application build. The workshop uses synthetic certification fixtures and disables Storybook telemetry. The production build, Vercel and Docker continue to serve `dist/`.

[Storybook CI](../.github/workflows/storybook.yml) runs on pull requests to `main` with read-only repository contents, Node 24, strict `npm ci`, type checking, static build and Chromium. Successful runs retain the static ZIP for seven days. Failed browser runs retain scoped diagnostics for seven days. The separate application checks cover the production build, browser suite, Docker, Lighthouse and Vercel. See the [DP-03 evidence](evidence/dp-03/README.md) for observed results.

Before integration, roll back a specific change with a normal revert on the draft branch. After integration, revert the affected squash through a reviewed pull request, keeping manifests, lockfile, configuration, test selectors and documentation consistent. Reverting the Storybook 11 migration reintroduces the previous dependency graph and requires reassessment of #133. Generated files are ignored and can be regenerated from the checked-out revision.

## Future public presentation

The integrated workshop remains available locally and via CI artifacts; public deployment has not been authorized. After separate publication approval, a separately hosted static workshop can receive a short link in the Design System section of the README. Host it at an origin root so paths such as `/fonts/` and `/images/` resolve. Default GitHub project Pages paths would require an asset-base review and a browser check before use. A separate free static project at its own origin avoids changing the portfolio's domain or deployment. Prefer CI-generated builds and review the public assets before enabling publication. No additional paid service was contracted for the integrated workshop.

A separate Vercel static project supplies its own `vercel.app` origin, so the current root-relative asset paths work as built. Hobby coverage depends on personal, non-commercial use and its current deployment, bandwidth and build quotas. GitHub Pages can publish the same CI-built artifact for an eligible repository. The default project URL includes a repository path, so root-relative assets require a tested base-path change or a root-origin Pages site. Pages has published site-size, bandwidth and build limits. Compare the current quotas before choosing a host. [Vercel Hobby](https://vercel.com/docs/plans/hobby) · [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

For either host, publish only artifacts generated by a successful workflow from an approved SHA. Retain the previous successful artifact or deployment for rollback. Review public contact data, image rights and bundled font licenses before making the artifact public. Link to the verified URL from the README once it exists. The [DP-03 hardening record](evidence/dp-03/README.md#dependency-hardening--2026-12-04) preserves the historical DP-03 dependency review; current maintenance is tracked in [#133](https://github.com/AlexandroLeao/developer-portfolio/issues/133).
