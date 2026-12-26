import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/**
 * Returns the MkDocs executable: `MKDOCS`, else the one of the virtual
 * environment of the repository, else the one on the path.
 *
 * @param {string} directory Repository root.
 * @param {Record<string, string | undefined>} env
 * @returns {string}
 */
export function resolveMkDocs(directory, env) {
  if (env.MKDOCS) return env.MKDOCS;
  const local = ['.venv/Scripts/mkdocs.exe', '.venv/bin/mkdocs']
    .map((path) => resolve(directory, path))
    .find((path) => existsSync(path));
  return local ?? 'mkdocs';
}

function main() {
  const result = spawnSync(resolveMkDocs(root, process.env), process.argv.slice(2), {
    cwd: root,
    env: { ...process.env, NO_MKDOCS_2_WARNING: 'true' },
    stdio: 'inherit',
  });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main();
