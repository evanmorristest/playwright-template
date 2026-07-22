/**
 * framework/fixtures/test.ts
 * -----------------------------------------------------------------------------
 * The extended Playwright `test` that engineers actually use. Playwright's base
 * test is extended here with the framework's own fixtures and behaviour, so
 * every test gets the engine's capabilities injected automatically.
 *
 * Fixtures provided:
 *   • log  — a per-test logger scoped to the test title (Feature #5)
 *   • page — overridden to collect on-failure diagnostics (Features #12/#13) and
 *            capture web vitals (Feature #15). The override only runs for tests
 *            that use `page`, so API-only tests never launch a browser.
 */

import { test as base } from '@playwright/test';
import { settings } from '../config/settings';
import { getLogger, type Logger } from '../logging/logger';
import { collectDiagnostics } from '../reporting/diagnostics';
import { attachWebVitals } from '../reporting/webVitals';
// The extended expect carries the framework's custom matchers (Feature #8).
import { expect } from '../assertions/matchers';

/** Fixtures this template adds on top of Playwright's built-ins. */
export interface TemplateFixtures {
  /** A logger scoped to the current test's title. */
  log: Logger;
}

/** The template's `test` — use this (via '@framework') instead of Playwright's. */
export const test = base.extend<TemplateFixtures>({
  // Provide a per-test logger, scoped to the test title for easy correlation.
  log: async ({}, use, testInfo) => {
    await use(getLogger(testInfo.title));
  },

  // Override `page` to add diagnostics + web-vitals around the test body.
  page: async ({ page }, use, testInfo) => {
    const diagnostics = settings.features.failureDiagnostics
      ? collectDiagnostics(page)
      : undefined;

    await use(page);

    if (settings.features.webVitals) {
      await attachWebVitals(testInfo, page);
    }
    if (diagnostics) {
      await diagnostics.attachIfFailed(testInfo);
      diagnostics.dispose();
    }
  },
});

export { expect };
