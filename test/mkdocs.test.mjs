import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { resolveMkDocs } from '../scripts/mkdocs.mjs';

test('prefers MKDOCS, then the virtual environment, then the path', (context) => {
  const directory = mkdtempSync(join(tmpdir(), 'rup-flow-docs-'));
  context.after(() => rmSync(directory, { recursive: true, force: true }));
  assert.equal(resolveMkDocs(directory, {}), 'mkdocs');
  mkdirSync(join(directory, '.venv/bin'), { recursive: true });
  writeFileSync(join(directory, '.venv/bin/mkdocs'), '');
  assert.equal(resolveMkDocs(directory, {}), resolve(directory, '.venv/bin/mkdocs'));
  assert.equal(resolveMkDocs(directory, { MKDOCS: 'other' }), 'other');
});
