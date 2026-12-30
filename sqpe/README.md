# sqpe.dev

[![Checks](https://github.com/livingsurveys/livingsurveys.org/actions/workflows/check.yml/badge.svg)](https://github.com/livingsurveys/livingsurveys.org/actions/workflows/check.yml)

A reference site for semantic query processing: research engines, semantic operators, optimization methods, and evaluation. The site combines explanatory articles with source-linked profiles and a searchable bibliography.

The [survey](https://sqpe.dev/survey/) compares query semantics, execution strategies and evaluation methods. The [published PDF](survey/survey.pdf) and its BibTeX citation are on editorial hold. [Git history](https://github.com/livingsurveys/livingsurveys.org/commits/main/sqpe/survey/survey.pdf) retains earlier revisions. See [survey maintenance](docs/SURVEY.md) for the editorial procedure and PDF dependencies.

The [newsletter](https://sqpe.dev/newsletter/) provides dated research and industry reports with an [Atom feed](https://sqpe.dev/newsletter/feed.xml). Sources are checked weekly; issues are published when at least three substantive developments, including one directly relevant to semantic query processing, have accumulated. See [newsletter maintenance](docs/NEWSLETTER.md) for source verification and publication, and [hosted maintenance](docs/AUTOMATION.md) for the twice-weekly site review and weekly newsletter checks, credentials and activation checks.

**[Read the field guide](https://sqpe.dev)** · **[Browse the catalog](https://sqpe.dev/catalog/)** · **[Suggest a source](https://github.com/livingsurveys/livingsurveys.org/issues/new/choose)**

## Website and catalog

This directory contains the SQPE website within [Living Surveys](../README.md). Run the commands below from this directory. Bibliographic records, editorial profiles, and their review history are maintained in the [SQPE catalog](https://github.com/livingsurveys/livingsurveys.org/tree/main/sqpe/catalog).

The website consumes a pinned catalog commit. Its HTML pages and BibTeX, CSV, and JSON exports are generated from the same snapshot. Imported references awaiting metadata verification are labeled separately from reviewed profiles. Inclusion does not imply endorsement or independent reproduction; see the [editorial policy](https://sqpe.dev/about/).

## Development

Use Node.js 22 or later.

```sh
npm ci
npm run build
npm run dev
```

Open [localhost:4173](http://127.0.0.1:4173). The preview server serves `dist/`; rebuild after editing templates or browser assets. The production site has no runtime dependencies or server application. Prettier is a pinned development dependency used to keep source formatting consistent.

```sh
npm run format        # Format maintained source and documentation
npm run check         # Check formatting, build, and run tests
npm run newsletter:status # Inspect pending updates and publication readiness
```

The checks cover catalog integrity, citation provenance, safe source URLs, generated links, metadata, sitemap coverage, and exports. Browser verification remains necessary for interaction and layout changes.

## Repository layout

| Path                           | Purpose                                                      |
| ------------------------------ | ------------------------------------------------------------ |
| `scripts/build.mjs`            | Static page generation, metadata, sitemap, feed, and exports |
| `scripts/catalog-page.mjs`     | Bibliography layout and citation rendering                   |
| `scripts/validate-catalog.mjs` | Shared validation for updates and builds                     |
| `scripts/update-catalog.mjs`   | Fetch and pin an upstream catalog commit                     |
| `src/`                         | Browser interactions and styles                              |
| `data/`                        | Catalog snapshot, checksums, and reference reconciliation    |
| `public/`                      | Static assets and response headers                           |
| `test/`                        | Content, rendering, and validation checks                    |
| `docs/`                        | Design, deployment verification, and release documentation   |
| `references/`                  | Working survey and sources for catalog reconciliation        |
| `survey/`                      | Public article, publication record and one LaTeX PDF         |

## Catalog and deployment

See the [collection maintenance procedure](../MAINTENANCE.md) for refreshing the snapshot and publishing the collection. The standalone build retains its original domain and Worker configuration. See [SQPE operations](docs/AUTOMATION.md) for the status of the original hosted tasks.

## Contributing

[CONTRIBUTING.md](CONTRIBUTING.md) distinguishes website changes from catalog contributions and describes validation expectations. [Design notes](docs/DESIGN.md) explain the typography, information architecture, and accessibility choices.

Catalog data and editorial annotations retain the [upstream reuse terms](https://github.com/livingsurveys/livingsurveys.org/tree/main/sqpe/catalog#reuse). Linked papers and third-party materials retain their own rights; those catalog terms do not license the website implementation.
