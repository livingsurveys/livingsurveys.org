import { home, project, credit, date, esc as e, bib } from './collection.mjs';
import { diagram } from './diagrams.mjs';
const logo = `<a href="/" class="logo"><img alt="" src="/mark.svg" width="68" height="62"><span>Living <i>Surveys</i></span></a>`;
const glyph = (d) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${d}</svg>`;
const search = glyph('<circle cx="10" cy="10" r="7.25"/><path d="m16 16 5 5"/>');
const forward = glyph('<path d="M3 12h17m-7-7 7 7-7 7"/>');
const external = glyph('<path d="M5 19 19 5M6 5h13v13"/>');
const document = glyph('<path d="M5 2h9l5 5v15H5zM14 2v5h5M9 12h6M9 16h5"/>');
const citation = glyph(
  '<path d="M10 6Q4 7 4 14v4h6v-6H7Q7 9 10 9ZM21 6q-6 1-6 8v4h6v-6h-3q0-3 3-3Z"/>',
);
const library = glyph('<path d="M3 4h4v16H3zM9 4h3v16H9zM14 6l4-1 4 14-4 1z"/>');
const rss = glyph(
  '<circle cx="5" cy="19" r="1.5" fill="currentColor"/><path d="M4 4a16 16 0 0 1 16 16M4 11a9 9 0 0 1 9 9"/>',
);
const time = (d, month = 'long') => `<time datetime="${d}">${date(d, month)}</time>`;
const urlAttr = (s) => e(s);
const nav = [
  ['/', 'Surveys'],
  ['/catalog/', 'Catalog'],
  ['/people/', 'People'],
  ['/updates/', 'Updates'],
  ['/about/', 'About'],
];
const tagline =
  'Open, citable surveys in data management and machine learning, updated as the literature evolves.';
const contribute = project + '/issues/new/choose';
const links = (a) => `<div class="tools">
<a href="${a.read}survey.pdf">${document} PDF</a>
<a href="${a.read}survey.bib" download>${citation} BibTeX</a>
<a href="${a.catalog}">${library} Catalog</a>
</div>`;
export function page(path, title, body, desc = tagline, meta = '') {
  const isHome = path === '/';
  const section = nav.find(([url]) => url !== '/' && path.startsWith(url))?.[0] || '/';
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${isHome ? 'Living Surveys' : e(title) + ' · Living Surveys'}</title>
<meta name="description" content="${e(desc)}">
<link rel="canonical" href="${home}${path}">
<meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(desc)}"><meta property="og:url" content="${home}${path}"><meta property="og:site_name" content="Living Surveys">
<link rel="alternate" type="application/atom+xml" href="/feed.xml" title="Living Surveys updates">
<link rel="icon" type="image/svg+xml" href="/mark.svg"><link rel="stylesheet" href="/site.css">
<script src="/site.js" defer></script>${meta}</head>
<body class="${isHome ? 'front' : 'inside'}"><a class="skip" href="#main">Skip to content</a>
<header class="wrap">
<div class="mast">${isHome ? '<h1>' + logo + '</h1><p>' + tagline + '</p>' : logo}
${!isHome ? `<a class="action" href="${contribute}">Contribute ${external}</a>` : ''}</div>
<div class="menu"><nav aria-label="Main">${nav.map(([url, name]) => `<a href="${url}"${section === url ? ' aria-current="page"' : ''}>${name}</a>`).join('')}</nav>
<form action="/catalog/" role="search" class="quick"><button aria-label="Search catalog">${search}</button><input type="search" name="q" placeholder="Search catalog" aria-label="Search catalog" autocomplete="off"><kbd>/</kbd></form>
</div></header>
<main class="wrap" id="main">${body}</main>
<footer class="wrap"><div>${logo}<span>Edited by ${credit}</span></div><div>
<a href="/about/#contribute">Contribute</a><a href="${project}">GitHub ${external}</a>
<a href="/feed.xml">${rss} Atom feed</a></div></footer></body></html>`;
}

