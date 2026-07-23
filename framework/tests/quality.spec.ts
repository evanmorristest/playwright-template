/**
 * Self-test: quality gates (Feature #19) — accessibility + visual.
 * Toggles the feature flags at runtime to exercise both on/off paths without
 * depending on .env. Each test restores the original flag afterwards.
 */

import { test } from '@playwright/test';
import { checkAccessibility, checkVisual, expect, settings } from '@framework';

test('checkAccessibility is a no-op when disabled', async ({ page }) => {
  const original = settings.features.a11y;
  settings.features.a11y = false;
  try {
    // Page has a violation (image without alt) but the gate is off, so it passes.
    await page.setContent('<!doctype html><html lang="en"><body><img src="data:,"></body></html>');
    await checkAccessibility(page);
  } finally {
    settings.features.a11y = original;
  }
});

test('checkAccessibility fails on violations when enabled', async ({ page }) => {
  const original = settings.features.a11y;
  settings.features.a11y = true;
  try {
    await page.setContent('<!doctype html><html lang="en"><body><img src="data:,"></body></html>');
    await expect(checkAccessibility(page)).rejects.toThrow();
  } finally {
    settings.features.a11y = original;
  }
});

test('checkVisual is a no-op when disabled (no baseline written)', async ({ page }) => {
  const original = settings.features.visual;
  settings.features.visual = false;
  try {
    await page.setContent('<h1>noop</h1>');
    await checkVisual(page, 'selftest-noop');
  } finally {
    settings.features.visual = original;
  }
});
