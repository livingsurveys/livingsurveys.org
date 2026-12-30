import {
  mkdirSync,
  writeFileSync,
  cpSync,
  readFileSync,
  rmSync,
  renameSync,
  mkdtempSync,
} from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { copySqpe } from './sqpe.mjs';
import {
  home,
  subjects,
  prepareSqpe,
  withCatalog,
  bylines,
  articles,
  catalog,
  bib,
  read,
  hash,
  exportsFor,
} from './collection.mjs';
import {
  front,
  updatesFor,
  updates,
  about,
  atom,
  missing,
  directory,
  listing,
  survey,
  people,
} from './pages.mjs';
process.chdir(dirname(fileURLToPath(import.meta.url)));
const sqpe = prepareSqpe();
const newArticles = await articles();
const all = [
  subjects[0],
  ...newArticles.map((a) => withCatalog(a, read(a.slug + '/catalog/records.json'))),
];
for (const a of all) {
  a.people = a.url + 'people/';
  a.records = a.slug === 'sqpe' ? a.references : catalog([a]);
  a.names = a.slug === 'sqpe' ? read(sqpe + 'people/data.json').people : bylines(a.records);
  a.downloads = a.slug === 'sqpe' ? a.url : a.catalog;
}
const news = updatesFor(all, read(sqpe + 'newsletter.json').issues);
const output = resolve('dist');
mkdirSync('.cache', { recursive: true });
const stage = mkdtempSync(resolve('.cache/site-'));
const pages = [];
function save(file, data) {
  const name = stage + file;
  mkdirSync(dirname(name), { recursive: true });
  writeFileSync(name, data);
}
function html(path, data) {
  pages.push(home + path);
  save(path + 'index.html', data);
}
function exportsAt(path, rows) {
  for (const [file, content] of Object.entries(exportsFor(rows))) save(path + file, content);
}

// Use the exact same searchable fields as the subject pages. Load these small
// indexes on demand, only when a reader searches the subject directory.
function searchIndex(path, size) {
  const entities = { amp: '&', quot: '"', lt: '<', gt: '>', '#39': "'" };
  const content = readFileSync(stage + path + 'index.html', 'utf8');
  const terms = Array.from(content.matchAll(/\sdata-search="([^"]*)"/g), ([, value]) =>
    value.replace(/&(amp|quot|lt|gt|#39);/g, (_, key) => entities[key]),
  );
  assert.equal(terms.length, size, 'Search coverage at ' + path);
  save(path + 'search.json', JSON.stringify(terms));
}

try {
  await copySqpe(resolve(sqpe), stage, all[0]);
  cpSync('assets', stage, { recursive: true });
  // Preserve the verified HTML and prevent edge-injected scripts.
  save(
    '/_headers',
    readFileSync(sqpe + '_headers', 'utf8')
      .replace(' https://static.cloudflareinsights.com', '')
      .trimEnd() + '\n  Cache-Control: public, no-transform, max-age=0, must-revalidate\n',
  );
  html('/', front(all, news));
  html('/updates/', updates(all, news));
  html('/about/', about(all));
  html('/people/', directory(all, 'people'));
  html('/catalogs/', directory(all, 'catalog'));
  save(
    '/_redirects',
    '/catalog /catalogs/ 301\n/catalog/ /catalogs/ 301\n/sqpe/survey /sqpe/ 301\n/sqpe/survey/ /sqpe/ 301\n',
  );
  // Preserve the three original machine-readable URLs for existing consumers.
  exportsAt('/catalog/', catalog(all));
  save('/feed.xml', atom(news));
  save('/404.html', missing());
  for (const a of newArticles) {
    const pdf = readFileSync(a.slug + '/survey.pdf');
    const info = read(a.slug + '/publication.json');
    assert.deepEqual(
      info,
      { date: a.date, contentSha256: hash(JSON.stringify(a)), pdfSha256: hash(pdf) },
      'Article/PDF mismatch. Run npm run typeset and review ' + a.title,
    );
    html(a.url, survey(a));
    save(a.url + 'survey.pdf', pdf);
    save(a.url + 'survey.bib', bib(a));
  }
  for (const a of all) {
    if (a.slug !== 'sqpe') {
      html(a.catalog, listing(a));
      exportsAt(a.catalog, a.records);
      html(a.people, people(a));
      save(
        a.people + 'data.json',
        JSON.stringify(
          a.names.map(([name, works]) => ({ name, works: works.map((r) => r.id) })),
          null,
          2,
        ) + '\n',
      );
    }
    searchIndex(a.catalog, a.records.length);
    searchIndex(a.people, a.names.length);
  }
  const mounted = readFileSync(stage + '/sqpe/sitemap.xml', 'utf8');
  const urls = [...pages, ...Array.from(mounted.matchAll(/<loc>(.*?)<\/loc>/g), (m) => m[1])];
  save('/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + home + '/sitemap.xml\n');
  save(
    '/sitemap.xml',
    '<?xml version="1.0" encoding="utf-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls.map((url) => '<url><loc>' + url + '</loc></url>').join('\n') +
      '\n</urlset>\n',
  );
  rmSync(output, { recursive: true, force: true });
  renameSync(stage, output);
  console.log(
    'Living Surveys built ' + urls.length + ' pages with ' + all.length + ' subject catalogs.',
  );
} finally {
  rmSync(stage, { recursive: true, force: true });
}
