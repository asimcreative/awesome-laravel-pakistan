#!/usr/bin/env node
// Lints the awesome list in README.md: entry format, alphabetical order per
// section, duplicates, table of contents and the links badge.
//
// Usage: node scripts/check.mjs [file]   (defaults to README.md)

import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { checkList, summarize } from './lint.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const target = process.argv[2] ?? join(root, 'README.md');
const markdown = await readFile(target, 'utf8');
const problems = checkList(markdown);

if (problems.length > 0) {
  console.error(`Found ${problems.length} problem(s):`);
  for (const problem of problems) console.error(`  - ${problem}`);
  process.exit(1);
}

const { sections, total } = summarize(markdown);
console.log(`List OK: ${total} entries in ${sections} sections, sorted, no duplicates.`);
