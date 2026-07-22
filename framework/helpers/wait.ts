/**
 * framework/helpers/wait.ts
 * -----------------------------------------------------------------------------
 * General-purpose wait/polling utilities (Feature #9). Playwright's built-in
 * auto-waiting covers the DOM; these cover everything else — API/eventual
 * consistency, background jobs, or any custom condition — by polling until the
 * condition holds or a timeout is hit, with an optional backoff.
 */

import { POLLING } from '../constants';
import { getLogger } from '../logging/logger';
import { sleep } from '../common/time';

const log = getLogger('wait');

/** Options controlling how a poll behaves (all optional; sensible defaults). */
export interface PollOptions {
  /** Maximum time to keep polling, in ms. */
  timeout?: number;
  /** Base delay between polls, in ms. */
  interval?: number;
  /** Multiplier applied to the interval after each attempt (1 = fixed delay). */
  backoff?: number;
  /** Message used in the thrown error if the timeout is reached. */
  message?: string;
}

/** Poll a condition until it returns true, or throw when the timeout is reached. */
export async function waitForCondition(
  condition: () => boolean | Promise<boolean>,
  options: PollOptions = {},
): Promise<void> {
  const timeout = options.timeout ?? POLLING.TIMEOUT;
  const backoff = options.backoff ?? POLLING.BACKOFF;
  let interval = options.interval ?? POLLING.INTERVAL;

  const deadline = Date.now() + timeout;
  let attempt = 0;

  while (true) {
    attempt += 1;
    if (await condition()) {
      log.trace(`Condition met after ${attempt} attempt(s)`);
      return;
    }
    if (Date.now() >= deadline) {
      throw new Error(
        options.message ?? `Condition not met within ${timeout}ms (after ${attempt} attempt(s))`,
      );
    }
    // Never sleep past the deadline.
    await sleep(Math.min(interval, Math.max(0, deadline - Date.now())));
    interval *= backoff;
  }
}

/**
 * Poll a producer until its value satisfies a predicate, then return that value.
 * Useful for "call an API until the record reaches the expected state".
 */
export async function waitForResult<T>(
  produce: () => T | Promise<T>,
  predicate: (value: T) => boolean,
  options: PollOptions = {},
): Promise<T> {
  let last: T | undefined;
  await waitForCondition(async () => {
    last = await produce();
    return predicate(last);
  }, options);
  return last as T;
}
