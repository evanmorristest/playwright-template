/**
 * Self-test: performance / web-vitals capture (Feature #15).
 */

import { test } from '@playwright/test';
import { expect, getPerformanceMetrics } from '@framework';

test('returns performance metric keys with number-or-null values', async ({ page }) => {
  await page.setContent('<h1>hello</h1>');
  const metrics = await getPerformanceMetrics(page);

  for (const key of [
    'ttfbMs',
    'domContentLoadedMs',
    'loadMs',
    'firstContentfulPaintMs',
    'largestContentfulPaintMs',
  ] as const) {
    expect(metrics).toHaveProperty(key);
    const value = metrics[key];
    expect(value === null || typeof value === 'number').toBe(true);
  }
});
