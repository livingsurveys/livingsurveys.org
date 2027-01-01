import { home, project, date, esc as e, bib } from './collection.mjs';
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
const group = glyph(
  '<circle cx="9" cy="7" r="3.5"/><path d="M2 20v-2a7 6 0 0 1 14 0v2m-1-16a3.5 3.5 0 0 1 0 7m3 2a6 6 0 0 1 4 5v2"/>',
);
const rss = glyph(
  '<circle cx="5" cy="19" r="1.5" fill="currentColor"/><path d="M4 4a16 16 0 0 1 16 16M4 11a9 9 0 0 1 9 9"/>',
);
const time = (d, month = 'long') => `<time datetime="${d}">${date(d, month)}</time>`;
const urlAttr = (s) => e(s);
const nav = [
  ['/', 'Surveys'],
  ['/catalogs/', 'Catalogs'],
  ['/people/', 'People'],
  ['/updates/', 'Updates'],
  ['/about/', 'About'],
];
const tagline = 'Open, citable surveys, updated as the literature evolves.';
const contribute = project + '/issues/new/choose';
const links = (a) => `<div class="tools">
<a href="${a.editions || a.read}survey.pdf">${document} PDF</a>
<a href="${a.editions || a.read}survey.bib" download>${citation} BibTeX</a>
<a href="${a.catalog}">${library} Catalog</a>
<a href="${a.url}people/">${group} People</a>
</div>`;
export function page(path, title, body, desc = tagline, meta = '') {
  const isHome = path === '/';
  const peoplePage = path.endsWith('/people/');
  const catalogPage = path.endsWith('/catalog/');
  const section = /^\/sqpe\/(updates|newsletter)\//.test(path)
    ? '/updates/'
    : peoplePage
      ? '/people/'
      : catalogPage
        ? '/catalogs/'
        : nav.find(([url]) => url !== '/' && path.startsWith(url))?.[0] || '/';
  const subject = !nav.some(([url]) => url === path) && path.split('/')[1];
  const target = subject && path !== '/404.html' ? '/' + subject + '/catalog/' : '/catalogs/';
  const label = target !== '/catalogs/' ? 'Search this catalog' : 'Search catalogs';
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
${peoplePage || catalogPage || path === '/catalogs/' ? '' : `<form action="${target}" role="search" class="quick"><button aria-label="${label}">${search}</button><input type="search" name="q" placeholder="${label}" aria-label="${label}" autocomplete="off"><kbd>/</kbd></form>`}
</div></header>
<main class="wrap" id="main">${body}</main>
<footer class="wrap"><div>${logo}</div><div>
<a href="/about/#contribute">Contribute</a><a href="${project}">GitHub ${external}</a>
<a href="/feed.xml">${rss} Atom feed</a></div></footer></body></html>`;
}

export function updatesFor(all, issues) {
  const [sqpe, sql, table] = all;
  return [
    {
      date: sql.date,
      kind: sql.short,
      url: sql.url,
      title: sql.title,
      headline: 'When does the choice of a test change the ranking?',
      summary:
        'Two parsers exchange rank when the evaluation moves from turns to complete dialogues. The survey compares execution tests, equivalence proofs and judgments of intent, then examines how to evaluate workflows that change database state.',
    },
    {
      date: table.date,
      kind: table.short,
      url: table.url,
      title: table.title,
      headline: 'When can prediction and retrieval share an encoder?',
      summary:
        'A taxonomy of tabular representations relates the object encoded to the context and supervision available to the model. Comparisons cover schema integration, table discovery, in-context learning and prediction over relational databases.',
    },
    {
      date: '2026-12-30',
      kind: sql.short,
      url: sql.url,
      title: sql.title,
      headline: 'When execution accuracy misses a counting error',
      summary:
        'How repeated payments and stores without sales expose errors in generated SQL. The survey compares execution tests, expert judgments and audits of reference answers.',
    },
    {
      date: '2026-12-30',
      kind: table.short,
      url: table.url,
      title: table.title,
      headline: 'Two valid join keys, two different answers',
      summary:
        'Which properties must an embedding preserve? A shipment example connects representation learning to join discovery, column annotation and prediction.',
    },
    {
      date: sqpe.date,
      kind: 'SQPE survey',
      url: sqpe.read,
      title: sqpe.title,
      headline: 'When does a missed pair change the answer?',
      summary:
        'Two join plans can recover the same fraction of pairs and produce different counts. The survey compares semantic operators, query optimizers, model serving and the evidence used to justify approximate plans.',
    },
    {
      date: '2026-12-24',
      kind: 'SQPE survey',
      url: sqpe.read,
      title: sqpe.title,
      summary: sqpe.summary,
    },
    ...issues.map((i) => ({
      ...i,
      kind: 'SQPE newsletter',
      url: '/sqpe/newsletter/' + i.id + '/',
    })),
  ].sort((a, b) => b.date.localeCompare(a.date));
}
function update(u, compact = false) {
  return `<article class="update"><div class="meta">${time(u.date, 'short')} <span>${e(u.kind)}</span></div>
 <h3><a href="${u.url}">${e(u.headline || u.title)} ${forward}</a></h3>
 ${compact ? '' : '<p>' + e(u.summary) + '</p>'}</article>`;
}
export function front(all, news) {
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
 <div class="feature"><h2>Contribute</h2>
 <p>Suggest a paper, correct an author’s name or point readers to evidence that changes a comparison.</p>
 <a class="action" href="/about/#contribute">How to contribute ${forward}</a>
 </div></aside></div>`,
  );
}
export function updates(all, news) {
  return page(
    '/updates/',
    'Updates',
    `<section class="single"><div class="title"><h1>Updates</h1><a class="action" href="/feed.xml">${rss} Atom feed</a></div>
 <p class="intro">Survey editions and research newsletters by subject.</p>
 <div class="jump">${all.map((a) => `<a href="#${a.slug}">${e(a.short)}</a>`).join('')}</div>
 ${all
   .map(
     (
       a,
     ) => `<section id="${a.slug}" class="subject-news"><h2><a href="${a.url}">${e(a.title)}</a></h2>
 ${news
   .filter((u) => u.url.startsWith(a.url))
   .map((u) => update(u))
   .join('')}</section>`,
   )
   .join('')}</section>`,
  );
}

