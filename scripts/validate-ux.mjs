import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { inParallel, serveSite, sitePages } from './site.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const repository = 'https://github.com/hector-ae21/rup-flow-docs';
const MINIMUM_TARGET = 40;
const VERSION = '1.0';
const LANGUAGES = ['en', 'es'];
const HEADER_CONTROLS = [
  '.md-header__inner > :is(a[href], label)',
  '.md-header__inner .site-head__search > label',
  '.md-header__inner .site-tools :is(a[href], label, summary)',
].join(',');
const PHONE_WIDTHS = [320, 360, 412, 390];
const HEADER_PARTS = [
  '.md-header__inner > label',
  '.md-header__inner .site-tile',
  '.md-header__inner .site-wordmark',
  '.md-header__inner .md-version__current',
  '.md-header__inner .site-head__search > label',
  '.md-header__inner .site-tools :is(a[href], label, summary)',
].join(',');

/**
 * Finds the header controls that are too small to be touched.
 *
 * @param {import('playwright').Page} page
 * @returns {Promise<string[]>}
 */
function smallTargets(page) {
  return page.evaluate(({ selector, minimum }) => [...document.querySelectorAll(selector)]
    .filter((control) => control.checkVisibility({ visibilityProperty: true }))
    .map((control) => ({ control, box: control.getBoundingClientRect() }))
    .filter(({ box }) => Math.round(box.width) < minimum || Math.round(box.height) < minimum)
    .map(({ control, box }) =>
      `${control.className || control.tagName.toLowerCase()} is ${Math.round(box.width)}x${Math.round(box.height)}px`),
  { selector: HEADER_CONTROLS, minimum: MINIMUM_TARGET });
}

/**
 * Searches from a home page and returns the paths of the results.
 *
 * @param {import('playwright').Page} page
 * @returns {Promise<string[]>}
 */
async function searchResults(page) {
  await page.locator('.md-search__input').click();
  await page.locator('.md-search__input').pressSequentially('diagram');
  await page.locator('.md-search-result__link').first().waitFor();
  return page.locator('.md-search-result__link').evaluateAll((links) => links.map((link) => new URL(link.href).pathname));
}

/**
 * Records the page errors, the failed requests and the requests to other origins
 * of a page until the returned function is called.
 *
 * @param {import('playwright').Page} page
 * @param {string} origin Origin that serves the site.
 * @param {string} path Path of the page within the site.
 * @param {string[]} failures Receives one line for each problem.
 * @returns {() => void}
 */
function watchPage(page, origin, path, failures) {
  const listeners = {
    pageerror: (error) => failures.push(`${path}: page error ${error.message}`),
    requestfailed: (request) => failures.push(`${path}: request failed ${request.url()}`),
    response: (response) => {
      if (response.status() >= 400) failures.push(`${path}: ${response.status()} from ${response.url()}`);
    },
    request: (request) => {
      const url = new URL(request.url());
      if (url.protocol.startsWith('http') && url.origin !== origin) {
        failures.push(`${path}: third-party request to ${url.href}`);
      }
    },
  };
  for (const [event, listener] of Object.entries(listeners)) page.on(event, listener);
  return () => {
    for (const [event, listener] of Object.entries(listeners)) page.off(event, listener);
  };
}

/**
 * Checks, at each phone width, that nothing scrolls sideways and that every part
 * of the header is inside the screen without covering another. The viewport is
 * left at the last width.
 *
 * @param {import('playwright').Page} phone
 * @param {string} path Path of the page within the site.
 * @returns {Promise<string[]>}
 */
