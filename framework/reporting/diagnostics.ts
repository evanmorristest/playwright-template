/**
 * framework/reporting/diagnostics.ts
 * -----------------------------------------------------------------------------
 * On-failure diagnostics (Features #12 & #13). While a test runs this collects
 * the page's console output and network activity; if the test fails it attaches
 * them to the report along with the page state and full page source (HTML).
 * All attached text is masked (Feature #18) so secrets don't leak into reports.
 *
 * Wired via the `page` fixture override in fixtures/test.ts, so it only engages
 * for tests that actually use a browser page. Gated by FAILURE_DIAGNOSTICS_ENABLED.
 */

import {
  type ConsoleMessage,
  type Page,
  type Request,
  type Response,
  type TestInfo,
} from '@playwright/test';
import { getLogger } from '../logging/logger';
import { mask } from '../logging/mask';

const log = getLogger('diagnostics');

/** Handle for a page's in-flight diagnostics collection. */
export interface DiagnosticsCollector {
  /** Attach the collected diagnostics to the report if the test failed. */
  attachIfFailed(testInfo: TestInfo): Promise<void>;
  /** Detach the page listeners. */
  dispose(): void;
}

/** Attach a masked text/HTML body to the test report. */
async function attach(
  testInfo: TestInfo,
  name: string,
  body: string,
  contentType = 'text/plain',
): Promise<void> {
  await testInfo.attach(name, { body: mask(body), contentType });
}

/** Begin collecting console + network activity for a page. */
export function collectDiagnostics(page: Page): DiagnosticsCollector {
  const consoleLines: string[] = [];
  const networkLines: string[] = [];

  const onConsole = (msg: ConsoleMessage): void => {
    consoleLines.push(`[${msg.type()}] ${msg.text()}`);
  };
  const onResponse = (res: Response): void => {
    networkLines.push(`${res.status()} ${res.request().method()} ${res.url()}`);
  };
  const onRequestFailed = (req: Request): void => {
    networkLines.push(`FAILED ${req.method()} ${req.url()} ${req.failure()?.errorText ?? ''}`);
  };

  page.on('console', onConsole);
  page.on('response', onResponse);
  page.on('requestfailed', onRequestFailed);

  return {
    async attachIfFailed(testInfo: TestInfo): Promise<void> {
      if (testInfo.status === testInfo.expectedStatus) return;
      try {
        if (consoleLines.length) await attach(testInfo, 'console.log', consoleLines.join('\n'));
        if (networkLines.length) await attach(testInfo, 'network.log', networkLines.join('\n'));
        const title = await page.title().catch(() => 'n/a');
        await attach(testInfo, 'page-state.txt', `URL: ${page.url()}\nTitle: ${title}`);
        const html = await page.content().catch(() => '');
        if (html) await attach(testInfo, 'page-source.html', html, 'text/html');
      } catch (error) {
        log.warn(`Failed to attach diagnostics: ${(error as Error).message}`);
      }
    },
    dispose(): void {
      page.off('console', onConsole);
      page.off('response', onResponse);
      page.off('requestfailed', onRequestFailed);
    },
  };
}
