# Maintenance #143 — bounded visual reliability investigation

Integrated baseline `a177eff9036548c4f3903b8eca6af40514a885cb`. The regular canonical gate is unchanged. Temporary diagnostic matrix: three independent Ubuntu 24.04 x64 jobs, Node 24.22.3, locked Playwright/Chromium, five mobile comparisons per job plus one compact and one desktop Light/PT control. Every failed comparison remains a failure; no retries, masks or tolerance changes. Numerical diagnostics only; no screenshots/DOM/traces uploaded. Existing nine baseline images and manifest unchanged.

## Historical evidence

- DP-06 compact: 20 classified/50 raw pixels, maximum channel delta 1, bounds x920–986/y24–26. [First attempt](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47400578602/attempts/1), [second](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47400578602/attempts/2).
- DP-08 mobile: 20 classified/50 raw, delta 1, bounds [283,24,345,26]. [First attempt](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47413002002/attempts/1), [second](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47413002002/attempts/2).
- DP-08 documentation closeout #150: repeated identical mobile failure, [first attempt](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47416845527/attempts/1); [second](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47416845527/attempts/2) passed 9/9, mutation 6559 classified pixels, missing baseline rejected and restoration/hash verification passed. Integrated tree verified, deployment successful.
- DP-05 desktop Light/PT ten-pixel budget remains narrowly scoped. No common cause demonstrated.

## Hypotheses and disposition

Compare repeated samples and environment metadata before changing a variable. Rounded control borders, subpixel geometry, font rasterization and compositor state are hypotheses, not findings. Preserve production rendering and existing test contracts. Remove temporary matrix before any proposed integration; do not merge diagnostic candidate. If samples do not reproduce failure, retain INCONCLUSIVE and report the denominator, not a resolved issue. No arbitrary reruns, automatic snapshots or new permanent workflow. #143 remains open.
