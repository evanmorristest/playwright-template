/**
 * playwright.config.ts
 * -----------------------------------------------------------------------------
 * Root Playwright configuration. Every value is read from the typed `settings`
 * module (framework/config/settings.ts), which is the single source of truth
 * resolved from the committed .env file. Nothing here reads process.env
 * directly — change behaviour by editing .env, not this file.
 */

import { defineConfig, devices, type Project } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import { settings } from './framework/config/settings';
import { authStatePath } from './framework/auth/auth';
import { reporters } from './framework/reporting/reporters';

// Auth reuse (Feature #2): when enabled, a 'setup' project runs first to log in
// and save storageState, and the main project reuses it. Toggled from .env.
const authReuse = settings.features.authReuse;

// BDD (Feature #10): when enabled, generate tests from Gherkin features/steps
// and expose them as a 'bdd' project. defineBddConfig is only called when on.
const bddProjects: Project[] = settings.features.bdd
  ? [
      {
        name: 'bdd',
        testDir: defineBddConfig({
          features: 'bdd/features/**/*.feature',
          // Engineer step files + the framework's bdd module (which exports the
          // merged `test` instance playwright-bdd binds steps to).
          steps: ['bdd/steps/**/*.ts', 'framework/bdd/index.ts'],
        }),
        use: { ...devices['Desktop Chrome'] },
      },
    ]
  : [];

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

  // Reporting (Feature #11) — HTML always on; Allure added when ALLURE_ENABLED=true.
  reporter: reporters(),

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
    // BDD project — only present when BDD_ENABLED=true (generated from features/).
    ...bddProjects,
    // Auth setup project — only present when AUTH_REUSE_ENABLED=true. It runs
    // the engineer's *.setup.ts (login steps) before the main project.
    ...(authReuse ? [{ name: 'setup', testMatch: /.*\.setup\.ts/ }] : []),
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        // Reuse the saved login state when auth reuse is on.
        ...(authReuse ? { storageState: authStatePath() } : {}),
      },
      // Never run *.setup.ts as ordinary tests.
      testIgnore: /.*\.setup\.ts/,
      // Wait for the login setup to finish first.
      ...(authReuse ? { dependencies: ['setup'] } : {}),
    },
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit',  use: { ...devices['Desktop Safari'] } },
  ],
});
