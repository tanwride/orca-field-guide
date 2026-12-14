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
| Build | An agent implements the issue and opens a pull request | Built, not yet run |
| CI | Typecheck, unit tests, iOS bundle | Ready |
| Babysit | An agent fixes CI failures, up to three attempts | Not built |
| Review | A second agent reviews the diff and assigns a risk label | Not built |
| Gate | Low risk merges automatically; high risk waits for a person | Not built |
| Deploy | Each pull request gets an Expo Go preview; merging publishes an update | Built, not yet run with a real token |

## Build

`.github/workflows/factory-build.yml` runs when a person adds the `factory` label to an open issue. Adding a label needs triage access, so only collaborators can start a build.

- It runs Claude Code (`anthropics/claude-code-action`) with a fixed prompt: read the issue and this repository's context files, work on a branch named `factory/issue-<number>`, make `npm run check` pass, then open a pull request that says what changed, how it was tested, and its risk level, and closes the issue.
- If the issue is unclear or conflicts with `CLAUDE.md`, the agent comments on the issue instead of opening a pull request.
- The agent may only edit files, run npm, node and git commands, and use `gh` to read the issue, comment on it and open a pull request. It cannot merge.
- The pull request is opened with the Claude GitHub App's token. A pull request opened with the workflow's own `GITHUB_TOKEN` would not trigger CI or the preview.
- It needs a `CLAUDE_CODE_OAUTH_TOKEN` (from `claude setup-token`) or `ANTHROPIC_API_KEY` repository secret, and the Claude GitHub App installed on the repository. Without a credential it skips with a notice.

## Deploy

The app ships as Expo over-the-air updates, opened in Expo Go. There is no App Store build yet.

- `.github/workflows/preview.yml` publishes every pull request to an Expo branch named `pr-<number>` and comments a QR code.
- `.github/workflows/deploy.yml` publishes `main` after every merge, once the typecheck and tests pass.
- Both need an `EXPO_TOKEN` repository secret. Without it they skip and report a notice instead of failing.
- `runtimeVersion` uses the `sdkVersion` policy so the update's runtime matches the SDK that Expo Go runs. Change this before making a store or development build.
- The Expo project ID is not committed yet. The workflows link the project at run time (`eas init`) and `scripts/expo-config.mjs` sets the update URL from it. Once the ID is known, commit it to `app.json` under `expo.extra.eas.projectId` together with `expo.updates.url`.
