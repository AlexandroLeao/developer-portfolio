# Storybook — DP-03 development candidate

This isolated candidate is tracked in [Issue #130](https://github.com/AlexandroLeao/developer-portfolio/issues/130), following the accepted [design system](design-system.md) and [Figma representation](figma-design-system.md). It imports the real React components, CSS and assets. No production runtime or Figma edits are intended.

## Proposed dependency and configuration

Storybook 10.6.10 (React/Vite and Docs) is the initial pinned candidate, subject to published peer-contract and actual npm resolution checks in the Node 24 preflight. Storybook 10.3 introduced Vite 8 support; the newer 11 major requires a separate compatibility assessment. See [framework documentation](https://storybook.js.org/docs/get-started/frameworks/react-vite) and [10.3 release](https://storybook.js.org/releases/10.3).

`.storybook/` uses production Tailwind CSS and static assets with a separate Vite configuration, avoiding the application's jsdom settings. The preview sets theme and locale on the actual iframe document and saves/restores browser state. Stories import production components and use actual public portfolio fixtures; no external contact actions are automated. `tsconfig.storybook.json` separately checks story types. The expected static output is `storybook-static/`, not the application's `dist/`.

## Candidate story matrix

| Component | Candidate stories |
| --- | --- |
| Header | Navigation, mobile; real localized menu and theme behavior in a minimal section harness |
| ProjectCard | AMI-108 and Adventure Files |
| ProjectDetailsDialog | Compact desktop and mobile, real native dialog and scroll behavior |
| ContactModal | Closed and open, stateful opener for focus restoration |
| HeroMascot | Interactive with existing image frames |
| ProjectStackChart | AMI-108 and Adventure Files |
| ExperienceCard | First and volunteer experience, real callback |
| ExperienceTimeline | Desktop and mobile selection |
| CertificationCard | Synthetic no/direct/manual verification; no actual credential codes |
| TechnologyIcon | Concept, local font and brand vector |
| ContactIcon | Mail, message, GitHub and LinkedIn |
| ScrollProgress | Scrollable fixture |
| Footer | Wide and mobile |

The candidate defines 28 stories for all 13 exported components in the DP-01 inventory. Locale and theme toolbar controls and the mobile/compact/desktop viewports are configured. The separate nine-test browser suite exercises the mobile menu, both project dialogs, contact focus/scroll, mascot, experience selection, synthetic certification, scroll progress and every indexed story. These are candidate implementations, not recorded passing tests. App-owned compositions (hero and technology catalog) remain separate from exported-component coverage; no duplicate production code is introduced.

## Acceptance boundary

The temporary read-only CI preflight is intended to resolve exact dependencies and build/test the initial stories. Before accepting DP-03, commit the real npm-generated lockfile, add reproducible scripts and permanent scoped CI, verify the complete component inventory, representative states and privacy, run the application and Storybook gates, and record actual evidence. Do not publish Storybook, alter Vercel/Docker, or treat static build success as full accessibility compliance. No new paid service is required or authorized.

Rollback: discard the isolated candidate before integration or revert a future accepted Storybook-only change through review. Do not rerun the Figma plugin.
