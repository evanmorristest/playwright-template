/**
 * framework/reporting/webVitals.ts
 * -----------------------------------------------------------------------------
 * Performance / Core Web Vitals capture (Feature #15). Reads page-load timings
 * from the browser's native Performance API — no extra dependency — and attaches
 * them to the report. Gated by WEB_VITALS_ENABLED (off by default); wired via the
 * `page` fixture override in fixtures/test.ts so it runs for page-based tests.
 */

import { type Page, type TestInfo } from '@playwright/test';
import { getLogger } from '../logging/logger';

const log = getLogger('web-vitals');

/** Page-load timing metrics (milliseconds; null when not available). */
export interface PerformanceMetrics {
  ttfbMs: number | null;
  domContentLoadedMs: number | null;
  loadMs: number | null;
  firstContentfulPaintMs: number | null;
  largestContentfulPaintMs: number | null;
}

/** Read performance metrics from the page via the Performance API. */
export async function getPerformanceMetrics(page: Page): Promise<PerformanceMetrics> {
  return page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0] as
      | PerformanceNavigationTiming
      | undefined;
    const fcp = performance.getEntriesByName('first-contentful-paint')[0];
    const lcpEntries = performance.getEntriesByType('largest-contentful-paint');
    const lcp = lcpEntries[lcpEntries.length - 1];
    const round = (value?: number): number | null =>
      typeof value === 'number' ? Math.round(value) : null;
    return {
      ttfbMs: round(nav?.responseStart),
      domContentLoadedMs: round(nav?.domContentLoadedEventEnd),
      loadMs: round(nav?.loadEventEnd),
      firstContentfulPaintMs: round(fcp?.startTime),
      largestContentfulPaintMs: round(lcp?.startTime),
    };
  });
}

/** Capture metrics and attach them to the report as JSON (best-effort). */
export async function attachWebVitals(testInfo: TestInfo, page: Page): Promise<void> {
  try {
    const metrics = await getPerformanceMetrics(page);
    await testInfo.attach('web-vitals.json', {
      body: JSON.stringify(metrics, null, 2),
      contentType: 'application/json',
    });
    log.info(
      `Performance: load=${metrics.loadMs}ms FCP=${metrics.firstContentfulPaintMs}ms ` +
        `LCP=${metrics.largestContentfulPaintMs}ms`,
    );
  } catch (error) {
    log.warn(`Failed to capture web vitals: ${(error as Error).message}`);
  }
}
