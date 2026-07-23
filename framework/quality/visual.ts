/**
 * framework/quality/visual.ts
 * -----------------------------------------------------------------------------
 * Visual regression checks (Feature #19, toggleable) using Playwright's built-in
 * screenshot comparison — no extra dependency. Call checkVisual(target, name)
 * in a test; the first run creates the baseline, later runs compare against it.
 *
 * Gated by VISUAL_ENABLED: when off (default) the call is a no-op, so engineers
 * can leave the checks in place and switch them on centrally via .env.
 */

import { expect, type Locator, type Page } from '@playwright/test';
import { settings } from '../config/settings';
import { getLogger } from '../logging/logger';

const log = getLogger('visual');

/** Tolerances for the screenshot comparison (subset common to page & locator). */
export interface VisualOptions {
  maxDiffPixels?: number;
  maxDiffPixelRatio?: number;
  threshold?: number;
}

/** Compare a page or element against its visual baseline (when enabled). */
export async function checkVisual(
  target: Page | Locator,
  name: string,
  options: VisualOptions = {},
): Promise<void> {
  if (!settings.features.visual) {
    log.trace(`visual check "${name}" skipped (VISUAL_ENABLED=false)`);
    return;
  }
  await expect(target as Page).toHaveScreenshot(`${name}.png`, options);
}
