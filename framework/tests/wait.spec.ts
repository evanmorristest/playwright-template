/**
 * Self-test: wait/polling utilities (Feature #9).
 */

import { test } from '@playwright/test';
import { expect, waitForCondition, waitForResult } from '@framework';

test('resolves once the condition becomes true', async () => {
  let ready = false;
  setTimeout(() => (ready = true), 200);
  await waitForCondition(() => ready, { timeout: 3000, interval: 50 });
  expect(ready).toBe(true);
});

test('rejects with the given message on timeout', async () => {
  await expect(
    waitForCondition(() => false, { timeout: 150, interval: 50, message: 'never happened' }),
  ).rejects.toThrow('never happened');
});

test('waitForResult returns the matching value', async () => {
  const value = await waitForResult(() => 7, (n) => n === 7);
  expect(value).toBe(7);
});
