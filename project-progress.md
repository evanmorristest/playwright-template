# Project Progress — Playwright Automation Framework Template

_Last updated: 2026-07-23 (BDD folders consolidated under bdd/)_

---

## 1. What This Project Is

This is a **reusable Playwright test automation framework template**. It is designed to be a
general-purpose starting point that can be pulled to any machine and used almost immediately for
UI and API test automation.

The template ships with all the common functionality a testing project needs already built and
wired up. An engineer clones/pulls the repo and then only has to write the parts unique to their
own application — primarily **page models** and **tests**.

### What It Will Be Used For

- Web UI automation testing
- API automation testing
- Hybrid UI + API testing (e.g. set up state via API, verify via UI)
- A standardised base so multiple projects/teams share the same structure and conventions

### Design Principles

- **Ready to use** — clone and start writing tests; no lengthy setup.
- **Easy for other engineers** — clear structure, strong defaults, good documentation.
- **Feature toggles** — every optional feature can be switched on/off from a central settings
  module. Heavier/opinionated features are **off by default** so the base stays lean, while
  still being present and documented ("kitchen sink, toggled off").
- **Self-documenting** — README, AGENTS.md, and CLAUDE.md explain how to use and extend it.

### Key Decisions

- **Scope:** Web + API.
- **Stack:** TypeScript.
- **Template style:** Kitchen-sink — everything included, heavier features disabled by default,
  controlled via a typed settings/feature-flags module.
- **Configuration approach:** A **single committed `.env` file** (NOT git-ignored) holds every
  setting and feature flag, so an engineer cloning the repo sees all available options in one
  place and misses nothing. Precedence: machine/CI env var → `.env` → code default.
  - Trade-off accepted by owner: because `.env` is committed, secrets entered into it would be
    committed to git. For a template this is the engineer's responsibility. A comment header in
    `.env` (and a note in the README) will warn engineers not to commit real secrets and to use
    a machine/CI override or their own git-ignored override file for credentials.
- **Logging:** Lightweight custom wrapper around `console`; level via `LOG_LEVEL` env var.
- **Reporting:** Playwright HTML report + Allure (wired up but toggled off by default).
- **Architecture — hide the engine:** All framework internals live under `framework/`, separated
  from the code an engineer writes (`pages/`, `tests/`). Engineers import from a single entry
  point (`@framework`). Goal: an "empty framework" where the machinery reads like an installed
  package the engineer doesn't need to open.
- **Code style — explanatory comments:** Every class and function gets a comment above it
  explaining its purpose, so an interested engineer can understand how it works.

---

## 2. Feature List — CONFIRMED (20 active; 1 parked)

Legend: ⬜ Not started · 🟡 In progress · ✅ Complete · ⏸️ Deferred/optional

**Stack:** TypeScript. The features below are locked in for implementation. "Toggleable"
features are wired to the central settings module and default **off**.

