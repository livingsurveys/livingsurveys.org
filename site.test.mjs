import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import {
  read,
  hash,
  articles,
  bib,
  home,
  article,
  withCatalog,
  bylines,
  subjects,
  catalog,
} from './collection.mjs';
const contents = (name) => readFileSync('dist/' + name, 'utf8');
const files = new Set(readdirSync('dist', { recursive: true }));
test('all site links, article anchors, canonical URLs, and assets resolve', () => {
  const ids = new Map();
  const anchors = [];
  for (const file of files) {
    if (!file.endsWith('.html')) continue;
    const html = contents(file);
    const path = '/' + file.replace(/index.html$/, '');
    assert(html.includes('rel="canonical" href="' + home + path + '"'), file);
    assert(!html.includes('undefined') && !html.includes('[@'), file);
    ids.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
    for (const [, link] of html.matchAll(/\s(?:href|src|action)="([^"]+)"/g)) {
      const url = new URL(link.replaceAll('&amp;', '&'), home + path);
      if (url.origin !== home) continue;
      const dest =
        decodeURIComponent(url.pathname.slice(1)) +
        (url.pathname.endsWith('/') ? 'index.html' : '');
      assert(files.has(dest), file + ' links to missing file ' + dest);
      if (url.hash) anchors.push([file, dest, decodeURIComponent(url.hash.slice(1))]);
    }
  }
  for (const [page, file, id] of anchors)
    assert(ids.get(file)?.has(id), page + ' links to missing ' + file + '#' + id);
});
test('the sitemap covers each public page once and feeds stay in the collection', () => {
  const urls = Array.from(contents('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);
  const expected = [...files]
    .filter((f) => f.endsWith('index.html'))
    .map((f) => home + '/' + f.slice(0, -10));
  assert.deepEqual(urls.sort(), expected.sort());
  const atom = contents('feed.xml');
  assert(
    atom.includes(home + '/text2sql-eval/') &&
      atom.includes(home + '/tabular-representation-learning/') &&
      atom.includes(home + '/sqpe/newsletter/'),
  );
});
test('released PDFs, citations and dates agree with the public sources', async () => {
  const lock = read('sqpe-lock.json');
  assert.equal(hash(readFileSync('dist/sqpe/survey/survey.pdf')), lock.pdfSha256);
  assert(contents('sqpe/survey/survey.bib').includes(lock.edition));
  const surveys = await articles();
  assert.equal([...files].filter((x) => x.endsWith('.pdf')).length, surveys.length + 1);
  for (const a of surveys) {
    const base = a.slug + '/';
    const html = contents(base + 'index.html');
    assert.equal(contents(base + 'survey.bib'), bib(a));
    assert.match(html, /AI disclosure/);
    assert.match(html, /Editorial disclosure/);
    assert.match(html, /Evaluation and benchmarking/);
    assert.equal((html.match(/<li id="ref-/g) || []).length, a.references.length);
    for (const r of a.references) assert(html.includes('href="#ref-' + r.id + '"'), r.id);
    assert.equal(
      hash(readFileSync('dist/' + base + 'survey.pdf')),
      read(base + 'publication.json').pdfSha256,
    );
  }
});
test('every contribution is retained when a source is shared', async () => {
  const catalog = read('dist/catalog/catalog.json');
  const rowCount =
    read('dist/sqpe/catalog.json').length +
    (await articles()).reduce(
      (n, a) => n + read(a.slug + '/catalog/records.json').records.length,
      0,
    );
  assert.equal(
    catalog.reduce((n, row) => n + row.subjects.length, 0),
    rowCount,
  );
  assert.equal(new Set(catalog.map((r) => r.id)).size, catalog.length);
  assert.equal(contents('catalog/catalog.bib').match(/^@misc/gm).length, catalog.length);
  assert.equal(contents('catalog/catalog.csv').trimEnd().split('\r\n').length, catalog.length + 1);
  assert(!/url = \{(?:undefined|null)\}/.test(contents('catalog/catalog.bib')));
  assert(
    catalog.some(
      (r) =>
        r.subjects.some((s) => s.slug === 'text2sql-eval') &&
        r.subjects.some((s) => s.slug === 'sqpe'),
    ),
  );
});
test('malformed sources and citations stop publication', async () => {
  const raw = (await import('./text2sql-eval.mjs')).default;
  const sample = structuredClone(raw);
  sample.references[0].url = 'javascript:void(0)';
  assert.throws(() => article(sample, raw));
  const bad = structuredClone(raw);
  bad.sections[0].blocks.push('See [@no-such-source].');
  assert.throws(() => article(bad, raw), /Unknown citation/);
});

test('a catalog-only addition preserves the article and links to the source record', async () => {
  const [survey, other] = await articles();
  const digest = hash(JSON.stringify(survey));
  const newSource = other.references.find(
    (r) => !survey.references.some((old) => old.id === r.id || old.url === r.url),
  );
  const review = { checked: survey.date, records: [...survey.references, newSource] };
  const merged = withCatalog(survey, review);
  const row = catalog([merged]).find((r) => r.url === newSource.url);
  assert.equal(row.subjects[0].link, survey.catalog + '#' + row.id);
  assert.equal(hash(JSON.stringify(survey)), digest);
  assert.throws(
    () => withCatalog(survey, { ...review, records: [...review.records, survey.references[0]] }),
    /Duplicate/,
  );
});

test('SQPE paths, history and contributions point to the integrated repository', () => {
  for (const f of files) {
    if (f.endsWith('.html')) {
      for (const [, href] of contents(f).matchAll(
        /href="(https:\/\/github.com\/[^"]+\/issues\/new[^"]*)"/g,
      )) {
        assert(href.startsWith('https://github.com/livingsurveys/livingsurveys.org/'), href);
      }
    }
  }
  assert(
    contents('sqpe/index.html').includes(
      'livingsurveys/livingsurveys.org/commits/main/sqpe/survey/survey.pdf',
    ),
  );
  assert(
    contents('about/index.html').includes('livingsurveys/livingsurveys.org/issues/new/choose'),
  );
});

test('each subject has its own catalog, bylines, search and navigation', async () => {
  for (const { slug } of subjects) {
    const base = slug + '/';
    const data = read('dist/' + base + (slug === 'sqpe' ? 'catalog.json' : 'catalog/catalog.json'));
    const authors = read('dist/' + base + 'people/data.json');
    const index = slug === 'sqpe' ? authors.people : authors;
    for (const [path, count] of [
      ['catalog', data.length],
      ['people', index.length],
    ]) {
      const hub = contents(path === 'catalog' ? 'catalogs/index.html' : 'people/index.html');
      const target = '/' + base + path + '/';
      assert(hub.includes('data-path="' + target + '"'));
      assert(contents('index.html').includes('href="' + target + '"'));
      assert.equal(read('dist' + target + 'search.json').length, count);
      assert(!hub.includes('id="results"'));
      const page = contents(base + path + '/index.html');
      assert(page.includes('href="/' + base + 'people/"'));
      assert(page.includes('href="/' + base + 'catalog/"'));
    }
    if (slug === 'sqpe') continue;
    assert(data.every((r) => r.subjects.length === 1 && r.subjects[0].slug === slug));
    assert.deepEqual(
      index,
      bylines(data).map(([name, works]) => ({ name, works: works.map((r) => r.id) })),
    );
    for (const { works } of index)
      for (const id of works) {
        assert(
          contents(base + 'people/index.html').includes('href="/' + base + 'catalog/#' + id + '"'),
        );
      }
  }
  assert.match(contents('_redirects'), /\/catalog\/ \/catalogs\/ 301/);
});
test('subject edits cannot replace another subject’s bylines or the article snapshot', async () => {
  const [a, b] = await articles();
  const other = read(b.slug + '/catalog/records.json');
  const first = read(a.slug + '/catalog/records.json');
  assert.throws(
    () => withCatalog(a, { ...first, records: first.records.slice(1) }),
    /Missing cited/,
  );
  const before = hash(JSON.stringify([a, withCatalog(b, other)]));
  first.records[0].authors = ['Test author'];
  const updated = withCatalog(a, first);
  assert(bylines(updated.references).some(([name]) => name === 'Test author'));
  assert.equal(hash(JSON.stringify([a, withCatalog(b, other)])), before);
});
test('site identity omits personal credits and retains citation metadata and disclosures', () => {
  for (const f of files)
    if (f.endsWith('.html')) {
      assert.doesNotMatch(contents(f), /Edited by Oktie Hassanzadeh/i, f);
      if (f.endsWith('about/index.html')) assert.doesNotMatch(contents(f), /Oktie Hassanzadeh/i, f);
    }
  assert.doesNotMatch(contents('sqpe/index.html'), /Editor &nbsp;/);
  assert.match(contents('sqpe/about/index.html'), /coauthored SemViews/);
  assert.match(contents('feed.xml'), /<author><name>Living Surveys<\/name>/);
  for (const { slug } of subjects) {
    const bibfile = slug === 'sqpe' ? 'sqpe/survey/survey.bib' : slug + '/survey.bib';
    assert(contents(bibfile).includes('editor = {Hassanzadeh, Oktie}'));
  }
});
