# Framework Engine

This folder is the **framework engine** — the reusable machinery that powers the template. As an
engineer writing tests you normally don't need to open it; you just import what you need from the
single entry point:

```ts
import { test, expect, BasePage /* … */ } from '@framework';
```

This document explains **every feature in this folder**: what it is, what it's for, and how to use
it in your code. For how the whole project fits together, see the [root README](../README.md).

> **Maintaining the engine?** See [`CLAUDE.md`](./CLAUDE.md) in this folder for the rules that
> apply when changing framework code (self-tests for every feature, latest package versions, etc.).

---

## How it's organised

| Folder | What lives there |
|--------|------------------|
| `config/` | Settings + typed `.env` loader (the configuration backbone) |
| `constants/` | Shared constants and derived types (no magic values) |
| `fixtures/` | The extended Playwright `test`/`expect` engineers import |
| `auth/` | Authentication-reuse plumbing (`storageState`) |
| `core/` | `BasePage` — the base class for page models |
| `helpers/` | Action wrappers and wait/polling utilities |
| `assertions/` | Custom `expect` matchers |
| `logging/` | Level-based logger + secret masking |
| `reporting/` | Reporters, on-failure diagnostics, web-vitals, flaky summary |
| `data/` | Test-data cleanup registry |
| `quality/` | Accessibility (axe) + visual regression checks |
| `bdd/` | Optional Gherkin/BDD step helpers |
| `common/` | Small reusable utilities (e.g. `sleep`) |
| `tests/` | The engine's own self-tests (run with `npm run test:framework`) |
| `index.ts` | **The public API** — the only thing engineers import from |

Everything an engineer needs is re-exported from `index.ts` (imported as `@framework`). BDD helpers
are exposed separately as `@framework/bdd` so `playwright-bdd` isn't loaded unless you use it.

---

## The extended `test` and `expect` (`fixtures/`)

Always import `test` and `expect` from `@framework` (never from `@playwright/test` directly).
They are Playwright's own, extended with the framework's fixtures and custom matchers.

```ts
import { test, expect } from '@framework';

test('my test', async ({ page, log, cleanup }) => {
  // page    — Playwright page (with auto diagnostics + web-vitals wired in)
  // log     — a logger scoped to this test (see Logging)
  // cleanup — the test-data cleanup registry (see Cleanup)
});
```

Extra fixtures provided on top of Playwright's built-ins:

- **`log`** — a `Logger` scoped to the current test title.
- **`cleanup`** — a `CleanupRegistry` whose tasks auto-run after the test.

The `page` fixture is also transparently wrapped so on-failure diagnostics and web-vitals are
captured automatically — you don't call anything.

---

## Configuration & settings (`config/`, `constants/`)

Everything configurable comes from the committed **`.env`** file (see the root README for the full
list). Nothing else in the codebase reads `process.env` — only `config/env.ts` does — so all
behaviour is driven by `.env`.

Read configuration through the typed `settings` object:

```ts
import { settings } from '@framework';

settings.environment.baseUrl;      // string
settings.features.authReuse;       // boolean feature flag
settings.timeouts.action;          // number (ms)
settings.logging.level;            // 'ERROR' | 'WARN' | 'INFO' | 'DEBUG' | 'TRACE'
```

`constants/` holds the env-var names, defaults, and the types derived from them — import shared
constants from here rather than hard-coding literals.

---

## Logging (`logging/logger.ts`)

A lightweight, level-based logger. Levels, most to least severe:
`ERROR > WARN > INFO > DEBUG > TRACE`. A message prints when its level is at or above `LOG_LEVEL`.

```ts
// In a test, use the injected logger:
test('example', async ({ log }) => {
  log.info('doing something');
  log.debug('extra detail');
});

// Anywhere else, create one with a scope:
import { getLogger } from '@framework';
const log = getLogger('MyHelper');
log.warn('heads up');
```

`TRACE` is reserved for the framework's own noisy internals, so at `DEBUG` (or lower) you see only
your logs. Set `LOG_LEVEL=TRACE` to debug the framework itself.

---

## Secret masking (`logging/mask.ts`)

Redacts secrets/PII from log lines **and** report attachments (controlled by
`SECRET_MASKING_ENABLED`). The auth password is auto-registered; register anything else sensitive:

```ts
import { registerSecret, mask } from '@framework';

registerSecret(myApiToken);        // future logs/attachments redact it
const safe = mask(`token=${myApiToken}`); // "token=***REDACTED***"
```

---

## Page Object Model (`core/BasePage.ts`)

Base class for page models. It gives you the `page`, a scoped `log`, a `path`, navigation helpers,
and logged interaction helpers. Subclass it in `pages/`:

```ts
import { BasePage } from '@framework';
import { type Locator } from '@playwright/test';

export class LoginPage extends BasePage {
  protected readonly path = '/login';                       // used by goto()
  private readonly username: Locator = this.page.getByLabel('Username');
  private readonly signIn: Locator = this.page.getByRole('button', { name: 'Sign in' });

  async login(user: string, pass: string): Promise<void> {
    await this.fill(this.username, user);   // logged + clear errors
    await this.click(this.signIn);
  }
}
```

