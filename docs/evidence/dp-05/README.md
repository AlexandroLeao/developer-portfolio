# DP-05 — Visual regression candidate

This draft adds a separate Playwright suite against the real production build. It follows the seven [DP-01 reference states](../dp-01/README.md) and adds compact desktop and expanded mobile navigation. Historical captures remain untouched. Source baseline: [`78852d2`](https://github.com/AlexandroLeao/developer-portfolio/commit/78852d2551b29b9dbacd4d5f8b3748129d2a7ec9), with no intended runtime changes.

The proposed canonical environment is Ubuntu 24.04 x64, Node 24.22.3 and lockfile-managed Chromium headless, DPR 1, UTC, explicit locale/theme and reduced motion. This runner label is versioned but its installed OS packages may change; record actual runner/browser details and review drift before any baseline update. Initial comparison uses threshold 0 and maxDiffPixels 0. No masks.

The temporary read-only bootstrap generates candidate PNGs for nine named public viewport states and compares again in a separate invocation. It is **not** a permanent gate or an acceptance decision. Review candidate images before committing; replace bootstrap with a comparison-only workflow. Normal `npm run test:visual` disallows snapshot updates. `npm run test:visual:update` is an explicit maintenance command, to be used only in the canonical environment following review. Run `npm run build` first and install Chromium via Playwright. Expected/actual/diff images are not automatically uploaded on failure until privacy policy is verified.

Pending: generation, independent clean-run comparison, visual review, missing-baseline and deliberate regression negative tests, permanent CI, artifact privacy and final candidate checks. No additional services, Figma changes or production publication.
