# Architecture

## The app

Orca Field Guide is a single-screen Expo app. It shows a searchable list of orca ecotypes and a detail view for each one.

- **Data** is a typed array in `src/data/ecotypes.ts`, bundled with the app. There is no backend and no network access, so the guide works offline.
- **Logic** lives in `src/lib/` as pure functions. `searchEcotypes` filters the list.
- **Interface** lives in `App.tsx`. Navigation is a single piece of state (`selectedId`); there is no navigation library yet.

The app targets Expo Go, so it uses only the native modules Expo Go ships with.

## Testing

Unit tests run on Node's built-in test runner with no extra dependencies. Node runs the TypeScript files directly, which is why test files import with the `.ts` extension and why `src/lib/` and `src/data/` only use `import type` across files.

There are no component tests yet. CI builds the iOS bundle to catch broken imports.

## The factory

The goal is a loop where a person only writes outcomes and approves risky changes.

| Stage | What happens | Status |
| --- | --- | --- |
| Outcome | A person opens an issue with the "Factory task" template | Ready |
| Context | Agents read `CLAUDE.md`, this file and `RISK.md` | Ready |
| Build | An agent implements the issue and opens a pull request | Not built |
| CI | Typecheck, unit tests, iOS bundle | Ready |
| Babysit | An agent fixes CI failures, up to three attempts | Not built |
| Review | A second agent reviews the diff and assigns a risk label | Not built |
| Gate | Low risk merges automatically; high risk waits for a person | Not built |
| Deploy | Each pull request gets an Expo Go preview; merging publishes an update | Built, not yet run with a real token |

## Deploy

The app ships as Expo over-the-air updates, opened in Expo Go. There is no App Store build yet.

- `.github/workflows/preview.yml` publishes every pull request to an Expo branch named `pr-<number>` and comments a QR code.
- `.github/workflows/deploy.yml` publishes `main` after every merge, once the typecheck and tests pass.
- Both need an `EXPO_TOKEN` repository secret. Without it they skip and report a notice instead of failing.
- `runtimeVersion` uses the `sdkVersion` policy so the update's runtime matches the SDK that Expo Go runs. Change this before making a store or development build.
- The Expo project ID is not committed yet. The workflows link the project at run time (`eas init`) and `scripts/expo-config.mjs` sets the update URL from it. Once the ID is known, commit it to `app.json` under `expo.extra.eas.projectId` together with `expo.updates.url`.
