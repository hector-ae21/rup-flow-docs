import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const docsDirectory = fileURLToPath(new URL('../docs/', import.meta.url));

test('every documentation page has a valid header with a title and a description', () => {
  const pages = readdirSync(docsDirectory, { recursive: true })
    .filter((path) => path.endsWith('.md'))
    .map((path) => resolve(docsDirectory, path));
  assert.notEqual(pages.length, 0);

  const failures = pages.flatMap((page) => {
    const header = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/u.exec(readFileSync(page, 'utf8'));
    const fields = header ? parse(header[1]) : {};
    const complete = ['title', 'description'].every((name) => fields[name]?.trim?.());
    return complete ? [] : [relative(docsDirectory, page)];
  });
  assert.deepEqual(failures, [], `Invalid page headers:\n${failures.join('\n')}`);
});
