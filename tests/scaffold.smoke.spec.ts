/**
 * scaffold.smoke.spec.ts
 * -----------------------------------------------------------------------------
 * A tiny smoke test proving the framework wiring works end to end:
 *   • TypeScript compiles and the "@framework" alias resolves
 *   • the extended `test` injects the custom `log` fixture
 *   • settings are readable from the committed .env
 *
 * It does NOT hit the network, so it runs anywhere. Delete once real tests
 * exist (or keep it as a build canary).
 */

import { test, expect, settings } from '@framework';

test('@smoke scaffold: framework wiring works', async ({ log }) => {
  log.info(`Running against environment "${settings.environment.name}"`);
  log.trace('This TRACE line is hidden unless LOG_LEVEL=TRACE');
  expect(1 + 1).toBe(2);
});
