import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { copySqpe } from './sqpe.mjs';

const source = fileURLToPath(new URL('./sqpe/dist/', import.meta.url));

test('SQPE navigation, metadata and data requests remain inside the subject', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'living-sqpe-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await copySqpe(source, root);
  const read = (name) => readFile(join(root, 'sqpe', name), 'utf8');
  const files = new Set(await readdir(join(root, 'sqpe'), { recursive: true }));
  assert.ok(!files.has('_headers'));
  for (const name of files) {
    if (!name.endsWith('.html')) continue;
    const page = await read(name);
    const canonical = 'https://livingsurveys.org/sqpe/' + name.replace(/index\.html$/, '');
    assert.ok(page.includes(`rel="canonical" href="${canonical}"`), name);
    assert.equal(page.match(/href="\/"/g)?.length, 1, name);
    assert.ok(page.includes('Living Surveys</a>'), name);
    for (const [, raw] of page.matchAll(/\s(?:href|src|action)="([^"]+)"/g)) {
      if (['/', '/catalogs/', '/people/'].includes(raw) || raw.startsWith('#')) continue;
      const { origin, pathname } = new URL(raw, canonical);
      assert.notEqual(origin, 'https://sqpe.dev', raw);
      if (origin !== 'https://livingsurveys.org') continue;
      assert.ok(pathname.startsWith('/sqpe/'), raw);
      const file = pathname.slice('/sqpe/'.length) + (pathname.endsWith('/') ? 'index.html' : '');
      assert.ok(files.has(file), name + ' links to ' + file);
    }
  }
  for (const name of ['sitemap.xml', 'feed.xml', 'newsletter/feed.xml']) {
    const xml = await read(name);
    assert.ok(xml.includes('https://livingsurveys.org/sqpe/'), name);
    assert.ok(!xml.includes('https://sqpe.dev/'), name);
  }
  assert.ok((await read('app.js')).includes("fetch('/sqpe/profiles.json')"));
  for (const name of ['catalog.json', 'survey/survey.pdf', 'survey/survey.bib']) {
    assert.deepEqual(await readFile(join(root, 'sqpe', name)), await readFile(join(source, name)));
  }
  const bib = await read('survey/survey.bib');
  assert.ok((await read('survey/index.html')).includes(`data-copy-bibtex="${bib}"`));
});
