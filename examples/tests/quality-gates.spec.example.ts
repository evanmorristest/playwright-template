/**
 * EXAMPLE test — quality gates (Feature #19)
 * -----------------------------------------------------------------------------
 * Accessibility and visual checks are toggleable and OFF by default. Leave these
 * calls in your tests; they no-op until you enable them in .env:
 *   A11Y_ENABLED=true      # run axe accessibility scans
 *   VISUAL_ENABLED=true    # compare screenshots against baselines
 */

import { test, checkAccessibility, checkVisual } from '@framework';

test('home page meets quality gates @regression', async ({ page }) => {
  await page.goto('/');

  // Fails the test if axe finds violations (only when A11Y_ENABLED=true).
  await checkAccessibility(page, { tags: ['wcag2a', 'wcag2aa'] });

  // Compares against a stored baseline (only when VISUAL_ENABLED=true).
  await checkVisual(page, 'home-page');
});
