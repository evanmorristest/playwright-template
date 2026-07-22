/**
 * EXAMPLE test — custom expect matchers (Feature #8)
 * -----------------------------------------------------------------------------
 * The `expect` imported from '@framework' carries the framework's custom
 * matchers in addition to all of Playwright's built-ins. They're fully typed,
 * so editor auto-complete lists them. Add your own in
 * framework/assertions/matchers.ts.
 */

import { test, expect } from '@framework';

test('custom matchers read cleanly @regression', () => {
  expect(7).toBeWithinRange(1, 10);
  expect('evan@example.com').toBeValidEmail();
  expect('https://example.com/login').toBeValidUrl();
  expect('READY').toBeOneOf(['PENDING', 'READY', 'FAILED']);

  // They compose with .not just like built-in matchers.
  expect(42).not.toBeWithinRange(1, 10);
});
