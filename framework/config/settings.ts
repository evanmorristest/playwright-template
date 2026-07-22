/**
 * framework/config/settings.ts
 * -----------------------------------------------------------------------------
 * The single, strongly-typed settings object the whole framework reads from.
 *
 * Every feature flag and configuration value flows: committed .env → env.ts
 * helpers → this object. No other module reads process.env, so behaviour is
 * driven entirely by the .env file (overridable per-run via machine/CI vars).
 */

import {
  getBoolean,
  getEnum,
  getNumber,
  getOptionalNumber,
  getOptionalString,
  getString,
} from './env';
import {
  DEFAULTS,
  ENV_KEYS,
  LOG_LEVELS,
  SCREENSHOT_MODES,
  TRACE_MODES,
  VIDEO_MODES,
  type LogLevel,
  type ScreenshotMode,
  type TraceMode,
  type VideoMode,
} from '../constants';

/** On/off switches for the template's optional features. */
export interface FeatureFlags {
  authReuse: boolean;
  bdd: boolean;
  allure: boolean;
  webVitals: boolean;
  a11y: boolean;
  visual: boolean;
  failureDiagnostics: boolean;
  dataCleanup: boolean;
  secretMasking: boolean;
}

/** What the tests run against. */
export interface EnvironmentSettings {
  name: string;
  baseUrl: string;
  apiBaseUrl?: string;
}

/** Logging configuration. */
export interface LoggingSettings {
  level: LogLevel;
}

/** Timeout values (milliseconds). */
export interface TimeoutSettings {
  test: number;
  expect: number;
  action: number;
  navigation: number;
}

/** How the run behaves (retries, parallelism, artifact capture). */
export interface ExecutionSettings {
  retries: number;
  workers?: number;
  headless: boolean;
  trace: TraceMode;
  screenshot: ScreenshotMode;
  video: VideoMode;
}

/** Authentication settings for the auth-reuse global setup. */
export interface AuthSettings {
  username?: string;
  password?: string;
  storageStatePath: string;
}

/** The complete, typed shape of everything configurable in the template. */
export interface Settings {
  features: FeatureFlags;
  environment: EnvironmentSettings;
  logging: LoggingSettings;
  timeouts: TimeoutSettings;
  execution: ExecutionSettings;
  auth: AuthSettings;
}

/** The live settings, resolved once from the environment at import time. */
export const settings: Settings = {
  features: {
    authReuse: getBoolean(ENV_KEYS.AUTH_REUSE_ENABLED, false),
    bdd: getBoolean(ENV_KEYS.BDD_ENABLED, false),
    allure: getBoolean(ENV_KEYS.ALLURE_ENABLED, false),
    webVitals: getBoolean(ENV_KEYS.WEB_VITALS_ENABLED, false),
    a11y: getBoolean(ENV_KEYS.A11Y_ENABLED, false),
    visual: getBoolean(ENV_KEYS.VISUAL_ENABLED, false),
    failureDiagnostics: getBoolean(ENV_KEYS.FAILURE_DIAGNOSTICS_ENABLED, true),
    dataCleanup: getBoolean(ENV_KEYS.DATA_CLEANUP_ENABLED, true),
    secretMasking: getBoolean(ENV_KEYS.SECRET_MASKING_ENABLED, true),
  },
  environment: {
    name: getString(ENV_KEYS.TEST_ENV, DEFAULTS.TEST_ENV),
    baseUrl: getString(ENV_KEYS.BASE_URL, DEFAULTS.BASE_URL),
    apiBaseUrl: getOptionalString(ENV_KEYS.API_BASE_URL),
  },
  logging: {
    level: getEnum(ENV_KEYS.LOG_LEVEL, LOG_LEVELS, DEFAULTS.LOG_LEVEL),
  },
  timeouts: {
    test: getNumber(ENV_KEYS.DEFAULT_TIMEOUT, DEFAULTS.TEST_TIMEOUT),
    expect: getNumber(ENV_KEYS.EXPECT_TIMEOUT, DEFAULTS.EXPECT_TIMEOUT),
    action: getNumber(ENV_KEYS.ACTION_TIMEOUT, DEFAULTS.ACTION_TIMEOUT),
    navigation: getNumber(ENV_KEYS.NAVIGATION_TIMEOUT, DEFAULTS.NAVIGATION_TIMEOUT),
  },
  execution: {
    retries: getNumber(ENV_KEYS.RETRIES, DEFAULTS.RETRIES),
    workers: getOptionalNumber(ENV_KEYS.WORKERS),
    headless: getBoolean(ENV_KEYS.HEADLESS, DEFAULTS.HEADLESS),
    trace: getEnum(ENV_KEYS.TRACE, TRACE_MODES, DEFAULTS.TRACE),
    screenshot: getEnum(ENV_KEYS.SCREENSHOT, SCREENSHOT_MODES, DEFAULTS.SCREENSHOT),
    video: getEnum(ENV_KEYS.VIDEO, VIDEO_MODES, DEFAULTS.VIDEO),
  },
  auth: {
    username: getOptionalString(ENV_KEYS.AUTH_USERNAME),
    password: getOptionalString(ENV_KEYS.AUTH_PASSWORD),
    storageStatePath: getString(ENV_KEYS.STORAGE_STATE_PATH, DEFAULTS.STORAGE_STATE_PATH),
  },
};
