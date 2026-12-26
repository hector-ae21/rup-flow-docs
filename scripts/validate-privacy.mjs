import { readFile, readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const resourceRelations = ['apple-touch-icon', 'icon', 'manifest', 'modulepreload', 'preload', 'stylesheet'];

/**
 * Lists the resources a generated file makes a browser load from another origin.
 *
 * @param {string} file File name; only `.html` and `.css` are inspected.
 * @param {string} content
 * @returns {string[]}
 */
export function findExternalResources(file, content) {
  const patterns = file.endsWith('.html')
    ? [/<(?:script|img|source|iframe)\b[^>]*\b(?:src|srcset)=["'](https?:\/\/[^"']+)["']/giu]
    : file.endsWith('.css')
      ? [/url\(\s*["']?(https?:\/\/[^)'"\s]+)/giu, /@import\s+["'](https?:\/\/[^"']+)/giu]
      : [];
  const found = patterns.flatMap((pattern) => [...content.matchAll(pattern)].map((match) => match[1]));
  if (!file.endsWith('.html')) return found;

  for (const [tag] of content.matchAll(/<link\b[^>]*>/giu)) {
    const href = /\bhref=["'](https?:\/\/[^"']+)["']/iu.exec(tag)?.[1];
    const relations = /\brel=["']([^"']+)["']/iu.exec(tag)?.[1].split(/\s+/u) ?? [];
    if (href && relations.some((relation) => resourceRelations.includes(relation))) found.push(href);
  }
  return found;
}

async function main() {
  const site = resolve(root, 'site');
  const violations = [];
  for (const path of await readdir(site, { recursive: true })) {
    if (!/\.(?:html|css)$/u.test(path)) continue;
    const content = await readFile(resolve(site, path), 'utf8');
    violations.push(...findExternalResources(path, content).map((url) => `${path} -> ${url}`));
  }
  if (violations.length) throw new Error(`External runtime resources:\n${violations.join('\n')}`);
  console.log('No external runtime resources detected in the generated site.');
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
