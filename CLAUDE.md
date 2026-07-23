# CLAUDE.md — Writing tests in this project

Guidance for Claude (and other AI assistants) when helping an engineer **write tests, page models,
and test data** in this repository. For changing the framework engine itself, see
[`framework/CLAUDE.md`](framework/CLAUDE.md) instead.

## What this project is

A Playwright (TypeScript) automation project built on a reusable framework. The **engine** lives in
`framework/` and is imported as `@framework`. Engineers work almost entirely in:

- `pages/` — page models
- `tests/` — test specs
- `bdd/features/` + `bdd/steps/` — BDD files (only when `BDD_ENABLED=true`)
- `.env` — all configuration and feature flags

**Do not modify anything under `framework/`** when writing tests. If a change to the engine seems
necessary, stop and follow `framework/CLAUDE.md`.

## Golden rules

1. **Import from `@framework`** — `import { test, expect } from '@framework'`. Never import `test`
   or `expect` from `@playwright/test` directly (you'd lose the fixtures and custom matchers).
2. **Use the Page Object Model.** Put all locators and interactions in a class under `pages/` that
   extends `BasePage`. Tests call page-model methods and never touch raw locators for actions.
3. **Prefer user-facing locators** — `getByRole`, `getByLabel`, `getByTestId` — over CSS/XPath.
4. **Use web-first assertions** — `await expect(locator).toBeVisible()`, `toHaveText(...)`, etc.
   **Never** use fixed sleeps; for non-DOM waits use `waitForCondition` / `waitForResult`.
5. **Tag tests** with `@smoke`, `@regression`, or `@wip` so suites can be filtered.
6. **Clean up created data** via the `cleanup` fixture: `cleanup.register(() => api.delete(id))`.
7. **Never hard-code secrets.** Read config from `.env`; supply real credentials via env vars.
8. **Comment classes and non-trivial methods** briefly, matching the surrounding style.

## What's available from `@framework`

`test`, `expect` (with custom matchers: `toBeWithinRange`, `toBeValidEmail`, `toBeValidUrl`,
`toBeOneOf`), `BasePage`, action helpers (`clickElement`, `fillField`, `getText`, `isVisible`),
`waitForCondition`, `waitForResult`, `sleep`, `getLogger`, `settings`, the cleanup registry, auth
helpers, and the quality-gate helpers (`checkAccessibility`, `checkVisual`). BDD helpers come from
`@framework/bdd`. Full reference: [`framework/README.md`](framework/README.md).

Test fixtures available in every test: `page`, `log` (scoped logger), `cleanup` (teardown registry).

## Patterns to follow

A page model:

```ts
import { BasePage } from '@framework';
import { type Locator } from '@playwright/test';

export class LoginPage extends BasePage {
  protected readonly path = '/login';
  private readonly username: Locator = this.page.getByLabel('Username');
  private readonly signIn: Locator = this.page.getByRole('button', { name: 'Sign in' });

  async login(user: string, pass: string): Promise<void> {
    await this.fill(this.username, user);
    await this.click(this.signIn);
  }
}
```

A test:

```ts
import { test, expect } from '@framework';
import { LoginPage } from '../pages/LoginPage';

test('sign in succeeds @smoke', async ({ page, log }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('user', 'pass');
  await expect(page.getByRole('heading', { name: /welcome/i })).toBeVisible();
  log.info('signed in');
});
```

Copy from [`examples/`](examples/) — it has references for page models, tests, API polling, custom
matchers, quality gates, and BDD.

## Running things

- `npm test` — run all tests · `npm run test:headed` / `test:ui` / `test:debug`
- `npm run smoke` / `regression` / `wip` — run by tag
- `npm run report` — open the HTML report
- `npm run test:bdd` — run BDD tests (needs `BDD_ENABLED=true`)

## Configuration

Everything is in `.env` (see the [root README](README.md) for the table). Toggle features there;
don't wire feature flags into test code. Read values via `settings` from `@framework` if needed.

## Before you consider a task done

- The code type-checks: `npx tsc --noEmit`.
- The relevant tests pass: `npm test` (or a filtered run).
- No secrets committed; no fixed sleeps; actions live in page models.
