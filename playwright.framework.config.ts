/**
 * playwright.framework.config.ts
 * -----------------------------------------------------------------------------
 * Dedicated config for the framework's OWN self-tests (framework/tests/). These
 * verify the engine itself and are intentionally separate from an engineer's
 * tests/ suite — they are NOT run by `npm test`. Run them on demand with:
 *
 *     npm run test:framework
 */

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './framework/tests',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    ...devices['Desktop Chrome'],
    headless: true,
  },
});