export function atom(news) {
  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom"><title>Living Surveys</title><id>${home}/</id><link rel="self" href="${home}/feed.xml"/><link href="${home}/updates/"/><updated>${news[0].date}T00:00:00Z</updated><author><name>Living Surveys</name></author>
${news.map((u) => `<entry><id>${home}${u.url}#${u.date}</id><title>${e(u.title)}</title><link href="${home}${u.url}"/><updated>${u.date}T00:00:00Z</updated><summary>${e(u.summary)}</summary></entry>`).join('\n')}</feed>`;
}

export function about(all) {
  return page(
    '/about/',
    'About',
    `<article class="single prose"><h1>About Living Surveys</h1>
 <p class="intro">Living Surveys is an open collection of research surveys. Each subject has its own <a href="/catalogs/">catalog of sources</a> and <a href="/people/">directory of authors</a>. Readers can <a href="#contribute">contribute</a> studies, corrections and evidence for new comparisons.</p>
 <h2>Coverage and dates</h2>
 <p>Each subject has its own scope and review cycle. A subject catalog can incorporate a new paper before a survey discusses it. The review date records the most recent literature check for the subject. The article date identifies the edition readers can cite.</p>
 <div class="scroll"><table><thead><tr><th>Subject</th><th>Literature checked</th><th>Article updated</th></tr></thead><tbody>
 ${all.map((a) => `<tr><td><a href="${a.url}">${e(a.title)}</a></td><td>${time(a.reviewed, 'short')}</td><td>${time(a.date, 'short')}</td></tr>`).join('')}</tbody></table></div>
 <h2>Evidence and editorial practice</h2>
 <p>Catalog notes identify the source of each comparison. A publication record establishes bibliographic details and what the abstract reports. A full-text check uses the paper to examine a method or reported result. Documentation describes the provider’s claims. Inspecting an implementation and independently reproducing an experiment require separate evidence.</p>
 <p>AI assists with finding literature, checking sources, drafting text and preparing figures and references. Each survey records the assistance used and discloses relevant authorship overlaps. These are independent publications. Inclusion in a catalog implies neither peer review nor endorsement.</p>
 <h2>Citing a survey</h2><p>Use the dated BibTeX entry accompanying the article. Each subject has one current PDF. The <a href="${project}/commits/main/">revision history</a> records changes to the collection. The <a href="/sqpe/">SQPE survey</a> links to its <a href="/sqpe/survey/survey.bib">dated BibTeX citation</a>. Cite the original studies for their results.</p>
 <h2 id="contribute">Contribute</h2>
 <p>Anyone can suggest a missing study, report an error or propose a change. Choose a subject and include a primary source, the relevant record or section and a brief explanation of what the evidence changes. For a correction to a name or affiliation, link to the original byline.</p>
 <p><a href="${e(contribute)}">Suggest a source or correction ${external}</a> · <a href="${project}">Website source ${external}</a></p>
 <p>For a pull request, edit the <a href="${project}/tree/main/text2sql-eval/catalog">Text-to-SQL Evaluation catalog</a>, the <a href="${project}/tree/main/tabular-representation-learning/catalog">Tabular Representation Learning catalog</a> or the <a href="${project}/tree/main/sqpe/catalog">SQPE catalog</a>. The <a href="${project}/tree/main/sqpe/catalog#reuse">SQPE reuse terms</a> apply to the corresponding records. The linked papers and datasets remain subject to their own terms.</p></article>`,
  );
}

export const missing = () =>
  page(
    '/404.html',
    'Page not found',
    `<section class="single"><h1>Page not found</h1><p class="intro">Browse the <a href="/">surveys</a> or search the <a href="/catalogs/">subject catalogs</a>.</p></section>`,
    'Page not found',
    '<meta name="robots" content="noindex">',
  );

export function surveyHeading(a, anchor = '#cite') {
  return `<div class="article-head">
 <div class="meta"><a href="/">Surveys</a> / Updated ${time(a.date)}</div><h1>${e(a.title)}</h1>
 ${subjectNav(a, 'Survey', `<div class="tools"><a href="${a.editions || a.read}survey.pdf">${document} PDF</a><a href="${a.editions || a.read}survey.bib" download>${citation} BibTeX</a><a href="${anchor}">Cite this survey</a></div>`)}</div>`;
}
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
    if (x.study)
      return `<p id="study-${e(x.study)}"><strong>${e(x.name)}</strong> ${inline(x.text)}</p>`;
    if (x.equation) return `<p class="equation">${e(x.equation)}</p>`;
    if (x.heading) return '<h3>' + inline(x.heading) + '</h3>';
    if (x.code) return `<pre><code>${e(x.code)}</code></pre>`;
    if (x.table) {
      const { caption, columns, rows, wide, targets } = x.table;
      const headings = columns.map((v) => `<th scope="col">${inline(v)}</th>`).join('');
      const line = (row, i) => {
        const cells = row.map((v, j) => {
          if (wide && j === 0) {
            const name = targets ? `<a href="#study-${e(targets[i])}">${inline(v)}</a>` : inline(v);
            return `<th scope="row">${name}</th>`;
          }
          const label = wide ? ` data-label="${e(columns[j])}"` : '';
          return `<td${label}>${inline(v)}</td>`;
        });
        return '<tr>' + cells.join('') + '</tr>';
      };
      const style = wide ? ` class="matrix${targets ? ' studies' : ''}"` : '';
      return `<div class="scroll" tabindex="0" role="region" aria-label="Table ${t + 1}"><table${style}><caption><b>Table ${++t}.</b> ${inline(caption)}</caption>
   <thead><tr>${headings}</tr></thead><tbody>${rows.map(line).join('')}</tbody></table></div>`;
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
    `${surveyHeading(a)}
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

export function subjectNav(a, current, tools = '') {
  const resources = a.resources
    ? `<details class="more"><summary>More</summary><div>${a.resources.map(([label, href]) => `<a href="${href}"${current.startsWith(href) ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</div></details>`
    : '';
  return `<div class="subject-menu">
  <nav aria-label="${e(a.title)}">${[
    ['Survey', a.read],
    ['Catalog', a.catalog],
    ['People', a.url + 'people/'],
  ]
    .map(
      ([name, href]) =>
        `<a href="${href}"${name === current ? ' aria-current="page"' : ''}>${name}</a>`,
    )
    .join('')}${resources}</nav>
  ${tools}</div>`;
}
export function downloads(a) {
  return `<div class="exports">Download <a href="${a.downloads}catalog.bib" download>BibTeX</a> <a href="${a.downloads}catalog.csv" download>CSV</a> <a href="${a.downloads}catalog.json" download>JSON</a></div>`;
}
function filters(placeholder, options = '') {
  return `<form class="filters" role="search">
 <label class="query">${search}<input name="q" aria-label="${placeholder}" type="search" placeholder="${placeholder}" autocomplete="off"></label>
 ${options}<button type="reset">Clear</button></form>
 <div class="counter" aria-live="polite"></div>`;
}

export function directory(all, kind) {
  const names = kind === 'people';
  const title = names ? 'People' : 'Catalogs';
  const intro = names
    ? 'Find authors and their publications within a subject.'
    : 'Browse papers, datasets and technical resources by subject. Each catalog has its own review cycle.';
  return page(
    names ? '/people/' : '/catalogs/',
    title,
    `<section class="directory subject-index">
  <h1>${title}</h1><p class="intro">${intro}</p>
  ${filters(names ? 'Name or publication' : 'Title, author or keyword')}
  <div id="areas" data-kind="${kind}">${all
    .map((a) => {
      const dest = a[kind];
      const count = names ? a.names.length : a.records.length;
      const unit = names ? (a.slug === 'sqpe' ? 'contributors' : 'author names') : 'records';
      return `<article class="area" data-area="${a.slug}" data-path="${dest}">
      <div aria-hidden="true">${diagram(a.slug)}</div>
      <div><h2><a data-target href="${dest}">${e(a.title)}</a></h2>
      <div class="meta"><strong>${count} ${unit}</strong><span>Checked ${time(a.reviewed, 'short')}</span></div>
      <div class="tools"><a href="${a.read}">Survey</a><a href="${names ? a.catalog : a.people}">${names ? 'Catalog' : 'People'}</a></div></div>
      <div class="area-action"><a class="action" data-target href="${dest}"><span>${names ? 'Browse people' : 'Browse catalog'}</span> ${forward}</a>
      ${names ? '' : downloads(a)}</div></article>`;
    })
    .join('')}</div>
  <p class="help">${names ? 'Is a byline missing or incorrect?' : 'Know of a missing source?'} <a href="/about/#contribute">Suggest a change ${forward}</a></p></section>`,
    intro,
  );
}

export function heading(a, kind, tools) {
  const parent = kind === 'People' ? 'People' : 'Catalogs';
  return `<div class="article-head">
    <div class="meta"><a href="/${parent.toLowerCase()}/">${parent}</a> / Checked ${time(a.reviewed)}</div>
    <h1>${e(a.title)}</h1>${subjectNav(a, kind, tools)}</div>`;
}

export function listing(a) {
  const types = [...new Set(a.records.map((x) => x.type))].sort();
  const kinds =
    types.length < 2
      ? ''
      : `<select name="type" aria-label="Type"><option value="">All types</option>${types.map((t) => `<option>${e(t)}</option>`).join('')}</select>`;
  const title = a.title + ' catalog';
  return page(
    a.catalog,
    title,
    `<section class="directory">${heading(a, 'Catalog', downloads(a))}
    <p class="intro">Sources and notes on their contributions. <a href="/about/#contribute">Suggest a source</a></p>
    ${filters('Title, author, year or keyword', kinds)}
    <div id="results" data-unit="record">${a.records
      .map((r) => {
        const source = r.subjects[0];
        const terms = [r.title, ...r.authors, r.year, r.type, r.venue, r.note, r.evidence].join(
          ' ',
        );
        return `<article class="record" id="${r.id}" data-type="${e(r.type)}" data-search="${e(terms)}">
      <div class="stamp">${r.year || 'Undated'}<small>${e(r.type)}</small></div>
      <div><h2><a href="${urlAttr(r.url)}">${e(r.title)} ${external}</a></h2>
      ${r.authors.length ? `<p class="authors">${e(r.authors.join(', '))}</p>` : ''}
      ${r.venue ? `<p class="venue">${e(r.venue)}</p>` : ''}
      <p>${e(r.note)}</p>
      <div class="source">${r.catalogOnly ? '' : `<a href="${e(source.link)}">Survey reference ${forward}</a>`} <span>${e(source.evidence)}</span></div></div></article>`;
      })
      .join('')}</div></section>`,
    title + '. Search sources and download bibliographic records.',
  );
}

export function people(a) {
  return page(
    a.people,
    a.title + ' · People',
    `<section class="directory">${heading(a, 'People', `<a class="action" href="${a.people}data.json" download>Download JSON</a>`)}
    <p class="intro">Select an author name to see works in this catalog. Identical names may refer to different people.</p>
    ${filters('Name or publication')}
    <div id="results" data-unit="name" class="names">${a.names
      .map(([name, works]) => {
        const terms = [name, ...works.map((r) => r.title + ' ' + r.year)].join(' ');
        return `<details data-search="${e(terms)}"><summary>${e(name)} <span>${works.length}</span></summary>
      <ul>${works.map((r) => `<li><a href="${a.catalog}#${r.id}">${e(r.title)}</a> ${r.year}</li>`).join('')}</ul></details>`;
      })
      .join('')}</div></section>`,
    'Find authors and their publications in the ' + a.title + ' catalog.',
  );
}
