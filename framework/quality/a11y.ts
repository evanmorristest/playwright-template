/**
 * framework/quality/a11y.ts
 * -----------------------------------------------------------------------------
 * Accessibility checks via axe-core (Feature #19, toggleable). Call
 * checkAccessibility(page) in a test; it runs an axe scan, attaches any
 * violations to the report, and fails the test if there are any.
 *
 * Gated by A11Y_ENABLED: when off (default) the call is a no-op, so engineers
 * can leave the checks in place and switch them on centrally via .env.
 */

import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';
import { settings } from '../config/settings';
import { getLogger } from '../logging/logger';

const log = getLogger('a11y');

/** Options to scope/tune the accessibility scan. */
export interface A11yOptions {
  /** Restrict the scan to these selectors. */
  include?: string[];
  /** Exclude these selectors from the scan. */
  exclude?: string[];
  /** WCAG tags to run, e.g. ['wcag2a', 'wcag2aa']. */
  tags?: string[];
}

/** Run an accessibility scan and fail the test on any violations (when enabled). */
export async function checkAccessibility(page: Page, options: A11yOptions = {}): Promise<void> {
  if (!settings.features.a11y) {
    log.trace('accessibility check skipped (A11Y_ENABLED=false)');
    return;
  }

  let builder = new AxeBuilder({ page });
  if (options.include) builder = builder.include(options.include);
  if (options.exclude) builder = builder.exclude(options.exclude);
  if (options.tags) builder = builder.withTags(options.tags);

  const { violations } = await builder.analyze();
  if (violations.length > 0) {
    await test.info().attach('a11y-violations.json', {
      body: JSON.stringify(violations, null, 2),
      contentType: 'application/json',
    });
  }
  expect(violations, `Found ${violations.length} accessibility violation(s)`).toEqual([]);
}
