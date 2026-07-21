/**
 * framework/index.ts
 * -----------------------------------------------------------------------------
 * The single public entry point ("front door") of the framework engine.
 *
 * Engineers using this template should import everything they need from here:
 *
 *     import { test, expect } from '@framework';
 *
 * ...rather than reaching into framework internals with deep relative paths.
 * This keeps the engine a swappable black box: its internals can be refactored
 * freely as long as this barrel keeps exporting the same public surface.
 *
 * NOTE (Phase 0 scaffold): for now this simply re-exports Playwright's own
 * `test` and `expect`. In Phase 1 these are replaced by the framework's own
 * extended `test`/`expect` (custom fixtures, logging, diagnostics, etc.).
 */

export { test, expect } from '@playwright/test';
