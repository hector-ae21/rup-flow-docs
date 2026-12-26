import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, extname, resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { inParallel } from './site.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const publishedBase = new URL('https://hector-ae21.github.io/rup-flow-docs/');

/** Hosts whose links cannot be checked by a request, each with the only status accepted and why. */
const NOT_CHECKABLE = new Map([
  ['ko-fi.com', { status: 403, reason: 'its bot protection answers every automated request with 403' }],
]);

/**
 * Finds broken internal links, anchors and external links of a built site.
 * Links to the published address of this site are checked against the build.
 *
 * @param {string} site Built site directory.
 * @param {typeof fetch} [request] Used for external links.
 * @returns {Promise<{pages: number, external: number, failures: string[]}>}
 */
export async function findBrokenLinks(site, request = fetch) {
  const pages = new Map();
  for (const path of await readdir(site, { recursive: true })) {
    if (!path.endsWith('.html')) continue;
    const source = await readFile(resolve(site, path), 'utf8');
    pages.set(path.replaceAll('\\', '/'), {
      source,
      ids: new Set([...source.matchAll(/\s(?:id|name)=["']([^"']+)["']/gu)].map((match) => match[1])),
    });
  }

  const failures = [];
  const external = new Set();
  for (const [file, page] of pages) {
    for (const match of page.source.matchAll(/\s(?:href|src)=["']([^"']+)["']/gu)) {
      let value = match[1];
      if (/^(?:mailto:|tel:|data:|javascript:)/iu.test(value)) continue;
      if (/^https?:/iu.test(value)) {
        const absolute = new URL(value);
        if (!absolute.href.startsWith(publishedBase.href)) {
          absolute.hash = '';
          external.add(absolute.href);
          continue;
        }
        value = `/${absolute.href.slice(publishedBase.href.length)}`;
      }
      const url = new URL(value, `https://docs.invalid/${file}`);
      let path = decodeURIComponent(url.pathname).replace(/^\/rup-flow-docs\//u, '').replace(/^\//u, '');
      if (!path || path.endsWith('/')) path += 'index.html';
      if (!extname(path)) path += '/index.html';
      const target = pages.get(path);
      if (!target && !existsSync(resolve(site, path))) {
        failures.push(`${file}: ${value} resolves to missing ${path}`);
        continue;
      }
      const fragment = decodeURIComponent(url.hash.slice(1));
      if (fragment && target && !target.ids.has(fragment)) {
        failures.push(`${file}: ${value} references missing anchor ${fragment}`);
      }
    }
  }

  const checked = await inParallel([...external], async () => ({
    visit: (link) => checkExternalLink(link, request),
  }));
  failures.push(...checked.filter(Boolean));
  return { pages: pages.size, external: external.size, failures };
}

async function checkExternalLink(url, request) {
  const parsed = new URL(url);
  const target = parsed.hostname === 'www.npmjs.com' && parsed.pathname.startsWith('/package/')
    ? `https://registry.npmjs.org/${encodeURIComponent(parsed.pathname.slice('/package/'.length))}`
    : url;
  let failure = '';
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      let response = await send(request, target, 'HEAD');
      if (response.status === 403 || response.status === 405) {
        response = await send(request, target, 'GET');
      }
      if (response.status < 400 || response.status === NOT_CHECKABLE.get(parsed.hostname)?.status) return '';
      failure = `${url} returned HTTP ${response.status}`;
      if (response.status !== 429 && response.status < 500) return failure;
    } catch (error) {
      failure = `${url} failed: ${error.message}`;
    }
    if (attempt < 3) await delay(250 * attempt);
  }
  return failure;
}

async function send(request, url, method) {
  const response = await request(url, {
    method,
    redirect: 'follow',
    headers: { 'User-Agent': 'Docs-Link-Check/1.0' },
    signal: AbortSignal.timeout(10_000),
  });
  if (method === 'GET') await response.body?.cancel();
  return response;
}

async function main() {
  const { pages, external, failures } = await findBrokenLinks(resolve(root, 'site'));
  if (failures.length) throw new Error(`Broken links:\n${failures.join('\n')}`);
  console.log(`Validated links and anchors across ${pages} pages and ${external} external links.`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
