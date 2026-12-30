// Three small figures identify the subjects by their respective operations.
const grid = (x, y, w, h, n, m, shade = []) => {
  let cells = '';
  for (let i = 0; i < n * m; i++) {
    const tone = shade[i % shade.length];
    cells += `<rect x="${x + (i % n) * w}" y="${y + Math.floor(i / n) * h}" width="${w}" height="${h}" fill="${tone || '#fcfbf8'}"/>`;
  }
  return cells;
};
const palette = ['#f8f8f4', '#e0e7e6', '#b3c3c5', '#819ca2', '#48646a', '#233b41'];
const p = (i) => palette[i];
const plan = `<g stroke-width="1.5">
  <path d="M72 29v11L33 61v17m39-38 39 21v17"/>
  <circle cx="72" cy="23" r="15" fill="${p(1)}"/>
  <path d="M65 17v12l14-12v12z" stroke-width="1.65"/>
  <circle cx="33" cy="60" r="12" fill="${p(0)}"/>
  <circle cx="111" cy="60" r="12" fill="${p(0)}"/>
  <path d="M26 56h14l-5.5 6v4l-3 1v-5zM104 56h14l-5.5 6v4l-3 1v-5z"/>
  <path d="M33 72v13m78-13v13"/>
  </g>
  ${grid(8, 85, 12.5, 7, 4, 4, [2, 2, 2, 2, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0].map(p))}
  ${grid(86, 85, 12.5, 7, 4, 4, [2, 2, 2, 2, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0].map(p))}`;
const sql = `<g stroke-width="1.4"><rect x="10" y="11" width="124" height="34" rx="2"/>
  <text x="72" y="33" text-anchor="middle" font-size="15" font-family="monospace" fill="currentColor" stroke="none">SELECT ...</text>
  <path d="M72 45v11H30v15m42-15h42v15M25 66l5 5 5-5m74 0 5 5 5-5"/>
  <path d="M64 91h16m-16 6h16" stroke-width="2"/>
  </g>
  ${grid(6, 78, 16, 8, 3, 4, [2, 2, 2, 0, 0, 0, 1, 1, 1, 0, 0, 0].map(p))}
  ${grid(90, 78, 16, 8, 3, 4, [2, 2, 2, 0, 0, 0, 1, 1, 1, 0, 0, 0].map(p))}
  <g stroke-width="1.55"><path d="M10 90h8m10 0h4m8 0h9M10 98h6m10 0h9m8 0h6M10 106h9m9 0h7m6 0h8" id="row"/><use href="#row" x="84"/></g>`;
const matrix = `${grid(5, 21, 13, 11, 4, 7, [2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 3, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0].map(p))}
  <path d="M58 59.5h20m-6-5 6 5-6 5" stroke-width="1.5"/>
  <path d="M57 54 86 21M57 65l29 33" stroke-dasharray="2 3"/>
  ${grid(87, 21, 10, 11, 5, 7, [1, 2, 5, 0, 2, 4, 0, 1, 1, 3, 1, 4, 3, 2, 5, 5, 3, 0, 2, 4, 0, 2, 4, 5, 3, 3, 0, 0, 4, 2, 2, 5, 0, 4, 0].map(p))}
  <path d="M86 16h52m-52 87h52" stroke-width="1.5"/>`;
const icons = {
  sqpe: ['Two relations feed filters and a join', plan],
  'text2sql-eval': ['Comparing the results of two SQL executions', sql],
  'tabular-representation-learning': ['Encoding a table row as a vector', matrix],
};
export function diagram(slug) {
  const [label, paths] = icons[slug];
  return `<svg class="diagram" viewBox="0 0 144 122" role="img" aria-label="${label}" fill="none" stroke="currentColor" stroke-width=".9" stroke-linejoin="round" stroke-linecap="round">${paths}</svg>`;
}
