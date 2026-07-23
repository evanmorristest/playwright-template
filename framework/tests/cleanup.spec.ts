/**
 * Self-test: test-data cleanup registry (Feature #17).
 */

import { test } from '@playwright/test';
import { expect } from '@framework';
import { CleanupRegistry } from '@framework/data/cleanupRegistry';

test('runs tasks in LIFO order', async () => {
  const order: number[] = [];
  const registry = new CleanupRegistry();
  registry.register(() => void order.push(1));
  registry.register(() => void order.push(2));
  registry.register(async () => void order.push(3));

  await registry.runAll();

  expect(order).toEqual([3, 2, 1]);
});

test('continues after a failing task, then clears', async () => {
  const done: string[] = [];
  const registry = new CleanupRegistry();
  registry.register(() => {
    throw new Error('boom');
  }, 'bad');
  registry.register(() => void done.push('good'), 'good');

  await registry.runAll();

  expect(done).toEqual(['good']);
  expect(registry.size).toBe(0);
});
