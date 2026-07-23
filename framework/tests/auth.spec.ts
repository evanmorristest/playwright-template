/**
 * Self-test: auth-reuse path/credential plumbing (Feature #2).
 */

import { test } from '@playwright/test';
import { expect, authStatePath, credentialsFor, settings, DEFAULT_ROLE } from '@framework';

test('default role uses the configured storage state path', () => {
  expect(authStatePath()).toBe(settings.auth.storageStatePath);
});

test('a named role gets its own state file', () => {
  expect(authStatePath('admin')).toContain('admin.json');
});

test('credentials for the default role come from settings', () => {
  expect(credentialsFor(DEFAULT_ROLE)).toHaveProperty('username');
});
