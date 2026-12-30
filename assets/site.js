const filters = document.querySelector('.filters');
const quick = document.querySelector('.quick input');
quick?.form.addEventListener('submit', (event) => {
  if (!quick.value && window.matchMedia('(max-width:740px)').matches) {
    event.preventDefault();
    quick.focus();
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && document.activeElement === quick) quick.blur();
  if (
    event.key !== '/' ||
    event.metaKey ||
    event.ctrlKey ||
    event.altKey ||
    event.target.matches('input,textarea,select')
  )
    return;
  event.preventDefault();
  const local = filters?.elements.q || document.querySelector('#people-search, #search');
  if (!local) quick?.form.querySelector('button').focus();
  (local || quick)?.focus();
});
const normalized = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
function matches(text, query, sqpe = false) {
  return sqpe
    ? text.includes(query.toLowerCase())
    : normalized(query)
        .split(/\s+/)
        .every((word) => normalized(text).includes(word));
}

function subjectIndex(areas) {
  const byName = areas.dataset.kind === 'people';
  const rows = [...areas.children];
  const old = new URLSearchParams(location.search);
  // Keep bookmarked subject filters and anchors from the original catalog usable.
  for (const row of rows) {
    const { area, path } = row.dataset;
    const hash = !byName && location.hash.startsWith('#' + area + '-') ? location.hash : '';
    if (hash || old.get('subject') === area) {
      old.delete('subject');
      location.replace(
        path +
          (old.size ? '?' + old : '') +
          (area === 'sqpe' ? hash.replace(/^#sqpe-/, '#') : hash),
      );
      return;
    }
  }
  const counter = document.querySelector('.counter');
  const indexes = new Map();
  let revision = 0;
  return async (params) => {
    const current = ++revision;
    const q = params.get('q') || '';
    counter.textContent = q ? 'Searching by subject…' : '';
    for (const row of rows) {
      const { path } = row.dataset;
      for (const link of row.querySelectorAll('[data-target]'))
        link.href = path + (q ? '?' + params : '');
      row.hidden = false;
      row.querySelector('.action span').textContent = byName ? 'Browse people' : 'Browse catalog';
    }
    if (!q) return;
    const counts = await Promise.all(
      rows.map(async (row) => {
        const { area, path } = row.dataset;
        try {
          if (!indexes.has(path))
            indexes.set(
              path,
              fetch(path + 'search.json').then((response) => {
                if (!response.ok) throw Error('Missing index');
                return response.json();
              }),
            );
          const entries = await indexes.get(path);
          const sqpe = area === 'sqpe';
          const term = sqpe && byName ? normalized(q) : q;
          return entries.filter((text) => matches(text, term, sqpe)).length;
        } catch {
          indexes.delete(path);
          return null;
        }
      }),
    );
    if (current !== revision) return;
    rows.forEach((row, i) => {
      const n = counts[i];
      row.hidden = n === 0;
      row.querySelector('.action span').textContent =
        n === null ? 'Search this subject' : n + ' ' + (n === 1 ? 'match' : 'matches');
    });
    const n = counts.filter(Boolean).length;
    counter.textContent = counts.includes(null)
      ? 'Some counts are unavailable. Open a subject to search it directly.'
      : n
        ? 'Matches in ' + n + ' ' + (n === 1 ? 'subject' : 'subjects')
        : 'No matches. Try a different search or clear the filters.';
  };
}

function subjectResults(list) {
  const rows = Array.from(list.children);
  return (params) => {
    const q = params.get('q') || '';
    const type = params.get('type');
    let count = 0;
    for (const row of rows) {
      row.hidden = !!(type && row.dataset.type !== type) || !matches(row.dataset.search, q);
      if (!row.hidden) count++;
    }
    document.querySelector('.counter').textContent = count
      ? count + ' ' + list.dataset.unit + (count === 1 ? '' : 's') + (params.size ? ' found' : '')
      : 'No matches. Try a different search or clear the filters.';
  };
}
if (filters) {
  const areas = document.querySelector('#areas');
  const render = areas ? subjectIndex(areas) : subjectResults(document.querySelector('#results'));
  function restore(initial = false) {
    const args = new URLSearchParams(location.search);
    // A reader can interact with the form before this deferred script loads.
    let edited = false;
    for (const el of filters.elements) {
      if (!el.name) continue;
      if (initial && el.value) edited = true;
      else el.value = args.get(el.name) || '';
    }
    apply(edited);
  }
  function apply(sync = true) {
    const params = new URLSearchParams();
    for (const [k, v] of new FormData(filters)) if (v.trim()) params.set(k, v.trim());
    if (sync) history.replaceState(null, '', location.pathname + (params.size ? '?' + params : ''));
    render?.(params);
  }
  filters.addEventListener('input', () => apply());
  filters.addEventListener('submit', (event) => {
    event.preventDefault();
    apply();
  });
  filters.addEventListener('reset', () =>
    setTimeout(() => {
      apply();
      filters.elements.q.focus();
    }, 0),
  );
  window.addEventListener('popstate', () => restore());
  restore(true);
}
const copy = document.querySelector('[data-copy]');
copy?.addEventListener('click', async () => {
  const block = document.getElementById('bib');
  try {
    await navigator.clipboard.writeText(block.textContent);
    copy.textContent = 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(block);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    copy.textContent = 'Selected for copying';
  }
  setTimeout(() => {
    copy.textContent = 'Copy BibTeX';
  }, 2300);
});
const toc = document.querySelectorAll('.contents li a');
if (toc.length) {
  const sections = Array.from(toc, (a) => document.querySelector(a.hash));
  let last;
  function track() {
    const pos = Math.max(
      0,
      sections.findLastIndex((s) => s.getBoundingClientRect().top < window.innerHeight * 0.32),
    );
    if (last !== pos) {
      toc[last]?.removeAttribute('aria-current');
      toc[pos].setAttribute('aria-current', 'location');
      last = pos;
    }
  }
  window.addEventListener('scroll', track, { passive: true });
  track();
}

// Subject resources are ordinary links, available even without scripting.
const more = document.querySelector('.subject-menu .more');
if (more) {
  const closeOutside = (ev) => {
    if (!more.contains(ev.target)) more.open = false;
  };
  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);
  more.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      more.open = false;
      more.querySelector('summary').focus();
    }
  });
}
