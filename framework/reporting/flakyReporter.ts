/**
 * framework/reporting/flakyReporter.ts
 * -----------------------------------------------------------------------------
 * Flake visibility (part of Feature #16). Playwright already retries failed
 * tests and marks ones that only passed on retry as "flaky"; this reporter
 * surfaces them in a concise end-of-run summary so flakiness isn't missed.
 *
 * Registered as a reporter in reporting/reporters.ts. Retry counts themselves
 * are configured via RETRIES in .env.
 */

import { type FullResult, type Reporter, type TestCase } from '@playwright/test/reporter';

export default class FlakyReporter implements Reporter {
  /** Full titles of tests that ended up flaky (deduped). */
  private readonly flaky = new Set<string>();

  /** Record a test once its final outcome is known. */
  onTestEnd(test: TestCase): void {
    if (test.outcome() === 'flaky') {
      this.flaky.add(test.titlePath().filter(Boolean).join(' › '));
    }
  }

  /** Print a summary of flaky tests, if any, at the end of the run. */
  onEnd(_result: FullResult): void {
    if (this.flaky.size === 0) return;
    console.warn(`\n⚠  ${this.flaky.size} flaky test(s) — passed only on retry:`);
    for (const title of this.flaky) {
      console.warn(`   - ${title}`);
    }
  }
}
