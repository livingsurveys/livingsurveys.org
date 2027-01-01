# Semantic Query Processing Engines

The [Living Surveys article](https://livingsurveys.org/sqpe/) examines semantic operators, physical plans, optimization and evaluation. The [PDF](https://livingsurveys.org/sqpe/survey/survey.pdf) and [BibTeX citation](https://livingsurveys.org/sqpe/survey/survey.bib) identify the same edition.

## Explore the subject

- [Overview](https://livingsurveys.org/sqpe/overview/) and [introduction](https://livingsurveys.org/sqpe/learn/)
- [Research profiles](https://livingsurveys.org/sqpe/research/), [system comparisons](https://livingsurveys.org/sqpe/systems/) and [benchmarks](https://livingsurveys.org/sqpe/benchmarks/)
- [Catalog](https://livingsurveys.org/sqpe/catalog/), [People](https://livingsurveys.org/sqpe/people/) and [evidence policy](https://livingsurveys.org/sqpe/about/)
- [Newsletter](https://livingsurveys.org/sqpe/newsletter/), [Atom feed](https://livingsurveys.org/sqpe/newsletter/feed.xml) and [release history](https://livingsurveys.org/sqpe/updates/)

## Contribute

[Suggest a source or correction](https://github.com/livingsurveys/livingsurveys.org/issues/new/choose) with a primary source and an explanation of its relevance. See [contribution guidelines](CONTRIBUTING.md), [catalog records and reuse terms](catalog/README.md) and [author coverage](docs/PEOPLE.md). The catalog distinguishes publication records, documentation and full-text evidence.

## Preview and maintain

Use Node.js 22 or later. Run these commands from the **repository root**.

```sh
npm run check
npm run dev
```

Open [the SQPE survey](http://127.0.0.1:4178/sqpe/). Rebuild after changes with `npm run build`. The subject templates in `scripts/` and `src/` supply content and interactions. [The collection renderer](../sqpe.mjs) places those resources in the shared layout. [Design notes](docs/DESIGN.md) describe the routes and controls.

The authoritative records and inventory are in [catalog/data](catalog/data/). The files under `data/` pin a reviewed snapshot and supply author and newsletter data. Follow [collection maintenance](../MAINTENANCE.md) to update a snapshot or publish a change. Review the [research notes](references/README.md) separately from the published survey.

Editors approve revisions to the [article and PDF](docs/SURVEY.md). Catalog work, [newsletter checks](docs/NEWSLETTER.md) and [other reviews](docs/AUTOMATION.md) preserve the published edition.
