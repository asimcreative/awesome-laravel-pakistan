# Awesome Laravel Pakistan: curated Laravel packages, tools and Pakistani developer resources

Awesome Laravel Pakistan is a free, open-source curated list of maintained Laravel packages, tools and learning resources, plus Pakistani developer communities, events, job boards and payment gateways, for Laravel and PHP developers in Pakistan and everywhere else. It is maintained by [Muhammad Asim Saleem](https://www.asimsaleem.dev).

[![CI](https://github.com/asimcreative/awesome-laravel-pakistan/actions/workflows/ci.yml/badge.svg)](https://github.com/asimcreative/awesome-laravel-pakistan/actions/workflows/ci.yml) [![Links: 166](https://img.shields.io/badge/links-166-blue.svg)](#contents) [![Laravel 12 and 13](https://img.shields.io/badge/Laravel-12%20%7C%2013-FF2D20.svg?logo=laravel&logoColor=white)](https://laravel.com/docs) [![List checked](https://img.shields.io/badge/list-linted-success.svg)](#how-the-list-is-checked) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

Most "awesome Laravel" lists are huge and full of abandoned packages. This one is short on purpose: every entry in the main sections is a well-known, maintained project, with a one-line note on why you would pick it. The Pakistan sections cover what global lists miss: local payment gateways, communities, events, job boards and free learning programmes. The maintainer's own projects are kept apart in [By the Maintainer](#by-the-maintainer), so they are never mixed in with the community picks.

> **Tip:** Agar aap Laravel seekh rahe hain to pehle [Learning Resources](#learning-resources) dekhein, phir [Starter Kits and Frontend](#starter-kits-and-frontend) se apna pehla project shuru karein.

## Contents

- [Admin Panels](#admin-panels)
- [Starter Kits and Frontend](#starter-kits-and-frontend)
- [Authentication and Authorization](#authentication-and-authorization)
- [Database and Eloquent](#database-and-eloquent)
- [APIs and HTTP](#apis-and-http)
- [Queues and Real-Time](#queues-and-real-time)
- [Search](#search)
- [Files, Images and PDFs](#files-images-and-pdfs)
- [Payments and Billing](#payments-and-billing)
- [SEO](#seo)
- [Security](#security)
- [Localization](#localization)
- [Testing](#testing)
- [Code Quality](#code-quality)
- [Debugging and Monitoring](#debugging-and-monitoring)
- [Performance](#performance)
- [Utilities](#utilities)
- [Local Development](#local-development)
- [Deployment and Hosting](#deployment-and-hosting)
- [Pakistan Payment Gateways](#pakistan-payment-gateways)
- [Learning Resources](#learning-resources)
  - [Official and Reference](#official-and-reference)
  - [Courses and Videos](#courses-and-videos)
  - [Blogs and News](#blogs-and-news)
  - [Learning in Pakistan](#learning-in-pakistan)
- [Communities](#communities)
  - [Global](#global)
  - [Pakistan](#pakistan)
- [Events and Conferences](#events-and-conferences)
- [Jobs and Freelancing](#jobs-and-freelancing)
- [By the Maintainer](#by-the-maintainer)

## Admin Panels

- [Backpack for Laravel](https://github.com/Laravel-Backpack/CRUD) - Admin panel and CRUD builder with a free core and paid add-ons.
- [Filament](https://github.com/filamentphp/filament) - Admin panels, forms, tables and dashboards built on Livewire and Tailwind CSS.
- [Laravel Nova](https://nova.laravel.com) - Official paid admin panel from the Laravel team.
- [MoonShine](https://github.com/moonshine-software/moonshine) - Open-source admin panel for building back offices quickly.
- [Orchid](https://github.com/orchidsoftware/platform) - Platform for building admin panels and back-office applications.

## Starter Kits and Frontend

- [Blade Icons](https://github.com/driesvints/blade-icons) - Use popular SVG icon sets as Blade components.
- [Flux](https://fluxui.dev) - Official UI component library for Livewire, with a free and a paid tier.
- [Inertia.js](https://github.com/inertiajs/inertia-laravel) - Build single-page apps with React, Vue or Svelte without writing a separate API.
- [Laravel Vite Plugin](https://github.com/laravel/vite-plugin) - Official Vite integration for bundling CSS and JavaScript.
- [Livewire](https://github.com/livewire/livewire) - Full-stack framework for dynamic interfaces written in PHP and Blade.
- [Livewire Starter Kit](https://github.com/laravel/livewire-starter-kit) - Official starter kit with authentication, Livewire and Flux.
- [React Starter Kit](https://github.com/laravel/react-starter-kit) - Official starter kit with Inertia, React, TypeScript and Tailwind CSS.
- [Volt](https://github.com/livewire/volt) - Single-file Livewire components with a functional API.
- [Vue Starter Kit](https://github.com/laravel/vue-starter-kit) - Official starter kit with Inertia, Vue, TypeScript and Tailwind CSS.
- [Ziggy](https://github.com/tighten/ziggy) - Use your Laravel named routes in JavaScript.

## Authentication and Authorization

- [Bouncer](https://github.com/JosephSilber/bouncer) - Roles and abilities for Eloquent models with a fluent API.
- [JWT Auth](https://github.com/PHP-Open-Source-Saver/jwt-auth) - JSON Web Token authentication, a maintained fork of the original tymon/jwt-auth.
- [Laravel Fortify](https://github.com/laravel/fortify) - Frontend-agnostic authentication backend with two-factor authentication.
- [Laravel Passport](https://github.com/laravel/passport) - Full OAuth2 server for APIs that third parties consume.
- [Laravel Permission](https://github.com/spatie/laravel-permission) - Roles and permissions stored in the database, by Spatie.
- [Laravel Sanctum](https://github.com/laravel/sanctum) - Lightweight API tokens and cookie authentication for SPAs and mobile apps.
- [Laravel Socialite](https://github.com/laravel/socialite) - OAuth login with Google, GitHub, Facebook, LinkedIn and more.
- [Socialite Providers](https://github.com/SocialiteProviders/Providers) - Over a hundred community login providers for Socialite.

## Database and Eloquent

- [Eloquent Sortable](https://github.com/spatie/eloquent-sortable) - Sortable behaviour for Eloquent models.
- [Laravel Activitylog](https://github.com/spatie/laravel-activitylog) - Log user actions and model changes to the database.
- [Laravel Auditing](https://github.com/owen-it/laravel-auditing) - Track every change to Eloquent models for audits and history.
- [Laravel Backup](https://github.com/spatie/laravel-backup) - Back up files and databases to any filesystem, with cleanup and monitoring.
- [Laravel Data](https://github.com/spatie/laravel-data) - Typed data objects for requests, resources and TypeScript types.
- [Laravel Excel](https://github.com/SpartnerNL/Laravel-Excel) - Import and export Excel and CSV files with queued chunking.
- [Laravel Model States](https://github.com/spatie/laravel-model-states) - State pattern and allowed transitions for Eloquent models.
- [Laravel Query Builder](https://github.com/spatie/laravel-query-builder) - Filter, sort and include relations from API query strings safely.
- [Laravel Settings](https://github.com/spatie/laravel-settings) - Strongly typed application settings stored in the database.
- [Laravel Sluggable](https://github.com/spatie/laravel-sluggable) - Create unique slugs for Eloquent models.
- [Laravel Tags](https://github.com/spatie/laravel-tags) - Tags and taxonomies for any model, with translations.
- [Migrations Generator](https://github.com/kitloong/laravel-migrations-generator) - Create migrations from an existing database, useful for legacy projects.

## APIs and HTTP

- [Laravel Fractal](https://github.com/spatie/laravel-fractal) - Transform API output with Fractal and a fluent interface.
- [Saloon](https://github.com/saloonphp/saloon) - Build API integrations and SDKs with connectors, requests and mocking.
- [Scramble](https://github.com/dedoc/scramble) - OpenAPI documentation from your code, without annotations.
- [Scribe](https://github.com/knuckleswtf/scribe) - Human-friendly API documentation and Postman collections from your routes.

## Queues and Real-Time

- [Laravel Echo](https://github.com/laravel/echo) - JavaScript library for listening to broadcast events.
- [Laravel Horizon](https://github.com/laravel/horizon) - Dashboard and code-driven configuration for Redis queues.
- [Laravel Reverb](https://github.com/laravel/reverb) - First-party WebSocket server for real-time broadcasting.
- [Pusher Channels](https://pusher.com/channels) - Hosted WebSockets service supported by Laravel broadcasting.

## Search

- [Laravel Scout](https://github.com/laravel/scout) - Full-text search for Eloquent with Algolia, Meilisearch, Typesense or the database.
- [Meilisearch](https://github.com/meilisearch/meilisearch) - Fast open-source search engine with a first-party Scout driver.
- [Typesense](https://github.com/typesense/typesense) - Open-source, typo-tolerant search engine supported by Scout.

## Files, Images and PDFs

- [Browsershot](https://github.com/spatie/browsershot) - Convert web pages to images or PDFs with headless Chrome.
- [Flysystem](https://github.com/thephpleague/flysystem) - Filesystem abstraction behind Laravel's Storage facade, for S3 and more.
- [Intervention Image](https://github.com/Intervention/image) - Resize, crop and convert images with GD or Imagick.
- [Laravel DomPDF](https://github.com/barryvdh/laravel-dompdf) - Create PDFs from Blade views, works on shared hosting.
- [Laravel Image Optimizer](https://github.com/spatie/laravel-image-optimizer) - Optimise PNG, JPG, SVG and GIF files with common binaries.
- [Laravel Medialibrary](https://github.com/spatie/laravel-medialibrary) - Attach files to models, with conversions and responsive images.
- [Laravel PDF](https://github.com/spatie/laravel-pdf) - Create PDFs from Blade views using modern CSS.

## Payments and Billing

For selling to customers abroad. For payments inside Pakistan, see [Pakistan Payment Gateways](#pakistan-payment-gateways).

- [Brick Money](https://github.com/brick/money) - Money and currency calculations with exact decimals.
- [Laravel Cashier Paddle](https://github.com/laravel/cashier-paddle) - Subscription billing with Paddle as the merchant of record.
- [Laravel Cashier Stripe](https://github.com/laravel/cashier-stripe) - Subscription billing, invoices and checkout with Stripe.
- [Money PHP](https://github.com/moneyphp/money) - Fowler's Money pattern for PHP, avoids floating point errors.

## SEO

- [Laravel Feed](https://github.com/spatie/laravel-feed) - RSS and Atom feeds for your models.
- [Laravel Sitemap](https://github.com/spatie/laravel-sitemap) - Build XML sitemaps manually or by crawling your site.
- [Schema.org](https://github.com/spatie/schema-org) - Fluent builder for Schema.org JSON-LD structured data.
- [SEOTools](https://github.com/artesaos/seotools) - Meta tags, Open Graph, Twitter cards and JSON-LD helpers.

## Security

- [Laravel CSP](https://github.com/spatie/laravel-csp) - Content Security Policy headers with nonces for inline scripts.
- [Laravel Honeypot](https://github.com/spatie/laravel-honeypot) - Stop spam form submissions without a captcha.
- [Roave Security Advisories](https://github.com/Roave/SecurityAdvisories) - Prevents installing Composer packages with known vulnerabilities.

## Localization

- [Carbon](https://github.com/briannesbitt/Carbon) - Date and time library behind Laravel, with Urdu translations for diffForHumans.
- [Laravel Lang](https://github.com/Laravel-Lang/lang) - Community translations of Laravel's validation, auth and pagination messages.
- [Laravel Localization](https://github.com/mcamara/laravel-localization) - Locale prefixes in URLs, browser detection and translated routes.
- [Laravel Translatable](https://github.com/spatie/laravel-translatable) - Store model translations, such as English and Urdu, as JSON.

## Testing

- [Faker](https://github.com/FakerPHP/Faker) - Fake data for model factories and seeders.
- [Laravel Dusk](https://github.com/laravel/dusk) - Browser testing with ChromeDriver and an expressive API.
- [Mockery](https://github.com/mockery/mockery) - Mock objects and test doubles for PHP.
- [Orchestra Testbench](https://github.com/orchestral/testbench) - Test Laravel packages against a real application.
- [ParaTest](https://github.com/paratestphp/paratest) - Run PHPUnit tests in parallel, used by artisan test --parallel.
- [Pest](https://github.com/pestphp/pest) - Elegant testing framework with a first-class Laravel plugin.
- [PHPUnit](https://github.com/sebastianbergmann/phpunit) - Standard testing framework for PHP and Laravel.

## Code Quality

- [Larastan](https://github.com/larastan/larastan) - PHPStan extension that understands Laravel's magic.
- [Laravel Pint](https://github.com/laravel/pint) - Opinionated code style fixer built on PHP-CS-Fixer.
- [Laravel Shift](https://laravelshift.com) - Paid service that automates upgrades between Laravel versions.
- [PHP Insights](https://github.com/nunomaduro/phpinsights) - Code quality, complexity, architecture and style checks in the terminal.
- [Rector Laravel](https://github.com/driftingly/rector-laravel) - Rector rules for automated Laravel upgrades and refactoring.

## Debugging and Monitoring

- [Clockwork](https://github.com/itsgoingd/clockwork) - Browser dev tools for requests, queries, events and a timeline.
- [Flare](https://flareapp.io) - Error tracking for Laravel from the makers of Ignition.
- [Laravel Debugbar](https://github.com/fruitcake/laravel-debugbar) - Debug toolbar with queries, views, routes and timing.
- [Laravel Health](https://github.com/spatie/laravel-health) - Monitor disk space, database, queues, scheduler and more.
- [Laravel Nightwatch](https://laravel.com/nightwatch) - Official hosted monitoring for requests, jobs, exceptions and queries.
- [Laravel Pail](https://github.com/laravel/pail) - Tail and filter application logs in the terminal.
- [Laravel Pulse](https://github.com/laravel/pulse) - Self-hosted dashboard for slow queries, slow jobs and busy users.
- [Laravel Telescope](https://github.com/laravel/telescope) - Local debug assistant for requests, exceptions, queries and jobs.
- [Ray](https://github.com/spatie/laravel-ray) - Send debug output to the Ray desktop app instead of dd().
- [Sentry for Laravel](https://github.com/getsentry/sentry-laravel) - Error and performance monitoring with Sentry.

## Performance

- [FrankenPHP](https://frankenphp.dev) - Modern PHP application server written in Go, supported by Octane.
- [Laravel Octane](https://github.com/laravel/octane) - Keep the app in memory with FrankenPHP, Swoole or RoadRunner.
- [Laravel Response Cache](https://github.com/spatie/laravel-responsecache) - Cache full responses for pages that rarely change.

## Utilities

- [Laravel Folio](https://github.com/laravel/folio) - Page-based routing with Blade files.
- [Laravel Pennant](https://github.com/laravel/pennant) - Feature flags for gradual rollouts and A/B tests.
- [Laravel Prompts](https://github.com/laravel/prompts) - Beautiful, user-friendly forms for Artisan commands.
- [Laravel Schedule Monitor](https://github.com/spatie/laravel-schedule-monitor) - Know when scheduled tasks fail or do not run.

## Local Development

- [DBngin](https://dbngin.com) - Free database version manager for MySQL, PostgreSQL and Redis.
- [HeidiSQL](https://www.heidisql.com) - Free MySQL and MariaDB client for Windows, bundled with Laragon.
- [Laragon](https://laragon.org) - Fast local development environment for Windows, very popular in Pakistan.
- [Laravel Herd](https://herd.laravel.com) - Official one-click PHP and Laravel environment for macOS and Windows.
- [Laravel IDE Helper](https://github.com/barryvdh/laravel-ide-helper) - Better autocompletion for facades, models and the container.
- [Laravel Idea](https://laravel-idea.com) - Paid PhpStorm plugin with code completion and generators for Laravel.
- [Laravel Sail](https://github.com/laravel/sail) - Docker development environment with a simple command-line interface.
- [Laravel Valet](https://github.com/laravel/valet) - Minimal development environment for macOS.
- [Laravel VS Code Extension](https://marketplace.visualstudio.com/items?itemName=laravel.vscode-laravel) - Official VS Code extension with autocompletion and navigation.
- [TablePlus](https://tableplus.com) - Native database GUI for MySQL, PostgreSQL, SQLite and Redis.
- [Tinkerwell](https://tinkerwell.app) - Code runner for trying snippets inside local and remote Laravel apps.

## Deployment and Hosting

- [Coolify](https://coolify.io) - Open-source, self-hosted platform for deploying apps on your own VPS.
- [Deployer](https://deployer.org) - Zero-downtime deployment tool with a ready Laravel recipe.
- [Laravel Cloud](https://laravel.com/cloud) - Official fully managed hosting platform for Laravel apps.
- [Laravel Envoy](https://github.com/laravel/envoy) - Run deployment tasks on remote servers with Blade-style syntax.
- [Laravel Forge](https://laravel.com/forge) - Server provisioning and push-to-deploy on your own cloud servers.
- [Laravel Vapor](https://vapor.laravel.com) - Serverless deployment platform on AWS Lambda.
- [Ploi](https://ploi.io) - Server management and deployments, an alternative to Forge.

## Pakistan Payment Gateways

Integrate through each provider's official merchant API and sandbox. Always read the current merchant terms first.

- [Easypaisa](https://easypaisa.com.pk) - Mobile wallet with merchant and online payment services.
- [JazzCash](https://www.jazzcash.com.pk) - Mobile wallet and payment gateway with a sandbox for developers.
- [Raast](https://www.sbp.org.pk/dfs/Raast.html) - State Bank of Pakistan's instant payment system, useful background for bank transfers.
- [Safepay](https://getsafepay.pk) - Pakistani payment gateway for card payments with developer APIs.

## Learning Resources

### Official and Reference

- [Laravel Documentation](https://laravel.com/docs) - Official documentation for every Laravel version, the best place to start.
- [Laravel YouTube Channel](https://www.youtube.com/laravelphp) - Official videos, release walkthroughs and Laracon talks.
- [PHP Manual](https://www.php.net/manual/en/) - Official PHP language and function reference.
- [PHP The Right Way](https://phptherightway.com) - Community guide to modern PHP practices and standards.

### Courses and Videos

- [Codecourse](https://codecourse.com) - Project-based courses on Laravel, Livewire and Inertia.
- [CodeWithHarry](https://www.codewithharry.com) - Free web development courses in Hindi, easy to follow for Urdu speakers.
- [Laracasts](https://laracasts.com) - Video courses on Laravel, PHP, testing and JavaScript, with many free series.
- [Laravel Daily](https://laraveldaily.com) - Practical tutorials, courses and code reviews from Povilas Korop.

### Blogs and News

- [Freek.dev](https://freek.dev) - Blog and newsletter by Freek Van der Herten of Spatie.
- [Laravel News](https://laravel-news.com) - News, tutorials, package announcements and a weekly newsletter.
- [Spatie Open Source](https://spatie.be/open-source) - Catalogue of Spatie packages with full documentation.
- [Stitcher.io](https://stitcher.io) - Brent Roose's blog about modern PHP features.
- [Tighten Insights](https://tighten.com/insights/) - Articles on Laravel, testing and team practices from Tighten.

### Learning in Pakistan

- [DigiSkills.pk](https://digiskills.pk) - Free online training in freelancing and digital skills, backed by the government.
- [NAVTTC](https://navttc.gov.pk) - National vocational and technical training programmes, including IT courses.
- [Virtual University of Pakistan](https://www.vu.edu.pk) - Online public university with computer science programmes and free lectures.

## Communities

### Global

- [Laracasts Forum](https://laracasts.com/discuss) - Active Q&A forum for Laravel and PHP questions.
- [Laravel Discord](https://discord.gg/laravel) - Large community chat for help and discussion.
- [Laravel Framework Discussions](https://github.com/laravel/framework/discussions) - Ideas and questions on the framework's GitHub repository.
- [Laravel.io](https://laravel.io) - Community portal with a forum, articles and a code paste bin.
- [r/laravel](https://www.reddit.com/r/laravel/) - Laravel community on Reddit, with a weekly help thread.
- [r/PHP](https://www.reddit.com/r/PHP/) - News and discussion about the PHP language.

### Pakistan

- [GDG Islamabad](https://gdg.community.dev/gdg-islamabad/) - Google Developer Group in Islamabad with meetups and a yearly DevFest.
- [GDG Kolachi](https://gdg.community.dev/gdg-kolachi/) - Google Developer Group in Karachi, organisers of DevFest Karachi.
- [GDG Lahore](https://gdg.community.dev/gdg-lahore/) - Google Developer Group in Lahore with meetups and a yearly DevFest.
- [Ignite](https://ignite.org.pk) - National Technology Fund supporting startups and tech programmes.
- [P@SHA](https://www.pasha.org.pk) - Pakistan Software Houses Association for the IT industry.
- [PSEB](https://www.pseb.org.pk) - Pakistan Software Export Board, with registration for IT companies and freelancers.

## Events and Conferences

- [ITCN Asia](https://itcnasia.com) - Large IT and telecom exhibition held in Pakistan.
- [Laracon AU](https://laracon.au) - Laravel conference in Australia, talks published online.
- [Laracon EU](https://laracon.eu) - Laravel conference in Europe, talks published online.
- [Laracon India](https://laracon.in) - Laravel conference in India, the closest Laracon for Pakistani developers.
- [Laracon US](https://laracon.us) - The main yearly Laravel conference, where new releases are announced.

## Jobs and Freelancing

- [Fiverr](https://www.fiverr.com) - Gig marketplace widely used by Pakistani freelancers.
- [LaraJobs](https://larajobs.com) - Job board for Laravel roles, many of them remote.
- [Mustakbil](https://www.mustakbil.com) - Pakistani job portal with software development listings.
- [Payoneer](https://www.payoneer.com) - Common way for Pakistani freelancers to receive payments from abroad.
- [Rozee.pk](https://www.rozee.pk) - Large Pakistani job portal for developer jobs in all major cities.
- [Upwork](https://www.upwork.com) - Freelance marketplace for long-term Laravel and PHP contracts.

## By the Maintainer

Projects by the maintainer of this list, Asim Saleem. They are new (first published in December 2026) and do not meet the inclusion rule for the main sections yet: no claim is made that anyone uses them in production. They are listed here, clearly labelled, so you can judge them yourself.

- [Freelancing Guide Pakistan](https://github.com/asimcreative/freelancing-guide-pakistan) - Profiles, proposals, pricing and payments for Pakistani developers.
- [Laravel API Response](https://github.com/asimcreative/laravel-api-response) - One consistent JSON envelope for success, errors, validation and pagination.
- [Laravel cPanel Deploy](https://github.com/asimcreative/laravel-cpanel-deploy) - Deploy Laravel to cPanel shared hosting with a safe script and templates.
- [Laravel Interview Guide](https://github.com/asimcreative/laravel-interview-guide) - Laravel and PHP interview questions with answers, junior to lead.
- [Laravel Pakistan Rules](https://github.com/asimcreative/laravel-pakistan-rules) - Validation rules for CNIC, mobile numbers, IBAN, NTN and postal codes, with Urdu messages.
- [Pakistan Cities](https://github.com/asimcreative/pakistan-cities) - Provinces and cities as JSON, CSV and MySQL with Urdu names and a Laravel seeder.
- [Pakistan Validators](https://github.com/asimcreative/pakistan-validators) - TypeScript validators for CNIC, mobile, IBAN and NTN for Laravel frontends.
- [PKR Amount](https://github.com/asimcreative/pkr-amount) - Format rupee amounts with lakh and crore grouping and amount in words.

## Contributing

Suggestions are welcome. Please read the [contribution guidelines](CONTRIBUTING.md) first. In short:

- One entry per pull request, in the right section, in **alphabetical order**.
- Format: `- [Name](https://link) - Short description that ends with a period.`
- The project must be maintained (a release or meaningful commit in the last 12 months) and work with a currently supported Laravel version.
- Paid products are fine if they are well known and genuinely useful; say so in the description.
- Pakistani communities and events must have a public page that is active.
- The maintainer's own projects go only in [By the Maintainer](#by-the-maintainer). They follow the same rules before they can move to a main section.

### How the list is checked

`npm test` runs a small linter (no dependencies, Node 22+) that checks every entry's format, alphabetical order inside each section, duplicate links and names, link shorteners and tracking parameters, the table of contents, the links badge, and that the maintainer's own projects appear only in their labelled section. `npm run links` checks that every link still responds and points out GitHub repositories that have moved (needs internet access).

```bash
npm test
npm run links
```

## FAQ

### Which Laravel packages should I start with?

Start with [Learning Resources](#learning-resources), then pick a starter kit from [Starter Kits and Frontend](#starter-kits-and-frontend) for your first project. Every entry in the main sections is a well-known, maintained project with a one-line note on why you would pick it.

### What does a package need to be listed?

It must be maintained (a release or meaningful commit in the last 12 months) and work with a currently supported Laravel version. Packages that are archived, abandoned or replaced by a built-in Laravel feature are left out on purpose.

### Which payment gateways can a Laravel app use in Pakistan?

The [Pakistan Payment Gateways](#pakistan-payment-gateways) section lists Easypaisa, JazzCash and Safepay, plus Raast as background for bank transfers. Integrate through each provider's official merchant API and sandbox, and read the current merchant terms first.

### Why is Stripe listed if it does not support Pakistani businesses?

Many Pakistani developers build SaaS products for clients abroad, where Cashier with Stripe or Paddle is the standard choice. For payments inside Pakistan, see [Pakistan Payment Gateways](#pakistan-payment-gateways).

### Is this list only for Pakistani developers?

No. Everything outside the Pakistan sections is useful anywhere. The Pakistan sections are the extra layer that global lists do not cover.

### Are the payment gateways endorsed?

No. They are listed so you know where to start. Always read the current merchant terms and API documentation of each provider.

## License

The list is released under the [MIT License](LICENSE). Project names and logos belong to their owners; this list is not affiliated with Laravel or any project listed.

---

Built by [Asim Saleem](https://www.asimsaleem.dev), a Laravel developer in Karachi. If this list helped you, a star on [GitHub](https://github.com/asimcreative/awesome-laravel-pakistan) helps other developers find it.
