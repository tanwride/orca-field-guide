# Orca Field Guide

A small iOS app about orca ecotypes, and an experiment in building software with an agentic "software factory": a person writes the outcome, agents build, review and ship it.

## Run it on your iPhone

Install [Expo Go](https://expo.dev/go) from the App Store, then use either route.

**Without a computer.** Add an Expo access token to this repository as an Actions secret named `EXPO_TOKEN`. After that, every pull request gets a comment with a QR code, and every merge to `main` publishes an update. Scan the QR code with your iPhone's camera, or sign in to Expo Go and pick the project.

**With a computer.** With Node 22 or newer: `npm install`, then `npm start`, and scan the QR code.

## Develop

- `npm run check` runs the typecheck and unit tests.
- `npm run bundle` builds the iOS bundle, as CI does.

**Factory builds.** Add a `CLAUDE_CODE_OAUTH_TOKEN` (or `ANTHROPIC_API_KEY`) Actions secret. Then open an issue with the "Factory task" template and add the `factory` label: an agent builds it and opens a pull request.

See [docs/architecture.md](docs/architecture.md) for how the app and the factory fit together, and [RISK.md](RISK.md) for how changes are gated.
