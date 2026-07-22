/**
 * framework/common/time.ts
 * -----------------------------------------------------------------------------
 * Small, reusable time helpers shared across the engine.
 */

/** Resolve after the given number of milliseconds (an async sleep). */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
