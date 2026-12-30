# Living Surveys

[Living Surveys](https://livingsurveys.org/) is an edited collection of research surveys in data management and machine learning. Each article has a dated citation and a PDF. The [catalog](https://livingsurveys.org/catalog/) combines references across subjects and retains separate notes on each contribution.

| Survey                                                                                        | Sources                                                       | Catalog                                                                                 |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| [Semantic Query Processing Engines](https://livingsurveys.org/sqpe/)                          | [SQPE](sqpe/README.md)                                        | [Records and reuse terms](sqpe/catalog/)                                                |
| [Text-to-SQL Evaluation](https://livingsurveys.org/text2sql-eval/)                            | [Article and references](text2sql-eval.mjs)                   | [Annotated sources](https://livingsurveys.org/text2sql-eval/catalog/)                   |
| [Tabular Representation Learning](https://livingsurveys.org/tabular-representation-learning/) | [Article and references](tabular-representation-learning.mjs) | [Annotated sources](https://livingsurveys.org/tabular-representation-learning/catalog/) |

[Suggest a source or correction](https://github.com/livingsurveys/livingsurveys.org/issues/new/choose) · [Contributing](CONTRIBUTING.md) · [Editorial practice](https://livingsurveys.org/about/) · [Updates](https://livingsurveys.org/updates/)

## Build and preview

Use Node.js 22 or later and Git. Building the website uses the committed articles, catalogs and PDFs. No network access or package installation is needed.

```sh
npm run check
npm run dev
```

Open [localhost:4178](http://127.0.0.1:4178/). Run `npm run build` again after changing the sources. The output directory is `dist/`. The tests validate local links, references, citations, metadata, merged records and the SQPE subproject. Set `CHROME_BIN` to the local Chrome executable to include the SQPE browser test outside Linux.

## Maintenance

The survey date identifies a specific article and its citation. The literature review date can advance separately. See [maintenance and publication](MAINTENANCE.md) for catalog updates, typesetting, release checks and deployment to Cloudflare Workers Static Assets.

Bibliographic exports are available as [JSON](https://livingsurveys.org/catalog/catalog.json), [CSV](https://livingsurveys.org/catalog/catalog.csv) and [BibTeX](https://livingsurveys.org/catalog/catalog.bib). The SQPE catalog retains its [original terms](sqpe/catalog/README.md#reuse). The linked articles, datasets and software retain their respective rights.
