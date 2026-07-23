/**
 * framework/index.ts
 * -----------------------------------------------------------------------------
 * The single public entry point ("front door") of the framework engine.
 *
 * Engineers import everything they need from here:
 *
 *     import { test, expect } from '@framework';
 *
 * ...rather than reaching into framework internals with deep relative paths.
 * This keeps the engine a swappable black box: internals can be refactored
 * freely as long as this barrel keeps exporting the same public surface.
 */

// The extended test/expect (custom fixtures wired in) — the primary imports.
export { test, expect } from './fixtures/test';
export type { TemplateFixtures } from './fixtures/test';

// Typed settings + feature flags, resolved from the committed .env.
export { settings } from './config/settings';
export type {
  Settings,
  FeatureFlags,
  EnvironmentSettings,
  LoggingSettings,
  TimeoutSettings,
  ExecutionSettings,
  AuthSettings,
} from './config/settings';

// Logging (Feature #5) and secret masking (Feature #18).
export { getLogger } from './logging/logger';
export type { Logger } from './logging/logger';
export { mask, registerSecret } from './logging/mask';

// Authentication reuse (Feature #2).
export { authStatePath, credentialsFor, saveAuthState, DEFAULT_ROLE } from './auth/auth';
export type { Credentials } from './auth/auth';

// Page object base class (Feature #6).
export { BasePage } from './core/BasePage';

// Resilient action helpers (Feature #7).
export { clickElement, fillField, getText, isVisible } from './helpers/actions';
export type { ActionOptions } from './helpers/actions';

// Wait / polling utilities (Feature #9).
export { waitForCondition, waitForResult } from './helpers/wait';
export type { PollOptions } from './helpers/wait';

// Shared common utilities.
export { sleep } from './common/time';

// Performance / web-vitals capture (Feature #15) — for manual use if wanted.
export { getPerformanceMetrics } from './reporting/webVitals';
export type { PerformanceMetrics } from './reporting/webVitals';

// Test-data cleanup registry (Feature #17).
export { CleanupRegistry } from './data/cleanupRegistry';
export type { CleanupTask } from './data/cleanupRegistry';

// Quality gates (Feature #19, toggleable) — accessibility + visual.
export { checkAccessibility } from './quality/a11y';
export type { A11yOptions } from './quality/a11y';
export { checkVisual } from './quality/visual';
export type { VisualOptions } from './quality/visual';

// Shared types.
export type { LogLevel, TraceMode, ScreenshotMode, VideoMode } from './constants';
