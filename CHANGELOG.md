# Changelog

All notable changes to this list are documented in this file. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## Unreleased

### Fixed

- `npm test` only recognised the maintainer's projects by a `github.com/asimcreative/` address, so a `www.github.com` link, a live demo on `asimcreative.github.io` or a page on `asimsaleem.dev` could be added to a main section. They now have to be in "By the Maintainer" too.

## 1.1.0 - 2026-12-21

### Fixed

- Blade Icons and Laravel Debugbar moved to new GitHub owners (`driesvints/blade-icons`, `fruitcake/laravel-debugbar`). Their entries now use the canonical address instead of relying on GitHub's redirect.

### Added

- `npm test` rejects link shorteners and links with tracking or affiliate parameters (`utm_source`, `ref` and similar). CONTRIBUTING already ruled them out, but nothing checked it.
- `npm run links` warns when a listed GitHub repository was renamed or transferred and shows its new address.

## 1.0.1 - 2026-12-16

### Fixed

- The maintainer's own projects (8 entries) were listed in "Made in Pakistan" and "Learning in Pakistan" as if they were established, production-used projects, which broke the list's own inclusion rule. They now sit in a separate, clearly labelled "By the Maintainer" section with no production claim, and the "Made in Pakistan" section is gone.
- The README intro and CONTRIBUTING now state the same inclusion rule, including how the maintainer's own projects are handled.

### Changed

- `npm test` fails if a project by the maintainer appears outside "By the Maintainer", or if anything else is placed in that section.

## 1.0.0 - 2026-12-16

### Added

- 166 curated entries in 25 sections: admin panels, starter kits, authentication, Eloquent, APIs, queues and real-time, search, files and PDFs, payments, SEO, security, localization, testing, code quality, debugging and monitoring, performance, utilities, local development and deployment.
- Pakistan sections: Pakistani open-source packages, local payment gateways, free learning programmes, developer communities, events and job boards.
- `npm test`: unit tests plus a dependency-free linter for entry format, alphabetical order per section, duplicate links and names, the table of contents and the links badge.
- `npm run links`: online link checker with retries and warnings for sites that block scripts.
- Contribution guidelines.
