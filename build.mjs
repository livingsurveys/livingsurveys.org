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
  withReview,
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
  listing,
  survey,
  people,
} from './pages.mjs';
process.chdir(dirname(fileURLToPath(import.meta.url)));
const sqpe = prepareSqpe();
const newArticles = await articles();
const reviews = read('reviews.json');
const all = [subjects[0], ...newArticles.map((a) => withReview(a, reviews[a.slug]))];
const records = catalog(all);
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
function library(path, scope) {
  const rows = scope ? catalog([scope]) : records;
  html(path, listing(all, rows, scope));
  for (const [file, content] of Object.entries(exportsFor(rows))) save(path + file, content);
}
try {
  await copySqpe(resolve(sqpe), stage);
  cpSync('assets', stage, { recursive: true });
  // Preserve the verified HTML and prevent edge-injected scripts.
  save(
    '/_headers',
    readFileSync(sqpe + '_headers', 'utf8')
      .replace(' https://static.cloudflareinsights.com', '')
      .trimEnd() + '\n  Cache-Control: public, no-transform, max-age=0, must-revalidate\n',
  );
  html('/', front(all, records, news));
  html('/updates/', updates(news));
  html('/about/', about(all));
  html('/people/', people(all, records));
  library('/catalog/');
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
    library(
      a.catalog,
      all.find((s) => s.slug === a.slug),
    );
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
    'Living Surveys built ' + urls.length + ' pages with ' + records.length + ' catalog records.',
  );
} finally {
  rmSync(stage, { recursive: true, force: true });
}
