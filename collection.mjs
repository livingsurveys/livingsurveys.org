import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

export const home = 'https://livingsurveys.org';
export const project = 'https://github.com/livingsurveys/livingsurveys.org';
export const editors = [{ given: 'Oktie', family: 'Hassanzadeh' }];
export const credit = editors.map((e) => e.given + ' ' + e.family).join(', ');
export const disclosure =
  'AI assisted with literature searches, source comparisons, drafting and preparation of the figures and references.';
export const subjects = [
  {
    slug: 'sqpe',
    title: 'Semantic Query Processing Engines',
    short: 'SQPE',
    summary:
      'How database systems plan and execute queries whose predicates require interpreting text, images and other data.',
    url: '/sqpe/',
    read: '/sqpe/survey/',
    catalog: '/sqpe/catalog/',
  },
  {
    slug: 'text2sql-eval',
    title: 'Text-to-SQL Evaluation',
    short: 'Text-to-SQL',
    keywords: ['Text-to-SQL', 'Execution accuracy', 'Semantic equivalence', 'Benchmarks'],
    date: '2026-12-30',
  },
  {
    slug: 'tabular-representation-learning',
    title: 'Tabular Representation Learning',
    short: 'Tabular learning',
    keywords: [
      'Table understanding',
      'Representation learning',
      'Table retrieval',
      'Tabular prediction',
    ],
    date: '2026-12-30',
  },
];
export const hash = (x) => createHash('sha256').update(x).digest('hex');
export const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
export const date = (d, month = 'long') =>
  new Date(d + 'T12:00Z').toLocaleDateString('en-US', {
    day: 'numeric',
    month,
    year: 'numeric',
    timeZone: 'UTC',
  });
export const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
export const bib = (a) => `@book{${a.slug.replaceAll('-', '')}${a.date.replaceAll('-', '')},
  editor = {${(a.editors || editors).map((e) => e.family + ', ' + e.given).join(' and ')}},
  title = {{${a.title}}},
  series = {Living Surveys},
  year = {${a.date.slice(0, 4)}},
  date = {${a.date}},
  url = {${home}${a.url}},
  note = {Last updated ${date(a.date)}}
}
`;
export const upstream = resolve('sqpe');
export function prepareSqpe() {
  const lock = read('sqpe-lock.json');
  execFileSync(process.execPath, ['scripts/validate.mjs'], {
    cwd: upstream + '/catalog',
    stdio: 'inherit',
  });
  for (const [name, target] of [
    ['records.json', 'catalog.json'],
    ['reference-inventory.json', 'reference-inventory.json'],
  ]) {
    assert(
      readFileSync(upstream + '/catalog/data/' + name).equals(
        readFileSync(upstream + '/data/' + target),
      ),
      'Refresh the catalog snapshot with npm run catalog:update in sqpe/',
    );
  }
  execFileSync(process.execPath, ['scripts/build.mjs'], { cwd: upstream, stdio: 'inherit' });
  const root = upstream + '/dist/';
  const pub = read(upstream + '/survey/publication.json').current;
  assert.equal(pub.date, lock.edition);
  assert.equal(hash(readFileSync(root + 'survey/survey.pdf')), lock.pdfSha256);

  const s = subjects[0];
  s.title = 'Semantic Query Processing Engines';
  s.date = pub.date;
  s.reviewed = read(upstream + '/data/maintenance-state.json').site.date;
  const works = new Map(
    read(upstream + '/data/people.json').works.flatMap((w) => w.catalogIds.map((id) => [id, w])),
  );
  s.references = read(root + 'catalog.json').map((r) => {
    const work = works.get(r.id);
    return {
      id: r.id,
      title: r.title,
      resource: r.resourceName || null,
      authors: work?.authors.map((a) => a.name) || [],
      year: r.year || work?.date?.slice(0, 4) || '',
      url: r.url || work?.url || null,
      type:
        r.id === 'ref-ed864a72efea'
          ? 'Dataset'
          : r.sourceType === 'Research paper'
            ? 'Paper'
            : r.sourceType === 'Product documentation'
              ? 'Documentation'
              : r.sourceType,
      note: r.summary || '',
      evidence: r.url
        ? r.reviewStatus
        : !work
          ? 'Metadata pending verification'
          : 'SQPE author index · catalog metadata pending',
      profile: r.profile ? '/sqpe/research/' + r.id + '/' : null,
    };
  });
  return root;
}

