import assert from 'node:assert/strict';
import { test } from 'node:test';

import { getProjectId, withUpdateUrl } from './expo-config.mjs';

const linked = { expo: { name: 'App', extra: { eas: { projectId: 'abc-123' } } } };

test('getProjectId returns the linked project ID', () => {
  assert.equal(getProjectId(linked), 'abc-123');
});

test('getProjectId returns null when the project is not linked', () => {
  assert.equal(getProjectId({ expo: { name: 'App' } }), null);
  assert.equal(getProjectId({ expo: { extra: { eas: { projectId: '  ' } } } }), null);
  assert.equal(getProjectId({}), null);
});

test('withUpdateUrl sets the update URL from the project ID', () => {
  assert.equal(withUpdateUrl(linked).expo.updates.url, 'https://u.expo.dev/abc-123');
});

test('withUpdateUrl keeps other settings and does not change its input', () => {
  const input = { expo: { ...linked.expo, updates: { enabled: true } } };
  const output = withUpdateUrl(input);
  assert.equal(output.expo.name, 'App');
  assert.equal(output.expo.updates.enabled, true);
  assert.equal(input.expo.updates.url, undefined);
});

test('withUpdateUrl fails clearly when the project is not linked', () => {
  assert.throws(() => withUpdateUrl({ expo: {} }), /projectId/);
});
