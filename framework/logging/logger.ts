/**
 * framework/logging/logger.ts
 * -----------------------------------------------------------------------------
 * A lightweight, level-based logger (Feature #5). No external dependency — just
 * a thin, typed wrapper over console that:
 *   • honours the LOG_LEVEL from settings (ERROR > WARN > INFO > DEBUG > TRACE),
 *   • masks secrets/PII on the way out (Feature #18),
 *   • supports a scope label (e.g. the test title or a framework module name).
 *
 * Convention: framework routine internal logs use trace() so they stay hidden
 * unless LOG_LEVEL=TRACE; genuine framework problems still use warn()/error()
 * so they always surface. See project-progress.md Section 6 / memory.
 */

import { settings } from '../config/settings';
import { LOG_LEVELS, type LogLevel } from '../constants';
import { mask } from './mask';

/** The logging API returned by getLogger(). */
export interface Logger {
  error(message: string): void;
  warn(message: string): void;
  info(message: string): void;
  debug(message: string): void;
  /** Most verbose level — where the framework hides its routine internal logs. */
  trace(message: string): void;
  /** Derive a new logger with a nested scope (e.g. log.child('BasePage')). */
  child(scope: string): Logger;
}

/** Severity index of a level (0 = most severe). Lower/equal to threshold prints. */
const severity = (level: LogLevel): number => LOG_LEVELS.indexOf(level);

/** Whether a message at `level` should print given the configured threshold. */
const shouldLog = (level: LogLevel): boolean =>
  severity(level) <= severity(settings.logging.level);

/** Format a single log line, including an optional scope label. */
const format = (level: LogLevel, scope: string | undefined, message: string): string =>
  `${level.padEnd(5)}${scope ? ` [${scope}]` : ''} ${message}`;

/** Route a formatted line to the matching console method. */
function write(level: LogLevel, line: string): void {
  if (level === 'ERROR') console.error(line);
  else if (level === 'WARN') console.warn(line);
  else console.log(line);
}

/** Emit a message if its level passes the threshold, after masking secrets. */
function emit(level: LogLevel, scope: string | undefined, message: string): void {
  if (!shouldLog(level)) return;
  write(level, mask(format(level, scope, message)));
}

/**
 * Create a logger, optionally scoped by a label. Framework modules typically
 * call getLogger('ModuleName'); the test fixture scopes one to the test title.
 */
export function getLogger(scope?: string): Logger {
  return {
    error: (message) => emit('ERROR', scope, message),
    warn: (message) => emit('WARN', scope, message),
    info: (message) => emit('INFO', scope, message),
    debug: (message) => emit('DEBUG', scope, message),
    trace: (message) => emit('TRACE', scope, message),
    child: (childScope) => getLogger(scope ? `${scope}:${childScope}` : childScope),
  };
}
