/**
 * EXAMPLE test — Login journeys
 * -----------------------------------------------------------------------------
 * Reference for writing tests with page models. Copy into tests/ (dropping the
 * ".example" suffix) and adapt.
 *
 * Conventions demonstrated:
 *   • import `test`/`expect` from '@framework' (the extended test with fixtures)
 *   • drive the app only through page-model methods — tests never touch locators
 *     for actions, keeping them readable and change-resistant
 *   • use web-first assertions (expect(locator).toBeVisible()) which auto-wait —
 *     never add manual sleeps
 *   • tag tests (@smoke / @regression) so suites can be filtered
 *   • keep fixed data in named constants, not inline magic strings
 */

import { test, expect } from '@framework';

import { LoginPage } from '../pages/LoginPage.example';

const VALID_USER = { username: 'standard_user', password: 'secret_sauce' } as const;

test.describe('Login', () => {
  test('valid credentials land on the dashboard @smoke', async ({ page, log }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    const dashboard = await loginPage.login(VALID_USER.username, VALID_USER.password);

    await expect(dashboard.welcomeBanner).toBeVisible();
    log.info('Dashboard rendered after successful login');
  });

  test('invalid credentials show an error @regression', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.login('unknown', 'wrong-password');

    await expect(loginPage.errorMessage).toContainText('Invalid credentials');
  });
});
