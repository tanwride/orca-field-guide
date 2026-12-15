import assert from 'node:assert/strict';
import { test } from 'node:test';

import { ecotypes } from './ecotypes.ts';

test('there is at least one ecotype', () => {
  assert.ok(ecotypes.length > 0);
});

test('ids are unique', () => {
  const ids = ecotypes.map((e) => e.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('ids are kebab-case', () => {
  for (const e of ecotypes) {
    assert.match(e.id, /^[a-z0-9]+(-[a-z0-9]+)*$/, `bad id: ${e.id}`);
  }
});

test('every text field is filled in', () => {
  for (const e of ecotypes) {
    for (const field of ['name', 'range', 'dietSummary', 'diet', 'identification', 'behavior'] as const) {
      assert.ok(e[field].trim().length > 0, `${e.id} is missing ${field}`);
    }
  }
});

test('diet summaries are short enough for a list row', () => {
  for (const e of ecotypes) {
    assert.ok(e.dietSummary.length <= 40, `${e.id} dietSummary is too long`);
  }
});

test('no entry contains digits that could be a population count', () => {
  for (const e of ecotypes) {
    const text = [e.range, e.diet, e.identification, e.behavior].join(' ');
    assert.doesNotMatch(text, /\d/, `${e.id} contains a number`);
  }
});
