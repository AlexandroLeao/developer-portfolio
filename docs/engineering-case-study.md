# Developer Portfolio engineering case study

The Developer Portfolio is a bilingual, responsive SPA that presents professional content and links to separately maintained projects. Its engineering objective is to make interface changes reviewable and reproducible while keeping deployment and maintenance proportional to a static site. The [competency matrix](engineering-competencies.md) links each activity to the source or validation that supports it.

## Architecture and design

React mounts on the client. TypeScript models local project, experience, certification and contact data. Vite produces a static build, Tailwind and scoped CSS render the interface, and browser storage preserves language and theme preferences. Contact actions navigate to external services. Static delivery keeps the system operable without a dedicated API, authentication service or database. Vercel hosts production. Docker with non-root Nginx offers a local static runtime and an HTTP smoke check. [Architecture](architecture.md)

DP-01 captured tokens, component states and seven reference images. DP-02 documented an editable private Figma design with three pages, 42 paint styles, 18 text styles, 19 component families and 86 variants at its native checkpoint. The maintainer reported playback of five flows. DP-03 built an executable Storybook workshop, with 28 stories, 13 Docs pages and 12 isolated browser cases at the documented checkpoint. The DP-08 executor reported that a fresh workshop build also indexed 28 stories and 13 Docs pages. These sources serve different purposes: React/CSS defines production behavior, Figma supports design editing, and Storybook exercises component states. [Inventory](evidence/dp-01/README.md) · [Figma receipt](evidence/dp-02/native-execution.md) · [Storybook evidence](evidence/dp-03/README.md)

## Quality and delivery

The project moved from Chromium-only checks to independent Chromium, Firefox and WebKit jobs. Vitest and React Testing Library cover component and application behavior. The canonical Ubuntu 24.04 x64 visual suite compares nine approved Chromium states at zero color threshold, with a 10-pixel allowance only for desktop Light/PT. It applies no masks, retries or automatic updates. A deliberate mutation and a missing baseline exercised actual failure paths, and hash verification confirmed recovery. DP-07 recorded 85 Vitest, 41 E2E per engine, 12 Storybook and 9 visual passes on candidate `4d909f3`. That is 229 executions across the matrix. [DP-04](evidence/dp-04/README.md) · [DP-05](evidence/dp-05/README.md) · [DP-07 final checkpoint](evidence/dp-07/README.md#independent-review-and-integration-checkpoint--2026-12-04)

DP-06 restored the page banner landmark and Escape focus in the mobile menu and used `inert` to isolate the contact dialog background. It also added a skip link, addressed fixed-header focus occlusion and short mobile menu clipping, and clarified dark-mode language selection. Browser tests, axe checks, scoped rendered contrast measurements and maintainer feedback supported acceptance. The visual gate passed on the second attempt after a small header-edge difference, tracked separately for reliability. [DP-06](evidence/dp-06/README.md) · [#143](https://github.com/AlexandroLeao/developer-portfolio/issues/143)

DP-07 reproduced Lighthouse measurements and introduced deterministic byte budgets and advisory lab limits. The executor verified byte-identical production builds; independent review confirmed unchanged Git inputs. The experiment removing wave and poke images saved 74,044 transferred bytes but left the two frames unavailable at the first interaction, so it was discarded. Audited final CI medians were LCP 2498.9567/571.4936 ms, CLS .001097359/.000364538 and TBT 37/0 ms for mobile/desktop. One mobile report recorded 1134.5 ms TBT and Performance 76. Its cause was unestablished and the sample was retained. [DP-07 lab results](evidence/dp-07/README.md#final-ci-laboratory-samples)

## Collaboration and ownership

The roadmap records the scope, evidence and integration decision for each stage. Implementation and documentation involved both ChatGPT and Codex. In DP-06, ChatGPT implemented the initial remediations and Codex reviewed them and authored targeted follow-up fixes. ChatGPT then reviewed the Codex delta. In DP-07, Codex implemented the measurement and budget tooling, ChatGPT independently reviewed it, and the maintainer approved the recorded scope. The maintainer's Figma playback, keyboard, zoom and Windows Narrator results remain owner reports. The exceptional author-review approval for DP-05 applies to that stage. The evidence supports project outcomes and the recorded collaboration. It does not establish individual seniority or unaided proficiency across the stack. [Delivery ledger](evidence/dp-08/README.md)

## Evidence limits and maintenance

| Area | Scope limit |
| --- | --- |
| Accessibility | Sampled WCAG criteria. Windows Narrator is maintainer-reported. NVDA, VoiceOver and isolated text resize are NOT VERIFIED. |
| Compatibility | Chromium, Firefox and WebKit automated environments cover selected flows. Real Safari and comprehensive physical-device checks are NOT VERIFIED. |
| Figma and workshop | Figma receipt and owner playback are dated. Independent playback is NOT VERIFIED and the editable file is private. Storybook serves development and has no public-hosting authorization. |
| Visual regression | Scoped, versioned screenshots. The first DP-06 attempt failed and its rerun passed. DP-07 passed on attempt 1; DP-08 again failed on attempt 1 and passed on attempt 2 despite unchanged runtime and baselines. The subsequent [bounded investigation](evidence/maintenance-143/README.md) reproduced the failure but both rasterization arms passed in the paired sample. Its inconclusive disposition leaves [#143](https://github.com/AlexandroLeao/developer-portfolio/issues/143) open; the gate was not weakened. |
| Performance | Laboratory measurements with runner variability. Public Lighthouse is BLOCKED in the recorded environment. Field CWV and INP are NOT VERIFIED. TBT measures a different quantity. |
| Security | Dependency audit and scoped controls; the [Storybook 11 migration](evidence/maintenance-133/README.md) removes the affected development dependency chain in #133. Issue disposition requires verified integration. A full security assessment is NOT VERIFIED. |
| Showcase content | Each featured project retains its own source and metrics. Adventure Files content follow-up belongs to #124. |

Archive exact-head evidence before artifact expiry. Match the CI merge tree to the proposed candidate, review meaningful negative results, and choose focused retests for any changed behavior. Keep operational instructions in the [maintenance runbook](maintenance-runbook.md).
