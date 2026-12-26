import assert from 'node:assert/strict';
import test from 'node:test';
import { auditAccessibility } from '../scripts/validate-a11y.mjs';
import { auditLayout } from '../scripts/validate-ux.mjs';
import { fixture } from './support/fixture.mjs';

const page = (body) => `<!doctype html><html lang="en"><head><meta name="viewport" content="width=device-width"><title>x</title></head><body>${body}</body></html>`;
const footer = '<footer class="md-footer"><a href="https://github.com/hector-ae21/rup-flow-docs">Docs</a></footer>';

test('accepts an accessible page that fits a phone', async (context) => {
  const site = fixture(context, { 'index.html': page(`<main><h1>x</h1></main>${footer}`) });
  assert.deepEqual(await auditAccessibility(site), { scans: 4, violations: [] });
  assert.deepEqual(await auditLayout(site), { pages: 1, failures: [] });
});

test('reports a violation, an overflow and a missing footer link', async (context) => {
  const site = fixture(context, {
    'index.html': page('<main><h1>x</h1><img src="x.png"><div style="width:900px">wide</div></main>'),
  });
  assert.match((await auditAccessibility(site)).violations.join('\n'), /image-alt/u);
  const failures = (await auditLayout(site)).failures.join('\n');
  assert.match(failures, /sideways[\s\S]*documentation repository[\s\S]*does not load/u);
});

test('reports a small header control and a page without its alternates', async (context) => {
  const header = '<header class="md-header__inner"><a href="#" style="display:block;width:20px;height:20px">x</a></header>';
  const site = fixture(context, {
    'index.html': page(`<main><h1>x</h1></main>${footer}`),
    'es/index.html': page(`${header}<main><h1>x</h1></main>${footer}`),
  });
  const failures = (await auditLayout(site)).failures.join('\n');
  assert.match(failures, /\/es\/: header control a is 20x20px/u);
  assert.match(failures, /\/: no es alternate/u);
});

test('reports header parts that overlap or leave a phone screen', async (context) => {
  const box = (name, left) => `<span class="${name}" style="position:absolute;top:0;left:${left}px;width:40px;height:40px">x</span>`;
  const header = `<header class="md-header__inner">${box('site-tile', 0)}${box('site-wordmark', 20)}${box('md-version__current', 340)}</header>`;
  const site = fixture(context, { 'index.html': page(`${header}<main><h1>x</h1></main>${footer}`) });
  const failures = (await auditLayout(site)).failures.join('\n');
  assert.match(failures, /at 320px header site-tile overlaps site-wordmark/u);
  assert.match(failures, /at 360px header md-version__current is outside the screen/u);
});

test('reports a page error, a failed request and a third-party request', async (context) => {
  const body = '<script>new URL("..")</script><link rel="stylesheet" href="missing.css"><img src="http://localhost:1/x.png" alt="x">';
  const site = fixture(context, { 'index.html': page(`<main><h1>x</h1>${body}</main>${footer}`) });
  const failures = (await auditLayout(site)).failures.join('\n');
  assert.match(failures, /page error Failed to construct 'URL'/u);
  assert.match(failures, /404 from .*missing\.css/u);
  assert.match(failures, /third-party request to http:\/\/localhost:1\/x\.png/u);
});