async function phoneWidthFailures(phone, path) {
  const failures = [];
  for (const width of PHONE_WIDTHS) {
    await phone.setViewportSize({ width, height: 844 });
    const found = await phone.evaluate((selector) => {
      const { clientWidth, scrollWidth } = document.documentElement;
      const problems = scrollWidth > clientWidth ? [`scrolls ${scrollWidth - clientWidth}px sideways`] : [];
      const parts = [...document.querySelectorAll(selector)]
        .filter((part) => part.checkVisibility({ visibilityProperty: true }))
        .map((part) => ({
          name: part.classList[part.classList.length - 1] ?? part.tagName.toLowerCase(),
          box: part.getBoundingClientRect(),
        }));
      for (const [index, { name, box }] of parts.entries()) {
        if (box.left < -0.5 || box.right > clientWidth + 0.5) problems.push(`header ${name} is outside the screen`);
        for (const other of parts.slice(index + 1)) {
          if (
            Math.min(box.right, other.box.right) - Math.max(box.left, other.box.left) > 0.5
            && Math.min(box.bottom, other.box.bottom) - Math.max(box.top, other.box.top) > 0.5
          ) {
            problems.push(`header ${name} overlaps ${other.name}`);
          }
        }
      }
      return problems;
    }, HEADER_PARTS);
    failures.push(...found.map((problem) => `${path}: at ${width}px ${problem}`));
  }
  return failures;
}

/**
 * Checks one page on a phone.
 *
 * @param {import('playwright').Page} phone
 * @param {string} origin Origin that serves the site under its version.
 * @param {string} path Path of the page within the site.
 * @param {boolean} translated Whether the site has a Spanish edition.
 * @returns {Promise<string[]>}
 */
async function phonePageFailures(phone, origin, path, translated) {
  const failures = [];
  const unwatch = watchPage(phone, origin, path, failures);
  await phone.goto(`${origin}/${VERSION}${path}`, { waitUntil: 'networkidle' });
  failures.push(...await phoneWidthFailures(phone, path));
  if (!(await phone.locator(`.md-footer a[href="${repository}"]`).count())) {
    failures.push(`${path}: the footer does not point to the documentation repository`);
  }
  failures.push(...(await smallTargets(phone)).map((target) => `${path}: header control ${target}`));
  if (translated) {
    for (const language of LANGUAGES) {
      const alternate = phone.locator(`link[rel~="alternate"][hreflang="${language}"]`);
      if (!(await alternate.count())) {
        failures.push(`${path}: no ${language} alternate`);
      } else if ((await alternate.first().getAttribute('href'))?.startsWith('/')) {
        failures.push(`${path}: the ${language} alternate leaves the edition`);
      }
    }
  }
  const broken = await phone.evaluate(() => [...document.images]
    .filter((image) => image.complete && image.naturalWidth === 0)
    .map((image) => image.getAttribute('src')));
  failures.push(...broken.map((source) => `${path}: image ${source} does not load`));
  unwatch();
  return failures;
}

/**
 * Checks the layout contract of a built site: no page has errors, failed requests
 * or requests to other origins, or scrolls sideways on a phone, the header fits
 * every phone width without its parts overlapping, header controls are large
 * enough to touch, every footer points to the documentation repository and no
 * home page has a sidebar. A site with a Spanish edition also
 * names both languages on every page and searches only the language of the page.
 *
 * @param {string} site Built site directory.
 * @returns {Promise<{pages: number, failures: string[]}>}
 */
export async function auditLayout(site) {
  const server = await serveSite(site, VERSION);
  const browser = await chromium.launch({ headless: true });
  const failures = [];
  const pages = sitePages(site);
  const translated = pages.includes('/es/');
  const homes = translated ? ['/', '/es/'] : ['/'];
  try {
    const found = await inParallel(pages, async () => {
      const phone = await browser.newPage({ viewport: { width: 390, height: 844 } });
      return {
        visit: (path) => phonePageFailures(phone, server.origin, path, translated),
        close: () => phone.close(),
      };
    });
    failures.push(...found.flat());
    const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    for (const home of homes) {
      await desktop.goto(`${server.origin}${home}`, { waitUntil: 'networkidle' });
      if (await desktop.locator('.md-sidebar:visible').count()) {
        failures.push(`${home}: the home page renders a sidebar`);
      }
      if (!translated || !(await desktop.locator('.md-search__input').count())) continue;
      const foreign = (await searchResults(desktop)).filter((result) => result.startsWith('/es/') !== (home === '/es/'));
      failures.push(...foreign.map((result) => `${home}: search offers ${result}, of another language`));
    }
  } finally {
    await browser.close();
    await server.close();
  }
  return { pages: pages.length, failures };
}

async function main() {
  const { pages, failures } = await auditLayout(resolve(root, 'site'));
  if (failures.length) throw new Error(`Layout failures:\n${failures.join('\n')}`);
  console.log(`Validated the layout of ${pages} pages.`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
