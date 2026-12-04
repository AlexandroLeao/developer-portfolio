# DP-03 verification — 2026-12-04

The workshop was reviewed on `feat/dp-03-storybook` from `ba5e98a84ca360619c20ba4ec2596b9c59691765`, against `main` at `2de29f3deed7a2d0e2ea437d124571f309290afc`. Local checks used Linux, Node 24.22.3, npm 11.19.1, Playwright 1.65.0 and Chrome Headless Shell 158.0.8127.18. The draft PR identifies the candidate commit and links its CI jobs and artifacts. [PR #132 checks](https://github.com/AlexandroLeao/developer-portfolio/pull/132/checks)

## Two distinct browser failures

- At `41c21d5`, the preflight completed both builds and installed Chromium, then timed out before executing any case. Running the original Vite preview command from `storybook-tests/` reproduced a listener with an HTTP 404 for `/iframe.html`. Running the corrected command from the repository root gave HTTP 200 for the manager, iframe and index. The old run reported readiness timeout without a response status. The local cwd comparison explains how the available server failed its readiness probe. The 30-second limit was retained. [Original job](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47240370635/job/144730097012)
- At `ba5e98a`, CI and local execution reached the same result of eight passing cases and one failing smoke case. The preview template always includes the hidden `.sb-errordisplay` element. Counting DOM nodes caused a false failure on the first story. The test now checks visible rendering, hidden error UI, exact indexed IDs and browser/network errors per story. Playwright's debug logs showed the suite starting and stopping the server. The loopback port was free afterward. [Second job](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47334009036/job/145044613810)

## Browser coverage

| Check | Observed local result |
| --- | --- |
| Header | Mobile open, outside pointer and Escape dismissal, PT/EN and document language. Desktop anchors and scroll/theme transitions in the manager. |
| AMI-108 | Native dialog at 1024×768, labs visible, height ≤752 px, Escape and focus return. |
| Adventure Files | At 375×812, scrolling moved the dialog and the sticky close button remained in view. |
| ContactModal | Initial focus, both Tab wrap directions, Escape, focus return and scroll lock release. |
| Mascot | Real responsive artwork loads, reduced-motion test toggles poke state and observes its reset. |
| Experience | Mobile selection updates `aria-pressed`. The volunteer card's Storybook interaction checks its related-project callback. |
| Certification | Synthetic value, Clipboard API, live success text and Escape. |
| ScrollProgress | 0 and 100, plus fresh state after manager navigation. |
| Manager | Three viewport presets, both globals, local Header changes and teardown during modal-to-story navigation. |
| Docs | Sidebar navigation, documentation and interactive icon control verified. All 13 Docs headings rendered during the local walkthrough. |
| Index and assets | Exact set of 28 story IDs and 13 Docs IDs, all stories rendered, no errors or external requests during the sweep. Separate check confirms the Devicon font and glyph. |

## Dependencies and artifact review

`npm ci --strict-peer-deps` succeeded without changing the lockfile. The committed lock was byte-identical to the preflight artifact (`ee350315f4fdce6ef3d98a562d9e8cda0b5329a58f556dc242fd41d448b2d931`). The manifest matches the root lock entry. All 299 original entries kept their versions. The 160 added entries include the three exact Storybook development dependencies, platform-specific optional `esbuild` packages made reachable by build tooling, and bundled WASI entries represented by the parent tarball. Every entry with a resolved URL points to npm and has integrity metadata. The three direct Storybook packages are MIT-licensed. The new transitive entries declare permissive licenses, and the local font license files travel with the assets. [Resolver artifact](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47240370635/artifacts/15791467329)

`npm audit --omit=dev` reported zero advisories on main and the candidate. Full `npm audit` reported one critical and nine moderate package findings already present on main, plus one moderate `glob` finding in the candidate. The pre-existing critical report concerns Windows subprocess handling in ESLint's dependency tree. The new `glob` dependency belongs to Vite's optional React docgen plugin, which the workshop disables with `reactDocgen: false`. Storybook builds use trusted repository inputs. The lock was retained to avoid overriding an untested transitive major. Revisit this result on the next dependency review. [cross-spawn advisory](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) · [glob advisory](https://github.com/advisories/GHSA-qxr8-q827-836c)

The Storybook artifact includes the public fonts and images used by the components, and the existing public contact links. It excludes the production résumé PDFs and social card. The generated HTML, JS and asset inventory were checked for credential values, common secret markers, private Figma URLs, environment files, and source maps. The credential example uses the synthetic `example.invalid` host and a synthetic verification code. Automatic requests seen in the smoke run and visual walkthrough were same-origin. Storybook telemetry is disabled in config and CI.

## Production comparison

| Artifact | `main` | DP-03 candidate | Local comparison |
| --- | ---: | ---: | --- |
| Application JS | 411,733 bytes | 411,733 bytes | Byte-identical contents. CSS dependency updates the hashed filename. |
| Application CSS | 48,581 bytes | 46,715 bytes | 1,866 bytes smaller after limiting Tailwind source discovery to application files. The removed utility rules came from files outside the application. |
| Application gzip (Vite) | JS 131.62 kB / CSS 9.35 kB | JS 131.62 kB / CSS 9.17 kB | Same JS and smaller CSS. |

`dist/` contains the portfolio only. It has no Storybook manager, fixture marker or workshop import. `storybook-static/` contains the manager and iframe. Application source differs only in Tailwind source directives. Docker's final Nginx stage still copies `dist/`, and the Vercel configuration remains unchanged. Both outputs are ignored by Git. The application suite passed 84 Vitest tests and 25 Chromium tests locally. Docker, Lighthouse and Vercel results for the candidate are tracked in the draft PR checks. The local container build required a session-only CA mount and built successfully, but the local Docker daemon failed to publish its smoke-test port. [PR #132 checks](https://github.com/AlexandroLeao/developer-portfolio/pull/132/checks)

## Visual inspection

Screenshots are representative Canvas states at device scale factor 1 with reduced motion. Compare them with [DP-01 application captures](../dp-01/README.md) and the reviewed [DP-02 specifications](../dp-02/native-execution.md#visual-qa-and-prototype-closure). The reviewed states showed no blocker or major discrepancy. The placeholder sections in the Header fixture and the empty surrounding dialog Canvas are informational differences from the composed portfolio.

| Capture | Viewport and settings |
| --- | --- |
| [Header desktop](header-desktop.webp) | 1440×900, Light/PT-BR |
| [Header mobile menu](header-mobile.webp) | 375×812, Dark/EN |
| [ProjectCard](project-card.webp) | 1024×768, Light/EN |
| [AMI-108 dialog](ami-108.webp) | 1024×768, Light/PT-BR |
| [Adventure Files dialog](adventure-files.webp) | 375×812, Dark/EN |
| [ContactModal](contact-modal.webp) | 375×812, Dark/EN |
| [ExperienceTimeline](experience-timeline.webp) | 1440×900, Light/PT-BR |
| [Synthetic certification dialog](certification.webp) | 1024×768, Dark/EN |

DP-03 evidence covers Chromium and the listed states. Cross-browser verification, baseline image diffs and a broader accessibility audit remain separate roadmap stages.

## Dependency hardening — 2026-12-04

This follow-up starts from the technically reviewed `d9da7f27007f59a3273e1659a79868a514e94ac0`. The preceding sections record the earlier validation. The hardening commit changes the lockfile and documentation. The PR records the final SHA, checks and artifact. [Technical review](https://github.com/AlexandroLeao/developer-portfolio/pull/132#issuecomment-7412517027)

| Revision | Full npm audit package findings | Distinct advisories | `npm audit --omit=dev` |
| --- | --- | ---: | ---: |
| `main` at `2de29f3` | 1 critical, 9 moderate | 4 | 0 |
| Audited `d9da7f2` | 1 critical, 10 moderate | 5 | 0 |
| Hardening candidate | 2 moderate | 3 | 0 |

The audit counts affected package names, including parents of vulnerable dependencies. All five advisories below concern transitive development tooling. The production audit result is a point-in-time view of registry advisories.

| Advisory and affected path | Action and applicability |
| --- | --- |
| [GHSA-ghv9-86vm-4v8m / CVE-2026-137199](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) and [GHSA-m6qr-m48x-3xhh / CVE-2026-137198](https://github.com/advisories/GHSA-m6qr-m48x-3xhh). ESLint → `cross-spawn@7.0.6`. | Patched in `7.1.0`. `npm update cross-spawn --package-lock-only` resolved `7.1.2` within the previous consumer's `^7.0.6` range. Its engines allow Node 24, and its dependencies and MIT license were checked. Both advisories involve Windows process execution with untrusted arguments. Linux lint was verified. This environment had no Windows runner for a benign installation and lint smoke. |
| [GHSA-g3hv-75wg-m249 / CVE-2026-118764](https://github.com/advisories/GHSA-g3hv-75wg-m249) and [GHSA-c859-jr93-m5j4 / CVE-2026-140006](https://github.com/advisories/GHSA-c859-jr93-m5j4). Previously ESLint, `@eslint/config-array` and `@typescript-eslint/typescript-estree` → `minimatch@10.2.6`. In the workshop, docgen → `glob@13.0.7` → `minimatch@10.2.6`. | Updated ESLint `10.13.0` → `10.16.0` and TypeScript ESLint `8.72.0` → `8.74.0` within the current manifest ranges. The lint chains now resolve `minimatch@11.0.10`, above the fixes in `11.0.1` and `11.0.8`. The docgen chain retains `10.2.6`. The advisories concern excessive matching work or incorrect interpretation of escaped inputs. |
| [GHSA-qxr8-q827-836c / CVE-2026-137196](https://github.com/advisories/GHSA-qxr8-q827-836c). `@storybook/react-vite@10.6.10` → `@joshwooding/vite-plugin-react-docgen-typescript@0.7.0` → `glob@13.0.7`. | Patched in `14.0.6`. Storybook `10.6.10` is the newest published 10.x and still requests `^0.7.0`. The independently published docgen plugin `0.9.1` replaces `glob` with `tinyglobby`, but falls outside Storybook's declared range. Storybook 11 removes this dependency from the React/Vite framework and requires a separate migration assessment. |

**Proposed exception, pending maintainer acceptance.** Retain `glob@13.0.7` and its `minimatch@10.2.6` until a supported upgrade is available. The moderate advisories can cause excessive CPU use or incorrect pattern matching if crafted inputs reach those APIs. The React/Vite preset imports the docgen plugin only for `reactDocgen: 'react-docgen-typescript'`. DP-03 explicitly sets `reactDocgen: false`. The plugin's `globSync` call reads file patterns and `ignore` from build configuration. Canvas and Docs visitors have no route to pass glob inputs to the build. Keep configuration and inputs under repository review, retain the read-only CI job and runner timeout, and rerun the audit before enabling docgen or accepting externally supplied build patterns. The static portfolio output contains neither package. The maintainer should reassess by **2027-01-03**, or sooner if an advisory, Storybook 10 release, dependency contract or build input changes. Prefer an in-range fix, then evaluate a supported Storybook migration in separate reviewed work.

The npm resolver changed only the development tooling closure, updating 16 existing entries and adding four (459 → 463 total). The changed entries declare Apache-2.0, BlueOak-1.0.0, MIT or ISC licenses and declare no new install scripts or platform constraints. The dependency manifest and runtime declarations were preserved. A strict reinstall retained the lockfile hash. The published `resolved` URLs and integrity fields were checked separately from the vulnerability audit. The optional platform binaries and the existing esbuild lifecycle warning remain in the graph. `npm audit signatures` verified 340 package signatures and 148 attestations. The rebuilt `dist/` matched the audited candidate byte for byte. No test counts or workflow thresholds changed. [PR #132 checks](https://github.com/AlexandroLeao/developer-portfolio/pull/132/checks)

If rollback is needed before integration, revert the hardening commit on the draft branch and treat the restored Windows advisories as open before scheduling integration.

## Integration checkpoint — 2026-12-04

The maintainer explicitly accepted the proposed, development-only risk exception on 2026-12-04, with review by 2027-01-03 or sooner if the documented conditions change. See the [technical hardening review](https://github.com/AlexandroLeao/developer-portfolio/pull/132#issuecomment-7412823400), [maintainer decision](https://github.com/AlexandroLeao/developer-portfolio/pull/132#issuecomment-7412922351) and open [security maintenance Issue #133](https://github.com/AlexandroLeao/developer-portfolio/issues/133). This is a limited exception, not a permanent security waiver.

The final candidate `e0acd82bfd0af064546dd354c847c02499bcc510` passed all five Actions workflows and Vercel Preview (84 unit, 25 application Chromium and 12 Storybook browser cases). [PR #132](https://github.com/AlexandroLeao/developer-portfolio/pull/132) was squash-merged at [`5f69636`](https://github.com/AlexandroLeao/developer-portfolio/commit/5f696368572e9f6d8f07a408c8ddcce86eb3b1c4). Main was verified at the merge SHA; the package manifest, lockfile, production stylesheet, Storybook workflow and browser suite matched the accepted candidate by blob SHA. [Issue #130](https://github.com/AlexandroLeao/developer-portfolio/issues/130) closed and [post-merge Vercel status](https://vercel.com/alexandroleaos-projects/developer-portfolio/6jrkw8aAHFb1ib6qYHFnF8UX8zAC) succeeded. The historical local Windows smoke remains not verified; public Storybook deployment remains a separate decision. DP-04 is tracked in [Issue #134](https://github.com/AlexandroLeao/developer-portfolio/issues/134).
