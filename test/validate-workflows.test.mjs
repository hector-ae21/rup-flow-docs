import assert from 'node:assert/strict';
import test from 'node:test';
import { validateActions } from '../scripts/validate-workflows.mjs';

const sha = 'a'.repeat(40);
const workflow = (uses) => `jobs:\n  check:\n    steps:\n      - uses: ${uses}\n`;

test('accepts pinned actions and rejects tags and two pins of one action', () => {
  assert.deepEqual(validateActions(new Map([['a.yml', workflow(`x/y@${sha}`)]])), { checked: 1 });
  assert.throws(() => validateActions(new Map([['a.yml', workflow('x/y@v1')]])), /not pinned/u);
  const files = new Map([
    ['a.yml', workflow(`x/y@${sha}`)],
    ['b.yml', workflow(`x/y@${'c'.repeat(40)}`)],
  ]);
  assert.throws(() => validateActions(files), /two different commits/u);
});

