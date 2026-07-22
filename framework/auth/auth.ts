/**
 * framework/auth/auth.ts
 * -----------------------------------------------------------------------------
 * Authentication-reuse plumbing (Feature #2). Playwright can log in once, save
 * the browser's storage state (cookies + localStorage) to a file, and reuse it
 * for every test — so tests don't repeat the login flow.
 *
 * The app-specific LOGIN STEPS live in an engineer-written *.setup.ts (see
 * examples/auth.setup.example.ts). This module owns only the reusable plumbing:
 * where each role's state is stored, its credentials, and saving the state.
 * Role-capable: a "role" is just a named state file (e.g. default, admin).
 */

import * as path from 'node:path';
import { type Page } from '@playwright/test';
import { settings } from '../config/settings';

/** Role name used when a test doesn't specify one. */
export const DEFAULT_ROLE = 'default';

/** Directory that holds saved auth-state files (derived from the default path). */
const AUTH_DIR = path.dirname(settings.auth.storageStatePath);

/** Credentials for a role's login. */
export interface Credentials {
  username?: string;
  password?: string;
}

/**
 * Resolve the storageState file path for a role. The default role uses the path
 * from .env; additional roles get their own file (e.g. .auth/admin.json), which
 * is how multi-role auth reuse is supported.
 */
export function authStatePath(role: string = DEFAULT_ROLE): string {
  return role === DEFAULT_ROLE
    ? settings.auth.storageStatePath
    : path.join(AUTH_DIR, `${role}.json`);
}

/**
 * Credentials for a role. The default role reads AUTH_USERNAME/AUTH_PASSWORD
 * from .env; extend this switch to map extra roles to their own credentials.
 */
export function credentialsFor(role: string = DEFAULT_ROLE): Credentials {
  switch (role) {
    case DEFAULT_ROLE:
    default:
      return { username: settings.auth.username, password: settings.auth.password };
  }
}

/** Save the current context's logged-in state to the role's file, for reuse. */
export async function saveAuthState(page: Page, role: string = DEFAULT_ROLE): Promise<void> {
  await page.context().storageState({ path: authStatePath(role) });
}
