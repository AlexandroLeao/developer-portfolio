# Developer Portfolio maintenance runbook

## Local setup and checks

Use Node.js 24 and npm with the committed lockfile. CI, Lighthouse and canonical visual jobs pin Node 24.22.3. The application E2E and Storybook workflows select Node 24. The Docker workflow uses the separate build image defined in [Dockerfile](../Dockerfile). See [Contributing](../CONTRIBUTING.md) for installation and the [quality guide](performance-and-quality.md) for report collection.

```bash
npm ci --strict-peer-deps
npm run lint
npm run test
npm run build
npm run test:performance
```

Start `npm run dev` in a separate terminal for development, or `npm run preview` after building to inspect the production build. Stop each server when finished; these are long-running commands, not sequential quality checks.

Install the Playwright browsers with `npx playwright install chromium firefox webkit`. On Linux, use `npx playwright install --with-deps chromium firefox webkit` if system dependencies are missing (requires appropriate permissions). List application cases with `npx playwright test --list` and run them with `npm run test:e2e`. For the workshop, run `npm run typecheck:storybook`, `npm run build-storybook` and `npm run test:storybook`. `npm run storybook` starts the local component workshop. For optional container verification, run `bash docker/smoke.sh`.

## Select evidence by change type

| Change | Verification | Evidence to attach | Acceptance condition |
| --- | --- | --- | --- |
| Documentation | Diff, Markdown paths/anchors, commands, citations and privacy | Reviewed diff and validation results | Claims match source and dated evidence |
| Content | Lint, tests, build and focused PT/EN scenarios | Source provenance and exact-head checks | Scoped content change with explicit authorization where needed |
| Components | Unit, E2E and relevant workshop checks | Representative states and failing/passing evidence for fixes | Covered behavior and semantics preserved |
| Layout | Canonical visual gate and sampled narrow/desktop layouts | Reviewed before/after comparisons | Expected differences approved or existing baselines pass |
| Accessibility | Keyboard, axe, reduced motion and fresh human checks for affected flows | Criterion, reproduction, observed result and limitations | Tested contract is restored or preserved |
| Assets | Responsive selection, dimensions, visual gate and byte budgets | Build sizes, ownership or licenses and snapshot impact | Correct rendering, asset provenance and budget compliance |
| Performance | Repeated matched lab samples, deterministic budgets and negative proof | Samples and spread, transfer and build bytes, restoration | Reproducible benefit or a documented reason to preserve the runtime |
| Dependencies | Strict install, production/full audits and affected tests | Lock diff, advisory scope and compatibility | Resolution is reproducible and remaining risk has explicit disposition |
| Workflows | Exact-head run, checked merge tree and targeted failure path | Run logs, jobs, attempts and artifact policy | The change preserves validation and least privilege |
| Deployment | Vercel status for exact revision, canonical URL and focused smoke | Deployment identity, commit and verification scope | Candidate and actual production context identified separately |

Repeat manual checks when a change can affect the approved interaction or rendering. Documentation-only changes require evidence review and the agreed PR checks.

## Visual baselines and performance budgets

Build first, then run `npm run test:visual` in canonical Ubuntu 24.04 x64 using Node 24.22.3 and the locked Playwright Chromium. The default comparison keeps all nine images fixed. For an approved intentional change, retain the previous images via Git, follow DP-05 for targeted regeneration and inspect the image and manifest diffs together. Run `npm run test:visual:prove` on a disposable checkout or build as documented. Follow #143 for known intermittent header-edge differences and record each attempt. The [bounded maintenance investigation](evidence/maintenance-143/README.md) reproduced the signature but did not establish a cause or demonstrate a benefit from the alternative rasterization path. Keep the existing comparison policy. [Visual baseline maintenance](evidence/dp-05/README.md)

After `npm run build`, use `npm run test:performance`. The [budget configuration](../scripts/performance/budgets.json) defines these required caps in bytes:

| Resource | Limit |
| --- | ---: |
| Compiled JavaScript | 440000 |
| Compiled JavaScript gzip | 140000 |
| Compiled CSS | 52000 |
| Compiled CSS gzip | 10500 |
| Local WOFF2 fonts | 95000 |
| Hero WebP variants | 710000 |
| Primary 640w hero | 44000 |

Raw and gzip categories include all matching chunks under `dist/assets`. Gzip is level 9 per file before summing. These are build limits, distinct from browser transfer. Lighthouse runs three local built-site samples per profile and keeps timing and transfer thresholds advisory. Use the [quality guide](performance-and-quality.md#lighthouse-setup) for the Lighthouse workflow. For proposed cap increases, record the cause, exact build deltas, headroom and trade-offs in a reviewed PR. Prove overflow rejection on a disposable build, then restore and compare its digest inventory. Permanent synthetic fixtures and fail-closed validation of malformed budget configuration remain possible tooling improvements. [DP-07 proof](evidence/dp-07/README.md#budgets-and-rollback)

## Delivery, rollback and recurring checks

1. Confirm issue scope, branch from the intended `main` and check that the worktree is clean. Use a draft PR and retain the exact SHA and the merge tree after checks.
2. Separate author verification, independent review and maintainer acceptance. Note retries and limits. Check active GitHub rules before integration and use a reviewed squash merge for the stage.
3. Match production deployment to the integrated revision. Validate the canonical URL and affected paths. Keep raw traces and sensitive assets out of evidence. Store only necessary, sanitized summaries and retain relevant approved artifact links.
4. For rollback, revert the affected squash through a reviewed PR. For coupled changes, revert runtime, snapshots and manifest together. Rerun checks and verify production deployment after integration. For DP-08, the revert restores documentation only.
5. Review [#133](https://github.com/AlexandroLeao/developer-portfolio/issues/133) by **2027-01-03**, or sooner when build inputs, docgen enablement or advisories change. The maintainer owns the decision. The historical scoped risk was development-only `glob@13.0.7` and `minimatch@10.2.6` through Storybook docgen. The Storybook 11 migration removes that chain; see the [migration evidence](evidence/maintenance-133/README.md). Keep `features.docgenServer: false`, `reactDocgen: false`, reviewed build inputs, read-only CI credentials and job limits. Close only after verified remediation or an explicitly approved final disposition that resolves the tracked risk. A renewal requires explicit time-bound acceptance and continued tracking.
6. Track [#143](https://github.com/AlexandroLeao/developer-portfolio/issues/143) for reproducibility, retaining the first failure and subsequent pass. Keep [#124](https://github.com/AlexandroLeao/developer-portfolio/issues/124) in its separate Adventure Files content scope. Periodically recheck dependency evidence and review that public claims still resolve to the original project and measurement.
