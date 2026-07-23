# Examples

Reference implementations showing how to use the framework. They follow the
template's coding standards, so treat them as a style guide — copy the patterns
into `pages/` and `tests/`, drop the `.example` suffix, and adapt to your app.

These files are **not run** by the suite (the runner only looks in `tests/`) and
are safe to delete once you're comfortable.

| File | Shows |
|------|-------|
| `pages/LoginPage.example.ts` | A page model: extend `BasePage`, private locators, journey methods returning the next page object |
| `pages/DashboardPage.example.ts` | Exposing locators for assertions vs. encapsulating flows as methods |
| `tests/login.spec.example.ts` | Driving the app via page models, web-first assertions, tags, named test data |
| `tests/api-polling.spec.example.ts` | Standalone `waitForResult` polling for API/eventual consistency |
| `tests/custom-matchers.spec.example.ts` | Using the custom `expect` matchers |
| `tests/quality-gates.spec.example.ts` | Accessibility + visual checks (toggleable) |
| `auth.setup.example.ts` | Auth-reuse login setup (only when `AUTH_REUSE_ENABLED=true`) |
| `features/login.feature.example` + `steps/login.steps.example.ts` | BDD/Gherkin (only when `BDD_ENABLED=true`; run `npm run test:bdd`) |

## Key conventions

- Import `test`/`expect` and everything else from `@framework`.
- Prefer user-facing locators (`getByRole`, `getByLabel`, `getByTestId`) over CSS/XPath.
- Tests call page-model methods; they never perform raw locator actions.
- Use web-first assertions (`expect(locator).toBeVisible()`) — never manual sleeps.
- Keep fixed data in named constants; never commit real secrets.
