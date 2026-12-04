# DP-05 — Automated visual regression

Candidate in [PR #139](https://github.com/AlexandroLeao/developer-portfolio/pull/139), tracked by [Issue #137](https://github.com/AlexandroLeao/developer-portfolio/issues/137). Application reference: [`78852d2`](https://github.com/AlexandroLeao/developer-portfolio/commit/78852d2551b29b9dbacd4d5f8b3748129d2a7ec9), following DP-04. No production source or dependency version changes.

## Baselines and provenance

[Bootstrap job](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47356904760/job/145123746646) tested candidate `78a9a66c10aaba1f087abe27824e039717c4ff36`; synthetic merge `3c1aad61aa97c22cdd57192722ef565aff87abd0` has the same Git tree `b1bb18b3fc96ee43167ac88e8dd4e6c8d5bf9171`. Ubuntu 24.04.5 LTS x64, Node 24.22.3, Playwright 1.65.0, Chromium Headless Shell 158.0.8127.18, DPR 1, UTC, explicit locale/theme, reduced motion, viewport-only CSS-scale screenshots. Generation passed 9/9 (6.6 s); separate comparison in the same job passed 9/9 (5.2 s) with threshold 0 and maxDiffPixels 0, no masks. Recovered nine PNGs from runner log chunks, verified byte lengths and Git blob hashes against the runner manifest; committed at `173f1935ba6921e58ff03d680c26fe30e530c527`. Total 960,308 bytes. [Manifest](../../../visual-tests/snapshots/manifest.json) records dimensions, SHA-256 and Git blob hashes.

| State | Viewport | Theme / locale | Snapshot |
| --- | --- | --- | --- |
| Desktop hero | 1440×900 | Light/PT | [PNG](../../../visual-tests/snapshots/home-1440-light-pt.png) |
| Desktop hero | 1440×900 | Dark/EN | [PNG](../../../visual-tests/snapshots/home-1440-dark-en.png) |
| Mobile hero | 375×812 | Light/PT | [PNG](../../../visual-tests/snapshots/home-375-light-pt.png) |
| Mobile hero | 375×812 | Dark/EN | [PNG](../../../visual-tests/snapshots/home-375-dark-en.png) |
| React catalog | 1440×900 | Light/PT | [PNG](../../../visual-tests/snapshots/catalog-react.png) |
| AMI-108 dialog | 1024×768 | Light/PT | [PNG](../../../visual-tests/snapshots/dialog-ami-108.png) |
| Adventure Files dialog | 375×812 | Dark/EN | [PNG](../../../visual-tests/snapshots/dialog-adventure-files.png) |
| Compact hero | 1024×768 | Light/PT | [PNG](../../../visual-tests/snapshots/home-1024-light-pt.png) |
| Expanded mobile menu | 375×812 | Dark/EN | [PNG](../../../visual-tests/snapshots/menu-375-dark-en.png) |

Author reviewed all nine generated images and the seven corresponding [DP-01 historical images](../dp-01/README.md): matching composition, hierarchy, colors, labels and modal states by visual inspection; no blocker identified. The mobile modal intentionally scrolls; the compact hero and expanded menu cover distinct breakpoints and state. No private certificate/contact data or downloaded document contents observed. The Figma representation is not a pixel-identical source. Historical images are unchanged. This is an author review, not independent acceptance or a measured pixel comparison against DP-01.

## Validation and maintenance

Run on Ubuntu 24.04 x64 with Node 24.22.3. The runner label pins the OS family but not all underlying packages; record actual runner/browser details and review drift before updating baselines. Compare using Playwright's [native screenshot assertions](https://playwright.dev/docs/test-snapshots); zero classified differing pixels is not a binary identity guarantee.

```bash
npm ci --strict-peer-deps
npx playwright install --with-deps --only-shell chromium
npm run build
npm run test:visual
```

The config uses a dedicated preview on loopback port 4175, one worker, no retries, trace/video off, no snapshot updates in normal comparison. Manifest verification fails on missing, extra or changed PNGs. The `test:visual:prove` script, only for disposable checkouts, changes built HTML temporarily, proves screenshot mismatch and expected/actual/diff generation, restores it, checks a missing baseline fails without creating a replacement, then verifies recovery and original hashes. The CI runs it after normal comparison and retains only sanitized JSON proof metadata for seven days; no raw failure screenshots, traces or DOM/network bodies are automatically uploaded.

For an intentional visual change, review the application diff, run the canonical build and comparison, then explicitly use `npm run test:visual:update` for a reviewed full regeneration, or run `node visual-tests/snapshot-manifest.mjs --environment`, `npx playwright test --config visual-tests/playwright.config.ts --update-snapshots=changed --grep <scenario>` and `node visual-tests/snapshot-manifest.mjs --write` for one selected scenario. Review expected/actual/diff locally before committing changes to the PNG and manifest. Do not update snapshots automatically in CI or replace historical references. Record source SHA/tree, environment and change rationale in the PR. Changes to browser/OS/fonts require separate reviewed regeneration. Do not change tolerances without measured justification.

## Independent-run calibration

[First clean comparison](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47357647797/job/145126354948) at `64dd9d5` verified the manifest and passed eight of nine scenarios. Desktop light/PT failed with ten Playwright-classified differing pixels; all eight other states passed at zero tolerance. Same recorded Ubuntu, Node and Chromium versions. No baseline was updated. This is observed variation, not proof of its cause. Added sanitized pixel statistics on failure, retaining zero tolerance pending further evidence; no raw images uploaded.

[Second clean comparison and proof](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47358102462/job/145127964979) at `d9d8803` passed 9/9 at zero tolerance (4.6 s), and a deliberate 12 px heading displacement failed. Restoration then failed on the same desktop Light/PT image with ten classified pixels, despite the original built HTML being restored. Other states remain exact. The observed magnitude was therefore repeated in two jobs, but the underlying pixel-level cause is not established. The final candidate proposes a **per-scenario maximum of 10 classified pixels** for `home-1440-light-pt` (10/1,296,000 = 0.000772% of the viewport), zero for the other eight, and color threshold 0 throughout. No mask, regeneration or general tolerance increase. This is a bounded engineering trade-off, not a claim that these differences are harmless or fully diagnosed; review the limit explicitly. Negative proof must exceed this budget, reject a missing baseline, and verify restored hashes. Failure diagnostics now also run after proof failure. Calibrated validation is recorded below.

## Calibrated candidate validation — 2026-12-04

The [visual job](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47358415265/job/145129052427) at candidate `ae414d5914b3513a5fd7dac2bfaf13600caa9bd4` passed 9/9 in 5.4 s on a separate Ubuntu 24.04.5 runner, using the calibrated ten-pixel budget for desktop Light/PT and zero for the other eight. Synthetic merge `28168f4a2cb0b03c5ea7aaeb30c888c5f649e161` matches candidate tree `44fafabbfa4fcbf740a1d3dfb36400834e6a9ba3`.

| Controlled experiment | Observed result |
| --- | --- |
| Normal comparison | 9/9 passed, zero retries configured |
| Heading displaced 12 px in disposable built HTML | Exit 1, 6,559 classified differing pixels; expected baseline referenced and actual/diff files verified |
| Restore original HTML | Exit 0 |
| Temporarily remove one baseline; invoke Playwright with updates disabled | Exit 1; no replacement created |
| Restore baseline | Exit 0 |
| Final integrity | Original built HTML, baseline and manifest hashes restored; inventory verified; no snapshot Git diff |

[Sanitized proof artifact](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47358415265/artifacts/15851838922): 443-byte ZIP reported by GitHub; proof results verified from the runner log, not a separate ZIP inspection. No failure screenshots, traces or network/DOM bodies uploaded by the permanent gate.

All six workflows and Vercel Preview passed on that candidate: [CI — 84 Vitest](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47358415286), [E2E — 27 each in Chromium, Firefox and WebKit](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47358415264), [Storybook — 12 browser cases](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47358415319), [Docker](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47358415408), [Lighthouse](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47358415224) and [Vercel](https://vercel.com/alexandroleaos-projects/developer-portfolio/8pNFKUAZWsjodvpqMVgdYCTNj7uc). Total 186 normal case executions, excluding the controlled proof invocations. The build reports the same named JS/CSS assets and sizes as the earlier visual candidate; this is not a fresh byte-for-byte build comparison against main.

Author verification of complete, untruncated Git trees: all baseline entries under src/, public/, docs/evidence/dp-01/, .storybook/, storybook-tests/ and e2e/ are unchanged; package-lock.json is unchanged, package.json differs only by three additional scripts. All nine snapshot Git blobs match the manifest. Checked 119 relative Markdown path references in the seven changed documents; none unresolved (path existence, not every anchor). This is **self-review**, not independent technical approval. No new paid service was contracted. A new documentation-only candidate requires its own CI results before integration.

## Acceptance boundary

Calibrated clean-run comparison and both negative proofs passed on the recorded candidate. The historical draft gate was resolved by the explicit, one-time maintainer decision recorded below. Local Windows/macOS screenshot equivalence, Firefox/WebKit visual equality, actual Safari, physical devices, WCAG and field performance are not established. Functional cross-browser matrix remains separate. The temporary bootstrap log bridge has been removed. No additional service or public deployment; [#133](https://github.com/AlexandroLeao/developer-portfolio/issues/133) remains open through 2027-01-03. Revert the isolated DP-05 PR through review if needed; preserve historical DP-01 images and DP-04 coverage.

## Integration checkpoint — 2026-12-04

Final candidate `c61d5ca76c05a5973c1489c4fd87705132bdf333` passed all six Actions workflows and Vercel Preview. The [final visual job](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47360585457/job/145136699397) again passed nine cases in 4.6 s, detected 6,559 classified differing pixels in the deliberate mutation, rejected a missing baseline without replacement and verified recovery and original hashes. Synthetic merge `1f32b86d54559c7936c1592b06f88b20a12b72a6` and candidate shared tree `b8e1aa0158721fe361f26f155239ff289b83a73b`.

The [maintainer explicitly accepted](https://github.com/AlexandroLeao/developer-portfolio/pull/139#issuecomment-7415556065) the ten-pixel budget and a one-time exception to independent review, relying on [author review](https://github.com/AlexandroLeao/developer-portfolio/pull/139#issuecomment-7415288532) and automated evidence. The cause of the repeated ten-pixel variation remains unverified. Independent review remains required for future milestones. [PR #139](https://github.com/AlexandroLeao/developer-portfolio/pull/139) was squash-merged at [`7adb157`](https://github.com/AlexandroLeao/developer-portfolio/commit/7adb1572601f7ccf60ca272c85805817b5f021a4); main and its entire Git tree were verified, [Issue #137](https://github.com/AlexandroLeao/developer-portfolio/issues/137) closed and [post-merge Vercel deployment](https://vercel.com/alexandroleaos-projects/developer-portfolio/7Rdrf6fayGJDZ86TSy5gXTvoU7zA) succeeded. [Issue #140](https://github.com/AlexandroLeao/developer-portfolio/issues/140) tracks DP-06; security follow-up #133 remains open. No public Storybook deployment or paid service authorized.
