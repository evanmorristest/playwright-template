/**
 * scaffold.smoke.spec.ts
 * -----------------------------------------------------------------------------
 * A tiny Phase 0 smoke test. Its only job is to prove the scaffold works:
 *   • TypeScript compiles
 *   • the Playwright runner is wired up
 *   • the "@framework" path alias resolves
 *
 * It does NOT hit the network, so it runs anywhere. Delete it once real tests
 * exist (or keep it as a build canary).
 */

import { test, expect } from '@framework';

test('@smoke scaffold: framework alias resolves and runner works', async () => {
  // Trivial assertion — we're validating the toolchain, not the app.
  expect(1 + 1).toBe(2);
});
