/**
 * playwright.config.ts
 * -----------------------------------------------------------------------------
 * Root Playwright configuration. Every value is read from the typed `settings`
 * module (framework/config/settings.ts), which is the single source of truth
 * resolved from the committed .env file. Nothing here reads process.env
 * directly — change behaviour by editing .env, not this file.
 */

import { defineConfig, devices } from '@playwright/test';
import { settings } from './framework/config/settings';

export default defineConfig({
  // Engineers write their test specs here.
  testDir: './tests',

  // Fail the build on CI if someone accidentally left test.only in the source.
  forbidOnly: !!process.env.CI,

  // Retry behaviour (Feature #16).
  retries: settings.execution.retries,

  // Parallel workers (undefined = let Playwright decide from CPU cores).
  workers: settings.execution.workers,

  // Overall per-test timeout.
  timeout: settings.timeouts.test,

  expect: {
    timeout: settings.timeouts.expect,
  },

  // Reporting (Feature #11) — Allure is added conditionally in a later phase.
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    baseURL: settings.environment.baseUrl,
    headless: settings.execution.headless,
    actionTimeout: settings.timeouts.action,
    navigationTimeout: settings.timeouts.navigation,

    // On-failure artifacts (Features #11/#12) — refined in Phase 5.
    trace: settings.execution.trace,
    screenshot: settings.execution.screenshot,
    video: settings.execution.video,
  },

  // Cross-browser projects. Firefox/WebKit are present but commented so the
  // base run stays fast; engineers enable what they need.
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit',  use: { ...devices['Desktop Safari'] } },
  ],
});
