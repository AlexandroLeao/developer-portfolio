# DP-01 Reference Captures

Captured on 2026-12-02 from a local Vite production build of [`d24c4491db3b5115f6b68e8abfd6e42d6c9fea7d`](https://github.com/AlexandroLeao/developer-portfolio/tree/d24c4491db3b5115f6b68e8abfd6e42d6c9fea7d) using Node.js 24.22.3 and Playwright 1.65.0 with Chrome Headless Shell 158.0.8127.18 on Linux. The images are viewport captures at device scale factor 1, retained with this documentation. DPR, touch and reduced-motion settings are defined in the capture script. The mobile viewports simulate layout and touch in Chromium.

| Capture | Viewport | Theme | Locale | State |
| --- | --- | --- | --- | --- |
| [Desktop light](home-1440-light-pt.png) | 1440×900 | Light | pt-BR | Initial hero and inline header |
| [Desktop dark](home-1440-dark-en.png) | 1440×900 | Dark | en | Initial hero and inline header |
| [Mobile light](home-375-light-pt.png) | 375×812 | Light | pt-BR | Initial hero and menu toggle |
| [Mobile dark](home-375-dark-en.png) | 375×812 | Dark | en | Initial hero and menu toggle |
| [Technology catalog](catalog-react.png) | 1440×900 | Light | pt-BR | Front-End category, React pressed with details visible |
| [AMI-108](dialog-ami-108.png) | 1024×768 | Light | pt-BR | Native project dialog open at top, no vertical overflow |
| [Adventure Files](dialog-adventure-files.png) | 375×812 | Dark | en | Project chosen on narrow selector, dialog open at top with overflow fallback |

## Reproduce

Use the documentation checkout containing [capture.mjs](capture.mjs). Its application inputs match the captured revision. To reproduce against the exact Git tree separately, serve a build of that SHA on the preview URL and run the script from the documentation checkout.

```bash
npm ci
npx playwright install --only-shell chromium
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
# In another terminal, from the same repository:
node docs/evidence/dp-01/capture.mjs
```

The script starts fresh browser contexts, sets locale and theme before React initializes, emulates reduced motion to stabilize the mascot, reveals and carousel, waits for fonts and viewport images to decode, and renders the same seven PNGs. Set `DP01_BASE_URL` if the preview port differs. A writable `PLAYWRIGHT_BROWSERS_PATH` can be used consistently for installation and execution.

The images show public interface content in the viewport only. Certificate views, contact details and downloaded documents are outside the matrix. These frames support inventory review. Automated image comparison and tolerance decisions belong to DP-05.

## Verification checkpoint

- DP-01 was accepted on 2026-12-02 and integrated by squash merge at `a18645ebf12c3e7c9c2a6183f7314fc8e312b377`. Its integrated Git tree matches reviewed candidate `39ef4e2b54ca4d53e37362a0412231ebf5c57316`. [PR #127](https://github.com/AlexandroLeao/developer-portfolio/pull/127) · [Technical acceptance](https://github.com/AlexandroLeao/developer-portfolio/pull/127#issuecomment-7360184936) · [Closed Issue #126](https://github.com/AlexandroLeao/developer-portfolio/issues/126)

- Issue [#126](https://github.com/AlexandroLeao/developer-portfolio/issues/126) and the [design system](../../design-system.md) track the scope and evidence.
- On the captured SHA, `npm ci`, `npm run lint` and `npm run build` passed. Vitest passed 84 tests in 14 files. Playwright listed and passed 25 Chromium tests in three files, including four project details at 1024×768, 1280×720 and 1440×900 in both languages.
- A focused check at 375×600 confirmed usable vertical scrolling and Escape focus restoration for AMI-108 and Adventure Files. The short-height CSS selector has no matching dialog elements in the baseline.
- Prior integration evidence from PR [#125](https://github.com/AlexandroLeao/developer-portfolio/pull/125) is dated to that change. [CI](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/46967358045), [browser E2E](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/46967357996), [Lighthouse](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/46967357987) and [post-merge Docker](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/46968850844).
- The [baseline Vercel deployment](https://vercel.com/alexandroleaos-projects/developer-portfolio/ESnco2m9HtdZi64wvbFSXHUhfuhU) reported success, and the production HTML served the same hashed JS and CSS filenames as the local build on 2026-12-02. This check was limited to the deployment status and HTML references.
