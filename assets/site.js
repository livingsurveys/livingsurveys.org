const filters = document.querySelector('.filters');
const quick = document.querySelector('.quick input');
quick.form.addEventListener('submit', (event) => {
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
  if (!filters) quick.form.querySelector('button').focus();
  (filters?.elements.q || quick).focus();
});
if (filters) {
  const list = document.getElementById('results');
  const rows = Array.from(list.children);
  const normalized = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const content = rows.map((row) => normalized(row.textContent));
  function restore() {
    const args = new URLSearchParams(location.search);
    for (const el of filters.elements) if (el.name) el.value = args.get(el.name) || '';
    apply(false);
  }
  function apply(sync = true) {
    const params = new URLSearchParams();
    for (const [k, v] of new FormData(filters)) if (v.trim()) params.set(k, v.trim());
    const words = normalized(params.get('q') || '').split(/\s+/);
    const sub = params.get('subject');
    const type = params.get('type');
    const match = (el) => !sub || el.dataset.subject.split(' ').includes(sub);
    let count = 0;
    rows.forEach((row, i) => {
      const works = row.querySelectorAll('li');
      const matches = words.every((w) => content[i].includes(w));
      row.hidden = !match(row) || !!(type && row.dataset.type !== type) || !matches;
      if (row.hidden) return;
      if (works.length) {
        let n = 0;
        for (const work of works) {
          work.hidden = !match(work);
          if (!work.hidden) n++;
        }
        row.querySelector('span').textContent = n;
        if (
          sub &&
          words.some(
            (w) =>
              !normalized(
                row.querySelector('summary').textContent +
                  ' ' +
                  Array.from(works)
                    .filter((work) => !work.hidden)
                    .map((work) => work.textContent)
                    .join(' '),
              ).includes(w),
          )
        ) {
          row.hidden = true;
          return;
        }
      }
      count++;
    });
    document.querySelector('.counter').textContent = count
      ? count + ' ' + list.dataset.unit + (count === 1 ? '' : 's') + (params.size ? ' found' : '')
      : 'No matches. Try a different search or clear the filters.';
    if (sync) history.replaceState(null, '', location.pathname + (params.size ? '?' + params : ''));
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
  window.addEventListener('popstate', restore);
  restore();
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
