#!/usr/bin/env node
// Checks that every link in the list still responds. Needs internet access,
// so it is not part of `npm test`. Run it with `npm run links`.
//
// - 2xx and 3xx (after redirects) pass.
// - 401, 403 and 429 are reported as warnings: many big sites block scripts.
// - Anything else (404, 410, 5xx, DNS errors, timeouts) fails.

import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { parseList } from './lint.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const target = process.argv[2] ?? join(root, 'README.md');
const CONCURRENCY = 8;
const TIMEOUT_MS = 20000;
const HEADERS = {
  'user-agent': 'Mozilla/5.0 (compatible; awesome-list-link-checker/1.0)',
  accept: 'text/html,application/xhtml+xml,*/*;q=0.8',
};

const markdown = await readFile(target, 'utf8');
const entries = parseList(markdown).sections.flatMap((section) => section.items);

async function probe(url) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const response = await fetch(url, { method, redirect: 'follow', headers: HEADERS, signal: AbortSignal.timeout(TIMEOUT_MS) });
      if (method === 'GET') await response.body?.cancel();
      // Some servers reject HEAD; retry those with GET.
      if (method === 'HEAD' && (response.status === 405 || response.status === 404 || response.status >= 500)) continue;
      return { status: response.status };
    } catch (error) {
      if (method === 'GET') return { status: 0, error: error.name === 'TimeoutError' ? 'timeout' : error.cause?.code ?? error.message };
    }
  }
  return { status: 0, error: 'no response' };
}

const results = [];
let next = 0;
async function worker() {
  while (next < entries.length) {
    const entry = entries[next];
    next += 1;
    results.push({ entry, ...(await probe(entry.url)) });
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));

const warnings = results.filter(({ status }) => [401, 403, 429].includes(status));
const failures = results.filter(({ status }) => status === 0 || (status >= 400 && ![401, 403, 429].includes(status)));

for (const { entry, status } of warnings) console.warn(`warn  ${status} line ${entry.line} ${entry.name}: ${entry.url}`);
for (const { entry, status, error } of failures) console.error(`FAIL  ${status || error} line ${entry.line} ${entry.name}: ${entry.url}`);

console.log(`${results.length} links checked: ${results.length - warnings.length - failures.length} ok, ${warnings.length} blocked scripts, ${failures.length} failed.`);
if (failures.length > 0) process.exit(1);
