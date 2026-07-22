/**
 * framework/config/env.ts
 * -----------------------------------------------------------------------------
 * Reads and parses environment variables into strongly-typed values.
 *
 * This is the ONLY module that touches process.env directly. Everything else in
 * the framework reads the typed `settings` object (settings.ts), which is built
 * from these helpers. Precedence is handled by Node itself: a real machine/CI
 * env var overrides a value from .env, which overrides the fallback passed here.
 */

// Load the committed .env file onto process.env (real env vars still win).
import 'dotenv/config';

/** Return a trimmed env value, or undefined when unset or blank. */
function raw(key: string): string | undefined {
  const value = process.env[key];
  return value === undefined || value.trim() === '' ? undefined : value.trim();
}

/** Read a string env var, falling back to a default. */
export function getString(key: string, fallback: string): string {
  return raw(key) ?? fallback;
}

/** Read an optional string env var (undefined when unset). */
export function getOptionalString(key: string): string | undefined {
  return raw(key);
}

/** Read a numeric env var, falling back to a default. Throws on non-numeric input. */
export function getNumber(key: string, fallback: number): number {
  const value = raw(key);
  if (value === undefined) return fallback;
  const parsed = Number(value);
  if (Number.isNaN(parsed)) throw new Error(`Env var ${key}="${value}" is not a valid number.`);
  return parsed;
}

/** Read an optional numeric env var (undefined when unset). Throws on non-numeric input. */
export function getOptionalNumber(key: string): number | undefined {
  const value = raw(key);
  if (value === undefined) return undefined;
  const parsed = Number(value);
  if (Number.isNaN(parsed)) throw new Error(`Env var ${key}="${value}" is not a valid number.`);
  return parsed;
}

/** Read a boolean env var ("true"/"false", case-insensitive), falling back to a default. */
export function getBoolean(key: string, fallback: boolean): boolean {
  const value = raw(key);
  if (value === undefined) return fallback;
  return value.toLowerCase() === 'true';
}

/**
 * Read an env var constrained to a fixed set of allowed values, falling back to
 * a default. Throws when a value is set but not in the allowed list, so config
 * typos fail fast instead of causing confusing behaviour later.
 */
export function getEnum<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  const value = raw(key);
  if (value === undefined) return fallback;
  if ((allowed as readonly string[]).includes(value)) return value as T;
  throw new Error(`Invalid value "${value}" for ${key}. Allowed: ${allowed.join(', ')}.`);
}
