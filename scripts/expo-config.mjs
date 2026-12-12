// Helpers the deploy and preview workflows use to point the app at its Expo
// project. Usage:
//
//   node scripts/expo-config.mjs project-id       prints the linked project ID, exits 1 if none
//   node scripts/expo-config.mjs set-update-url   writes expo.updates.url into app.json
//
// The update URL depends on the project ID, which only exists once the project
// has been created on Expo. Until the ID is committed to app.json, the workflows
// link the project at run time and then call set-update-url.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/** Returns the Expo project ID from an app.json object, or null if it is not linked. */
export function getProjectId(appJson) {
  const id = appJson?.expo?.extra?.eas?.projectId;
  return typeof id === 'string' && id.trim() !== '' ? id.trim() : null;
}

/** Returns a copy of an app.json object with expo.updates.url set from its project ID. */
export function withUpdateUrl(appJson) {
  const projectId = getProjectId(appJson);
  if (!projectId) {
    throw new Error('app.json has no expo.extra.eas.projectId, so the update URL cannot be set.');
  }
  return {
    ...appJson,
    expo: {
      ...appJson.expo,
      updates: { ...appJson.expo.updates, url: `https://u.expo.dev/${projectId}` },
    },
  };
}

function main(command, path = 'app.json') {
  const appJson = JSON.parse(readFileSync(path, 'utf8'));

  if (command === 'project-id') {
    const id = getProjectId(appJson);
    if (!id) process.exit(1);
    console.log(id);
    return;
  }

  if (command === 'set-update-url') {
    writeFileSync(path, JSON.stringify(withUpdateUrl(appJson), null, 2) + '\n');
    return;
  }

  console.error('Usage: node scripts/expo-config.mjs <project-id|set-update-url> [path]');
  process.exit(2);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv[2], process.argv[3]);
}
