/**
 * framework/helpers/actions.ts
 * -----------------------------------------------------------------------------
 * Thin, resilient wrappers around common Playwright locator actions (Feature
 * #7). Playwright already auto-waits for actionability, so these don't reinvent
 * that — they add consistent TRACE logging and clearer, context-rich error
 * messages (which element and which action failed), so page models stay tidy.
 */

import { type Locator } from '@playwright/test';
import { getLogger } from '../logging/logger';

const log = getLogger('actions');

/** Options shared by the action helpers. */
export interface ActionOptions {
  /** Per-action timeout override, in ms. */
  timeout?: number;
}

/** Build an error that says which action failed on which element, and why. */
function actionError(action: string, locator: Locator, cause: unknown): Error {
  const reason = cause instanceof Error ? cause.message : String(cause);
  return new Error(`Failed to ${action} on ${locator}: ${reason}`);
}

/** Click an element (auto-waits for actionability). */
export async function clickElement(locator: Locator, options: ActionOptions = {}): Promise<void> {
  log.trace(`click ${locator}`);
  try {
    await locator.click({ timeout: options.timeout });
  } catch (cause) {
    throw actionError('click', locator, cause);
  }
}

/** Clear and fill a text field. */
export async function fillField(
  locator: Locator,
  value: string,
  options: ActionOptions = {},
): Promise<void> {
  log.trace(`fill ${locator}`);
  try {
    await locator.fill(value, { timeout: options.timeout });
  } catch (cause) {
    throw actionError('fill', locator, cause);
  }
}

/** Read an element's visible text, trimmed. */
export async function getText(locator: Locator, options: ActionOptions = {}): Promise<string> {
  log.trace(`getText ${locator}`);
  try {
    return (await locator.innerText({ timeout: options.timeout })).trim();
  } catch (cause) {
    throw actionError('read text', locator, cause);
  }
}

/** Whether an element is currently visible (does not wait). */
export async function isVisible(locator: Locator): Promise<boolean> {
  return locator.isVisible();
}
