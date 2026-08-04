# <Your Project> — Automation Tests

> Built from the **Playwright Automation Framework Template**. Clone it, rename it, and start
> writing tests — all the common testing machinery is already wired up.

This repository is a ready-to-use [Playwright](https://playwright.dev) test automation project for
**web UI and API** testing (and hybrid flows). You write the parts unique to your application —
**page models** and **tests** — and the framework handles the rest: configuration, logging,
reporting, diagnostics, auth reuse, and more, all toggleable from a single `.env` file.

---

## What you get out of the box

- **Single-file configuration** — every setting and feature flag lives in `.env`.
- **Page Object Model** base class and resilient, logged action helpers.
- **Custom fixtures** — a per-test logger and an auto-running test-data cleanup registry.
- **Rich reporting** — Playwright HTML report, with Allure available behind a flag.
- **Automatic failure diagnostics** — screenshot, video, trace, console log, network log, page
  state, and page source captured on failure (secrets masked).
- **Custom matchers**, **wait/polling utilities**, **configurable logging**, **retry/flake handling**.
- **Toggleable extras (off by default):** authentication reuse, accessibility (axe) + visual
  testing, web-vitals capture, and BDD/Gherkin.

Everything is documented in [`framework/README.md`](framework/README.md).

---

## Prerequisites

- **Node.js** 18 or newer
- **npm** (bundled with Node)

---

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Install the Playwright browsers (first time only)
npx playwright install

# 3. Point the tests at your app — edit BASE_URL (and API_BASE_URL) in .env

# 4. Run the tests
npm test
```

That's it. Write your page models in `pages/`, your tests in `tests/`, and run `npm test`.

---

## Using this as a template for a new project

1. **Clone** this repository into your new project folder.
2. **Rename** it: update `name` and `description` in `package.json`, and the title at the top of
   this README.
3. **Re-point git** at your own remote (`git remote set-url origin <your-repo>`).
4. **Configure** `.env` — set `BASE_URL`/`API_BASE_URL` and flip on any optional features you want.
5. **Delete the examples** once you're comfortable — everything in `examples/` is reference-only
   and safe to remove.

---

## Project structure

```
.
├── .env                  ← ALL settings + feature flags (edit this)
├── pages/                ← YOUR page models
├── tests/                ← YOUR test specs
├── bdd/                  ← YOUR BDD files (features/ + steps/, only if BDD is enabled)
├── examples/             ← reference implementations to copy (deletable)
├── framework/            ← the engine (you rarely need to open this)
└── playwright.config.ts  ← reads everything from .env via the settings module
```

You mainly work in `pages/`, `tests/`, and `.env`. The `framework/` folder is the reusable engine —
imported everywhere as `@framework` — and you generally never edit it.

---

## Configuration (`.env`)

All configuration is in the committed **`.env`** file, so every option is visible in one place.
Precedence: **machine / CI environment variable → `.env` → built-in default.**

Key feature flags (all default `false` unless noted):

| Flag | What it enables |
|------|-----------------|
| `AUTH_REUSE_ENABLED` | Log in once and reuse the session across tests |
| `ALLURE_ENABLED` | Generate an Allure report alongside the HTML one |
| `A11Y_ENABLED` | Run axe accessibility checks (via `checkAccessibility`) |
| `VISUAL_ENABLED` | Run visual snapshot comparisons (via `checkVisual`) |
| `WEB_VITALS_ENABLED` | Capture page-load / web-vitals metrics |
| `BDD_ENABLED` | Enable Gherkin/BDD tests from `bdd/features/` + `bdd/steps/` |
| `FAILURE_DIAGNOSTICS_ENABLED` | Attach console/network/page state on failure (default **true**) |
| `DATA_CLEANUP_ENABLED` | Auto-run registered test-data teardown (default **true**) |
| `SECRET_MASKING_ENABLED` | Redact secrets from logs/reports (default **true**) |

Common settings: `BASE_URL`, `API_BASE_URL`, `LOG_LEVEL`, `RETRIES`, `HEADLESS`, and the
`*_TIMEOUT` values. See the comments in `.env` for the full list.

> ⚠️ **Secrets:** `.env` is committed, so **do not put real passwords/tokens in it.** Supply
> credentials via a machine/CI environment variable (which overrides `.env`) instead.

---

## Writing tests

Import everything from `@framework`, drive the app through page models, and use web-first
assertions. See [`examples/`](examples/) for complete, copy-ready references.

```ts
import { test, expect } from '@framework';
import { LoginPage } from '../pages/LoginPage';

test('user can sign in @smoke', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  const dashboard = await login.login('user', 'password');
  await expect(dashboard.welcomeBanner).toBeVisible();
});
```

- Prefer user-facing locators (`getByRole`, `getByLabel`, `getByTestId`).
- Keep actions inside page models; tests read like prose.
- Use web-first assertions (`await expect(locator).toBeVisible()`) — never fixed sleeps.
- Tag tests (`@smoke`, `@regression`, `@wip`) so suites can be filtered.

---

## Running tests

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests on a PC browser (desktop Chromium) |
| `npm run test android` | Run on Mobile Chrome, emulating an Android device (Pixel 5) |
| `npm run test ios` | Run on Mobile Safari, emulating an iPhone (iPhone 14) |
| `npm run test:headed` | Run with a visible browser (desktop Chromium) |
| `npm run test:ui` | Open Playwright's interactive UI mode (pick any project/device there) |
| `npm run test:debug` | Run in debug mode (desktop Chromium) |
| `npm run smoke` / `regression` / `wip` | Run only tests tagged `@smoke` / `@regression` / `@wip` (desktop Chromium) |
| `npm run report` | Open the last HTML report |
| `npm run test:bdd` | Generate + run BDD tests (needs `BDD_ENABLED=true`) |
| `npm run codegen` | Launch Playwright's test recorder |

Reports are written to `playwright-report/` (open with `npm run report`). On failure you get a
screenshot, video, trace, and attached diagnostics automatically.

### Devices / mobile emulation

`playwright.config.ts` defines three projects: `chromium` (desktop), `mobile-android` (Chrome on an
emulated Pixel 5), and `mobile-ios` (Safari on an emulated iPhone 14). `npm test` picks the target
device from a plain CLI word (handled by `scripts/run-tests.js`); anything else you type is passed
straight through to Playwright, so flags still work, e.g.:

```bash
npm run test android -- --headed
npm run test -- --grep @smoke
```

To run a suite against a specific device directly (bypassing the wrapper), use Playwright's own
`--project` flag, e.g. `npx playwright test --grep @smoke --project=mobile-ios`.

---

## Learn more

- **[`framework/README.md`](framework/README.md)** — every framework feature and how to use it.
- **[`examples/`](examples/)** — page models, tests, API polling, custom matchers, quality gates, BDD.
- **[`CLAUDE.md`](CLAUDE.md)** — guidance for AI-assisted test writing in this repo.