Inherited members: `goto()`, `waitUntilReady(state?)`, `title()`, `url()`, and protected
`click()`, `fill()`, `readText()`.

---

## Action helpers (`helpers/actions.ts`)

Thin wrappers around Playwright actions that add TRACE logging and clearer error messages (they do
**not** re-implement Playwright's auto-waiting). Use them directly or via `BasePage`.

```ts
import { clickElement, fillField, getText, isVisible } from '@framework';

await fillField(page.getByLabel('Email'), 'a@b.com');
await clickElement(page.getByRole('button', { name: 'Submit' }));
const text = await getText(page.locator('.result'));
```

---

## Wait / polling utilities (`helpers/wait.ts`)

For things Playwright's DOM auto-waiting doesn't cover — APIs, eventual consistency, background jobs.

```ts
import { waitForCondition, waitForResult } from '@framework';

// Wait until a condition holds (with optional backoff):
await waitForCondition(() => jobIsDone, { timeout: 15_000, interval: 500 });

// Poll a producer until its value satisfies a predicate, then return it:
const job = await waitForResult(
  () => api.getJob(id),
  (j) => j.status === 'READY',
  { timeout: 15_000, interval: 500, message: 'Job never became READY' },
);
```

---

## Custom matchers (`assertions/matchers.ts`)

Extra `expect` matchers, fully typed, available on the `@framework` `expect`:

```ts
expect(7).toBeWithinRange(1, 10);
expect('a@b.com').toBeValidEmail();
expect('https://x.com').toBeValidUrl();
expect('READY').toBeOneOf(['PENDING', 'READY', 'FAILED']);
```

Add your own in `matchers.ts` (and its type augmentation block).

---

## Authentication reuse (`auth/auth.ts`)

Log in once, save `storageState`, and reuse it so tests don't repeat login. Enabled with
`AUTH_REUSE_ENABLED=true`, which activates a `setup` project that runs your `tests/auth.setup.ts`.
See `examples/auth.setup.example.ts`. Helpers:

```ts
import { saveAuthState, credentialsFor, authStatePath } from '@framework';

// In a *.setup.ts, after logging in:
await saveAuthState(page);              // default role
await saveAuthState(page, 'admin');     // a named role (multi-role)
```

---

## Test-data cleanup (`data/cleanupRegistry.ts`)

Register teardown for anything a test creates; it runs automatically after the test (LIFO), gated by
`DATA_CLEANUP_ENABLED`.

```ts
test('creates a user', async ({ cleanup }) => {
  const id = await api.createUser();
  cleanup.register(() => api.deleteUser(id), 'user');
  // …test…  (deletion runs automatically afterwards)
});
```

---

## Reporting & diagnostics (`reporting/`)

Mostly automatic — you don't call these directly:

- **`reporters.ts`** — HTML report always on; Allure added when `ALLURE_ENABLED=true`.
- **`diagnostics.ts`** — on failure, attaches console log, network log, page state, and page-source
  HTML (all masked). Gated by `FAILURE_DIAGNOSTICS_ENABLED`.
- **`webVitals.ts`** — page-load timings via the native Performance API, attached as
  `web-vitals.json` when `WEB_VITALS_ENABLED=true`. You can also call `getPerformanceMetrics(page)`.
- **`flakyReporter.ts`** — prints an end-of-run summary of tests that passed only on retry.

Screenshots, video, and trace on failure are configured in `playwright.config.ts` from `.env`.

---

## Quality gates (`quality/`) — toggleable

Both are **no-ops when their flag is off**, so you can leave the calls in place and enable centrally.

```ts
import { checkAccessibility, checkVisual } from '@framework';

await checkAccessibility(page, { tags: ['wcag2a', 'wcag2aa'] }); // A11Y_ENABLED
await checkVisual(page, 'home-page');                            // VISUAL_ENABLED
```

- **`a11y.ts`** — runs axe, attaches violations, fails on any (when `A11Y_ENABLED=true`).
- **`visual.ts`** — screenshot comparison via Playwright's `toHaveScreenshot` (when `VISUAL_ENABLED=true`).

---

## BDD / Gherkin (`bdd/`) — toggleable

Optional Gherkin support via `playwright-bdd`, enabled with `BDD_ENABLED=true`. Step helpers come
from `@framework/bdd` and are bound to the framework `test`, so steps get the same fixtures.

```ts
import { Given, When, Then } from '@framework/bdd';

Given('I am on the login page', async ({ page }) => { /* … */ });
```

Write `.feature` files in `bdd/features/` and steps in `bdd/steps/`; run with `npm run test:bdd`.
See `examples/features` and `examples/steps`.

---

## Common utilities (`common/`)

Small shared helpers, e.g. `sleep(ms)`:

```ts
import { sleep } from '@framework';
await sleep(250);
```

---

## Self-tests (`tests/`)

The engine's own regression tests, kept separate from engineers' `tests/`. Run them with:

```bash
npm run test:framework
```

They are **not** run by `npm test`. Every framework feature has (and must keep) a self-test —
see [`CLAUDE.md`](./CLAUDE.md).
