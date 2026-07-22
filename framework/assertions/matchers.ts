/**
 * framework/assertions/matchers.ts
 * -----------------------------------------------------------------------------
 * Custom expect matchers (Feature #8) that read cleanly in tests and centralise
 * common checks. They extend Playwright's `expect`; the extended `expect` is what
 * engineers import from '@framework'. Add your own domain matchers here.
 *
 * The `declare global` block at the bottom gives the matchers TypeScript types,
 * so `expect(x).toBeWithinRange(1, 10)` is fully checked and auto-completed.
 */

import { expect as baseExpect } from '@playwright/test';

/** Simple, pragmatic email shape check (not full RFC 5322). */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Build a matcher result, wording the message for both normal and `.not` use. */
function result(name: string, pass: boolean, message: string) {
  return { name, pass, message: () => message };
}

export const expect = baseExpect.extend({
  /** Assert a number is within an inclusive [min, max] range. */
  toBeWithinRange(received: number, min: number, max: number) {
    const pass = received >= min && received <= max;
    return result(
      'toBeWithinRange',
      pass,
      `Expected ${received} ${pass ? 'not ' : ''}to be within ${min}..${max}`,
    );
  },

  /** Assert a string looks like a valid email address. */
  toBeValidEmail(received: string) {
    const pass = typeof received === 'string' && EMAIL_PATTERN.test(received);
    return result(
      'toBeValidEmail',
      pass,
      `Expected "${received}" ${pass ? 'not ' : ''}to be a valid email address`,
    );
  },

  /** Assert a string is a parseable absolute URL. */
  toBeValidUrl(received: string) {
    let pass = false;
    try {
      new URL(received);
      pass = true;
    } catch {
      pass = false;
    }
    return result(
      'toBeValidUrl',
      pass,
      `Expected "${received}" ${pass ? 'not ' : ''}to be a valid URL`,
    );
  },

  /** Assert a value is one of an allowed set. */
  toBeOneOf(received: unknown, expected: readonly unknown[]) {
    const pass = expected.includes(received);
    return result(
      'toBeOneOf',
      pass,
      `Expected ${JSON.stringify(received)} ${pass ? 'not ' : ''}to be one of ${JSON.stringify(expected)}`,
    );
  },
});

// TypeScript types for the matchers above (declaration merging).
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace PlaywrightTest {
    interface Matchers<R, T> {
      toBeWithinRange(min: number, max: number): R;
      toBeValidEmail(): R;
      toBeValidUrl(): R;
      toBeOneOf(expected: readonly unknown[]): R;
    }
  }
}
