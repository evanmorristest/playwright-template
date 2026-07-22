/**
 * framework/logging/mask.ts
 * -----------------------------------------------------------------------------
 * Redacts secrets and PII from strings before they reach logs, reports, or
 * traces (Feature #18). Gated by the SECRET_MASKING_ENABLED flag. Works two
 * ways: explicitly registered secret values, plus regex patterns for common
 * secret shapes (bearer tokens, password/token fields).
 */

import { settings } from '../config/settings';

/** The text substituted in place of any redacted value. */
const REDACTED = '***REDACTED***';

/** Exact secret values registered at runtime for redaction. */
const registeredSecrets = new Set<string>();

/** Patterns that redact common secret shapes even if never explicitly registered. */
const SECRET_PATTERNS: readonly RegExp[] = [
  /(bearer\s+)[A-Za-z0-9._~+/=-]+/gi,
  /(authorization"?\s*[:=]\s*"?)[^"\s,}]+/gi,
  /((?:password|passwd|pwd)"?\s*[:=]\s*"?)[^"\s,}]+/gi,
  /((?:token|apikey|api_key|secret)"?\s*[:=]\s*"?)[^"\s,}]+/gi,
];

/** Register a secret value so it is redacted from all future masked output. */
export function registerSecret(value: string | undefined): void {
  if (value && value.trim().length > 0) registeredSecrets.add(value.trim());
}

/** Redact registered secrets and common secret patterns from a string. */
export function mask(input: string): string {
  if (!settings.features.secretMasking) return input;
  let output = input;
  for (const secret of registeredSecrets) {
    output = output.split(secret).join(REDACTED);
  }
  for (const pattern of SECRET_PATTERNS) {
    output = output.replace(pattern, `$1${REDACTED}`);
  }
  return output;
}

// Auto-register known secret settings so they never leak into output.
registerSecret(settings.auth.password);