### Core infrastructure
- ✅ 1. Central settings / feature-flags module _(backbone for all toggles)_ — `settings.ts`
- ✅ 2. Authentication state reuse (`auth/auth.ts` + conditional `setup` project; multi-role capable)
- ✅ 3. Environment management (typed `.env` loader `env.ts` with fail-fast validation)
- ✅ 4. Custom fixtures architecture (`fixtures/test.ts` — `log` fixture; grows each phase)
- ✅ 5. Configurable logging (`logger.ts`; levels incl. TRACE for framework internals.
  Logs appear in the HTML report via Playwright's stdout capture.)

### Page & interaction layer
- ✅ 6. Page Object Model base class (`core/BasePage.ts` — lifecycle + logged interaction helpers)
- ✅ 7. Custom locator/action helpers (`helpers/actions.ts` — logged, context-rich errors)

### Assertions & test authoring
- ✅ 8. Custom `expect` matchers (`assertions/matchers.ts` — typed, extends `@framework` expect)
- ✅ 9. Wait / polling utilities (`helpers/wait.ts` — `waitForCondition`/`waitForResult` with backoff)
- ✅ 10. BDD / Gherkin layer (`framework/bdd/` + conditional `bdd` project; `playwright-bdd`, toggleable)

### Reporting & diagnostics
- ✅ 11. Rich reporting (`reporting/reporters.ts` — HTML always on; Allure added when `ALLURE_ENABLED=true`)
- ✅ 12. Auto-artifacts on failure (screenshot/video/trace via config + **page-source HTML** via diagnostics)
- ✅ 13. Custom failure diagnostics (`reporting/diagnostics.ts` — console + network + page state, masked, on failure)
- ✅ 14. Test tagging & grouping (`@smoke`/`@regression`/`@wip` conventions + npm run scripts)
- ✅ 15. Performance / web-vitals capture (`reporting/webVitals.ts` — native Performance API, no dependency)

### Reliability & data
- ✅ 16. Retry & flake handling (configurable `RETRIES` + `reporting/flakyReporter.ts` summary)
- ✅ 17. Test data cleanup registry (`data/cleanupRegistry.ts` + `cleanup` fixture, LIFO, gated)
- ✅ 18. Secret masking (`mask.ts`; redacts logs AND report attachments — verified end-to-end in Phase 5)

### Quality gates (toggleable)
- ✅ 19. Accessibility & visual testing (`quality/a11y.ts` axe + `quality/visual.ts` snapshots; toggleable, no-op when off)

### Documentation
- ✅ 21. Template docs: root `README.md` (clone-and-go template) + `framework/README.md` (feature
  reference) + root `CLAUDE.md` (test authors) + `framework/CLAUDE.md` (engine maintainers).
  _AGENTS.md not created — superseded by the two-CLAUDE split; can be added later if wanted._

### Considered but NOT selected (deferred / future work)
- **Test management integration** (TestRail / Xray / Azure Test Plans) — _deferred to future work._
- Component objects · API request client · Test data / Faker factories · Database seed hooks ·
  CI pipeline templates · Sharding config · Blob report merge · CI annotations reporter ·
  Docker/devcontainer · Environment pre-flight health check · Auth token/JWT helpers ·
  Data-driven helpers · Clock/time mocking · Geolocation/locale presets ·
  Cross-browser/device matrix · Known-flaky quarantine · Email/SMS/OTP testing ·
  Self-healing locators · Notifications · i18n helpers · CLI scaffolding ·
  Soft-assertion helpers · Mobile emulation · Network mocking

---

## 3. Work Completed

**Current phase:** Phase 10 complete ✅ — **all planned features done** (20 active; linting/#20 parked).

| Date       | Item | Notes |
|------------|------|-------|
| 2026-07-21 | Project kickoff & feature discussion | Agreed scope (Web + API) and kitchen-sink template style. Created this progress file. |
| 2026-07-21 | Feature selection confirmed | Locked in 20 features (13 core + 7 from second research round). See Section 2. |
| 2026-07-21 | Feature set finalised (21) | TypeScript confirmed. Allure wired up but toggled off. Test management integration deferred to future work. Logging + linting/formatting pulled back in. |
| 2026-07-21 | Config approach decided | Single committed `.env` file holds ALL settings + feature flags (Option B). Secret hygiene is the engineer's responsibility; warning header to be included. |
| 2026-07-21 | **Phase 0 — Scaffold complete** ✅ | Created `package.json`, `tsconfig.json` (with `@framework` alias), base `playwright.config.ts`, committed `.env` (all keys + secrets warning header), `.gitignore` (ignores `.auth/`, keeps `.env`), `framework/index.ts` barrel, engineer folders (`pages/ tests/ features/ steps/ examples/`), and a scaffold smoke test. Verified: `npm install` OK, `tsc --noEmit` clean, `playwright test` passes 1/1. |
| 2026-07-21 | **Phase 1 — Core infrastructure complete** ✅ | Built `constants/` (env keys, defaults, derived types — no magic values), `config/env.ts` (typed fail-fast env getters — only module reading process.env), `config/settings.ts` (single typed settings object), `logging/logger.ts` (level-based, incl. TRACE for framework internals), `logging/mask.ts` (secret/PII redaction), `fixtures/test.ts` (extended `test` + `log` fixture). Refactored `playwright.config.ts` to read from `settings`. Features done: #1, #3, #4, #5, #18. Verified: `tsc` clean; INFO run shows only user logs + TRACE hidden; `LOG_LEVEL=TRACE` override reveals framework logs (precedence works); masking redaction test passed. |
| 2026-07-21 | tsconfig modernised | Fixed deprecated options flagged by editor (removed in TS 7.0): `moduleResolution "Node"` → `NodeNext` (+ `module: NodeNext`), removed deprecated `baseUrl` (paths now `./`-prefixed), added explicit `types: ["node"]` so `process` resolves in editors. Verified `tsc` clean + tests pass. |
| 2026-07-22 | **Phase 2 — Authentication reuse complete** ✅ | Built `framework/auth/auth.ts` (plumbing: `authStatePath(role)`, `credentialsFor(role)`, `saveAuthState(page, role)` — role-capable). Wired `playwright.config.ts` to conditionally add a `setup` project + `dependencies` + `storageState` when `AUTH_REUSE_ENABLED=true` (main project `testIgnore`s `*.setup.ts`). App-specific login stays in engineer space: added `examples/auth.setup.example.ts` to copy into `tests/auth.setup.ts`. Feature done: #2. Verified: default (auth off) passes; with auth ON a temp setup ran first, saved `.auth/state.json`, and chromium reused it (2/2 passed). Installed Chromium via `npx playwright install chromium` (browsers weren't present). |
| 2026-07-22 | **Phase 3 — Page & interaction layer complete** ✅ | Built `core/BasePage.ts` (abstract base: `page` + scoped logger + `path`; `goto`/`waitUntilReady`/`title`/`url`; protected logged `click`/`fill`/`readText`), `helpers/actions.ts` (`clickElement`/`fillField`/`getText`/`isVisible` — TRACE logging + context-rich errors, no reinvented waiting), `helpers/wait.ts` (`waitForCondition`/`waitForResult` with backoff), `common/time.ts` (`sleep`), and `POLLING` constants. Features done: #6, #7, #9. Verified via temp spec (4/4 passed): actions drive the DOM, polling resolves + times out correctly, BasePage constructs. `tsc` clean. |
| 2026-07-22 | Reference examples added | Added `examples/pages/LoginPage.example.ts` + `DashboardPage.example.ts` (page-model patterns), `examples/tests/login.spec.example.ts` (page-model-driven tests, web-first assertions, tags), `examples/tests/api-polling.spec.example.ts` (standalone `waitForResult`), and `examples/README.md` (style guide). Type-checked by `tsc`; excluded from the runner (only `tests/` runs). |
| 2026-07-22 | **Phase 4 — Custom expect matchers complete** ✅ | Built `assertions/matchers.ts` via `expect.extend` with `toBeWithinRange`/`toBeValidEmail`/`toBeValidUrl`/`toBeOneOf`, plus `PlaywrightTest.Matchers` global augmentation for full typing/auto-complete. Wired the extended `expect` through `fixtures/test.ts` so `@framework`'s `expect` carries them. Added `examples/tests/custom-matchers.spec.example.ts`. Feature done: #8. Verified (temp spec, 2/2): matchers pass, negate with `.not`, and emit helpful failure messages; `tsc` clean. |
| 2026-07-22 | **Phase 5 — Reporting & diagnostics complete** ✅ | Built `reporting/reporters.ts` (HTML always; Allure when `ALLURE_ENABLED=true`), `reporting/diagnostics.ts` (collects console+network; on failure attaches `console.log`/`network.log`/`page-state.txt`/`page-source.html`, all masked), `reporting/webVitals.ts` (native Performance API metrics attached as `web-vitals.json`). Overrode the `page` fixture (only engages for page tests — API tests don't launch a browser). Added `allure-playwright` dep + `wip`/`allure:*` npm scripts. Features done: #11–#15; #18 extended to reports. Verified (JSON reporter): all attachments present on failure; screenshot/video auto-attach; Allure toggles on/off; **masking of a page-logged secret confirmed by decoding the attachment** (`***REDACTED***`, raw secret absent). `tsc` clean. |
| 2026-07-22 | **Framework self-tests added** ✅ | Added isolated engine regression suite (in `framework/tests/`; originally `framework-tests/`, moved 2026-07-22) with its own `playwright.framework.config.ts` (run via `npm run test:framework`; NOT run by `npm test`). Covers mask, matchers, wait, env/settings, auth paths, diagnostics (via fake TestInfo — asserts masked attachments + none-on-pass), and web-vitals metric shape. 16/16 pass; isolation verified (`npm test` sees only `tests/`). This also closes the earlier gaps: diagnostics attachment + masking now regression-tested, and web-vitals content asserted. |
| 2026-07-22 | **Phase 6 — Reliability & data complete** ✅ | #16: retries already configurable via `RETRIES`; added `reporting/flakyReporter.ts` (end-of-run summary of tests that passed only on retry) to the reporter list. #17: `data/cleanupRegistry.ts` (`register`/`runAll` — LIFO, error-tolerant) + a `cleanup` fixture that auto-runs teardowns after each test, gated by `DATA_CLEANUP_ENABLED`. Added 2 self-tests (18/18 green). Verified flaky reporter with a `testInfo.retry`-based flaky test (reported correctly); **incidentally confirmed trace-on-first-retry attaches** (earlier gap closed). `tsc` clean. |
| 2026-07-22 | Self-tests relocated | Moved `framework-tests/` → `framework/tests/` (via `git mv`) to reduce root folders; updated `playwright.framework.config.ts` `testDir` and removed the now-redundant tsconfig include. Verified: `tsc` clean, 18/18 self-tests pass, `npm test` still sees only `tests/`. |
| 2026-07-22 | **Phase 7 — Quality gates complete** ✅ | Built `quality/a11y.ts` (`checkAccessibility` via `@axe-core/playwright` — scans, attaches violations, fails on any) and `quality/visual.ts` (`checkVisual` via built-in `toHaveScreenshot`, no dep). Both **no-op when their flag is off** (`A11Y_ENABLED`/`VISUAL_ENABLED`), so calls can stay in tests and be toggled centrally. Added `@axe-core/playwright` dep, an example, and 3 self-tests (21/21 green — incl. flag-toggled enabled path proving axe fails on a real violation). No snapshot artifacts left behind. Feature done: #19. `tsc` clean. |
| 2026-07-22 | **Phase 8 — BDD / Gherkin complete** ✅ | Built `framework/bdd/index.ts` (Given/When/Then/… bound to the framework's `test` via `mergeTests`, so steps get our fixtures; exports the merged `test` for playwright-bdd). Added a `@framework/bdd` tsconfig alias (keeps `playwright-bdd` off the main barrel). `playwright.config.ts` adds a `bdd` project (via `defineBddConfig`, features + steps globs) **only when `BDD_ENABLED=true`**. Installed `playwright-bdd@9`, added `bddgen`/`test:bdd` scripts, git-ignored `.features-gen/`, and added `examples/features` + `examples/steps`. Feature done: #10. Verified: a temp feature/steps generated + ran green with our `log` fixture; BDD absent by default (0 `bdd` occurrences); `tsc` clean; 21 self-tests still green. |
| 2026-07-23 | **Phase 9 — Tooling PARKED** ⏸️ | ESLint + Prettier + Husky (#20) was built then removed at owner's request. Backed out all config files + `.husky/`, unset `core.hooksPath`, pruned the node_modules packages, and moved #20 to the deferred list (may return later). |
| 2026-07-23 | BDD folders consolidated | Moved root `features/` + `steps/` → `bdd/features/` + `bdd/steps/` (via `git mv`) to reduce root folders. Updated `defineBddConfig` globs, tsconfig include, and doc/example references. Verified: `tsc` clean, BDD runs green from the new paths, `npm test` (1) + self-tests (21) pass. |
| 2026-07-23 | **Phase 10 — Documentation complete** ✅ | Wrote `framework/README.md` (full per-feature reference + public API), rewrote root `README.md` as a clone-and-go template (quick start, rename steps, structure, `.env` flag table, running, reports), and added two `CLAUDE.md` files: root (test authors — golden rules, patterns) and `framework/` (engine maintainers — architecture rules + **two standing requirements: a self-test for every feature, and always use latest supported package versions**). Feature done: #21. |

---

## 4. How It's Going / Notes

- **2026-07-21** — Project started with a discussion of desired features. Owner provided an initial
  wishlist (auth reuse, logging, settings toggles, README/AGENTS/CLAUDE templates). A candidate
  top-20 feature list was produced. Next step: owner selects the features to implement, then an
  implementation plan is drawn up before any framework code is written.
- **2026-07-21** — Features finalised (21), full implementation plan drafted (Section 6), then
  **Phase 0 (scaffold) built and verified**. The toolchain runs, the `@framework` alias resolves,
  and a smoke test passes. Foundation is solid and ready for Phase 1 (settings module → env →
  logging + secret masking → custom fixtures). Going well and on track.
- **2026-07-21** — **Phase 1 (core infrastructure) built and verified.** The settings backbone,
  typed env loader, level-based logger, secret masking, and extended `test` fixture are all in
  place and the config now reads solely from `settings`. Design decision this phase: added a
  `TRACE` level (below `DEBUG`) so the framework's routine internal logs stay hidden unless
  explicitly enabled — engineers on `DEBUG` see only their own logs, while framework `WARN`/`ERROR`
  still always surface. On track.
- **2026-07-22** — **Phase 2 (authentication reuse) built and verified.** Framework owns the
  reuse plumbing (state paths, credentials, saving state, config wiring gated by the flag);
  engineers own only the app-specific login steps via a copied `*.setup.ts`. Multi-role is
  supported by naming state files per role. Verified the full setup→reuse pipeline works. Note:
  Playwright browser binaries had to be installed (`npx playwright install`) — this belongs in
  the README setup steps (Phase 10). On track.
- **2026-07-22** — **Phase 3 (page & interaction layer) built and verified.** `BasePage` gives
  page models a consistent base (logger, navigation, logged interaction helpers); action helpers
  add logging + clear errors without reinventing Playwright's auto-waiting; wait utilities cover
  non-DOM/eventual-consistency polling. Introduced `common/` (reusable `sleep`) per the reuse
  preference. All exercised by a temp spec and passing. On track — halfway through the feature
  list (9 of 21 done).
- **2026-07-22** — **Phase 4 (custom expect matchers) built and verified.** Reusable, fully-typed
  matchers extend the `@framework` `expect`; engineers get them (and their own additions) with the
  same import they already use. 10 of 21 features done. On track.
- **2026-07-22** — **Phase 5 (reporting & diagnostics) built and verified.** The template now
  produces rich failure evidence automatically: screenshots/video/trace plus console, network,
  page state, and full page source — all secret-masked — attached only on failure, with web-vitals
  captured per run when enabled and Allure available behind its flag. Chose the native Performance
  API over a `web-vitals` dependency. Overriding the `page` fixture keeps API-only tests
  browser-free. Verified attachments and secret redaction by decoding the JSON report. 15 of 21
  features done — reporting is a big usability win for engineers debugging failures. On track.
- **2026-07-22** — **Added framework self-tests** in an isolated folder (`framework/tests/`) with its
  own config, run only via `npm run test:framework` (kept out of engineers' `tests/`). 16 tests
  green. These lock in Phase 5 behaviour (diagnostics + masking) and other engine pieces against
  regression as we keep building. Convention going forward: add a self-test when changing the engine.
- **2026-07-22** — **Phase 6 (reliability & data) built and verified.** Retries stay env-driven;
  a flaky reporter now makes retry-flakiness visible at end of run. The cleanup registry + fixture
  give tests a simple, safe way to tear down data they create (LIFO, failures tolerated), toggled
  off-able. 17 of 21 features done. Remaining: BDD (#10), a11y/visual (#19), linting (#20), docs (#21).
- **2026-07-22** — **Phase 7 (quality gates) built and verified.** Accessibility (axe) and visual
  (snapshot) checks are available as simple `checkAccessibility`/`checkVisual` calls that stay
  dormant until enabled via `.env` — the no-op-when-off design means engineers add them once and
  flip them on per environment/run without touching test code. 18 of 21 features done. Remaining:
  BDD (#10), linting (#20), docs (#21).
- **2026-07-22** — **Phase 8 (BDD / Gherkin) built and verified.** Engineers who prefer Gherkin can
  write `.feature` files + step defs (via `@framework/bdd`), and steps share the same fixtures as
  normal tests thanks to `mergeTests`. Fully gated: no `playwright-bdd` in the main import path and
  no `bdd` project unless `BDD_ENABLED=true`. Run with `npm run test:bdd`. 19 of 21 features done —
  only tooling (#20) and docs (#21) remain. On track.
- **2026-07-23** — **Tooling (#20) parked** at owner's request and fully backed out (config, hooks,
  and node_modules packages removed) — may return later.
- **2026-07-23** — **Phase 10 (documentation) complete — PROJECT COMPLETE.** Four docs written:
  `framework/README.md` (feature reference), a clone-and-go root `README.md`, and two audience-split
  `CLAUDE.md` files (test authors vs engine maintainers). The framework `CLAUDE.md` codifies the two
  standing rules the owner asked for: every feature must have a self-test, and always use the latest
  supported package versions. **All 20 active features are done** (linting #20 parked). The template
  is ready to clone, rename, and use. Possible follow-ups: `AGENTS.md`, CI pipeline, or un-parking
  linting.

---

## 5. Open Questions / Decisions Pending

- [x] Final selection of features to implement — **DONE** (21 features, see Section 2).
- [x] Language/runner — **TypeScript**.
- [x] Reporting — **Playwright HTML + Allure wired up but toggled off**.
- [x] Test management integration — **deferred to future work**.
- [x] Baseline tooling — **logging + linting/formatting pulled back in**.
- [x] Logging library — **lightweight custom wrapper** around `console`, levels via
  `LOG_LEVEL` env var (machine/CI → `.env` file → code default `INFO`). (Feature #5)

---

## 6. Implementation Plan

### 6.1 Guiding principles

1. **Separate the "engine" from the engineer's code.** Everything the framework does internally
   lives under a single `framework/` directory that a day-to-day user never needs to open. The
   code an engineer actually writes — **page models** and **tests** (and optional BDD files) —
   lives in clearly separated top-level folders. Mental model: _an empty framework that engineers
   fill in, with all the machinery tucked away like an installed package._
2. **Import from one door.** `framework/index.ts` is the single public entry point. Engineers
   write `import { test, expect, BasePage } from '@framework'` — a TypeScript path alias — and
   never reach into framework internals with deep relative paths. This reinforces the "it's just
   a package" feel and lets us refactor internals freely.
3. **Explain everything with comments.** Every class and every function gets a comment above it
   describing what it is for, so a curious engineer can understand how it works without needing
   external docs. (TSDoc-style `/** ... */`.)
4. **Everything is a setting.** No feature reads `process.env` directly except the settings
   module. All config and feature flags flow from `.env` → settings module → the rest of the
   framework.

### 6.2 Folder structure

Legend: 🔒 = framework internals (engineers rarely open) · 👤 = engineer's own code

```
playwright-template/
├── .env                        🔒→👤  ALL settings + feature flags (committed, Option B)
├── playwright.config.ts        🔒     Root config; reads values from the settings module
├── tsconfig.json               🔒     Includes the "@framework" path alias
├── package.json                🔒
├── README.md                   👤     How to use the template (Feature #21)
├── AGENTS.md                   👤     Guidance for AI agents (Feature #21)
├── CLAUDE.md                   👤     Guidance for Claude Code (Feature #21)
├── project-progress.md                This file
│
├── framework/                  🔒  THE ENGINE — engineers rarely need to open this
│   ├── index.ts                     Single public entry point (barrel export)
│   ├── config/
│   │   ├── settings.ts              Typed settings + feature flags object (Feature #1)
│   │   └── env.ts                   .env loader + typed getters getBool/getStr/getNum (#3)
│   ├── fixtures/
│   │   └── test.ts                  Extended `test`/`expect` — wires everything in (#4)
│   ├── auth/
│   │   └── auth.setup.ts            Global setup: login once, save storageState (#2)
│   ├── core/
│   │   ├── BasePage.ts              Base class all page models extend (#6)
│   │   └── BaseComponent.ts         (optional base for reusable UI components) (#6)
│   ├── helpers/
│   │   ├── actions.ts               Resilient click/fill/etc. wrappers (#7)
│   │   └── wait.ts                  waitForCondition + polling utilities (#9)
│   ├── logging/
│   │   ├── logger.ts                Lightweight level-based logger (#5)
│   │   └── mask.ts                  Secret/PII masking used by the logger (#18)
│   ├── assertions/
│   │   └── matchers.ts              Custom expect matchers via expect.extend (#8)
│   ├── reporting/
│   │   ├── diagnostics.ts           On-failure console/network/page-state capture (#13)
│   │   ├── artifacts.ts             On-failure screenshot/video/trace/HTML source (#12)
│   │   └── webVitals.ts             Performance / Core Web Vitals capture (#15)
│   ├── quality/
│   │   ├── a11y.ts                  axe-core accessibility checks (#19, toggleable)
│   │   └── visual.ts               Visual snapshot helpers (#19, toggleable)
│   ├── data/
│   │   └── cleanupRegistry.ts       Register-and-auto-teardown created test data (#17)
│   └── bdd/
│       └── (playwright-bdd config)  BDD/Gherkin wiring (#10, toggleable)
│
├── pages/                      👤  ENGINEER WRITES HERE — page models (extend BasePage)
│   └── .gitkeep                     (ships empty with an example to copy)
│
├── tests/                      👤  ENGINEER WRITES HERE — test specs
│   └── .gitkeep                     (ships empty with an example to copy)
│
├── bdd/                        👤  ENGINEER WRITES HERE — BDD files (features/ + steps/, optional)
└── examples/                   👤  One sample page model + test to copy from (deletable)
```

> The clean separation means an engineer's mental space is just `.env`, `pages/`, `tests/`,
> and the three docs. Everything in `framework/` is "installed machinery."

### 6.3 Settings module design (the backbone — built first)

- `framework/config/env.ts` loads `.env` (via `dotenv`) and exposes typed getters with defaults:
  `getBool('AUTH_REUSE_ENABLED', false)`, `getStr('BASE_URL', '...')`, `getNum('RETRIES', 0)`.
  Precedence is automatic: machine/CI env var → `.env` → default passed in code.
- `framework/config/settings.ts` builds one strongly-typed `settings` object, grouped by area
  (e.g. `settings.features.*` for toggles, `settings.timeouts.*`, `settings.logging.*`). This is
  the ONLY place that reads env values; everything else imports `settings`.
- `playwright.config.ts` and all features read from `settings`, so behaviour is driven entirely
  by the committed `.env`.
- `.env` opens with a comment header: every key documented, plus the warning not to commit real
  secrets into it.

### 6.4 Build order (phases)

Each phase builds on the previous. We review after each phase before moving on.

- **Phase 0 — Scaffold:** `package.json`, `tsconfig.json` (+ `@framework` alias), base
  `playwright.config.ts`, folder skeleton, committed `.env` with all keys + header.
- **Phase 1 — Core infrastructure:** settings (#1) → env management (#3) → logging (#5) +
  secret masking (#18) → custom fixtures (#4). Wires the extended `test`/`expect` engineers use.
- **Phase 2 — Auth reuse (#2):** global `auth.setup.ts` project saving `storageState`; toggled
  by `settings.features.authReuse`.
- **Phase 3 — Page & interaction:** `BasePage` (#6) → action helpers (#7) → wait/polling (#9).
- **Phase 4 — Assertions:** custom `expect` matchers (#8).
- **Phase 5 — Reporting & diagnostics:** HTML + Allure toggled off (#11) → auto-artifacts on
  failure incl. page source (#12) → failure diagnostics (#13) → tagging & run scripts (#14) →
  web-vitals capture (#15).
- **Phase 6 — Reliability & data:** retry/flake handling (#16) → test data cleanup registry (#17).
- **Phase 7 — Quality gates (toggleable):** accessibility + visual (#19).
- **Phase 8 — BDD (toggleable):** `playwright-bdd` wiring + example feature/steps (#10).
- **Phase 10 — Documentation & examples:** README, AGENTS.md, CLAUDE.md, and one example
  page model + test in `examples/` (#21). _(Now the final remaining phase.)_

### 6.5 Dependencies (npm)

| Area | Package(s) |
|------|-----------|
| Test runner | `@playwright/test` |
| Env loading | `dotenv` |
| Reporting (Allure) | `allure-playwright` |
| BDD (toggleable) | `playwright-bdd` |
| Accessibility (toggleable) | `@axe-core/playwright` |
| Visual testing | _built into Playwright (`toHaveScreenshot`) — no extra dep_ |
| Web-vitals | `web-vitals` (or native Performance API — TBD at build) |
| Logging, masking, matchers, waits, cleanup registry | _custom code — no dependency_ |
