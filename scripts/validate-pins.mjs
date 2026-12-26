import { readFile, readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** Every place a page names the current patch of an edition in a form a reader copies or follows. */
const PINS = [
  { edition: 'free', name: 'package file', pattern: /rup-flow-free-(\d+\.\d+\.\d+)\.zip/gu },
  { edition: 'pro', name: 'package file', pattern: /rup-flow-pro-(\d+\.\d+\.\d+)\.zip/gu },
  { edition: 'free', name: 'version output', pattern: /(?:^|`)rup-flow free (\d+\.\d+\.\d+)(?:`|\r?$)/gmu },
  { edition: 'pro', name: 'version output', pattern: /rup-flow Pro (\d+\.\d+\.\d+)\s+\(built/gu },
  { edition: 'free', name: 'validated patch declaration', pattern: /validated_application_version: "(\d+\.\d+\.\d+)"/gu },
];

/**
 * Checks every copyable patch reference against the documented version of its edition.
 *
 * @param {{pinned: {free: string, pro: string}, pages: Map<string, string>}} input
 * @returns {{checked: number}}
 */
export function validatePins({ pinned, pages }) {
  const failures = [];
  let checked = 0;
  for (const [page, source] of pages) {
    for (const { edition, name, pattern } of PINS) {
      for (const match of source.matchAll(pattern)) {
        checked += 1;
        if (match[1] !== pinned[edition]) {
          failures.push(`${page}: ${name} names ${match[1]}, not ${pinned[edition]}`);
        }
      }
    }
  }
  if (failures.length) {
    throw new Error(`Stale version references:\n${failures.join('\n')}`);
  }
  return { checked };
}

async function main() {
  const { rupFlow } = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'));
  const pinned = { free: rupFlow?.version, pro: rupFlow?.proVersion };
  if (!pinned.free || !pinned.pro) throw new Error('package.json must declare rupFlow.version and proVersion');

  const docs = resolve(root, 'docs');
  const pages = new Map();
  for (const path of await readdir(docs, { recursive: true })) {
    if (!path.endsWith('.md')) continue;
    pages.set(path, await readFile(resolve(docs, path), 'utf8'));
  }
  const { checked } = validatePins({ pinned, pages });
  console.log(`Validated ${checked} copyable references to rup-flow ${pinned.free} and Pro ${pinned.pro}.`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
