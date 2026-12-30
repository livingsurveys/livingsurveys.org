# Living Surveys

[Living Surveys](https://livingsurveys.org/) is an open collection of research surveys in data management and machine learning. Each subject has a dated article, a PDF, an independently maintained [catalog](https://livingsurveys.org/catalogs/) and a [People directory](https://livingsurveys.org/people/).

| Survey                                                                                        | Source records                                                  | Catalog                                                                       | People                                                                      |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| [Semantic Query Processing Engines](https://livingsurveys.org/sqpe/)                          | [SQPE](sqpe/catalog/)                                           | [Catalog](https://livingsurveys.org/sqpe/catalog/)                            | [People](https://livingsurveys.org/sqpe/people/)                            |
| [Text-to-SQL Evaluation](https://livingsurveys.org/text2sql-eval/)                            | [Records](text2sql-eval/catalog/records.json)                   | [Catalog](https://livingsurveys.org/text2sql-eval/catalog/)                   | [People](https://livingsurveys.org/text2sql-eval/people/)                   |
| [Tabular Representation Learning](https://livingsurveys.org/tabular-representation-learning/) | [Records](tabular-representation-learning/catalog/records.json) | [Catalog](https://livingsurveys.org/tabular-representation-learning/catalog/) | [People](https://livingsurveys.org/tabular-representation-learning/people/) |

The SQPE subject also includes a [field guide](https://livingsurveys.org/sqpe/overview/), [research profiles](https://livingsurveys.org/sqpe/research/), [systems comparison](https://livingsurveys.org/sqpe/systems/), [benchmarks](https://livingsurveys.org/sqpe/benchmarks/) and a [newsletter](https://livingsurveys.org/sqpe/newsletter/).

[Suggest a source or correction](https://github.com/livingsurveys/livingsurveys.org/issues/new/choose) · [Contributing](CONTRIBUTING.md) · [Editorial practice](https://livingsurveys.org/about/) · [Updates](https://livingsurveys.org/updates/)

## Build and preview

Use Node.js 22 or later and Git. Building the website uses the committed articles, catalogs and PDFs. No network access or package installation is needed.

```sh
npm run check
npm run dev
```

Open [localhost:4178](http://127.0.0.1:4178/). Run `npm run build` again after changing the sources. The output directory is `dist/`. The tests validate local links, references, citations, metadata, subject records and bylines and the SQPE subproject. Set `CHROME_BIN` to the local Chrome executable to include the SQPE browser test outside Linux.

## Maintenance

The survey date identifies a specific article and its citation. The literature review date can advance separately. See [maintenance and publication](MAINTENANCE.md) for catalog updates, typesetting, release checks and deployment to Cloudflare Workers Static Assets.

Each [subject catalog](https://livingsurveys.org/catalogs/) offers JSON, CSV and BibTeX exports. The SQPE catalog retains its [original terms](sqpe/catalog/README.md#reuse). The linked articles, datasets and software retain their respective rights.
