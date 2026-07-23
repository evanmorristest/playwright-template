# Framework self-tests

Regression tests for the framework engine itself — **not** example tests and not
part of an engineer's suite. They live here so they stay out of `tests/` and are
only run when explicitly requested:

```bash
npm run test:framework
```

They use their own config (`playwright.framework.config.ts`, `testDir:
./framework/tests`), so `npm test` never picks them up. Add a self-test here
whenever you change or extend the engine.
