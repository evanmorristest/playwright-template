/**
 * EXAMPLE test — standalone helpers (wait/polling + API)
 * -----------------------------------------------------------------------------
 * Not every interaction belongs in a page model. This shows the wait/polling
 * utilities for eventual consistency — e.g. after kicking off async work, poll
 * an API until a record reaches the expected state — where Playwright's DOM
 * auto-waiting doesn't apply.
 */

import { test, expect, waitForResult } from '@framework';

interface Job {
  status: 'PENDING' | 'READY' | 'FAILED';
}

test('poll an API until a job is READY @regression', async ({ request, log }) => {
  // Poll the endpoint until the predicate passes, then return the final value.
  const job = await waitForResult<Job>(
    async () => {
      const response = await request.get('/api/jobs/123');
      return response.json() as Promise<Job>;
    },
    (result) => result.status === 'READY',
    { timeout: 15_000, interval: 500, message: 'Job 123 never reached READY' },
  );

  log.info(`Job reached status: ${job.status}`);
  expect(job.status).toBe('READY');
});
