# DP-07 — Performance measurement and regression budgets

[Issue #144](https://github.com/AlexandroLeao/developer-portfolio/issues/144) tracks this candidate. [PR #145](https://github.com/AlexandroLeao/developer-portfolio/pull/145) closed DP-06 documentation with squash `6a3172667ff914ae3080a93e1c83f8fb3f4c6577`, tree `0982c08a5dfd6cfbf50f81755756fbd8bd17dbcc`. The closeout changed two Markdown files and shared the reviewed PR tree. [Production deployment](https://vercel.com/alexandroleaos-projects/developer-portfolio/DgaJtc5BzFMpTRhQ4539HWmbYvJn) succeeded. The worktree starts from that SHA. DP-06 squash `46ee827` retained candidate tree `2f971bce3425a26a87a223a2e37bdb2ff9f9f279`; its test counts and known visual intermittency remain historical evidence.

## Laboratory method

Measured three cold Lighthouse navigations per profile against the built `dist/` over loopback on Debian 13 x64, Node 24.22.3, npm 11.19.1, Chromium 156.0.8078.79, LHCI CLI 0.16.0, Lighthouse 13.6.0. Each run uses Lighthouse's storage reset and simulated throttling. Mobile is 412 × 823, DPR 1.75, 150 ms RTT, 1638.4 Kbps and 4× CPU slowdown. Desktop is 1350 × 940, DPR 1, 40 ms RTT, 10240 Kbps and 1× CPU multiplier. The machine and browser differ from the historical Ubuntu/Chrome 158 runner, so compare distributions and resource counts rather than attributing timing differences to code changes. All successful local baseline samples were kept. [Mobile reproduction](baseline-mobile.json) · [Desktop reproduction](baseline-desktop.json)

The candidate preserves the original application and asset bytes. Before and after `npm run build`, SHA-256 inventories for every regular file in `dist/` matched, including bundle hashes and sizes. The SHA-256 of each sorted inventory was `94650315ab1e5662de6c297d2304360561d6982e8e97231b31058ddd2ad97d19`. Local candidate runs are a second measurement of this same runtime, with advisory assertions enabled. The GitHub Actions numeric artifacts identify the actual checkout commit and tree, including the synthetic merge on PR runs.

### Historical DP-06 samples

Source [run 47400578382](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47400578382), tested head `3e1362c6f8ee68d60f404c1cc1400c5a6a38223e`, simulated merge `030cfe23b7ec5f1af6af8f3382f9f2b0e2ee5e59`, tree `2f971bce3425a26a87a223a2e37bdb2ff9f9f279`. The archived inspection records Chrome 158.0.8127.88, Lighthouse 13.6.0, LHCI 0.16.0 and the same simulated settings. That inspection verified ZIP CRC and read three distinct files per profile. The artifact download returned HTTP 403 during this round; the figures below are the previously verified values. Artifact retention is seven days. [Audited record](https://github.com/AlexandroLeao/developer-portfolio/issues/144#issuecomment-7421283271)

| UTC on 2026-12-04 | Score /100 | LCP ms | CLS | TBT ms | FCP ms | Speed Index ms | Bytes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile 18:42:56.757 | 97 | 2505.479 | .001097359 | 104.511 | 753.979 | 873.328 | 353750 |
| Mobile 18:43:08.288 | 98 | 2498.980 | .001097359 | 23 | 753.980 | 889.567 | 353750 |
| Mobile 18:43:19.265 | 98 | 2499.160 | .001097359 | 23.5 | 753.660 | 797.531 | 353750 |
| Desktop 18:43:02.960 | 100 | 596.882 | .000364538 | 26.5 | 235.706 | 298.397 | 413607 |
| Desktop 18:43:16.064 | 100 | 572.607 | .000364538 | 0 | 204.607 | 245.875 | 413607 |
| Desktop 18:43:27.984 | 100 | 543.848 | .000364538 | 0 | 213.348 | 344.341 | 413607 |

[Mobile ZIP](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47400578382/artifacts/15876903158), SHA-256 `6af678c5af526c7c6ce74555e74c853cfc580c256fd2effd35a182cbd02506a8`. [Desktop ZIP](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47400578382/artifacts/15878325269), SHA-256 `074ec6a47d1f0d823ee578dbe5fff5eb1f91ce77cd985327b295f1585f9d05ba`. Accessibility, Best Practices, SEO and Agentic Browsing scored 100 in all six historical samples.

### Controlled local comparison

Each linked JSON holds all three samples and min, median and max for all collected metrics. The two series use the identical production build from the named runtime baseline; no difference in timing is attributed to the tooling changes.

| Series | LCP ms, min / median / max | Median CLS | TBT ms, min / median / max | Median bytes |
| --- | --- | ---: | --- | ---: |
| [Baseline mobile](baseline-mobile.json) | 2413.688 / 2502.686 / 2517.933 | 0.001097359 | 45.000 / 52.500 / 61.000 | 353750 |
| [Candidate mobile](candidate-mobile.json) | 2455.009 / 2484.661 / 2491.053 | 0.001097359 | 47.000 / 53.000 / 120.000 | 353750 |
| [Baseline desktop](baseline-desktop.json) | 583.522 / 589.193 / 630.647 | 0.000364538 | 0.000 / 0.500 / 15.000 | 413607 |
| [Candidate desktop](candidate-desktop.json) | 574.285 / 577.674 / 588.736 | 0.000364538 | 0.000 / 0.000 / 0.000 | 413607 |

### Diagnosis and intervention decisions

- **LCP.** Mobile reproduced a simulated median of 2502.686 ms (2413.688–2517.933 ms); desktop was 589.193 ms (583.522–630.647 ms). Resource transfer matched historical medians exactly at 353750 and 413607 bytes. The primary 640w mascot image had initial HTML discovery, high priority and eager loading. One reproduced mobile raw trace attributed 19.266 ms to TTFB, 25.908 ms to resource discovery delay, 9.835 ms to transfer and 180.002 ms to element render delay. Raw trace subparts describe a different timing model from the simulated LCP. Render delay is the largest raw component in that sample; the data do not isolate decode, font or React work as its cause. [Optimize LCP](https://web.dev/articles/optimize-lcp)
- **Responsive images.** Browser sweeps used mobile 412 px/DPR 1.75, compact 1024 px/DPR 1 and desktop 1440 px/DPR 2. The hero was 364 × 273, 456 × 342 and 512 × 384 CSS px. Selections were 640w, 640w and 1024w, with one transfer per selected pose in each capture. The base image's 640w file is 39,552 bytes. The two low-priority secondary poses were ready at first interaction. Project images reserve a video aspect ratio and use native lazy loading. At DPR 2 the sweep selected three 1200w project images, with observed transfers of about 34.8, 36.0 and 52.3 kB. The historical Lighthouse desktop saving estimate of 45,237 bytes remains an opportunity, with visual quality and correct DPR selection to measure before changing variants.
- **REJECTED — omit secondary poses during navigation.** Three fresh-context pairs at 412 px on the production preview blocked the wave and poke WebPs only in the experimental browser contexts. Each omission saved 74,044 observed transfer bytes, but both variant frames were unavailable after the first poke in all three pairs. The original had all three frames ready. This is a resource and readiness ablation, not a timing improvement or proof about every deferred-load strategy.
- **Fonts, JS and CSS.** Inter, Outfit and Devicon are local WOFF2 and use CSS discovery. Their files total 89,532 bytes, compared with 90,446 measured transfer bytes in historical Lighthouse. Keep existing display behavior and licenses. Initial JS was about 40 kB of estimated unused transfer by historical Lighthouse, which includes code needed after interaction. The same capture estimated 150 ms of potential mobile FCP savings from CSS and zero for LCP. Bundle splitting, font preloads and critical CSS changes remain unproven for this application. Runtime code and CSS are preserved, including layout and focus behavior from DP-06. [Vite build documentation](https://vite.dev/guide/build)
- **Interactivity.** Local Playwright Chromium 158.0.8127.18 Event Timing covered theme, language, mascot, mobile menu, technology and project selection, project details, contact and certification filter. One sequence per viewport, no synthetic CPU throttle, reduced motion and a 16 ms observer threshold. At 412 px, sampled clicks for project details and contact were 152 ms and 112 ms. Their input/processing/estimated presentation split was approximately 4/34/114 ms and 3/8/101 ms. Some interactions had no delivered entries. The largest observed tasks in that sample were 58 ms on navigation and 54 ms later in the interaction sequence. The measurements characterize the sampled sequence and do not estimate field INP. [Optimize INP](https://web.dev/articles/optimize-inp)
- **CLS.** Mobile median .001097359 and desktop median .000364538 remained small. The runtime sweep saw small initial shifts involving text nodes and larger shifts after user input. Recent-input shifts were kept separate from automatic shifts. The observations do not isolate the font swap as the cause. Preserve reserved image proportions and reduced motion. [Optimize CLS](https://web.dev/articles/optimize-cls)

### Public origin and field availability

A bounded HTTPS check returned status 200 at [the canonical origin](https://alexandroleao.com.br/) with matching canonical link, observed first byte at 0.894 s on one proxied request and Vercel regional prefix `sfo1`. The queried HTML, hashed JS bundle and Inter font exposed `public, max-age=0, must-revalidate` and Vercel HIT. Public JS and CSS response hashes matched the integrated local build. This is a small HTTP sample, with proxy transfer characteristics and revalidation separate from local Lighthouse results. Public Lighthouse attempted both profiles but Chromium returned `ERR_CERT_AUTHORITY_INVALID` in this environment, so public lab timings are BLOCKED. PSI returned 429 on URL/origin and mobile/desktop lookups. CrUX coverage and field p75 LCP, INP and CLS are therefore NOT VERIFIED. No visitor collection is deployed. [PSI methodology](https://developers.google.com/speed/docs/insights/v5/about) · [CrUX](https://developer.chrome.com/docs/crux/) · [Web Vitals](https://web.dev/articles/vitals)

### Budgets and rollback

Run `npm run build` then `npm run test:performance`. All values are integer bytes. The script sums all matching JS/CSS chunks recursively under `dist/assets`, and separately compresses each file with Node zlib gzip level 9 before summing. This deliberately counts async chunks in the total shipped code budget. It does not estimate initial navigation transfer. Static fonts and hero variants have their own raw budgets. The total dist size, project images, source maps, documents and workshop output are outside these groups. Missing groups and overages fail CI. [Budget configuration](../../../scripts/performance/budgets.json)

| Group | Measured bytes | Maximum bytes |
| --- | ---: | ---: |
| Compiled JS / gzip | 412736 / 130378 | 440000 / 140000 |
| Compiled CSS / gzip | 47780 / 9285 | 52000 / 10500 |
| Three WOFF2 fonts | 89532 | 95000 |
| Nine hero WebP variants | 674064 | 710000 |
| Hero base 640w | 39552 | 44000 |

These limits leave roughly 5–12% headroom for the measured artifact categories. Additional Lighthouse median warnings are 3000/1000 ms LCP, 200/100 ms TBT, 450000/525000 bytes transfer (mobile/desktop), and CLS .03 for each profile. These expose material lab drift without hard-failing the observed mobile LCP near 2500 ms. Existing score warnings and mandatory metadata assertions remain in place. Each CI run archives a sanitized numeric summary alongside existing reports. Commit a reviewed numeric snapshot here when establishing a new baseline; CI never commits to main.

Negative proof used a disposable copy of `dist`. Baseline passed, expanding its JS file to 450000 bytes returned exit 1 with `FAIL Compiled JavaScript (1 files): 450000 bytes (limit 440000 bytes)`, restoration passed again, and every baseline file passed SHA-256 verification. The mutation and its output stay outside the candidate.

Undo the gate by reverting the tooling commit and rerunning existing workflows. Capture any budget adjustment as a reviewed measured delta. No project dependencies or lockfile changes were required. Production npm audit returned zero and the dev audit returned the two moderate package entries under [#133](https://github.com/AlexandroLeao/developer-portfolio/issues/133), review due 2027-01-03. [#143](https://github.com/AlexandroLeao/developer-portfolio/issues/143) remains open for visual flakiness. No visual baseline, tolerance or workflow retry policy was altered. Existing CI runs six workflows with the same Lighthouse repetitions and reports; size checks and summaries add bounded file processing. No additional service was contracted.

## Independent review and integration checkpoint — 2026-12-04

Final candidate [`4d909f3`](https://github.com/AlexandroLeao/developer-portfolio/commit/4d909f32481d9dd2c4b0bb806f87b39f8887ade7) and CI synthetic merge `62ea7f31bb3b449284de4e28b88bed322717ff57` share Git tree `b7856653a4b2fd83aa970415870d9d43d8540d60`. [Independent review](https://github.com/AlexandroLeao/developer-portfolio/pull/146#issuecomment-7421953875) confirmed all six workflows passed at attempt 1, Vercel Preview, 85 Vitest, 41 E2E per engine, 12 Storybook and 9 visual (229 normal cases), all seven byte limits, visual mutation 6559 pixels and missing-baseline rejection/restoration. Complete trees verified unchanged runtime inputs, lockfile, visual and workshop paths; 50 relative documentation paths resolved. Independent synthetic budget tests under Node 22.16.0 verified inclusive raw limit, one-byte overage, gzip-only overage, missing LCP asset and restoration. These supplement the executor's Node 24 real-build proof, not a fresh full build. Byte-identical dist comparison, local profiling, public HTTP and npm audit remain executor-reported.

### Final CI laboratory samples

The reviewer downloaded both actual [final Lighthouse archives](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47406576049), verified ZIP CRC and compared exactly three distinct raw report JSONs per profile against the numeric summary; all values and aggregates matched. Lighthouse 13.6.0, local compiled build, 2026-12-04 UTC. No field measurements.

| Profile / UTC time | Performance | LCP ms | CLS | TBT ms | FCP ms | Speed Index ms | Bytes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile 19:17:08.314 | 76 | 1919.494 | 0 | 1134.5 | 805.747 | 1381.936 | 353750 |
| Mobile 19:17:21.400 | 97 | 2504.5691 | .001097359 | 37 | 755.0691 | 881.827 | 353750 |
| Mobile 19:17:33.008 | 98 | 2498.9567 | .001097359 | 31.5 | 754.4567 | 1016.579 | 353750 |
| Desktop 19:17:01.804 | 100 | 543.4269 | .000364538 | 0 | 209.4269 | 256.596 | 413607 |
| Desktop 19:17:13.611 | 100 | 571.4936 | .000364538 | 0 | 204.9936 | 247.325 | 413607 |
| Desktop 19:17:24.878 | 100 | 573.2229 | .000364538 | 0 | 207.2229 | 275.403 | 413607 |

Mobile/desktop medians: Performance 97/100, LCP 2498.9567/571.4936 ms, CLS .001097359/.000364538, TBT 37/0 ms. Accessibility, Best Practices, SEO and Agentic Browsing scored 100 in each sample; not WCAG or security certification. The mobile TBT outlier 1134.5 ms / Performance 76 remains in evidence; cause unverified, not proven runner noise or a runtime regression. Median warnings do not guarantee individual samples; investigate recurrence. [Mobile ZIP](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47406576049/artifacts/15877869617) SHA-256 `955d03a5fe18ac6f51e6a6e24f842f78129e9f72df335b2567e9610c7dd136a3`; [desktop ZIP](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47406576049/artifacts/15880405383) SHA-256 `4f497ec0a4faa33cfd3b960e3370cb6a60f76b1bbbeef0044038fde5cf9c84c4`. Seven-day artifact retention; this dated table is durable.

The [maintainer explicitly approved](https://github.com/AlexandroLeao/developer-portfolio/pull/146#issuecomment-7422076438) the DP-07 scope and laboratory/field limitations. Public lab BLOCKED (certificate trust), field CWV NOT VERIFIED (PSI 429), no measured runtime improvement or field pass claimed. [PR #146](https://github.com/AlexandroLeao/developer-portfolio/pull/146) was squash-merged at [`bcf6235`](https://github.com/AlexandroLeao/developer-portfolio/commit/bcf62359cee2d807b416b4bd2351daaed5ee3959); main and complete tree verified, [Issue #144](https://github.com/AlexandroLeao/developer-portfolio/issues/144) closed, [post-merge Vercel deployment](https://vercel.com/alexandroleaos-projects/developer-portfolio/5dWAm7WGARaCXBnnG32ZnzB7GSzd) succeeded. #133 and #143 stay open; no broader risk waiver. [DP-08 #147](https://github.com/AlexandroLeao/developer-portfolio/issues/147) tracks competency consolidation. No paid services or new release tag.
