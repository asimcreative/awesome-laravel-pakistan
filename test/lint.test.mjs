import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkList, compareNames, linkProblems, movedRepo, normalizeUrl, parseList, slugify, summarize } from '../scripts/lint.mjs';

/** Builds a small README with the given list body. */
function readme(body, { badge = '' } = {}) {
  return [
    '# Awesome Test',
    '',
    badge,
    '',
    '## Contents',
    '',
    '- [Admin Panels](#admin-panels)',
    '- [Testing](#testing)',
    '',
    body,
    '',
    '## Contributing',
    '',
    '- not an entry, ignored',
    '',
  ].join('\n');
}

const VALID = [
  '## Admin Panels',
  '',
  '- [Backpack](https://github.com/Laravel-Backpack/CRUD) - CRUD admin panel.',
  '- [Filament](https://github.com/filamentphp/filament) - Admin panels and forms.',
  '',
  '## Testing',
  '',
  '- [Pest](https://github.com/pestphp/pest) - Testing framework.',
].join('\n');

test('a valid list has no problems', () => {
  assert.deepEqual(checkList(readme(VALID)), []);
});

test('parseList finds the table of contents, sections and items', () => {
  const { toc, sections } = parseList(readme(VALID));
  assert.equal(toc.length, 2);
  assert.deepEqual(sections.map((section) => section.title), ['Admin Panels', 'Testing']);
  assert.equal(sections[0].items[1].name, 'Filament');
  assert.equal(sections[0].items[1].url, 'https://github.com/filamentphp/filament');
});

test('reports entries that are out of alphabetical order', () => {
  const body = VALID.replace(
    '- [Backpack](https://github.com/Laravel-Backpack/CRUD) - CRUD admin panel.\n- [Filament](https://github.com/filamentphp/filament) - Admin panels and forms.',
    '- [Filament](https://github.com/filamentphp/filament) - Admin panels and forms.\n- [Backpack](https://github.com/Laravel-Backpack/CRUD) - CRUD admin panel.',
  );
  const problems = checkList(readme(body));
  assert.equal(problems.length, 1);
  assert.match(problems[0], /"Backpack" should come before "Filament"/);
});

test('ordering is case-insensitive and ignores a leading "The"', () => {
  assert.ok(compareNames('apple', 'Banana') < 0);
  assert.ok(compareNames('The Zoo', 'Alpha') > 0);
  assert.ok(compareNames('Laravel 2', 'Laravel 10') < 0);
});

test('reports duplicate links even with small URL differences', () => {
  const body = VALID.replace(
    '- [Pest](https://github.com/pestphp/pest) - Testing framework.',
    '- [Pest](https://github.com/pestphp/pest) - Testing framework.\n- [Pest PHP](https://www.github.com/PestPHP/pest/) - Same project again.',
  );
  const problems = checkList(readme(body));
  assert.equal(problems.length, 1);
  assert.match(problems[0], /duplicate link/);
});

test('reports duplicate names across sections', () => {
  const body = VALID.replace(
    '- [Pest](https://github.com/pestphp/pest) - Testing framework.',
    '- [Filament](https://filamentphp.com) - Listed twice.\n- [Pest](https://github.com/pestphp/pest) - Testing framework.',
  );
  const problems = checkList(readme(body));
  assert.equal(problems.length, 1);
  assert.match(problems[0], /duplicate entry "Filament"/);
});

