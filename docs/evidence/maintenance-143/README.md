# Maintenance #143 — bounded visual reliability investigation

Integrated baseline `a177eff9036548c4f3903b8eca6af40514a885cb`. The regular canonical gate is unchanged. Temporary diagnostic matrix: three independent Ubuntu 24.04 x64 jobs, Node 24.22.3, locked Playwright/Chromium, five mobile comparisons per job plus one compact and one desktop Light/PT control. Every failed comparison remains a failure; no retries, masks or tolerance changes. Numerical diagnostics only; no screenshots/DOM/traces uploaded. Existing nine baseline images and manifest unchanged.

## Historical evidence

- DP-06 compact: 20 classified/50 raw pixels, maximum channel delta 1, bounds x920–986/y24–26. [First attempt](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47400578602/attempts/1), [second](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47400578602/attempts/2).
- DP-08 mobile: 20 classified/50 raw, delta 1, bounds [283,24,345,26]. [First attempt](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47413002002/attempts/1), [second](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47413002002/attempts/2).
- DP-08 documentation closeout #150: repeated identical mobile failure, [first attempt](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47416845527/attempts/1); [second](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47416845527/attempts/2) passed 9/9, mutation 6559 classified pixels, missing baseline rejected and restoration/hash verification passed. Integrated tree verified, deployment successful.
- DP-05 desktop Light/PT ten-pixel budget remains narrowly scoped. No common cause demonstrated.

## Hypotheses and disposition

Compare repeated samples and environment metadata before changing a variable. Rounded control borders, subpixel geometry, font rasterization and compositor state are hypotheses, not findings. Preserve production rendering and existing test contracts. Remove temporary matrix before any proposed integration; do not merge diagnostic candidate. If samples do not reproduce failure, retain INCONCLUSIVE and report the denominator, not a resolved issue. No arbitrary reruns, automatic snapshots or new permanent workflow. #143 remains open.

## First bounded experiment — 2026-12-04

[Run 47419706691](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47419706691): each of three independent jobs passed 5/5 mobile comparisons and both compact/desktop controls (21/21 overall). Sample 1 AMD EPYC 9V74, samples 2–3 Intel Xeon 6975P-C. The unchanged ordinary nine-state gate separately failed compact Light/PT (8/9 passed), again 20 classified/50 raw, delta 1, bounds [920,24,986,26], all delta1. This reproduces the known signature, but the targeted comparisons did not reproduce it. No CPU-specific or order-specific cause established. No rerun of this failed gate. The actual baseline images show the affected region near the upper rounded borders of the theme and mobile-menu controls; this is geometric localization, not proof of root cause.

## Second experiment (temporary)

[Chromium source](https://chromium.googlesource.com/chromium/src/+/lkgr/content/public/common/content_switches.cc) describes `--disable-skia-runtime-opts` as selecting a baseline CPU code path for web tests. Compare the default and baseline-Skia launch paths, one complete nine-state suite per arm on each of three independent canonical runners; alternate order on sample 2. The flag is used only in the disposable checkout, with no committed test configuration or image change. All failures remain visible; restore config and check hashes. Do not promote the option if it changes expected rendering, if evidence is inconclusive, or without separate reviewed validation including negative proofs. No application changes.

## Paired experiment results and disposition — 2026-12-04

[Run 47420190970](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47420190970) completed the paired experiment: three independent jobs (AMD EPYC 9V74, AMD EPYC 9V74, AMD EPYC 9V45). Each default arm passed 9/9 and each baseline-Skia arm passed 9/9, totaling 27/27 per arm. The separate ordinary gate passed 9/9 with mutation/missing-baseline/recovery proofs. No failure in either arm, and no evidence that disabling Skia runtime optimizations is beneficial. The earlier reproduction remains valid. CPU model alone and test order remain unproven hypotheses; this paired sample did not include an Intel runner. No flag promoted, no production correction proposed. Temporary workflow job removed; original workflow restored byte-for-byte. The issue remains open as INCONCLUSIVE after a bounded investigation, with no automatic reruns or tolerance waiver. Preserve the historical results and review before scheduling further experiments. All nine committed baselines and manifest remained unchanged.
