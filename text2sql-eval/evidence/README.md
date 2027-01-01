# Evidence for Text-to-SQL Evaluation

The [December 31, 2026 survey](https://livingsurveys.org/text2sql-eval/) compares evaluation designs. Its [dated bibliography](../../text2sql-eval.mjs) identifies the versions cited in the article. The [catalog](../catalog/records.json) also covers adjacent methods, earlier systems and other studies of the same workloads.

## Selection and coverage

The December 31 scoping study _Evaluating text-to-SQL systems_ searched proceedings and indexes in databases, artificial intelligence, natural language processing, machine learning and related fields. It also consulted preprints, repositories, earlier reviews and the bibliographies of three focal papers. Search terms combined names for natural language database interfaces and semantic parsing with terms for scoring, workload construction, correctness, generalization, interaction and operating costs. The search included evaluations in several languages but used English terms. The results constitute a scoping review. The retrieval procedure does not support an estimate of recall.

The study retained sources that introduce a workload, comparison, metric, diagnostic or audit, together with precursors and related methods that explain an evaluation choice. It consolidated repeated versions of a study. Some demonstrations and later experiments have their own records. The article draws on sources that illustrate a distinct design or provide evidence about its consequences. Studies of the same benchmark may reuse examples, labels and predictions.

| Source in the study              | Records | Evidence recorded during scoping                                |
| -------------------------------- | ------: | --------------------------------------------------------------- |
| Scholarly work                   |     326 | Paper or manuscript text for 323, abstract for B02, R49 and N44 |
| Software, documentation and data |       9 | Public artifacts                                                |
| Technical article                |       2 | Technical text                                                  |
| Total                            |     337 | 168 cited in the article, 169 available in the catalog only     |

One earlier toolkit survey note lies outside the scoping study. The article retains it and the other 16 references from the previous edition. This gives 169 references in the article and 338 catalog records at publication. The abstract-only sources remain in the catalog.

## Locating the evidence

- [Source map](source-map.csv) associates each study identifier with its catalog identifier, role, access level, contribution, locator and source links. Join `catalog_id` to `id` in the catalog. For a cited work, the same identifier follows `#ref-` in the article URL. Existing identifiers are preserved even when the study used a different link to the work. Paper years refer to publication or a specified manuscript. Software years refer to consultation.
- [Seed bibliographies](seed-bibliographies.csv) traces 13 references from [FlinkEval](https://arxiv.org/abs/2611.17093v1), 22 from [Evaluating NL2SQL via SQL2NL](https://aclanthology.org/2025.findings-emnlp.1031/) and 16 from [Text-to-SQL Evaluation Toolkit](https://www.vldb.org/pvldb/vol19/p4582-hassanzadeh.pdf). The 51 occurrences resolve to 40 distinct sources. Of these, 31 have study identifiers. C01 through C09 identify background material retained only in this file.
- [Software snapshots](software-snapshot.csv) records the file URLs and Git blob identifiers from the study. The identifiers specify file contents. A reproducible end-to-end run also requires the repository revision, dependencies, database state and configuration. In particular, [EvalBench](https://github.com/GoogleCloudPlatform/evalbench) can use different comparison rules for flat rows and nested documents.

The access column records the depth of evidence in the supplied study. The revision checked publication metadata and bylines against proceedings, publisher records and manuscripts, and checked selected results against the primary tables and scoring implementations. The experimental results remain those of the cited authors. The examples below reproduce only the constructed cases and arithmetic.

## Reproducing the examples

Run `python3 text2sql-eval/evidence/examples.py` from the repository root. The [program](examples.py) uses SQLite in memory and the Python standard library. The four rows below correspond to Table 5.

| Candidate                         | Set  | Bag  | Sequence |
| --------------------------------- | ---- | ---- | -------- |
| Distinct names                    | Pass | Fail | Fail     |
| Reverse order                     | Pass | Pass | Fail     |
| Omitted predicate                 | Pass | Pass | Pass     |
| Omitted predicate after insertion | Fail | Fail | Fail     |

For Figure 1, each output tuple gives the store identifier, the distinct buyer count, the non-null buyer count and the joined row count. The repeated payment changes the last two counts at store 1. Removing the sole payment at store 2 leaves one joined row and zero buyers. The program also checks the paired differences, risk, repeated-attempt probabilities and audit calculation discussed in the article.