test('reports badly formatted entries', () => {
  const cases = [
    ['- [Pest](https://github.com/pestphp/pest) - testing framework.', /start with a capital/],
    ['- [Pest](https://github.com/pestphp/pest) - Testing framework', /end with a period/],
    ['- [Pest](http://github.com/pestphp/pest) - Testing framework.', /https:\/\//],
    ['- [Pest](https://github.com/pestphp/pest): Testing framework.', /does not match/],
    ['- [Pest](https://github.com/pestphp/pest) - Testing  framework.', /double spaces/],
    ['- [Pest](https://github.com/pestphp/pest) - Pest is a testing framework.', /repeat the name/],
    ['* [Pest](https://github.com/pestphp/pest) - Testing framework.', /does not match/],
  ];
  for (const [line, expected] of cases) {
    const body = VALID.replace('- [Pest](https://github.com/pestphp/pest) - Testing framework.', line);
    const problems = checkList(readme(body));
    assert.equal(problems.length, 1, `${line} -> ${problems.join('; ')}`);
    assert.match(problems[0], expected);
  }
});

test('reports a description that is too long', () => {
  const long = `- [Pest](https://github.com/pestphp/pest) - ${'A'.repeat(170)}.`;
  const body = VALID.replace('- [Pest](https://github.com/pestphp/pest) - Testing framework.', long);
  assert.match(checkList(readme(body))[0], /longer than 160/);
});

test('reports sections missing from the table of contents and broken anchors', () => {
  const body = `${VALID}\n\n## Deployment\n\n- [Envoy](https://github.com/laravel/envoy) - Task runner.`;
  const markdown = readme(body).replace('- [Testing](#testing)', '- [Testing](#testing)\n- [Search](#search)');
  const problems = checkList(markdown);
  assert.ok(problems.some((problem) => /#search does not match any heading/.test(problem)));
  assert.ok(problems.some((problem) => /"Deployment" is missing from the table of contents/.test(problem)));
});

test('reports a table of contents in the wrong order', () => {
  const markdown = readme(VALID).replace(
    '- [Admin Panels](#admin-panels)\n- [Testing](#testing)',
    '- [Testing](#testing)\n- [Admin Panels](#admin-panels)',
  );
  assert.ok(checkList(markdown).some((problem) => /order does not match/.test(problem)));
});

test('sub-sections must be indented in the table of contents', () => {
  const body = `${VALID}\n\n### Browser Testing\n\n- [Dusk](https://github.com/laravel/dusk) - Browser tests.`;
  const flat = readme(body).replace('- [Testing](#testing)', '- [Testing](#testing)\n- [Browser Testing](#browser-testing)');
  assert.ok(checkList(flat).some((problem) => /should be indented 1 level/.test(problem)));
  const nested = readme(body).replace('- [Testing](#testing)', '- [Testing](#testing)\n  - [Browser Testing](#browser-testing)');
  assert.deepEqual(checkList(nested), []);
});

test('reports empty sections but allows a parent with sub-sections', () => {
  const parentOnly = readme(VALID.replace('## Testing\n\n', '## Testing\n\n### Unit\n\n')).replace(
    '- [Testing](#testing)',
    '- [Testing](#testing)\n  - [Unit](#unit)',
  );
  assert.deepEqual(checkList(parentOnly), []);
  const empty = readme(`${VALID}\n\n## Search\n`).replace('- [Testing](#testing)', '- [Testing](#testing)\n- [Search](#search)');
  assert.ok(checkList(empty).some((problem) => /"Search" has no entries/.test(problem)));
});

test("keeps the maintainer's own projects in their labelled section", () => {
  const own = '- [Own Package](https://github.com/asimcreative/own-package) - New package by the maintainer.';
  const misplaced = readme(VALID.replace('## Testing\n\n', `## Testing\n\n${own}\n`));
  assert.ok(checkList(misplaced).some((problem) => /belongs in "By the Maintainer", not "Testing"/.test(problem)));

  const toc = (markdown) => markdown.replace('- [Testing](#testing)', '- [Testing](#testing)\n- [By the Maintainer](#by-the-maintainer)');
  const labelled = toc(readme(`${VALID}\n\n## By the Maintainer\n\nNew projects, no production claims.\n\n${own}`));
  assert.deepEqual(checkList(labelled), []);

  const stranger = toc(readme(`${VALID}\n\n## By the Maintainer\n\n- [Other](https://github.com/example/other) - Someone else's package.`));
  assert.ok(checkList(stranger).some((problem) => /not a project by the maintainer/.test(problem)));
});

test("treats the maintainer's www GitHub links and own sites as own projects", () => {
  const urls = [
    'https://www.github.com/asimcreative/own-package',
    'https://asimcreative.github.io/own-demo/',
    'https://www.asimsaleem.dev',
  ];
  for (const url of urls) {
    const markdown = readme(VALID.replace('## Testing\n\n', `## Testing\n\n- [Own Project](${url}) - New project.\n`));
    const problems = checkList(markdown);
    assert.equal(problems.length, 1, `${url} -> ${problems.join('; ')}`);
    assert.match(problems[0], /belongs in "By the Maintainer"/);
  }
  // A look-alike address belongs to someone else.
  const other = readme(VALID.replace('## Testing\n\n', '## Testing\n\n- [Other](https://asimsaleem.dev.example.com) - Not ours.\n'));
  assert.deepEqual(checkList(other), []);
});

test('checks the links badge count', () => {
  const ok = readme(VALID, { badge: '![Links](https://img.shields.io/badge/links-3-blue.svg)' });
  assert.deepEqual(checkList(ok), []);
  const wrong = readme(VALID, { badge: '![Links](https://img.shields.io/badge/links-5-blue.svg)' });
  assert.match(checkList(wrong)[0], /badge says 5 but the list has 3/);
});

test('ignores bullets inside fenced code blocks', () => {
  const body = VALID.replace('## Testing\n', '## Testing\n\n```md\n- [Bad](http://x) - bad\n```\n');
  assert.deepEqual(checkList(readme(body)), []);
});

test('helpers: slugify, normalizeUrl and summarize', () => {
  assert.equal(slugify('Payments & Billing'), 'payments--billing');
  assert.equal(slugify('Learning (Urdu)'), 'learning-urdu');
  assert.equal(normalizeUrl('https://www.Example.com/Path/'), 'example.com/path');
  assert.deepEqual(summarize(readme(VALID)), { sections: 2, total: 3 });
});

test('movedRepo reports renamed or transferred GitHub repositories only', () => {
  const old = 'https://github.com/barryvdh/laravel-debugbar';
  assert.equal(movedRepo(old, 'https://github.com/fruitcake/laravel-debugbar'), 'https://github.com/fruitcake/laravel-debugbar');
  assert.equal(movedRepo('https://github.com/old/repo/discussions', 'https://github.com/new/repo/discussions'), 'https://github.com/new/repo');
  assert.equal(movedRepo(old, old), null);
  assert.equal(movedRepo(old, 'https://github.com/Barryvdh/Laravel-Debugbar'), null);
  assert.equal(movedRepo('https://laracon.us', 'https://laravel.com/laracon'), null);
  assert.equal(movedRepo(old, undefined), null);
});

test('reports link shorteners and tracking or affiliate parameters', () => {
  const cases = [
    ['https://bit.ly/3abc', /link shortener bit\.ly/],
    ['https://www.tinyurl.com/abc', /link shortener tinyurl\.com/],
    ['https://pestphp.com/?utm_source=list&utm_medium=web', /parameters \(utm_source, utm_medium\)/],
    ['https://pestphp.com/?ref=someone', /parameters \(ref\)/],
  ];
  for (const [url, expected] of cases) {
    const problems = checkList(readme(VALID.replace('https://github.com/pestphp/pest', url)));
    assert.equal(problems.length, 1, `${url} -> ${problems.join('; ')}`);
    assert.match(problems[0], expected);
  }
  // Query strings that select the page itself are fine.
  assert.deepEqual(linkProblems('https://marketplace.visualstudio.com/items?itemName=laravel.vscode-laravel'), []);
  assert.deepEqual(linkProblems('https://github.com/laravel/framework'), []);
  assert.deepEqual(linkProblems('https://'), ['is not a valid URL']);
});

test('the real README passes', async () => {
  const { readFile } = await import('node:fs/promises');
  const markdown = await readFile(new URL('../README.md', import.meta.url), 'utf8').catch(() => null);
  if (markdown === null) return;
  assert.deepEqual(checkList(markdown), []);
});
