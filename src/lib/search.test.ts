import assert from 'node:assert/strict';
import { test } from 'node:test';

import { ecotypes } from '../data/ecotypes.ts';
import { normalize, searchEcotypes } from './search.ts';

const ids = (query: string) => searchEcotypes(ecotypes, query).map((e) => e.id);

test('normalize lowercases, trims and collapses whitespace', () => {
  assert.equal(normalize('  Pack   ICE '), 'pack ice');
});

test('an empty or blank query returns every ecotype in order', () => {
  assert.deepEqual(ids(''), ecotypes.map((e) => e.id));
  assert.deepEqual(ids('   '), ecotypes.map((e) => e.id));
});

test('an empty query returns a copy, not the original array', () => {
  assert.notEqual(searchEcotypes(ecotypes, ''), ecotypes);
});

test('matches on name, ignoring case', () => {
  assert.deepEqual(ids('OFFSHORE'), ['offshore']);
});

test('matches on other names', () => {
  assert.deepEqual(ids('transient'), ['biggs']);
  assert.deepEqual(ids('b1'), ['pack-ice']);
});

test('matches on region', () => {
  assert.deepEqual(ids('north pacific'), ['resident', 'biggs', 'offshore']);
});

test('matches on diet summary', () => {
  assert.deepEqual(ids('salmon'), ['resident']);
});

test('every word in the query must match', () => {
  assert.deepEqual(ids('antarctic seals'), ['pack-ice']);
});

test('returns nothing when there is no match', () => {
  assert.deepEqual(ids('narwhal'), []);
});
