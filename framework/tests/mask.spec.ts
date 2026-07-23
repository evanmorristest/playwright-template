/**
 * Self-test: secret masking (Feature #18).
 */

import { test } from '@playwright/test';
import { expect, mask, registerSecret } from '@framework';

test('redacts explicitly registered secrets', () => {
  registerSecret('SuperSecret123');
  expect(mask('token is SuperSecret123 ok')).toBe('token is ***REDACTED*** ok');
});

test('redacts common secret patterns', () => {
  expect(mask('Authorization: Bearer abc.def.ghi')).not.toContain('abc.def.ghi');
  expect(mask('password=hunter2')).not.toContain('hunter2');
  expect(mask('apikey: 9f8s7d')).not.toContain('9f8s7d');
});
