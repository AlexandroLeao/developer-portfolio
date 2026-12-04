# Storybook — DP-03 development candidate

This isolated candidate is tracked in [Issue #130](https://github.com/AlexandroLeao/developer-portfolio/issues/130), following the accepted [design system](design-system.md) and [Figma representation](figma-design-system.md). It imports the real React components, CSS and assets. No production runtime or Figma edits are intended.

## Dependency and configuration

Storybook 10.6.10 (React/Vite and Docs) is pinned in the candidate. The [Node 24 preflight](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47240370635) verified the published peer contracts, strict npm resolution, npm ci, lint, type checking and both builds. The generated lockfile was recovered from the public DP03_LOCK log lines (459 package entries, all 299 original entries retained at their prior versions) and committed. Browser playback remains unverified: the original run stopped at webServer readiness. Storybook 10.3 introduced Vite 8 support; the newer 11 major requires a separate compatibility assessment. See [framework documentation](https://storybook.js.org/docs/get-started/frameworks/react-vite) and [10.3 release](https://storybook.js.org/releases/10.3).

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

## Commands

Use Node 24 and `npm ci` from the repository root.

- `npm run storybook`: local workshop on port 6006.
- `npm run typecheck:storybook`: isolated TypeScript validation.
- `npm run build-storybook`: static output in `storybook-static/`.
- `npm run preview:storybook`: serve that output on loopback port 6007.
- `npm run test:storybook`: isolated browser suite against the built workshop (install Chromium first, then build).

## Acceptance boundary

The candidate now commits the npm-generated lockfile and scripts. The former temporary preflight workflow has been converted to a read-only reproducible npm ci/build/browser gate. A likely webServer working-directory issue was addressed with an explicit repository-root cwd and piped startup logs; the new candidate needs real browser verification. Before accepting DP-03, verify the complete component inventory, representative states and privacy, run all application and Storybook gates, and record actual evidence. Do not publish Storybook, alter Vercel/Docker, or treat static build success as full accessibility compliance. No new paid service is required or authorized.

Rollback: discard the isolated candidate before integration or revert a future accepted Storybook-only change through review. Do not rerun the Figma plugin.
