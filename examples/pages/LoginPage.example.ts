/**
 * EXAMPLE page model — LoginPage
 * -----------------------------------------------------------------------------
 * Reference for writing page models. Copy the pattern into pages/ (dropping the
 * ".example" suffix) and adapt it to your app.
 *
 * Conventions demonstrated:
 *   • extend BasePage to inherit navigation + logged interaction helpers
 *   • declare each locator once as a readonly field
 *   • prefer user-facing queries (getByRole / getByLabel) over CSS/XPath — they
 *     read like the UI and survive markup changes
 *   • keep action locators private; expose only what tests need to assert on
 *   • model user journeys as intention-revealing methods that return the next
 *     page object, so tests read like prose
 */

import { type Locator } from '@playwright/test';
import { BasePage } from '@framework';

import { DashboardPage } from './DashboardPage.example';

export class LoginPage extends BasePage {
  /** Appended to baseURL when goto() is called. */
  protected readonly path = '/login';

  private readonly username: Locator = this.page.getByLabel('Username');
  private readonly password: Locator = this.page.getByLabel('Password');
  private readonly signInButton: Locator = this.page.getByRole('button', { name: 'Sign in' });

  /** Validation error shown when a login attempt fails (asserted on by tests). */
  readonly errorMessage: Locator = this.page.getByRole('alert');

  /** Log in with the given credentials and return the resulting dashboard page. */
  async login(username: string, password: string): Promise<DashboardPage> {
    this.log.info(`Logging in as "${username}"`);
    await this.fill(this.username, username);
    await this.fill(this.password, password);
    await this.click(this.signInButton);
    return new DashboardPage(this.page);
  }
}
