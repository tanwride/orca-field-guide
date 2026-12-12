# Risk rubric

Every pull request gets one label: `risk:low` or `risk:high`. Low-risk changes can merge once CI passes and the review agent approves. High-risk changes wait for a person.

When in doubt, choose high.

## High risk

A change is high risk if it does any of these:

- Touches `.github/`, `RISK.md`, `CLAUDE.md` or anything else that controls the factory itself.
- Adds, removes or upgrades a dependency, or changes `package.json`, `app.json` or a `tsconfig` file.
- Makes a network request, or adds or reads a secret, token or API key.
- Stores anything on the device, or collects anything about the person using the app.
- Adds or changes orca facts in `src/data/`. A person should check facts.
- Deletes or weakens a test.
- Changes more than about 300 lines, not counting tests.

## Low risk

Everything else, as long as CI passes. Typical examples:

- Layout, color and copy changes in the interface.
- New pure functions in `src/lib/` with tests.
- More tests.
- Documentation outside the files listed above.
