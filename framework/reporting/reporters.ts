/**
 * framework/reporting/reporters.ts
 * -----------------------------------------------------------------------------
 * Builds the Playwright reporter list (Feature #11). The HTML report is always
 * on; the Allure reporter is added only when ALLURE_ENABLED=true, so it's wired
 * up but adds no overhead until switched on. (Viewing Allure output needs the
 * Allure CLI + Java — see the allure:* npm scripts / README.)
 */

import { type ReporterDescription } from '@playwright/test';
import { settings } from '../config/settings';

/** The reporter configuration, driven by settings. */
export function reporters(): ReporterDescription[] {
  const list: ReporterDescription[] = [
    ['list'],
    ['html', { open: 'never' }],
    // Flake visibility (Feature #16). Path is resolved relative to the config file.
    ['./framework/reporting/flakyReporter.ts'],
  ];
  if (settings.features.allure) {
    list.push(['allure-playwright']);
  }
  return list;
}
