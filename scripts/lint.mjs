// Rules for the awesome list in README.md. Pure functions, no dependencies,
// so they can be unit tested with node:test and reused by scripts/check.mjs.
//
// The list lives between the "## Contents" heading and the "## Contributing"
// heading. Every heading in that region is a section, and every bullet in a
// section must look like this:
//
//   - [Name](https://example.com) - Short description that ends with a period.

const ITEM = /^- \[(?<name>[^\]]+)\]\((?<url>[^)\s]+)\) - (?<desc>.+)$/;
const HEADING = /^(?<hashes>#{2,4})\s+(?<text>.+?)\s*$/;
const TOC_ENTRY = /^(?<indent>\s*)- \[(?<text>[^\]]+)\]\(#(?<anchor>[^)]+)\)\s*$/;
const COUNT_BADGE = /img\.shields\.io\/badge\/links-(\d+)-/;

// The maintainer's own projects are new, so they do not meet the inclusion rule
// for the main sections. They may only appear in this clearly labelled section.
export const MAINTAINER_SECTION = 'By the Maintainer';
const MAINTAINER_URL = /^https:\/\/(?:(?:www\.)?github\.com\/asimcreative|asimcreative\.github\.io|(?:www\.)?asimsaleem\.dev)(?:[/?#]|$)/i;

/** GitHub-style heading slug. */
export function slugify(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '')
    .replace(/ /g, '-');
}

/** Normalises a URL so that trivial variations count as duplicates. */
export function normalizeUrl(url) {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    const path = parsed.pathname.replace(/\/+$/, '').toLowerCase();
    return `${host}${path}${parsed.search}`;
  } catch {
    return url.trim().toLowerCase();
  }
}

/**
 * GitHub redirects a renamed or transferred repository to its new address, so
 * the old link keeps working until someone else takes the old name. Returns
 * the new address when `finalUrl` is a different repository than `url`, or null.
 */
export function movedRepo(url, finalUrl) {
  const repo = (value) => value.match(/^https:\/\/github\.com\/([^/?#]+\/[^/?#]+)/i)?.[1];
  const [from, to] = [repo(url), repo(finalUrl ?? '')];
  return from && to && from.toLowerCase() !== to.toLowerCase() ? `https://github.com/${to}` : null;
}

const TRACKING_PARAM = /^(utm_\w+|ref|referrer|aff|affiliate|affid|fbclid|gclid|msclkid|igshid|mc_cid|mc_eid)$/i;
const SHORTENERS = new Set(['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'ow.ly', 'is.gd', 'buff.ly', 'cutt.ly', 'rb.gy', 'rebrand.ly', 'shorturl.at', 'tiny.cc', 't.ly']);

/** Problems with a link that hides its target or tracks the reader. */
export function linkProblems(url) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return ['is not a valid URL'];
  }
  const problems = [];
  const host = parsed.hostname.replace(/^www\./, '');
  if (SHORTENERS.has(host)) problems.push(`uses the link shortener ${host}; link to the real page`);
  const tracking = [...new Set(parsed.searchParams.keys())].filter((name) => TRACKING_PARAM.test(name));
  if (tracking.length > 0) problems.push(`has tracking or affiliate parameters (${tracking.join(', ')}); remove them`);
  return problems;
}

/** Sort key for an entry name: case-insensitive, ignores a leading "The ". */
export function sortKey(name) {
  return name.replace(/^the\s+/i, '').toLowerCase();
}

export function compareNames(a, b) {
  return sortKey(a).localeCompare(sortKey(b), 'en', { sensitivity: 'base', numeric: true });
}

/** Strips fenced code blocks so their content is never linted. */
function proseLines(markdown) {
  let inFence = false;
  return markdown.split('\n').map((line) => {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      return '';
    }
    return inFence ? '' : line;
  });
}

/**
 * Parses README.md into the table of contents and the list sections.
 * Line numbers are 1-based.
 */
export function parseList(markdown) {
  const lines = proseLines(markdown.replace(/\r\n/g, '\n'));
  const toc = [];
  const sections = [];
  const headings = [];
  let region = 'intro';
  let current = null;

  lines.forEach((line, index) => {
    const lineNo = index + 1;
    const heading = line.match(HEADING);
    if (heading) {
      const { hashes, text } = heading.groups;
      headings.push({ level: hashes.length, text, slug: slugify(text), line: lineNo });
      if (hashes.length === 2 && text === 'Contents') {
        region = 'toc';
        return;
      }
      if (hashes.length === 2 && text === 'Contributing') {
        region = 'outro';
        current = null;
        return;
      }
      if (region === 'toc' || region === 'list') {
        region = 'list';
        current = { title: text, level: hashes.length, slug: slugify(text), line: lineNo, items: [], stray: [] };
        sections.push(current);
      }
      return;
    }

    if (region === 'toc') {
      const entry = line.match(TOC_ENTRY);
      if (entry) {
        toc.push({ text: entry.groups.text, anchor: entry.groups.anchor, depth: entry.groups.indent.length / 2, line: lineNo });
      }
      return;
    }

    if (region === 'list' && current && /^\s*[-*+]\s/.test(line)) {
      const item = line.match(ITEM);
      if (item) {
        current.items.push({ ...item.groups, raw: line, line: lineNo });
      } else {
        current.stray.push({ raw: line, line: lineNo });
      }
    }
  });

  return { toc, sections, headings, lines };
}

/** Returns a list of human-readable problems. An empty array means the list is valid. */
export function checkList(markdown) {
  const problems = [];
  const report = (line, message) => problems.push(line ? `line ${line}: ${message}` : message);
  const { toc, sections, headings, lines } = parseList(markdown);

  if (sections.length === 0) {
    report(0, 'no list sections found between "## Contents" and "## Contributing"');
    return problems;
  }

  // Item format
  for (const section of sections) {
    for (const stray of section.stray) {
      report(stray.line, `entry does not match "- [Name](https://url) - Description." in "${section.title}": ${stray.raw.trim()}`);
    }
    for (const item of section.items) {
      if (!item.url.startsWith('https://')) report(item.line, `"${item.name}" must use an https:// URL`);
      for (const problem of linkProblems(item.url)) report(item.line, `"${item.name}" ${problem}`);
      if (item.name !== item.name.trim()) report(item.line, `"${item.name}" has spaces around the name`);
      if (!/^[A-Z0-9]/.test(item.desc)) report(item.line, `"${item.name}" description must start with a capital letter or digit`);
      if (!/\.$/.test(item.desc)) report(item.line, `"${item.name}" description must end with a period`);
      if (/\s$/.test(item.raw)) report(item.line, `"${item.name}" has trailing whitespace`);
      if (/ {2,}/.test(item.desc)) report(item.line, `"${item.name}" description has double spaces`);
      if (item.desc.length > 160) report(item.line, `"${item.name}" description is longer than 160 characters`);
      if (sortKey(item.desc).startsWith(sortKey(item.name) + ' ')) {
        report(item.line, `"${item.name}" description should not repeat the name`);
      }
    }
  }

  // Alphabetical order inside every section
  for (const section of sections) {
    for (let i = 1; i < section.items.length; i += 1) {
      const previous = section.items[i - 1];
      const item = section.items[i];
      if (compareNames(previous.name, item.name) > 0) {
        report(item.line, `"${item.name}" should come before "${previous.name}" in "${section.title}" (alphabetical order)`);
      }
    }
  }

  // Empty sections: a section needs entries, or sub-sections that have entries
  sections.forEach((section, index) => {
    if (section.items.length > 0 || section.stray.length > 0) return;
    const next = sections[index + 1];
    if (!next || next.level <= section.level) report(section.line, `section "${section.title}" has no entries`);
  });

  // The maintainer's own projects stay in their own section, and only there
  for (const section of sections) {
    const isMaintainerSection = section.title === MAINTAINER_SECTION;
    for (const item of section.items) {
      const ownProject = MAINTAINER_URL.test(item.url);
      if (ownProject && !isMaintainerSection) {
        report(item.line, `"${item.name}" is a project by the maintainer and belongs in "${MAINTAINER_SECTION}", not "${section.title}"`);
      }
      if (!ownProject && isMaintainerSection) {
        report(item.line, `"${item.name}" is not a project by the maintainer, so it does not belong in "${MAINTAINER_SECTION}"`);
      }
    }
  }

  // Duplicates across the whole list
  const seenUrls = new Map();
  const seenNames = new Map();
  for (const section of sections) {
    for (const item of section.items) {
      const url = normalizeUrl(item.url);
      if (seenUrls.has(url)) {
        report(item.line, `duplicate link ${item.url} (first used on line ${seenUrls.get(url)})`);
      } else {
        seenUrls.set(url, item.line);
      }
      const name = sortKey(item.name);
      if (seenNames.has(name)) {
        report(item.line, `duplicate entry "${item.name}" (first used on line ${seenNames.get(name)})`);
      } else {
        seenNames.set(name, item.line);
      }
    }
  }

  // Duplicate section titles would create ambiguous anchors
  const seenSlugs = new Set();
  for (const section of sections) {
    if (seenSlugs.has(section.slug)) report(section.line, `duplicate section heading "${section.title}"`);
    seenSlugs.add(section.slug);
  }

  // Table of contents: every section is listed, in order, and every anchor resolves
  const headingSlugs = new Set(headings.map((heading) => heading.slug));
  for (const entry of toc) {
    if (!headingSlugs.has(entry.anchor)) report(entry.line, `table of contents link #${entry.anchor} does not match any heading`);
  }
  const tocAnchors = toc.map((entry) => entry.anchor);
  const sectionSlugs = sections.map((section) => section.slug);
  for (const section of sections) {
    if (!tocAnchors.includes(section.slug)) report(section.line, `section "${section.title}" is missing from the table of contents`);
  }
  const listedInOrder = tocAnchors.filter((anchor) => sectionSlugs.includes(anchor));
  const expectedOrder = sectionSlugs.filter((slug) => listedInOrder.includes(slug));
  if (listedInOrder.join('|') !== expectedOrder.join('|')) {
    report(0, 'table of contents order does not match the order of the sections');
  }
  for (const entry of toc) {
    const section = sections.find((candidate) => candidate.slug === entry.anchor);
    if (section && entry.depth !== section.level - 2) {
      report(entry.line, `table of contents entry "${entry.text}" should be indented ${section.level - 2} level(s)`);
    }
  }

  // The "links" badge shows the right number of entries
  const total = sections.reduce((sum, section) => sum + section.items.length, 0);
  const badgeLine = lines.findIndex((line) => COUNT_BADGE.test(line));
  if (badgeLine !== -1) {
    const shown = Number(lines[badgeLine].match(COUNT_BADGE)[1]);
    if (shown !== total) report(badgeLine + 1, `links badge says ${shown} but the list has ${total} entries`);
  }

  return problems;
}

/** Counts entries per top-level section, for the summary printed by the checker. */
export function summarize(markdown) {
  const { sections } = parseList(markdown);
  const total = sections.reduce((sum, section) => sum + section.items.length, 0);
  return { sections: sections.length, total };
}
