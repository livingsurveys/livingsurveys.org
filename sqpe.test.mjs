import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync, readdirSync } from 'node:fs';
import { subjects, home } from './collection.mjs';

const read = (path) => readFileSync('dist/sqpe/' + path, 'utf8');
const files = readdirSync('dist/sqpe', { recursive: true });
const pages = files.filter((f) => f.endsWith('.html'));

test('every SQPE page has the shared site and subject navigation', () => {
  assert.equal(
    pages.length,
    readdirSync('sqpe/dist', { recursive: true }).filter((x) => x.endsWith('.html')).length,
  );
  assert(pages.includes('overview/index.html'));
  assert(!pages.includes('survey/index.html'));
  assert(readFileSync('dist/_redirects', 'utf8').includes('/sqpe/survey/ /sqpe/ 301'));
  for (const file of pages) {
    const html = read(file);
    assert.equal(html.match(/<h1>/g)?.length, 1, file);
    assert.equal(html.match(/<header\b/g)?.length, 1, file);
    assert.equal(html.match(/<footer\b/g)?.length, 1, file);
    assert(html.includes('class="mast"') && html.includes('class="subject-menu"'), file);
    assert(html.includes('href="/site.css"') && html.includes('src="/mark.svg"'), file);
    assert(
      !/header-inner|class="brand"|menu-toggle|\/sqpe\/favicon/.test(
        html.replace(/<section id="citation"[^]*?<\/section>/, ''),
      ),
      file,
    );
    for (const url of [
      '/sqpe/',
      '/sqpe/catalog/',
      '/sqpe/people/',
      ...subjects[0].resources.map(([, path]) => path),
    ])
      assert(html.includes('href="' + url + '"'), file + ' ' + url);
    const json = html.match(/<script type="application\/ld\+json">([^]*?)<\/script>/);
    if (json) {
      const graph = JSON.parse(json[1])['@graph'];
      assert.equal(graph.find((node) => node['@type'] === 'WebSite').name, 'Living Surveys');
      const node = graph.find((node) => node['@type'].endsWith('Page'));
      assert.equal(node.url, home + '/sqpe/' + file.replace(/index\.html$/, ''), file);
    }
  }
});

test('survey edition, figures, text, bibliography, and data downloads are preserved', () => {
  const survey = read('index.html');
  const original = readFileSync('sqpe/dist/survey/index.html', 'utf8');
  const body = (html) =>
    html
      .split('<section id="introduction">')[1]
      .split('<section id="citation"')[0]
      .replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  assert.equal(body(survey), body(original));
  assert.deepEqual(
    survey.match(/<figure\b[^]*?<\/figure>/g),
    original.match(/<figure\b[^]*?<\/figure>/g),
  );
  assert(survey.includes('class="reader"') && survey.includes('class="mobile-index"'));
  assert(read('survey/survey.bib').includes('url = {' + home + '/sqpe/survey/survey.pdf}'));
  assert(survey.includes('data-copy-bibtex="' + read('survey/survey.bib') + '"'));
  assert(survey.includes('name="citation_pdf_url" content="' + home + '/sqpe/survey/survey.pdf"'));
  assert.equal(files.filter((x) => x.endsWith('.pdf')).length, 1);
  for (const f of files.filter(
    (f) => /\.(json|csv|bib|pdf)$/.test(f) && !f.endsWith('search.json'),
  )) {
    const actual = readFileSync('dist/sqpe/' + f),
      original = readFileSync('sqpe/dist/' + f);
    assert(actual.equals(original), f);
  }
});

test('profiles, contributors, feeds and comparison data remain local to SQPE', () => {
  for (const file of ['sitemap.xml', 'feed.xml', 'newsletter/feed.xml']) {
    assert(read(file).includes(home + '/sqpe/'));
    for (const [, url] of read(file).matchAll(/(?:<loc>|<id>|href=")(https:[^"<]+)/g))
      assert(url.startsWith(home + '/sqpe/'), url);
  }
  assert(read('app.js').includes("fetch('/sqpe/profiles.json')"));
  assert(read('app.js').includes('td.dataset.system = record.name'));
  const people = read('people/index.html');
  const catalog = read('catalog/index.html');
  assert.equal(
    people.match(/class="permalink"/g).length,
    JSON.parse(read('people/data.json')).people.length,
  );
  for (const { id } of JSON.parse(read('catalog.json')))
    assert(catalog.includes('id="' + id + '"'), id);
  assert(catalog.includes('https%3A%2F%2Flivingsurveys.org%2Fsqpe%2Fcatalog'));
});
