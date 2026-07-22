/**
 * framework/constants
 * -----------------------------------------------------------------------------
 * Central home for shared constant values so there are no "magic" strings or
 * numbers scattered across the engine. Import from here rather than hard-coding
 * literals. Types derived from the constant arrays live here too, so the allowed
 * values and their TypeScript types can never drift apart.
 */

/** Exact names of every environment variable the template reads from .env. */
export const ENV_KEYS = {
  // Feature flags
  AUTH_REUSE_ENABLED: 'AUTH_REUSE_ENABLED',
  BDD_ENABLED: 'BDD_ENABLED',
  ALLURE_ENABLED: 'ALLURE_ENABLED',
  WEB_VITALS_ENABLED: 'WEB_VITALS_ENABLED',
  A11Y_ENABLED: 'A11Y_ENABLED',
  VISUAL_ENABLED: 'VISUAL_ENABLED',
  FAILURE_DIAGNOSTICS_ENABLED: 'FAILURE_DIAGNOSTICS_ENABLED',
  DATA_CLEANUP_ENABLED: 'DATA_CLEANUP_ENABLED',
  SECRET_MASKING_ENABLED: 'SECRET_MASKING_ENABLED',
  // Environment / target
  BASE_URL: 'BASE_URL',
  API_BASE_URL: 'API_BASE_URL',
  TEST_ENV: 'TEST_ENV',
  // Logging
  LOG_LEVEL: 'LOG_LEVEL',
  // Timeouts
  DEFAULT_TIMEOUT: 'DEFAULT_TIMEOUT',
  EXPECT_TIMEOUT: 'EXPECT_TIMEOUT',
  ACTION_TIMEOUT: 'ACTION_TIMEOUT',
  NAVIGATION_TIMEOUT: 'NAVIGATION_TIMEOUT',
  // Execution
  RETRIES: 'RETRIES',
  WORKERS: 'WORKERS',
  HEADLESS: 'HEADLESS',
  TRACE: 'TRACE',
  SCREENSHOT: 'SCREENSHOT',
  VIDEO: 'VIDEO',
  // Authentication
  AUTH_USERNAME: 'AUTH_USERNAME',
  AUTH_PASSWORD: 'AUTH_PASSWORD',
  STORAGE_STATE_PATH: 'STORAGE_STATE_PATH',
} as const;

/** Default values applied when an env var is unset or blank. */
export const DEFAULTS = {
  BASE_URL: 'https://example.com',
  TEST_ENV: 'local',
  LOG_LEVEL: 'INFO',
  TEST_TIMEOUT: 30_000,
  EXPECT_TIMEOUT: 5_000,
  ACTION_TIMEOUT: 15_000,
  NAVIGATION_TIMEOUT: 30_000,
  RETRIES: 0,
  HEADLESS: true,
  TRACE: 'on-first-retry',
  SCREENSHOT: 'only-on-failure',
  VIDEO: 'retain-on-failure',
  STORAGE_STATE_PATH: '.auth/state.json',
} as const;

/**
 * Log levels ordered by severity, most severe first. A message is printed when
 * its level index <= the configured level's index (so TRACE, last, is the most
 * verbose and is where the framework hides its routine internal logs).
 */
export const LOG_LEVELS = ['ERROR', 'WARN', 'INFO', 'DEBUG', 'TRACE'] as const;

/** Defaults for the wait/polling utilities (Feature #9), in milliseconds. */
export const POLLING = {
  /** Maximum time to keep polling before giving up. */
  TIMEOUT: 10_000,
  /** Base delay between polls. */
  INTERVAL: 250,
  /** Multiplier applied to the interval after each attempt (1 = fixed delay). */
  BACKOFF: 1,
} as const;

/** Allowed values for Playwright's on-failure artifact capture modes. */
export const TRACE_MODES = ['on', 'off', 'retain-on-failure', 'on-first-retry'] as const;
export const SCREENSHOT_MODES = ['on', 'off', 'only-on-failure'] as const;
export const VIDEO_MODES = ['on', 'off', 'retain-on-failure', 'on-first-retry'] as const;

// --- Types derived from the arrays above (single source of truth) ------------

/** A valid logging level. */
export type LogLevel = (typeof LOG_LEVELS)[number];
/** A valid Playwright trace capture mode. */
export type TraceMode = (typeof TRACE_MODES)[number];
/** A valid Playwright screenshot capture mode. */
export type ScreenshotMode = (typeof SCREENSHOT_MODES)[number];
/** A valid Playwright video capture mode. */
export type VideoMode = (typeof VIDEO_MODES)[number];
