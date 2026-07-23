/**
 * EXAMPLE step definitions (Feature #10 — BDD)
 * -----------------------------------------------------------------------------
 * Implements examples/features/login.feature. Copy to bdd/steps/login.steps.ts
 * (drop ".example"), enable BDD_ENABLED=true, then run `npm run test:bdd`.
 *
 * Step helpers come from '@framework/bdd' and are bound to the framework's
 * extended test — so steps get the same fixtures as normal tests (page, log,
 * cleanup). Reuse your page models here exactly as in a normal test.
 */

import { Given, When, Then } from '@framework/bdd';
import { expect } from '@framework';

import { LoginPage } from '../pages/LoginPage.example';
import type { DashboardPage } from '../pages/DashboardPage.example';

let loginPage: LoginPage;
let dashboard: DashboardPage;

Given('I am on the login page', async ({ page }) => {
  loginPage = new LoginPage(page);
  await loginPage.goto();
});

When('I log in as {string} with password {string}', async ({ log }, user: string, password: string) => {
  log.info(`BDD login as ${user}`);
  dashboard = await loginPage.login(user, password);
});

Then('I see the dashboard', async () => {
  await expect(dashboard.welcomeBanner).toBeVisible();
});
