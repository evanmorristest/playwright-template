/**
 * framework/fixtures/test.ts
 * -----------------------------------------------------------------------------
 * The extended Playwright `test` that engineers actually use. Playwright's base
 * test is extended here with the framework's own fixtures, so every test gets
 * the engine's capabilities injected automatically.
 *
 * As later phases land, their fixtures (page objects, API client, diagnostics,
 * cleanup registry, etc.) are added here. For Phase 1 it provides a per-test
 * logger scoped to the test's title.
 */

import { test as base } from '@playwright/test';
import { getLogger, type Logger } from '../logging/logger';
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
});

export { expect };
