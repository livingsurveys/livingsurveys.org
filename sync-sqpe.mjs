import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import assert from 'node:assert/strict';
import { read, hash } from './collection.mjs';

// Import only published data from a separately maintained SQPE checkout.
// Never execute the source checkout's code or copy its working tree.
const source = process.argv[2];
assert(source, 'Specify a checkout of the published SQPE site');
const git = (...args) =>
  execFileSync('git', ['-C', resolve(source), ...args], { maxBuffer: 16_000_000 });
const commit = git('rev-parse', 'HEAD').toString().trim();
const lock = read('sqpe-lock.json');
const state = read('sqpe/data/maintenance-state.json');
const file = (path) => git('show', commit + ':' + path);
const data = (name) => JSON.parse(file('data/' + name + '.json'));
const next = data('maintenance-state');
const pin = data('catalog.lock');
assert(!next.pendingPublication, 'The standalone website has an unverified release');
assert(next.lastVerifiedAt >= state.lastVerifiedAt, 'Refusing to import older records');
assert.equal(
  git('rev-parse', commit + '^')
    .toString()
    .trim(),
  next.lastVerifiedCommit,
  'Expected a verified publication commit',
);
assert.match(pin.commit, /^[a-f0-9]{40}$/);
for (const name of ['article.json', 'publication.json', 'sources.json', 'survey.pdf']) {
  const path = 'survey/' + name;
  assert(readFileSync('sqpe/' + path).equals(file(path)), 'Editorial hold applies to ' + path);
}
if (commit === lock.sourceCommit) {
  console.log('SQPE already matches the imported revision.');
  process.exit(0);
}
assert.equal(
  execFileSync('git', ['status', '--porcelain', '--', 'sqpe', 'sqpe-lock.json'], {
    encoding: 'utf8',
  }).trim(),
  '',
  'Commit or preserve local SQPE changes before importing',
);
const get = async (path) => {
  const res = await fetch('https://sqpe.dev/' + path, {
    redirect: 'error',
    signal: AbortSignal.timeout(25000),
  });
  assert.equal(res.status, 200, 'Cannot verify ' + path);
  return Buffer.from(await res.arrayBuffer());
};
const changes = new Map();
for (const [path, remote] of [
  ['catalog/data/records.json', 'catalog.json'],
  ['catalog/data/reference-inventory.json', 'reference-inventory.json'],
]) {
  const bytes = file('data/' + remote);
  assert.equal(hash(bytes), pin.files[remote], remote);
  assert(bytes.equals(await get(remote)), remote + ' differs from the public site');
  if (remote === 'catalog.json') {
    const ids = new Set(JSON.parse(bytes).map((r) => r.id));
    for (const { id } of read('sqpe/' + path))
      assert(ids.has(id), 'Reconcile missing catalog record before import: ' + id);
  }
  changes.set('sqpe/' + path, bytes);
}
const newsletter = data('newsletter');
assert(
  isDeepStrictEqual(newsletter, JSON.parse(await get('newsletter.json'))),
  'Newsletter differs from the public site',
);
for (const issue of read('sqpe/data/newsletter.json').issues) {
  assert(
    newsletter.issues.some((i) => isDeepStrictEqual(i, issue)),
    'Missing or changed issue ' + issue.id,
  );
}
const people = data('people');
assert(
  isDeepStrictEqual(people, JSON.parse(await get('people/data.json'))),
  'Author index differs from the public site',
);
assert.equal(people.catalogCommit, pin.commit);
people.catalogCommit = read('sqpe/data/catalog.lock.json').commit;
changes.set(
  'sqpe/data/people.json',
  file('data/people.json').toString().replace(pin.commit, people.catalogCommit),
);
for (const path of [
  'data/maintenance-state.json',
  'data/newsletter.json',
  'data/newsletter-state.json',
  'references/state-of-the-art.md',
])
  changes.set('sqpe/' + path, file(path));
changes.set(
  'sqpe-lock.json',
  JSON.stringify({ ...lock, sourceCommit: commit, sourceCatalog: pin.commit }, null, 2) + '\n',
);
for (const [path, bytes] of changes) writeFileSync(path, bytes);
console.log(
  'Prepared SQPE data for review. Inspect the diff, commit any catalog changes separately and refresh its snapshot before release.',
);
