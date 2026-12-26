import assert from 'node:assert/strict';
import test from 'node:test';
import { validatePins } from '../scripts/validate-pins.mjs';

const pinned = { free: '1.0.1', pro: '1.2.0' };

test('accepts references that match the documented versions', () => {
  const pages = new Map([
    ['a.md', 'unzip rup-flow-free-1.0.1.zip and rup-flow-pro-1.2.0.zip'],
    ['b.md', 'rup-flow free 1.0.1\n`rup-flow Pro 1.2.0 (built on rup-flow free 1.0.1)`'],
  ]);
  assert.deepEqual(validatePins({ pinned, pages }), { checked: 4 });
});

test('rejects every kind of stale reference', () => {
  for (const reference of [
    'rup-flow-free-1.0.0.zip',
    'rup-flow-pro-1.0.1.zip',
    'rup-flow free 1.0.0',
    'rup-flow Pro 1.0.1 (built on rup-flow free 1.0.1)',
    'validated_application_version: "1.0.0"',
  ]) {
    const pages = new Map([['a.md', reference]]);
    assert.throws(() => validatePins({ pinned, pages }), /Stale version references/u);
  }
});
