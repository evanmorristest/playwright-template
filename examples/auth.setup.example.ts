/**
 * EXAMPLE — authentication setup (Feature #2)
 * -----------------------------------------------------------------------------
 * Copy this file to  tests/auth.setup.ts  and replace the login steps with your
 * application's real ones. It only runs when AUTH_REUSE_ENABLED=true (the config
 * adds a 'setup' project that runs *.setup.ts before the main tests).
 *
 * What it does: log in once, then save the browser's storage state to a file.
 * The main project reuses that state, so individual tests start already logged
 * in and never repeat the login flow.
 *
 * NOTE: use Playwright's own `test` for setup files. `saveAuthState` /
 * `credentialsFor` come from the framework and handle where state is stored.
 */

import { test as setup } from '@playwright/test';
import { credentialsFor, saveAuthState } from '@framework';

setup('authenticate (default role)', async ({ page }) => {
  const { username, password } = credentialsFor();

  // --- app-specific login steps (EDIT THESE for your app) ---------------------
  await page.goto('/login');
  await page.getByLabel('Username').fill(username ?? '');
  await page.getByLabel('Password').fill(password ?? '');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForURL('**/dashboard');
  // ----------------------------------------------------------------------------

  // Persist the logged-in state for reuse by the rest of the suite.
  await saveAuthState(page);
});

/*
 * MULTI-ROLE: to add another role (e.g. admin), create a second setup test that
 * logs in with those credentials and saves under its own role name:
 *
 *   setup('authenticate (admin)', async ({ page }) => {
 *     const { username, password } = credentialsFor('admin');
 *     // ...login as admin...
 *     await saveAuthState(page, 'admin');
 *   });
 *
 * Then point a test/project at it via storageState: authStatePath('admin').
 * (Extend credentialsFor() in framework/auth/auth.ts to map the admin creds.)
 */
