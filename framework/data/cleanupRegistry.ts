/**
 * framework/data/cleanupRegistry.ts
 * -----------------------------------------------------------------------------
 * Test-data cleanup registry (Feature #17). Tests register teardown callbacks
 * for anything they create (API records, files, DB rows); the `cleanup` fixture
 * runs them automatically after the test in LIFO order, so state doesn't leak
 * between tests. Gated by DATA_CLEANUP_ENABLED.
 *
 * Usage in a test:  cleanup.register(() => api.deleteUser(id), 'user');
 */

import { getLogger } from '../logging/logger';

/** A teardown callback — sync or async. */
export type CleanupTask = () => void | Promise<void>;

export class CleanupRegistry {
  private readonly tasks: { task: CleanupTask; label?: string }[] = [];
  private readonly log = getLogger('cleanup');

  /** Register a teardown callback, with an optional label for logging. */
  register(task: CleanupTask, label?: string): void {
    this.tasks.push({ task, label });
  }

  /** Number of registered (not-yet-run) tasks. */
  get size(): number {
    return this.tasks.length;
  }

  /**
   * Run every registered task in LIFO order (most-recently created first, so
   * dependents are torn down before their dependencies), then clear the list.
   * A failing task is logged and does not stop the others.
   */
  async runAll(): Promise<void> {
    for (const { task, label } of [...this.tasks].reverse()) {
      try {
        await task();
        this.log.trace(`cleaned up${label ? `: ${label}` : ''}`);
      } catch (error) {
        this.log.warn(`Cleanup failed${label ? ` for ${label}` : ''}: ${(error as Error).message}`);
      }
    }
    this.tasks.length = 0;
  }
}