export function updatesFor(all, issues) {
  const [sqpe, sql, table] = all;
  return [
    {
      date: sql.date,
      kind: 'Survey',
      url: sql.url,
      title: sql.title,
      headline: 'When execution accuracy misses a counting error',
      summary:
        'How repeated payments and stores without sales expose errors in generated SQL. The survey compares execution tests, expert judgments and audits of reference answers.',
    },
    {
      date: table.date,
      kind: 'Survey',
      url: table.url,
      title: table.title,
      headline: 'Two valid join keys, two different answers',
      summary:
        'Which properties must an embedding preserve? A shipment example connects representation learning to join discovery, column annotation and prediction.',
    },
    { date: sqpe.date, kind: 'Survey', url: sqpe.read, title: sqpe.title, summary: sqpe.summary },
    ...issues.map((i) => ({
      ...i,
      kind: 'SQPE newsletter',
      url: '/sqpe/newsletter/' + i.id + '/',
    })),
  ].sort((a, b) => b.date.localeCompare(a.date));
}
function update(u, compact = false) {
  return `<article class="update"><div class="meta">${time(u.date, 'short')} <span>${e(u.kind)}</span></div>
 <h3><a href="${u.url}">${e((compact && u.headline) || u.title)} ${forward}</a></h3>
 ${compact ? '' : '<p>' + e(u.summary) + '</p>'}</article>`;
}
export function front(all, records, news) {
  return page(
    '/',
    'Living Surveys',
    `<div class="desk">
 <section class="subjects"><h2 class="rubric">Research surveys</h2>
 ${all
   .map(
     (a) => `<article class="subject">
 <a class="art" href="${a.url}" tabindex="-1" aria-hidden="true">${diagram(a.slug)}</a>
 <div><h3><a href="${a.url}">${e(a.title)}</a></h3>
 <p>${e(a.summary)}</p><div class="resources"><a class="read" href="${a.read}">Read survey ${forward}</a>${links(a)}</div>
 </div></article>`,
   )
   .join('')}
 </section>
 <aside class="rail"><h2 class="rubric">Latest updates <a aria-label="Atom feed" href="/feed.xml">${rss}</a></h2>
 ${news
   .slice(0, 3)
   .map((u) => update(u, true))
   .join('')}
 <a class="action" href="/updates/">All updates ${forward}</a>
 <div class="feature"><h2>Research catalog</h2>
 <p>Search ${records.length} papers, datasets and technical resources across the surveys.</p>
 <a class="action" href="/catalog/">Browse catalog ${forward}</a>
 </div></aside></div>`,
  );
}
export function updates(news) {
  return page(
    '/updates/',
    'Updates',
    `<section class="single"><div class="title"><h1>Updates</h1><a class="action" href="/feed.xml">${rss} Atom feed</a></div>
 <p class="intro">Survey editions and research newsletters, in order of publication.</p>
 ${news.map((u) => update(u)).join('')}</section>`,
  );
}

