/**
 * framework/core/BasePage.ts
 * -----------------------------------------------------------------------------
 * Base class every page model extends (Feature #6). It holds the Playwright
 * `page`, a logger scoped to the concrete page's name, and common page-lifecycle
 * helpers, plus thin logged interaction helpers so page models stay consistent.
 *
 * Engineers subclass this in pages/, declare their locators, and add methods:
 *
 *     export class LoginPage extends BasePage {
 *       protected readonly path = '/login';
 *       private readonly username = this.page.getByLabel('Username');
 *       async login(user: string) { await this.fill(this.username, user); ... }
 *     }
 */

import { type Locator, type Page } from '@playwright/test';
import { getLogger, type Logger } from '../logging/logger';
import { clickElement, fillField, getText } from '../helpers/actions';

export abstract class BasePage {
  /** The Playwright page this model drives. */
  protected readonly page: Page;
  /** Logger scoped to the concrete page class name. */
  protected readonly log: Logger;
  /** Path appended to baseURL for this page. Override in subclasses (e.g. '/login'). */
  protected readonly path: string = '';

  constructor(page: Page) {
    this.page = page;
    this.log = getLogger(this.constructor.name);
  }

  /** Navigate to this page's path (relative to baseURL). */
  async goto(): Promise<void> {
    this.log.trace(`goto ${this.path || '/'}`);
    await this.page.goto(this.path);
  }

  /** Wait until the page reaches the given load state (default 'load'). */
  async waitUntilReady(
    state: 'load' | 'domcontentloaded' | 'networkidle' = 'load',
  ): Promise<void> {
    await this.page.waitForLoadState(state);
  }

  /** The current page title. */
  async title(): Promise<string> {
    return this.page.title();
  }

  /** The current URL. */
  url(): string {
    return this.page.url();
  }

  // --- Thin logged interaction helpers (delegate to the action helpers) -------

  /** Click an element with logging + clear errors. */
  protected click(locator: Locator): Promise<void> {
    return clickElement(locator);
  }

  /** Fill a text field with logging + clear errors. */
  protected fill(locator: Locator, value: string): Promise<void> {
    return fillField(locator, value);
  }

  /** Read an element's trimmed text with logging + clear errors. */
  protected readText(locator: Locator): Promise<string> {
    return getText(locator);
  }
}
