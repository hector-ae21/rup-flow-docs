import { readFile, readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parse } from 'yaml';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/**
 * Requires every action of the workflows of this repository to be pinned to one
 * full commit SHA.
 *
 * @param {Map<string, string>} files Workflow sources keyed by file name.
 * @returns {{checked: number}}
 */
export function validateActions(files) {
  const failures = [];
  const pins = new Map();
  let checked = 0;
  for (const [name, source] of files) {
    for (const job of Object.values(parse(source)?.jobs ?? {})) {
      for (const step of [job, ...(job.steps ?? [])]) {
        if (step.uses === undefined || step.uses.startsWith('./')) continue;
        checked += 1;
        const [action, sha = ''] = step.uses.split('@');
        if (!/^[0-9a-f]{40}$/u.test(sha)) {
          failures.push(`${name}: ${step.uses} is not pinned to a full commit SHA`);
        } else if (pins.has(action) && pins.get(action) !== sha) {
          failures.push(`${name}: ${action} is pinned to two different commits`);
        }
        pins.set(action, sha);
      }
    }
  }
  if (failures.length) throw new Error(`Invalid workflows:\n${failures.join('\n')}`);
  return { checked };
}

async function sources(directory) {
  const files = new Map();
  for (const entry of await readdir(directory)) {
    if (entry.endsWith('.yml')) files.set(entry, await readFile(resolve(directory, entry), 'utf8'));
  }
  return files;
}

async function main() {
  const actions = validateActions(await sources(resolve(root, '.github/workflows')));
  console.log(`Validated ${actions.checked} pinned actions.`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
