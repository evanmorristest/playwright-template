/**
 * EXAMPLE page model — DashboardPage
 * -----------------------------------------------------------------------------
 * Shows a second page model and the "expose locators for assertions, encapsulate
 * flows as methods" balance. Tests assert on the public locators directly using
 * web-first assertions; multi-step behaviour lives behind methods.
 */

import { type Locator } from '@playwright/test';
import { BasePage } from '@framework';

export class DashboardPage extends BasePage {
  protected readonly path = '/dashboard';

  /** Heading shown once the dashboard has loaded (asserted on by tests). */
  readonly welcomeBanner: Locator = this.page.getByRole('heading', { name: /welcome/i });

  /** Account menu in the top-right. */
  readonly userMenu: Locator = this.page.getByTestId('user-menu');

  /** Open the account menu and sign out. */
  async logout(): Promise<void> {
    this.log.info('Logging out');
    await this.click(this.userMenu);
    await this.click(this.page.getByRole('menuitem', { name: 'Sign out' }));
  }
}
