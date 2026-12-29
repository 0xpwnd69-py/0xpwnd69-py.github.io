import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = fileURLToPath(new URL('../', import.meta.url));
const origin = 'https://0xpwnd69-py.github.io';
const pages = ['/', '/studies/basinroom/', '/studies/android/', '/practice/', '/play/', '/contact/'];
const actualFile = pathname => join(root, pathname, ...(pathname.endsWith('/') ? ['index.html'] : []));
const readPage = pathname => readFile(actualFile(pathname), 'utf8');

for (const page of pages) {
  test(`metadata and local navigation work for ${page}`, async () => {
    const markup = await readPage(page);
    assert.equal([...markup.matchAll(/<h1\b/g)].length, 1);
    assert.ok(markup.includes(`rel="canonical" href="${origin}${page}"`));
    assert.match(markup, /name="description" content="[^"]+"/);
    assert.match(markup, /href="#main"/);
    assert.match(markup, /content="summary_large_image"/);
    for (const [, href] of markup.matchAll(/(?:href|src|srcset)="([/#][^"]*)"/g)) {
      const link = new URL(href, origin + page);
      await access(actualFile(link.pathname));
      if (link.hash) {
        const destination = link.pathname === page ? markup : await readPage(link.pathname);
        assert.ok(destination.includes(`id="${link.hash.slice(1)}"`), `${page}: ${href}`);
      }
    }
    const image = markup.match(/property="og:image" content="([^"]+)"/);
    assert.ok(image);
    await access(actualFile(new URL(image[1]).pathname));
  });
}

test('sitemap enumerates canonical pages and omits the 404 route', async () => {
  const result = await readFile(join(root, 'sitemap.xml'), 'utf8');
  const entries = [...result.matchAll(/<loc>(.+)<\/loc>/g)].map(([, location]) => location);
  assert.deepEqual(entries, pages.map(page => origin + page));
  assert.match(await readPage('/404.html'), /content="noindex"/);
});

test('the courtyard replay has two runs with finite water-balance values and matches the study at minute 60', async () => {
  const data = JSON.parse(await readFile(join(root, 'assets', 'courtyard-series.json'), 'utf8'));
  assert.deepEqual(data.map(run => run.label), ['Baseline', 'Proposal']);
  for (const run of data) {
    assert.equal(run.series.length, 61);
    assert.ok(run.series.every(row => Object.values(row).every(value => Number.isFinite(value) && value >= 0)));
  }
  assert.deepEqual(data.map(run => run.series[60].discharge.toFixed(1)), ['176.3', '149.4']);
});

test('the keypad addresses every project and all contact routes are public links', async () => {
  const {projects, channels} = await import('./directory-data.mjs');
  const home = await readPage('/');
  const contact = await readPage('/contact/');
  assert.equal(projects.length, 7);
  assert.equal(channels.length, 8);
  for (const project of projects) {
    assert.ok(home.includes('href="#' + project.id + '"'));
    assert.ok(home.includes('id="' + project.id + '"'));
  }
  for (const [,value,href] of channels) {
    assert.ok(contact.includes('href="' + href + '"'));
    assert.ok(contact.includes(value));
  }
});
