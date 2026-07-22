/**
 * Self-test: on-failure diagnostics (Features #12, #13) and masking into
 * report attachments (Feature #18).
 *
 * Uses Playwright's base `test` (not the framework `test`) so the page-fixture
 * override doesn't run — we drive collectDiagnostics() directly and capture its
 * attachments via a minimal fake TestInfo.
 */

import { test, type TestInfo } from '@playwright/test';
import { expect, registerSecret } from '@framework';
import { collectDiagnostics } from '@framework/reporting/diagnostics';

interface Captured {
  name: string;
  body: string;
  contentType?: string;
}

/** Minimal TestInfo stub that records attach() calls. */
function fakeTestInfo(failed: boolean): { info: TestInfo; captured: Captured[] } {
  const captured: Captured[] = [];
  const info = {
    status: failed ? 'failed' : 'passed',
    expectedStatus: 'passed',
    attach: async (name: string, options: { body?: string | Buffer; contentType?: string }) => {
      captured.push({ name, body: options.body?.toString() ?? '', contentType: options.contentType });
    },
  } as unknown as TestInfo;
  return { info, captured };
}

test('attaches masked console/network/page-state/page-source on failure', async ({ page }) => {
  registerSecret('LeakedPw23');
  const collector = collectDiagnostics(page);

  await page.route('**/ping', (route) => route.fulfill({ status: 200, body: 'pong' }));
  await page.setContent(`<h1>x</h1><script>console.log('secret LeakedPw23')</script>`);
  await page.evaluate(async () => {
    await fetch('https://example.com/ping');
  });

  const { info, captured } = fakeTestInfo(true);
  await collector.attachIfFailed(info);
  collector.dispose();

  const names = captured.map((c) => c.name);
  expect(names).toContain('console.log');
  expect(names).toContain('network.log');
  expect(names).toContain('page-state.txt');
  expect(names).toContain('page-source.html');

  const consoleAttachment = captured.find((c) => c.name === 'console.log');
  expect(consoleAttachment?.body).toContain('***REDACTED***');
  expect(consoleAttachment?.body).not.toContain('LeakedPw23');
});

test('attaches nothing when the test passed', async ({ page }) => {
  const collector = collectDiagnostics(page);
  await page.setContent('<h1>ok</h1>');

  const { info, captured } = fakeTestInfo(false);
  await collector.attachIfFailed(info);
  collector.dispose();

  expect(captured).toHaveLength(0);
});
