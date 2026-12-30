import assert from 'node:assert/strict';
import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { home, esc as e } from './collection.mjs';
import { page, subjectNav, surveyHeading, heading, downloads } from './pages.mjs';

const prefix = '/sqpe/';
const base = home + prefix;

// The published SQPE build is the input. Keep the standalone source and
// citations intact, and reject unexpected markup instead of losing content.
function extract(text, pattern) {
  const match = text.match(pattern);
  assert(match, 'Missing SQPE page element: ' + pattern);
  return match[1];
}
function decode(text) {
  const entities = { amp: '&', quot: '"', lt: '<', gt: '>', '#39': "'" };
  return text.replace(/&(amp|quot|lt|gt|#39);/g, (_, key) => entities[key]);
}
function rebase(text) {
  return text
    .replaceAll('https://sqpe.dev/', base)
    .replaceAll(base + 'survey/#', base + '#')
    .replaceAll(base + 'survey/"', base + '"');
}
function localLinks(text) {
  return text
    .replace(/(\s(?:href|src|action)=["'])(?:https:\/\/sqpe\.dev)?\/(?!\/)/g, '$1' + prefix)
    .replaceAll('href="/sqpe/survey/"', 'href="/sqpe/"')
    .replaceAll('https%3A%2F%2Fsqpe.dev%2F', 'https%3A%2F%2Flivingsurveys.org%2Fsqpe%2F');
}

function metadata(html, path) {
  let meta = `<link rel="stylesheet" href="/sqpe.css">
    <link rel="alternate" type="application/atom+xml" title="SQPE updates" href="/sqpe/feed.xml">
    <link rel="alternate" type="application/atom+xml" title="SQPE newsletter" href="/sqpe/newsletter/feed.xml">
    <script type="module" src="/sqpe/app.js"></script>`;
  const data = html.match(/<script type="application\/ld\+json">([^]*?)<\/script>/);
  if (data) {
    const json = JSON.parse(
      rebase(data[1]).replaceAll('for sqpe.dev.', 'for semantic query processing.'),
    );
    for (const node of json['@graph']) {
      if (node['@type'] === 'WebSite') {
        Object.assign(node, { '@id': home + '/#website', url: home + '/', name: 'Living Surveys' });
        delete node.description;
      }
      if (node.isPartOf) node.isPartOf['@id'] = home + '/#website';
      if (node['@type'] === 'BreadcrumbList') {
        node.itemListElement[0] = {
          ...node.itemListElement[0],
          name: 'Living Surveys',
          item: home + '/',
        };
      }
      if (path === '/sqpe/overview/' && node['@type'] === 'WebPage') {
        node['@id'] = home + path + '#webpage';
        node.url = home + path;
      }
    }
    meta +=
      '<script type="application/ld+json">' +
      JSON.stringify(json).replaceAll('<', '\\u003c') +
      '</script>';
  }
  if (path === prefix) {
    meta += rebase(
      localLinks(
        html
          .match(
            /<meta name="citation_[^>]*>|<link rel="alternate" type="application\/(?:pdf|x-bibtex)"[^>]*>/g,
          )
          .join('\n'),
      ),
    );
  }
  return meta;
}

function survey(a, main) {
  const title = decode(extract(main, /<h1>(.*?)<\/h1>/));
  const anchors = extract(main, /<summary>Contents<\/summary>([^]*?)<\/details>/);
  const toc =
    '<ol>' +
    Array.from(
      anchors.matchAll(/<a href="#[^]*?<\/a>/g),
      ([link]) => '<li>' + link.replace('</span>', '</span> ') + '</li>',
    ).join('') +
    '</ol>';
  const article = extract(main, /(<article id="article"[^]*?<\/article>)/)
    .replace('class="survey-text"', 'class="prose survey-text"')
    .replace(/<h2>Abstract<\/h2>\s*<p>/, '<p><strong>Abstract.</strong> ')
    .replace(
      /(<section id="abstract">[^]*?<\/section>)/,
      `$1<details class="mobile-index"><summary>Contents</summary>${toc}</details>`,
    )
    .replace(
      /(<section id="([\w-]+)">\s*<h2>)(<span>[^]*?<\/span> [^<]*)<\/h2>/g,
      '$1<a href="#$2">$3</a></h2>',
    )
    .replaceAll('class="survey-ref"', 'class="ref"')
    .replaceAll('class="survey-table"', 'class="scroll survey-table"')
    .replace('<ol><li id="ref-1">', '<ol class="refs"><li id="ref-1">')
    .replace('<div class="actions">', '<div class="cite-tools">');
  return `${surveyHeading({ ...a, title }, '#citation')}<div class="reader">
  <aside class="contents"><strong class="rubric">Contents</strong>${toc}</aside>${article}</div>`;
}

function catalog(a, main) {
  const overview = extract(main, /(<aside class="catalog-overview"[^]*?<\/aside>)/);
  const records = extract(main, /(<section data-catalog[^]*)$/)
    .replace('All review statuses', 'All statuses')
    .replace('All relevance levels', 'All levels')
    .replace(/<div class="catalog-downloads">[^]*?<\/div>/, '')
    .replace(
      /<div class="bibliography-year">([^<]+)<\/div>\s*<div class="bibliography-body">\s*<div class="bibliography-type">\s*([^<]*?)\s*<\/div>/g,
      '<div class="stamp">$1<small>$2</small></div><div class="bibliography-body">',
    )
    .replaceAll('class="bibliography-record', 'class="record bibliography-record')
    .replaceAll('class="citation-line"', 'class="authors citation-line"')
    .replace(
      /(<div class="catalog-filter-footer">[^]*?)(<button id="reset"[^]*?<\/button>\s*<\/div>\s*<\/div>)\s*<p class="catalog-date-note">([^]*?)<\/p>/,
      '$1<details class="ordering"><summary>How dates are assigned</summary><p>$3</p></details>$2',
    );
  return `<section class="directory">${heading(a, 'Catalog', downloads(a))}
    <p class="intro">Research, systems and methods for semantic query processing. <a href="/about/#contribute">Suggest a source</a></p>
    <div class="sq">${records}${overview}</div></section>`;
}

function people(a, main) {
  const coverage = extract(main, /(<div class="people-totals">[^]*?<\/section>)/);
  const people = extract(main, /(<form class="people-controls"[^]*)$/)
    .replace('class="people-grid"', 'class="names people-grid"')
    .replace('Any covered contribution', 'All works')
    .replace(/<option value="name">/g, '<option value="name" selected>')
    .replace(
      /<h2><a href="(#[^"]+)">([^<]+)<\/a><\/h2>([^]*?)<details><summary>Contributions & sources \((\d+)\)<\/summary>/g,
      '<details><summary>$2 <span>$4</span></summary><a class="permalink" href="$1">Permalink</a>$3<h3>Contributions and sources</h3>',
    );
  assert.equal(people.match(/class="permalink"/g)?.length, a.names.length, 'Contributor coverage');
  return `<section class="directory">${heading(a, 'People', `<a class="action" href="${a.people}data.json" download>Download JSON</a>`)}
  <p class="intro">Select an author to see publications, reported affiliations and collaborators.</p>
  <div class="sq"><details class="coverage"><summary>Coverage and counting methods</summary>${coverage}</details>${people}</div></section>`;
}

function resources(a, path, main) {
  let title, intro, body;
  if (path === '/sqpe/overview/') {
    title = 'SQPE overview';
    intro =
      'Research, systems and methods for queries that interpret structured and unstructured data.';
    body = extract(main, /(<section class="hero">[^]*)$/)
      .replace(/<section class="hero">\s*<div>[^]*?<\/section>/, (section) =>
        extract(section, /(<div\s+class="diagram"[^]*?)<\/section>/),
      )
      .replace('class="diagram"', 'class="query-plan"');
  } else {
    const head = extract(main, /<div class="page-head[^"]*">([^]*?)<\/div>/);
    title = extract(head, /<h1>([^]*?)<\/h1>/);
    intro = extract(head, /<p>([^]*?)<\/p>/);
    if (path === '/sqpe/about/')
      intro = 'Scope, evidence standards and contributions for semantic query processing.';
    if (path === '/sqpe/research/') title = 'Research profiles';
    if (path === '/sqpe/updates/')
      intro = 'Changes to the SQPE catalog, research profiles and field guide.';
    body = main
      .replace(/<div class="page-head[^"]*">[^]*?<\/div>/, '')
      .replace(
        /The bibliography includes papers coauthored by Oktie Hassanzadeh, including SemViews and\s+Same Query, Different Answer\./,
        'The <a href="/sqpe/#citation">SQPE survey editor</a> coauthored SemViews and Same Query, Different Answer.',
      )
      .replace('<h2>Side by side.</h2>', '<h2>System comparison</h2>')
      .replace(
        'A comparison of documented approaches, not a performance ranking.',
        'Each entry describes the system’s documented approach.',
      )
      .replaceAll('class="article"', 'class="prose article"')
      .replace(/(<div class="details-layout">\s*)<article>/, '$1<article class="prose">');
    if (path.startsWith('/sqpe/newsletter/') && path !== '/sqpe/newsletter/')
      body = '<a class="back-link" href="/sqpe/newsletter/">← Newsletter archive</a>' + body;
  }
  return `<div class="article-head"><div class="meta"><a href="/">Surveys</a> / <a href="/sqpe/">${e(a.title)}</a></div>
    <h1>${title}</h1>${subjectNav(a, path)}</div>
    <p class="intro">${intro}</p><div class="sq">${body}</div>`;
}

function render(html, path, a) {
  const title = decode(extract(html, /<title>(.*?) — sqpe\.dev<\/title>/));
  const description = decode(extract(html, /<meta name="description" content="([^"]*)"/)).replace(
    'for sqpe.dev.',
    'for semantic query processing.',
  );
  const main = localLinks(
    extract(html, /<main id="main"><div class="wrap[^"]*">([^]*)<\/div><\/main>/),
  );
  const body =
    path === prefix
      ? survey(a, main)
      : path === a.catalog
        ? catalog(a, main)
        : path === a.people
          ? people(a, main)
          : resources(a, path, main);
  return page(path, title, body, description, metadata(html, path));
}

// Route the original overview and survey separately. Files linked by citations
// stay at their published paths, including the single PDF and BibTeX download.
export async function copySqpe(sourceDir, outputDir, subject) {
  const target = join(outputDir, 'sqpe');
  for (const name of await readdir(sourceDir, { recursive: true, withFileTypes: true })) {
    if (!name.isFile() || ['_headers', 'styles.css', 'survey.css'].includes(name.name)) continue;
    const source = join(name.parentPath, name.name);
    const original = source.slice(sourceDir.length + 1);
    const path =
      original === 'index.html'
        ? 'overview/index.html'
        : original === 'survey/index.html'
          ? 'index.html'
          : original;
    const file = join(target, path);
    await mkdir(dirname(file), { recursive: true });
    if (path.endsWith('.html')) {
      await writeFile(
        file,
        render(await readFile(source, 'utf8'), prefix + path.replace(/index\.html$/, ''), subject),
      );
    } else if (path.endsWith('.xml') || path === 'robots.txt') {
      const xml = rebase(await readFile(source, 'utf8'))
        .replaceAll(base + 'survey/</loc>', base + 'overview/</loc>')
        .replaceAll('sqpe.dev updates', 'SQPE updates')
        .replaceAll('<name>sqpe.dev</name>', '<name>Living Surveys</name>');
      await writeFile(file, xml);
    } else if (path === 'app.js') {
      const app = await readFile(source, 'utf8');
      await writeFile(
        file,
        app
          .replace(
            "const td = tr.insertCell();",
            "const td = tr.insertCell(); td.dataset.system = record.name;",
          )
          .replace("input.value = params.get('q') || ''", "input.value ||= params.get('q') || ''")
          .replace("search.value = params.get('q') || ''", "search.value ||= params.get('q') || ''")
          .replace("sort.value = 'core'", "sort.value = 'name'")
          .replace("sort.value !== 'core'", "sort.value !== 'name'")
          .replace(/(\bfetch\(["'])\/(?!\/)/g, '$1' + prefix),
      );
    } else if (['favicon.svg', 'social.svg'].includes(path)) {
      await copyFile('assets/mark.svg', file);
    } else await copyFile(source, file);
  }
}
