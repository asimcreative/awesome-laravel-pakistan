# Contributing

Thanks for helping keep this list useful. Quality matters more than size here, so please read these guidelines before opening a pull request.

## What belongs on the list

- **Laravel packages and tools** that are maintained: a release or meaningful commit in the last 12 months, and support for a currently supported Laravel version.
- **Learning resources** that teach Laravel or PHP well. Paid resources are fine if they are well known; mention that they are paid.
- **Pakistani communities, events, job boards and programmes** that have a public, active page. Please do not add WhatsApp or private Facebook groups.
- **Pakistani payment gateways** with a public merchant offering.

## What does not belong

- Archived or abandoned packages, or packages replaced by a built-in Laravel feature.
- Your own project if it is brand new and has no users yet. Give it a few months.
- The maintainer's own projects follow the same rule. Until they qualify, they are listed only in the clearly labelled **By the Maintainer** section of the README, with no claim of production use. `npm test` fails if one of them appears anywhere else in the list.
- Affiliate links, link shorteners, or links with tracking parameters.
- Courses that promise guaranteed earnings.

## Entry format

```md
- [Name](https://link) - Short description that ends with a period.
```

- Use the project's own name and its canonical `https://` link (GitHub repository for open-source packages, official website for products and services).
- Keep the description under 160 characters. Say what it does and why you would choose it. Do not start with the project name or "A package that".
- Keep entries in **alphabetical order** inside each section (case-insensitive).
- One entry per pull request, so it can be reviewed and discussed on its own.

## Before you open a pull request

```bash
npm test         # format, alphabetical order, duplicates, tracking parameters, table of contents, links badge
npm run links    # checks that every link responds (needs internet access)
```

If you add a new section, also add it to the table of contents in the same order. The checker will tell you if anything is out of place, and it also keeps the links badge at the top of the README honest.

## Removing entries

If a project is archived, abandoned or its link is dead, open a pull request that removes it and include a short note on why. That is just as valuable as adding something new.
