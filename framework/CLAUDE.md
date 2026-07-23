# CLAUDE.md — Maintaining the framework engine

Guidance for Claude (and other AI assistants) when **changing or extending the framework engine**
in this `framework/` folder. For writing tests/page models with the framework, see the
[root `CLAUDE.md`](../CLAUDE.md) instead.

The engine is the reusable machinery every project built on this template depends on. Treat changes
here with care: a mistake affects every consumer.

## Non-negotiable requirements

1. **Every feature must have tests.** There is a self-test suite in `framework/tests/` (run with
   `npm run test:framework`, isolated from `npm test`). When you add or change a feature, add or
   update its self-test so the behaviour is proven and protected against regression. The suite must
   be **green** before any framework change is considered done. No feature ships without a test that
   demonstrates it works as expected.
2. **Always use the latest supported versions of all packages.** When adding a dependency, install
   the current latest stable version. When touching dependencies, prefer upgrading to the latest
   supported versions (and adjust code for any breaking changes) rather than pinning to old ones.
   Keep `@playwright/test` and all tooling current.

## Architecture principles

- **Hide the engine.** All internals live under `framework/`. Engineers should never need to open
  it. Keep the public surface behind the single barrel `framework/index.ts` (imported as
  `@framework`); BDD stays behind `@framework/bdd` so `playwright-bdd` isn't loaded unless used.
- **The barrel is the contract.** `index.ts` is the public API. Adding exports is fine; changing or
  removing them is a breaking change for consumers — avoid it or call it out clearly.
- **Settings drive everything.** Only `config/env.ts` may read `process.env`. Everything else reads
  the typed `settings` object (`config/settings.ts`). All behaviour flows from the committed `.env`.
- **Toggleable features default OFF and no-op when off.** A feature gated by a flag must do nothing
  (cheaply) when its flag is false, so engineers can leave calls in place and enable centrally.
- **Strong typing, no `any`.** Use explicit types, unions derived from `as const` arrays, and typed
  interfaces. Prefer `unknown` + narrowing over `any`.
- **No magic values.** Put shared strings/numbers/keys in `constants/`; factor reusable helpers into
  `common/`.
- **Concise comments.** A short comment above every class and function explaining its purpose — one
  line where possible. Don't bloat files.
- **Logging convention.** Levels: `ERROR > WARN > INFO > DEBUG > TRACE`. The framework's own routine
  internal logs use `TRACE` (hidden unless `LOG_LEVEL=TRACE`); genuine framework problems use
  `WARN`/`ERROR` so they always surface. Never log secrets — route through `mask()`.

## How to add a new feature

1. **Build it** in an appropriately-named module under `framework/` (new folder if it's a new area).
2. **Wire configuration** if it's toggleable/configurable: add the key to `constants/` (`ENV_KEYS`,
   defaults), surface it on `settings`, and document it in `.env` with a comment. Default the flag
   **off** and make the feature a no-op when off.
3. **Export** the public pieces from `index.ts` (or `bdd/index.ts` for BDD).
4. **Test it** — add a self-test in `framework/tests/` proving it works (both on and off paths for
   toggleable features). Keep `npm run test:framework` green.
5. **Document it** in `framework/README.md` (what it is, what it's for, how to use it) and, if it's
   engineer-facing, mention it in the root README/`CLAUDE.md`.

## Configuration model (reminder)

- A **single committed `.env`** holds every setting and flag (Option B) so nothing is hidden from
  engineers. Precedence: machine/CI env var → `.env` → code default.
- Because `.env` is committed, **never put real secrets in it**; secret hygiene is the consumer's
  responsibility, and the engine masks secrets from logs/reports via `SECRET_MASKING_ENABLED`.

## Verification checklist (before any framework change is done)

- [ ] `npx tsc --noEmit` — clean (fully typed, no `any`).
- [ ] `npm run test:framework` — all self-tests pass, including a test for the new/changed behaviour.
- [ ] `npm test` — the engineer-facing suite still passes.
- [ ] New/changed public exports are intentional and documented in `framework/README.md`.
- [ ] Any new dependency is at its latest supported version.
- [ ] Toggleable features default off and no-op when off; no secrets logged.

## Layout

See [`framework/README.md`](README.md) for the folder-by-folder map and the full public API. In
short: `config/`, `constants/`, `fixtures/`, `auth/`, `core/`, `helpers/`, `assertions/`,
`logging/`, `reporting/`, `data/`, `quality/`, `bdd/`, `common/`, `tests/`, and `index.ts`.
