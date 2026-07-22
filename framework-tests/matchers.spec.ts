/**
 * Self-test: custom expect matchers (Feature #8).
 */

import { test } from '@playwright/test';
import { expect } from '@framework';

test('custom matchers pass and negate', () => {
  expect(5).toBeWithinRange(1, 10);
  expect(20).not.toBeWithinRange(1, 10);
  expect('a@b.com').toBeValidEmail();
  expect('nope').not.toBeValidEmail();
  expect('https://example.com').toBeValidUrl();
  expect('not a url').not.toBeValidUrl();
  expect('b').toBeOneOf(['a', 'b', 'c']);
  expect('z').not.toBeOneOf(['a', 'b', 'c']);
});

test('failure message is helpful', () => {
  try {
    expect(99).toBeWithinRange(1, 10);
    throw new Error('should have thrown');
  } catch (error) {
    expect((error as Error).message).toContain('to be within 1..10');
  }
});
