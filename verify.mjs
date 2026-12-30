import { readdirSync, readFileSync } from 'node:fs';
import { setTimeout as pause } from 'node:timers/promises';
import assert from 'node:assert/strict';
import { home, subjects } from './collection.mjs';

import { Resolver } from 'node:dns/promises';
import { get } from 'node:https';

// A newly bound custom domain may still be absent from a local resolver's cache.
// The optional DNS lookup changes only the address. HTTPS verifies the original hostname.
const resolver = new Resolver();
let address;
if (process.env.VERIFY_DNS) {
  resolver.setServers([process.env.VERIFY_DNS]);
  [address] = await resolver.resolve4(new URL(home).hostname);
  console.log('Verifying HTTPS via ' + address + ' from ' + process.env.VERIFY_DNS);
}
function request(route) {
  return new Promise((resolve, reject) => {
    const options = {
      signal: AbortSignal.timeout(15000),
      headers: { 'Cache-Control': 'no-cache' },
      family: 4,
    };
    if (address) options.lookup = (_host, _options, callback) => callback(null, address, 4);
    get(home + route, options, (res) => {
      const chunks = [];
      res.on('data', (d) => chunks.push(d));
      res.on('error', reject);
      res.on('end', () =>
        resolve({ status: res.statusCode, bytes: Buffer.concat(chunks), headers: res.headers }),
      );
    }).on('error', reject);
  });
}
const files = readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile() && !f.name.startsWith('_'))
  .map((f) => f.parentPath + '/' + f.name);
assert(
  files.includes('dist/index.html') &&
    files.includes('dist/404.html') &&
    files.includes('dist/catalogs/index.html') &&
    files.includes('dist/people/index.html'),
);
for (const s of subjects)
  for (const section of ['', 'catalog/', 'people/'])
    assert(files.includes('dist/' + s.slug + '/' + section + 'index.html'));

const jobs = files.map((file) => async () => {
  const route = file
    .slice(4)
    .replace(/index\.html$/, '')
    .replace(/404\.html$/, '__verify_missing__/');
  const resp = await request(route);
  const bytes = resp.bytes;
  assert.equal(resp.status, file.endsWith('/404.html') ? 404 : 200, route + ' HTTP ' + resp.status);
  assert(bytes.equals(readFileSync(file)), route + ' does not match the build');
});
for (const s of subjects) {
  jobs.push(async () => {
    const r = await request('/' + s.slug);
    assert([301, 302, 307, 308].includes(r.status));
    assert.equal(new URL(r.headers.location, home).href, home + '/' + s.slug + '/');
  });
}
jobs.push(async () => {
  const r = await request('/catalog/?q=survey');
  assert([301, 302, 307, 308].includes(r.status));
  assert.equal(new URL(r.headers.location, home).href, home + '/catalogs/?q=survey');
});
for (const path of ['/sqpe/survey', '/sqpe/survey/'])
  jobs.push(async () => {
    const r = await request(path);
    assert.equal(r.status, 301);
    assert.equal(new URL(r.headers.location, home).href, home + '/sqpe/');
  });
const failed = [];
let retries = 0;
async function worker() {
  while (jobs.length) {
    const job = jobs.shift();
    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        await job();
        break;
      } catch (err) {
        if (err.code === 'ENOTFOUND') throw err;
        if (attempt === 0) console.warn(err.message);
        if (attempt === 4) failed.push([err.message, err.cause?.message]);
        else {
          retries++;
          await pause(1000 * 2 ** attempt);
        }
      }
    }
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
if (failed.length) {
  console.error(failed);
  process.exitCode = 1;
} else
  console.log(
    'Verified ' +
      files.length +
      ' assets including missing-page responses and ' +
      (subjects.length + 3) +
      ' redirects on ' +
      home +
      ' (' +
      retries +
      ' retries).',
  );
