# Orca Field Guide

A small iOS app about orca ecotypes, built with Expo (React Native, TypeScript). It is also a test bed for an agentic "software factory": a person writes an issue, agents build, review and ship it.

## Commands

- `npm install` installs dependencies.
- `npm run check` runs the typecheck and the unit tests. Run it before every commit.
- `npm run bundle` builds the iOS JavaScript bundle. CI runs it; run it locally when you change imports, dependencies or `app.json`.
- `npm start` starts the dev server for Expo Go.

## Layout

- `App.tsx` holds all screens for now.
- `src/data/` holds bundled content. `ecotypes.ts` is the only data source.
- `src/lib/` holds pure logic with no React or React Native imports.
- `scripts/` holds small Node scripts used by the workflows, with tests next to them as `*.test.mjs`.
- `docs/architecture.md` explains the design. `RISK.md` defines how risky a change is.

## Rules

- The app must run in Expo Go. Do not add a dependency that needs a custom native build. Add Expo packages with `npx expo install <name>` so versions match the SDK.
- Put logic in `src/lib/` as pure functions and test it there. Keep components thin.
- Tests use Node's built-in runner (`node:test`), live next to the code as `*.test.ts`, and import with the `.ts` extension. App code imports without an extension.
- Files in `src/lib/` and `src/data/` may only use `import type` for imports from other project files, so Node can run their tests directly.
- Every behavior change needs a test. A bug fix needs a test that fails without the fix.
- Orca facts must be general and well established. No population counts or other numbers that go stale. If you are not sure a fact is true, leave it out.
- Do not change `.github/`, `RISK.md` or this file unless the issue asks for it.

## Definition of done

1. The acceptance criteria in the issue are met.
2. `npm run check` passes.
3. The pull request says what changed, how it was tested, and the risk level from `RISK.md`.