// Resolve citations once, in reading order, for both output formats.
export function article(raw, meta) {
  assert.equal(raw.slug, meta.slug);
  assert.equal(raw.title, meta.title);
  const pool = new Map(raw.references.map((r) => [r.id, r]));
  assert.equal(pool.size, raw.references.length);
  const refs = [];
  const ids = new Set(['references', 'cite', 'abstract']);
  const sections = raw.sections.map((s) => {
    assert.match(s.id, /^[a-z0-9-]+$/);
    assert(!ids.has(s.id), 'Duplicate section ' + s.id);
    ids.add(s.id);
    const blocks = JSON.parse(JSON.stringify(s.blocks), (k, v) =>
      typeof v === 'string'
        ? v.replace(/\[(@[^\]]+)\]/g, (_, keys) =>
            keys
              .split(/\s*,\s*/)
              .map((key) => {
                const ref = pool.get(key.slice(1));
                assert(ref, 'Unknown citation ' + key);
                if (!refs.includes(ref)) refs.push(ref);
                return '[' + (refs.indexOf(ref) + 1) + ']';
              })
              .join(', '),
          )
        : v,
    );
    return { ...s, blocks };
  });
  for (const r of raw.references) {
    assert(refs.includes(r), 'Uncited source ' + r.id);
    assert.match(r.id, /^[a-zA-Z0-9._-]+$/);
    assert.equal(new URL(r.url).protocol, 'https:');
    assert(r.evidence && r.title && r.note && Array.isArray(r.authors));
  }
  const url = '/' + raw.slug + '/';
  return {
    ...meta,
    ...raw,
    sections,
    references: refs,
    url,
    read: url,
    catalog: url + 'catalog/',
    reviewed: raw.reviewed || meta.date,
    editors,
    aiDisclosure: disclosure,
  };
}
export async function articles() {
  return Promise.all(
    subjects
      .slice(1)
      .map(async (meta) => article((await import('./' + meta.slug + '.mjs')).default, meta)),
  );
}

// A catalog may advance independently while an article remains at its cited date.
export function withReview(article, review) {
  assert.match(review.checked, /^\d{4}-\d{2}-\d{2}$/);
  assert(review.checked >= article.date);
  assert.equal(new Date(review.checked).toISOString().slice(0, 10), review.checked);
  const ids = new Set(article.references.map((r) => r.id));
  const urls = new Set(article.references.map((r) => r.url));
  const additions = review.additions.map((r) => {
    assert.match(r.id, /^[a-zA-Z0-9._-]+$/);
    assert(!ids.has(r.id) && !urls.has(r.url), 'Duplicate addition ' + r.id);
    assert.equal(new URL(r.url).protocol, 'https:');
    assert(r.title && r.note && r.evidence && r.type && Array.isArray(r.authors));
    ids.add(r.id);
    urls.add(r.url);
    return { ...r, catalogOnly: true };
  });
  return {
    ...article,
    reviewed: review.checked,
    references: [...article.references, ...additions],
  };
}

export function catalog(all) {
  const sources = new Map();
  for (const s of all) {
    for (const r of s.references) {
      const key = (r.url || r.title)
        .toLowerCase()
        .replace(/(arxiv.org\/abs\/[\d.]+)v\d+$/, '$1')
        .replace(/\/$/, '');
      const item = sources.get(key) || { ...r, id: s.slug + '-' + r.id, subjects: [] };
      if (r.venue && !item.venue) {
        item.venue = r.venue;
        item.year = r.year;
      }
      item.subjects.push({
        slug: s.slug,
        title: r.resource ? s.title + ' · ' + r.resource : s.title,
        year: r.year,
        note: r.note,
        evidence: r.catalogOnly ? r.evidence + ' · Catalog only' : r.evidence,
        link:
          (r.catalogOnly ? s.catalog + '#' + s.slug + '-' + r.id : r.profile) ||
          (s.slug === 'sqpe'
            ? '/sqpe/catalog/?q=' + encodeURIComponent(r.title)
            : s.url + '#ref-' + r.id),
      });
      sources.set(key, item);
    }
  }
  return [...sources.values()].sort(
    (a, b) => Number(b.year || 0) - Number(a.year || 0) || a.title.localeCompare(b.title, 'en'),
  );
}
function field(s) {
  return String(s || '').replace(/[&%_#{}$]/g, (x) => '\\' + x);
}
export function exportsFor(records) {
  const csv = (row) => row.map((c) => '"' + String(c ?? '').replaceAll('"', '""') + '"').join(',');
  const data = records.map((r) =>
    csv([
      r.id,
      r.title,
      r.authors.join(' | '),
      r.year,
      r.type,
      r.venue,
      r.url,
      r.subjects.map((s) => s.slug).join(' | '),
      r.subjects.map((s) => s.evidence).join(' | '),
    ]),
  );
  return {
    'catalog.json': JSON.stringify(records, null, 2) + '\n',
    'catalog.csv':
      ['id,title,authors,year,type,venue,url,subjects,evidence', ...data].join('\r\n') + '\r\n',
    'catalog.bib':
      records
        .map(
          (r) => `@misc{${r.id},
  title = {{${field(r.title)}}},${r.authors.length ? '\n  author = {' + r.authors.map((n) => '{' + field(n) + '}').join(' and ') + '},' : ''}${r.year ? '\n  year = {' + r.year + '},' : ''}${r.venue ? '\n  howpublished = {' + field(r.venue) + '},' : ''}
  ${r.url ? 'url = {' + r.url + '}' : 'note = {Metadata pending verification}'}
}`,
        )
        .join('\n\n') + '\n',
  };
}
