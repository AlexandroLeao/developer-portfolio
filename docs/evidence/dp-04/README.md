# DP-04 browser matrix

The baseline is [`f397aa0`](https://github.com/AlexandroLeao/developer-portfolio/commit/f397aa079133934ef70edb38de1dffa2d40fc23e), the squash merge of [documentation PR #135](https://github.com/AlexandroLeao/developer-portfolio/pull/135). Its five Markdown files passed scope and relative link review, all five workflows and Vercel Preview. [Post-merge Vercel deployment](https://vercel.com/alexandroleaos-projects/developer-portfolio/8KmWp3m25dqHANYPdLesS6h252mD)

The original Chromium-only suite passed 25/25 in 44.0 s on Debian 13 using Node 24.22.3, npm 11.19.1 and Playwright 1.65.0. The browser versions in that Playwright release are Chrome Headless Shell 158.0.8127.18, Firefox 159.0 and WebKit 27.2. GitHub uses hosted `ubuntu-latest` runners and installs the selected engine and its operating-system dependencies with Playwright. [Draft PR #136](https://github.com/AlexandroLeao/developer-portfolio/pull/136)

## Inventory

The desktop presets use 1280×720. Light/PT-BR is the fresh-context default. Functional and axe cases vary locale, theme and layout where relevant, including 375×812, 1024×768 and 1440×900. The viewport sweeps additionally exercise 768 px and 1280 px widths. A range of two IDs represents two independent cases. The initial matrix listed 25 cases per engine. The final matrix lists 27 per engine, with one independent desktop-dialog case per viewport.

| IDs | Scenario | File | Viewport | Locale and theme | Browser contract |
| --- | --- | --- | --- | --- | --- |
| 01 | Contact dialog keyboard focus, wrap and restoration | accessibility-and-layout | Desktop | PT/light | Focus, custom modal, keyboard events |
| 02 | Contact and project destinations | accessibility-and-layout | Desktop | PT/light and EN/light | Localized links and attributes |
| 03 | Adventure Files keyboard open, Escape and focus restoration | accessibility-and-layout | Desktop | PT/light | Native dialog, portal and focus |
| 04 | Mascot and reveal reduced motion | accessibility-and-layout | Desktop | PT/light | Media query, animation and transition styles |
| 05 | Horizontal overflow across sections | accessibility-and-layout | 375/768/1280 widths | PT/light | Viewport, scroll and overflow measurements |
| 06 | AMI-108 catalog selection and dialog layout | accessibility-and-layout | 375/768/1280 widths | PT/light and EN/dark | Catalog, storage, locale, overflow, native dialog |
| 07a/07b/07c | All four project dialogs fit | accessibility-and-layout | 1024×768, 1280×720 and 1440×900, respectively | PT/light and EN/dark | Carousel, native dialogs, scroll and focus |
| 08/14 | axe homepage light | axe-accessibility | Desktop | PT/light and EN/light | axe-core, computed styles and DOM |
| 09/15 | axe homepage dark | axe-accessibility | Desktop | PT/dark and EN/dark | axe-core, theme and settled styles |
| 10/16 | axe contact dialog | axe-accessibility | Desktop | PT/light and EN/light | axe-core, custom modal |
| 11/17 | axe Adventure Files dialog | axe-accessibility | Desktop | PT/light and EN/light | axe-core, native dialog |
| 12/18 | axe AMI-108 engineering labs dialog | axe-accessibility | Desktop | PT/light and EN/light | axe-core, native dialog |
| 13/19 | axe certification detail | axe-accessibility | Desktop | PT/light and EN/light | axe-core, native dialog |
| 20 | axe mobile homepage | axe-accessibility | 375×812 | PT/light | axe-core, responsive layout |
| 21 | Homepage and language switch | portfolio | Desktop | PT/light → EN/light | Localized content, document language |
| 22 | Theme toggle | portfolio | Desktop | PT/light → dark → light | Document class and theme state |
| 23 | Adventure Files details and close control | portfolio | Desktop | PT/light | Localized content, native dialog |
| 24 | PT and EN PDF downloads | portfolio | Desktop | PT/light → EN/light | Download event, filenames |
| 25 | Mobile menu and project selection | portfolio | 375×812 | PT/light | Disclosure, anchors, selection state |

All three files are under [`e2e/`](../../../e2e/). The suite checks existing link targets without following contact or project links. It has no browser clipboard permission prerequisite. Clipboard feedback remains covered by the workshop's synthetic-certification case. Timeline, mascot, image and font states retain their unit and Storybook coverage. Existing axe checks are automated assertions over selected states. A broader accessibility audit belongs to DP-06.

## Initial findings and retest

- The first workflow revision put a runner-temporary path at job scope and Actions rejected it before creating jobs. Moved the expression to the steps that write and read the report. [Rejected run](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47350799116) · [First valid matrix](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47351035558)
- On Debian 13, Firefox returned `browserContext.newPage: Target crashed` before navigating and browser diagnostics reported `/proc/self/uid_map: EROFS`. WebKit initially needed missing Debian shared libraries. After installing those into the task workspace, the WebKit suite ran and passed 24/25 in 2.0 min. The remaining test hit the 30 s budget while clicking the AMI-108 trigger in the later viewport sweep. Its trace showed that the locator resolved and was stable. The case combined four projects, two locales and three viewports in one test. A separate test per viewport preserves the click, native-dialog, no-overflow and Escape assertions, with an isolated browser context and the same 30 s timeout. The initial trace stays local because the captured network and DOM can contain certificate data.

The first valid Ubuntu matrix passed all 25 cases on each engine. The browser jobs took 1 min 26 s (Chromium), 2 min 11 s (Firefox) and 1 min 58 s (WebKit). It used 5 min 35 s of runner time with a parallel wall time of approximately 2 min 12 s. The local WebKit dialog retest passed all three isolated viewport cases in 26.2 s. The draft PR records the final SHA matrix, job timings and result artifacts separately from these baseline measurements. [First matrix logs](https://github.com/AlexandroLeao/developer-portfolio/actions/runs/47351035558) · [Final PR checks](https://github.com/AlexandroLeao/developer-portfolio/pull/136/checks)

## Execution and CI

Run `npm ci --strict-peer-deps`, install the engines with `npx playwright install --with-deps chromium firefox webkit`, then run `npm run test:e2e`. Use `npm run test:e2e -- --project=chromium` for the fast path and substitute `firefox` or `webkit` to reproduce a single engine. To inspect the list without installing browser executables, run `npx playwright test --list`.

The [browser workflow](../../../.github/workflows/playwright.yml) creates independent Node 24 jobs with one worker each, read-only repository access, a 15-minute job budget and at most one retry. A test that passes on retry fails the CI gate. Browser versions appear in the logs, and per-engine artifacts contain case names, statuses, attempt counts and durations with seven-day retention. Local traces are available for failures and retries. CI diagnostics can contain portfolio data, so the uploaded summaries omit raw traces, screenshots, captured DOM, network bodies and error attachments.

Playwright runs managed headless builds. Linux WebKit coverage does not establish behavior in Safari on Apple platforms. The Chromium and Firefox builds cover the reported versions and environment. Mobile viewport checks cover responsive layout with emulation. The same viewports, explicit locale/theme, local fonts and reduced-motion setup can inform the later visual-regression phase.

The public repository uses standard Linux runners, which GitHub provides without Actions-minute charges for public repositories. The matrix spends runner time on three independent installs and suites. The other workflows and the Chromium workshop remain separate. [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)

The dependency manifest and lockfile retain the DP-03 security controls. The full npm audit returned two moderate package findings and the production audit returned zero. [Issue #133](https://github.com/AlexandroLeao/developer-portfolio/issues/133) retains the scope and 2027-01-03 review deadline.

To roll back after integration, revert the DP-04 PR through review. That restores the previous Chromium job and removes the DP-04 changes together.

## Integration checkpoint — 2026-12-04

The final candidate [`f8e5d6e`](https://github.com/AlexandroLeao/developer-portfolio/commit/f8e5d6e2ccff95707177247853d85bf895a09443) passed the five Actions workflows and Vercel Preview. The independent reviewer verified 27/27 first-attempt cases per engine (81 total), 84 Vitest and 12 Storybook cases, with no retries or skips in the final browser logs. The checked-out synthetic merge and candidate share Git tree `ad0f28e41893540f831a8266c985a2b501be5c9a`. The [technical review](https://github.com/AlexandroLeao/developer-portfolio/pull/136#issuecomment-7414375067) distinguishes direct log/configuration verification from executor-reported local tests, artifact inspection and byte comparisons.

After the [maintainer's explicit acceptance](https://github.com/AlexandroLeao/developer-portfolio/pull/136#issuecomment-7414432907), [PR #136](https://github.com/AlexandroLeao/developer-portfolio/pull/136) was squash-merged at [`1fcf351`](https://github.com/AlexandroLeao/developer-portfolio/commit/1fcf351394c0773068919223863d405953c05067). Main was verified at that SHA and its entire Git tree matched the candidate. [Issue #134](https://github.com/AlexandroLeao/developer-portfolio/issues/134) closed; [post-merge Vercel deployment](https://vercel.com/alexandroleaos-projects/developer-portfolio/AbcNWi47xp1eLzDWzTfTfrrX6ebq) reported success. The [security follow-up #133](https://github.com/AlexandroLeao/developer-portfolio/issues/133) remains open, with its existing controls and review deadline of 2027-01-03. [DP-05 #137](https://github.com/AlexandroLeao/developer-portfolio/issues/137) is the next scoped milestone. No new public workshop deployment or paid service was authorized.