export function atom(news) {
  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom"><title>Living Surveys</title><id>${home}/</id><link rel="self" href="${home}/feed.xml"/><link href="${home}/updates/"/><updated>${news[0].date}T00:00:00Z</updated><author><name>${credit}</name></author>
${news.map((u) => `<entry><id>${home}${u.url}#${u.date}</id><title>${e(u.title)}</title><link href="${home}${u.url}"/><updated>${u.date}T00:00:00Z</updated><summary>${e(u.summary)}</summary></entry>`).join('\n')}</feed>`;
}

export function about(all) {
  return page(
    '/about/',
    'About',
    `<article class="single prose"><h1>About Living Surveys</h1>
 <p class="intro">Living Surveys is an independent collection of scholarly surveys edited by ${credit}. Each survey brings together a technical argument, worked examples and a catalog of the evidence behind it.</p>
 <h2>Coverage and dates</h2>
 <p>Each subject has its own scope and review cycle. The catalog can incorporate a new paper before a survey discusses it. The review date records the most recent literature check for the subject. The article date identifies the edition readers can cite.</p>
 <div class="scroll"><table><thead><tr><th>Subject</th><th>Literature checked</th><th>Article updated</th></tr></thead><tbody>
 ${all.map((a) => `<tr><td><a href="${a.url}">${e(a.title)}</a></td><td>${time(a.reviewed, 'short')}</td><td>${time(a.date, 'short')}</td></tr>`).join('')}</tbody></table></div>
 <h2>Evidence and editorial practice</h2>
 <p>Catalog notes identify the source of each comparison. A publication record establishes bibliographic details and what the abstract reports. A full-text check uses the paper to examine a method or reported result. Documentation describes the provider’s claims. Inspecting an implementation and independently reproducing an experiment require separate evidence.</p>
 <p>AI assists with finding literature, checking sources, drafting text and preparing figures and references. Each survey records the assistance used and discloses relevant work by the editor. These are independent publications. Inclusion in the catalog implies neither peer review nor endorsement.</p>
 <h2>Citing a survey</h2><p>Use the dated BibTeX entry accompanying the article. Each subject has one current PDF. The <a href="${project}/commits/main/">revision history</a> records changes to the collection. The <a href="/sqpe/survey/">SQPE survey</a> retains its original citation and <a href="${project}/commits/main/sqpe/survey/survey.pdf">PDF history</a>. Cite the original studies for their results.</p>
 <h2 id="contribute">Contribute</h2>
 <p>Anyone can suggest a missing study, report an error or propose a change. Include a primary source, the relevant survey or section and a brief explanation of what the evidence changes.</p>
 <p><a href="${e(contribute)}">Suggest a source or correction ${external}</a> · <a href="${project}">Website source ${external}</a></p>
 <p>For semantic query processing, contribute directly to the <a href="${project}/tree/main/sqpe/catalog">SQPE catalog</a>. Its <a href="${project}/tree/main/sqpe/catalog#reuse">reuse terms</a> apply to the corresponding records. The linked papers and datasets remain subject to their own terms.</p></article>`,
  );
}

export const missing = () =>
  page(
    '/404.html',
    'Page not found',
    `<section class="single"><h1>Page not found</h1><p class="intro">Browse the <a href="/">surveys</a> or search the <a href="/catalog/">catalog</a>.</p></section>`,
    'Page not found',
    '<meta name="robots" content="noindex">',
  );

export function survey(a) {
  const refs = a.references;
  const inline = (s) =>
    e(s).replace(/\x60([^\x60]+)\x60|\[(\d+)\]/g, (_, c, n) =>
      c
        ? `<code>${c}</code>`
        : `<a class="ref" title="${e(refs[n - 1].title)}" href="#ref-${refs[n - 1].id}">[${n}]</a>`,
    );
  let f = 0,
    t = 0;
  function block(x) {
    if (typeof x === 'string') return '<p>' + inline(x) + '</p>';
    if (x.heading) return '<h3>' + inline(x.heading) + '</h3>';
    if (x.code) return `<pre><code>${e(x.code)}</code></pre>`;
    if (x.table) {
      const { caption, columns, rows } = x.table;
      const line = (row, tag) =>
        '<tr>' + row.map((y) => `<${tag}>${inline(y)}</${tag}>`).join('') + '</tr>';
      return `<div class="scroll" tabindex="0" role="region" aria-label="Table ${t + 1}"><table><caption><b>Table ${++t}.</b> ${inline(caption)}</caption>
   <thead>${line(columns, 'th')}</thead><tbody>${rows.map((row) => line(row, 'td')).join('')}</tbody></table></div>`;
    }
    const { steps, caption } = x.figure;
    return `<figure><ol class="steps">${steps.map((y) => `<li><strong>${inline(y.title)}</strong>${inline(y.detail)}</li>`).join('')}</ol><figcaption><b>Figure ${++f}.</b> ${inline(caption)}</figcaption></figure>`;
  }
  const toc = `<ol>${a.sections.map((s, i) => `<li><a href="#${s.id}"><span>${i + 1}</span> ${e(s.title)}</a></li>`).join('')}
 <li><a href="#references">References</a></li><li><a href="#cite">Citation &amp; disclosures</a></li></ol>`;
  const meta = `<meta name="citation_title" content="${e(a.title)}"><meta name="citation_publication_date" content="${a.date.replaceAll('-', '/')}"><meta name="citation_pdf_url" content="${home}${a.url}survey.pdf"><meta name="citation_language" content="en"><meta name="citation_keywords" content="${e(a.keywords.join(', '))}">`;
  return page(
    a.url,
    a.title,
    `<div class="article-head">
 <div class="meta"><a href="/">Surveys</a> / Updated ${time(a.date)}</div><h1>${e(a.title)}</h1>
 <div class="byline"><span>Edited by ${credit}</span>${links(a)}<a href="#cite">Cite this survey</a></div></div>
 <div class="reader">
 <aside class="contents"><strong class="rubric">Contents</strong>${toc}</aside>
 <article class="prose">
 <div id="abstract"><p><strong>Abstract.</strong> ${inline(a.abstract)}</p></div>
 <details class="mobile-index"><summary>Contents</summary>${toc}</details>
 ${a.sections
   .map(
     (
       s,
       i,
     ) => `<section id="${s.id}"><h2><a href="#${s.id}"><span>${i + 1}.</span> ${e(s.title)}</a></h2>
 ${s.blocks.map(block).join('\n')}</section>`,
   )
   .join('')}
 <section id="references"><h2>References</h2>
 <ol class="refs">${refs
   .map(
     (
       r,
       i,
     ) => `<li id="ref-${r.id}"><span>[${i + 1}]</span><div>${r.authors.length ? e(r.authors.join(', ')) + '. ' : ''}${e(r.year)}.
 <a href="${urlAttr(r.url)}">${e(r.title)}</a> <em>${e(r.venue)}</em>.</div></li>`,
   )
   .join('')}</ol>
 <a class="action" href="${a.catalog}">Browse annotated catalog ${forward}</a></section>
 <section id="cite"><h2>Citation &amp; disclosures</h2>
 <div class="cite-tools"><a href="${a.url}survey.bib" download>Download BibTeX</a><button type="button" data-copy>Copy BibTeX</button></div>
 <pre id="bib"><code>${e(bib(a))}</code></pre>
 <a href="${project}/commits/main/${a.slug}/survey.pdf">PDF revision history ${external}</a>
 <p><b>AI disclosure.</b> ${e(a.aiDisclosure)}</p>
 <p><b>Editorial disclosure.</b> ${e(a.disclosure)}</p></section></article></div>`,
    a.summary,
    meta,
  );
}

function filters(all, options = '', people = false) {
  return `<form class="filters" role="search">
 <label class="query">${search}<input name="q" aria-label="${people ? 'Search names or works' : 'Search records'}" type="search" placeholder="${people ? 'Name or publication' : 'Title, author, year or keyword'}" autocomplete="off"></label>
 ${all.length === 1 ? '' : `<select name="subject" aria-label="Subject"><option value="">All subjects</option>${all.map((a) => `<option value="${a.slug}">${e(a.short)}</option>`).join('')}</select>`}
 ${options}<button type="reset">Clear</button></form>
 <div class="counter" aria-live="polite"></div>`;
}
const units = (r) => [...new Set(r.subjects.map((s) => s.slug))].join(' ');
export function listing(all, records, scope) {
  const base = scope?.catalog || '/catalog/';
  const types = [...new Set(records.map((x) => x.type))].sort();
  const kinds = `<select name="type" aria-label="Type"><option value="">All types</option>${types.map((t) => `<option>${e(t)}</option>`).join('')}</select>`;
  const title = scope ? scope.title + ' catalog' : 'Research catalog';
  return page(
    base,
    title,
    `<section class="directory">
 ${scope ? `<a class="action" href="${scope.url}">← ${e(scope.title)}</a>` : ''}
 <div class="title"><h1>${scope ? 'Survey catalog' : title}</h1>
 <div class="exports">Download <a href="${base}catalog.bib" download>BibTeX</a> <a href="${base}catalog.csv" download>CSV</a> <a href="${base}catalog.json" download>JSON</a></div></div>
 <p class="intro">${scope ? 'Sources for this subject, with notes on their contributions.' : 'Papers, benchmarks and documentation across all surveys.'} <a href="/about/#contribute">Suggest a source</a></p>
 ${filters(scope ? [scope] : all, kinds)}
 <div id="results" data-unit="record">${records
   .map(
     (
       r,
     ) => `<article class="record" id="${r.id}" data-subject="${units(r)}" data-type="${e(r.type)}">
 <div class="stamp">${r.year || 'Undated'}<small>${e(r.type)}</small></div>
 <div><h2>${r.url ? `<a href="${urlAttr(r.url)}">${e(r.title)} ${external}</a>` : e(r.title)}</h2>
 ${r.authors.length ? `<p class="authors">${e(r.authors.join(', '))}</p>` : ''}
 ${r.venue ? `<p class="venue">${e(r.venue)}</p>` : ''}
 ${r.subjects.map((s) => `${s.note ? '<p>' + e(s.note) + '</p>' : ''}<div class="source"><a href="${e(s.link)}">${e(s.title)} ${forward}</a> <span>${e(s.evidence)}</span></div>`).join('')}
 </div></article>`,
   )
   .join('')}</div></section>`,
    title + '. Search sources and download bibliographic records.',
  );
}
export function people(all, records) {
  const names = new Map();
  for (const r of records)
    for (const name of r.authors) {
      if (!names.has(name)) names.set(name, new Set());
      names.get(name).add(r);
    }
  const namesSorted = [...names].sort(([a], [b]) => a.localeCompare(b, 'en'));
  return page(
    '/people/',
    'People',
    `<section class="directory">
 <h1>People</h1><p class="intro">Author names as credited in the catalog. Identical names may refer to different people. Expand a name to see the associated works.</p>
 ${filters(all, '', true)}
 <div id="results" data-unit="name" class="names">${namesSorted
   .map(([name, works]) => {
     const sources = [...works];
     return `<details data-subject="${[...new Set(sources.map(units))].join(' ')}"><summary>${e(name)} <span>${sources.length}</span></summary>
 <ul>${sources.map((r) => `<li data-subject="${units(r)}"><a href="/catalog/#${r.id}">${e(r.title)}</a> ${r.year}</li>`).join('')}</ul></details>`;
   })
   .join('')}</div></section>`,
    'Find authors and their publications in the Living Surveys catalog.',
  );
}
