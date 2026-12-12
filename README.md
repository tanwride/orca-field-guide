# Orca Field Guide

A small iOS app about orca ecotypes, and an experiment in building software with an agentic "software factory": a person writes the outcome, agents build, review and ship it.

## Run it on your iPhone

1. Install [Expo Go](https://expo.dev/go) from the App Store.
2. On a computer with Node 22 or newer: `npm install`, then `npm start`.
3. Scan the QR code with your iPhone's camera.

## Develop

- `npm run check` runs the typecheck and unit tests.
- `npm run bundle` builds the iOS bundle, as CI does.

See [docs/architecture.md](docs/architecture.md) for how the app and the factory fit together, and [RISK.md](RISK.md) for how changes are gated.
