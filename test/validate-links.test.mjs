import assert from 'node:assert/strict';
import test from 'node:test';
import { findBrokenLinks } from '../scripts/validate-links.mjs';
import { fixture } from './support/fixture.mjs';

test('reports missing pages, anchors and external links', async (context) => {
  const site = fixture(context, {
    'index.html':
      '<a href="a/#here"></a><a href="a/#gone"></a><a href="b/"></a>' +
      '<a href="https://hector-ae21.github.io/rup-flow-docs/a/"></a>' +
      '<a href="https://ok.invalid/"></a><a href="https://gone.invalid/"></a>',
    'a/index.html': '<h1 id="here"></h1>',
  });
  const request = async (url) => ({ status: url.includes('gone') ? 404 : 200 });
  const { external, failures } = await findBrokenLinks(site, request);
  assert.equal(external, 2);
  assert.equal(failures.length, 3);
  assert.match(failures.join('\n'), /missing anchor gone[\s\S]*missing b\/index\.html[\s\S]*gone\.invalid/u);
});

test('accepts the refusal of a host that cannot be checked, and nothing else from it', async (context) => {
  const site = fixture(context, {
    'index.html':
      '<a href="https://ko-fi.com/blocked"></a><a href="https://ko-fi.com/gone"></a>' +
      '<a href="https://www.ko-fi.com/blocked"></a><a href="https://other.invalid/blocked"></a>',
  });
  const request = async (url) => ({ status: url.includes('gone') ? 404 : 403, body: null });
  const { failures } = await findBrokenLinks(site, request);
  assert.deepEqual(failures, [
    'https://ko-fi.com/gone returned HTTP 404',
    'https://www.ko-fi.com/blocked returned HTTP 403',
    'https://other.invalid/blocked returned HTTP 403',
  ]);
});
