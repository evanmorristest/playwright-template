/**
 * playwright.config.ts
 * -----------------------------------------------------------------------------
 * Root Playwright configuration for the template.
 *
 * NOTE (Phase 0 scaffold): this config currently reads a few values straight
 * from process.env via dotenv. In Phase 1 these direct reads are replaced by
 * the typed `settings` module (framework/config/settings.ts), which will be the
 * ONLY place that touches process.env. Everything here will then read from
 * `settings` instead, so all behaviour is driven by the committed .env file.
 */

// Load the committed .env file so its values are available on process.env.
import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';

// --- Small local helpers (temporary — superseded by framework/config/env.ts) --

/** Read a string env var, falling back to a default. */
const str = (key: string, fallback: string): string => process.env[key] ?? fallback;

/** Read a numeric env var, falling back to a default. */
const num = (key: string, fallback: number): number => {
  const value = process.env[key];
  return value === undefined || value === '' ? fallback : Number(value);
};

/** Read a boolean env var ("true"/"false"), falling back to a default. */
const bool = (key: string, fallback: boolean): boolean => {
  const value = process.env[key];
  return value === undefined || value === '' ? fallback : value.toLowerCase() === 'true';
};

// -----------------------------------------------------------------------------

export default defineConfig({
  // Engineers write their test specs here.
  testDir: './tests',

  // Fail the build on CI if someone accidentally left test.only in the source.
  forbidOnly: !!process.env.CI,

  // Retry behaviour (Feature #16) — driven by .env.
  retries: num('RETRIES', 0),

  // Parallel workers — blank in .env means "let Playwright decide".
  workers: process.env.WORKERS ? Number(process.env.WORKERS) : undefined,

  // Overall per-test timeout.
  timeout: num('DEFAULT_TIMEOUT', 30_000),

  expect: {
    timeout: num('EXPECT_TIMEOUT', 5_000),
  },

  // Reporting (Feature #11) — Allure is added conditionally in a later phase.
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],

  use: {
    baseURL: str('BASE_URL', 'https://example.com'),
    headless: bool('HEADLESS', true),
    actionTimeout: num('ACTION_TIMEOUT', 15_000),
    navigationTimeout: num('NAVIGATION_TIMEOUT', 30_000),

    // On-failure artifacts (Features #11/#12) — refined in Phase 5.
    trace: str('TRACE', 'on-first-retry') as 'on' | 'off' | 'retain-on-failure' | 'on-first-retry',
    screenshot: str('SCREENSHOT', 'only-on-failure') as 'on' | 'off' | 'only-on-failure',
    video: str('VIDEO', 'retain-on-failure') as 'on' | 'off' | 'retain-on-failure' | 'on-first-retry',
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
