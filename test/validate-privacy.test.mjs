import assert from 'node:assert/strict';
import test from 'node:test';
import { findExternalResources } from '../scripts/validate-privacy.mjs';

test('reports what a browser would load from elsewhere', () => {
  const page = '<script src="https://a.invalid/x.js"></script><link rel="stylesheet" href="https://b.invalid/y.css">';
  assert.deepEqual(findExternalResources('p.html', page), ['https://a.invalid/x.js', 'https://b.invalid/y.css']);
  assert.deepEqual(findExternalResources('s.css', 'a{background:url(https://c.invalid/z.png)}'), ['https://c.invalid/z.png']);
});

test('accepts local resources and ordinary links', () => {
  const page = '<a href="https://a.invalid/">x</a><link rel="canonical" href="https://a.invalid/"><img src="x.png">';
  assert.deepEqual(findExternalResources('p.html', page), []);
});
