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
