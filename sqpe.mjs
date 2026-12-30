import { cp, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const prefix = '/sqpe/';
const base = 'https://livingsurveys.org' + prefix;
const collectionLink = `<div class="collection"><div class="wrap">
          <a href="/"><span aria-hidden="true">←</span> Living Surveys</a>
          <a href="/catalogs/">Catalogs</a>
          <a href="/people/">People</a>
        </div></div>`;
const collectionStyles = `
.collection { border-bottom: 1px solid #d9dde2; }
.collection .wrap { display: flex; gap: 16px; align-items: center; }
.collection a:first-child { margin-right: auto; }
.collection a { display: inline-block; padding: 7px 0; font-size: 13px; }
.collection a:hover, .collection a:focus-visible { text-decoration: underline; }
@media print { .collection { display: none; } }
`;

function rebase(text) {
  return text.replaceAll('https://sqpe.dev/', base);
}

function page(html) {
  // Only rebase absolute URLs in metadata and link attributes. In particular,
  // the displayed and copyable BibTeX within the article retain the original URL.
  return (
    html
      .replace(/<head>[^]*?<\/head>/, rebase)
      .replace(/(\s(?:href|src|action)=["'])(?:https:\/\/sqpe\.dev)?\/(?!\/)/g, '$1' + prefix)
      // The visible citation retains the editors. Omit the masthead byline
      // only on the collection's copy, leaving the source edition untouched.
      .replace(/(<div class="survey-credit">\s*)<p>Editor &nbsp;[^\n]+?<\/p>/, '$1')
      .replace(
        /The bibliography includes papers coauthored by Oktie Hassanzadeh, including SemViews and\s+Same Query, Different Answer\./,
        'The <a href="/sqpe/survey/#citation">SQPE survey editor</a> coauthored SemViews and Same Query, Different Answer.',
      )
      .replace('<header>', collectionLink + '\n        <header>')
  );
}

/** Mount the standalone build without modifying its sources or catalog snapshots. */
export async function copySqpe(sourceDir, outputDir) {
  const target = join(outputDir, 'sqpe');
  await cp(sourceDir, target, {
    recursive: true,
    // Cloudflare reads the collection's response policy at the domain root.
    filter: (path) => path !== join(sourceDir, '_headers'),
  });
  for (const name of await readdir(target, { recursive: true })) {
    const file = join(target, name);
    let transform;
    if (name.endsWith('.html')) transform = page;
    else if (name.endsWith('.xml') || name === 'robots.txt') transform = rebase;
    else if (name === 'styles.css') transform = (css) => css + collectionStyles;
    else if (name === 'app.js')
      transform = (js) => js.replace(/(\bfetch\(["'])\/(?!\/)/g, '$1' + prefix);
    else continue;
    await writeFile(file, transform(await readFile(file, 'utf8')));
  }
}
