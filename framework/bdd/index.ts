/**
 * framework/bdd/index.ts
 * -----------------------------------------------------------------------------
 * BDD / Gherkin layer (Feature #10, toggleable via BDD_ENABLED). Exposes the
 * step-definition helpers (Given/When/Then/…) bound to the framework's extended
 * `test`, so steps get the same fixtures as normal tests (log, cleanup, the
 * diagnostics page override). Powered by playwright-bdd.
 *
 * Engineers import these in their step files:
 *     import { Given, When, Then } from '@framework/bdd';
 *
 * Only active when BDD_ENABLED=true — see playwright.config.ts (adds a 'bdd'
 * project) and examples/features + examples/steps.
 */

import { mergeTests } from '@playwright/test';
import { createBdd, test as bddBase, DataTable, defineParameterType } from 'playwright-bdd';
import { test as frameworkTest } from '../fixtures/test';

// Combine playwright-bdd's fixtures with the framework's own, so step
// definitions can use both playwright-bdd features and our custom fixtures.
// Exported as `test` so playwright-bdd can resolve the test instance (referenced
// by defineBddConfig's importTestFrom in playwright.config.ts).
export const test = mergeTests(bddBase, frameworkTest);

export const {
  Given,
  When,
  Then,
  Step,
  Before,
  After,
  BeforeAll,
  AfterAll,
} = createBdd(test);

export { DataTable, defineParameterType };
