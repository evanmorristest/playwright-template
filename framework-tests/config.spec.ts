/**
 * Self-test: env loader + settings backbone (Features #1, #3).
 */

import { test } from '@playwright/test';
import { expect, settings } from '@framework';
import { getEnum, getNumber } from '@framework/config/env';

test('settings has the expected typed shape', () => {
  expect(typeof settings.features.secretMasking).toBe('boolean');
  expect(typeof settings.timeouts.test).toBe('number');
  expect(settings.logging.level).toBeOneOf(['ERROR', 'WARN', 'INFO', 'DEBUG', 'TRACE']);
});

test('getEnum throws on an invalid value (fail-fast config)', () => {
  process.env.__SELFTEST_ENUM__ = 'bogus';
  expect(() => getEnum('__SELFTEST_ENUM__', ['a', 'b'] as const, 'a')).toThrow();
  delete process.env.__SELFTEST_ENUM__;
});

test('getNumber throws on non-numeric input', () => {
  process.env.__SELFTEST_NUM__ = 'abc';
  expect(() => getNumber('__SELFTEST_NUM__', 0)).toThrow();
  delete process.env.__SELFTEST_NUM__;
});
