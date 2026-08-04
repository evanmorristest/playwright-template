/**
 * scripts/run-tests.js
 * -----------------------------------------------------------------------------
 * Thin wrapper behind `npm test` so engineers can pick a target device with a
 * plain CLI word instead of remembering Playwright's --project flag:
 *
 *   npm run test          -> PC Chromium               (project: chromium)
 *   npm run test android  -> Mobile Chrome / Pixel 5    (project: mobile-android)
 *   npm run test ios      -> Mobile Safari / iPhone 14  (project: mobile-ios)
 *
 * Anything else on the command line (flags, a spec path, `-- --grep @smoke`,
 * etc.) is passed straight through to `playwright test` untouched.
 */

const { spawnSync } = require('node:child_process');

const PROJECTS = {
  android: 'mobile-android',
  ios: 'mobile-ios',
};

const [target, ...rest] = process.argv.slice(2);
const project = PROJECTS[target];
// Only swallow the target word when it's a recognised device keyword; any
// other first argument (a flag, a spec path, ...) is passed through as-is.
const passthroughArgs = project ? rest : process.argv.slice(2);

const result = spawnSync(
  'npx',
  ['playwright', 'test', `--project=${project ?? 'chromium'}`, ...passthroughArgs],
  { stdio: 'inherit', shell: process.platform === 'win32' },
);

process.exit(result.status ?? 1);
