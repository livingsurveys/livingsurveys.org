# Review of A Survey of Semantic Query Processing Engines

**December 31, 2026**

The [article](../../survey/article.json) and [source notes](../../survey/sources.json) document the revision of the December 24 edition. The [working survey](../state-of-the-art.md) retains the original bibliography and history.

## Findings

The December 24 article explains the distinction between an operator and its physical implementation. Its 46 references leave much of the evidence for choosing among implementations outside the article. In particular, a reader cannot recover the assumptions behind several alternatives for calibrating a cascade, selecting a plan during execution or reusing labels after a change of predicate. It is also difficult to tell which experimental results concern the quality of a decision, the cost of a query or the throughput of a model server.

The revision starts from a problem in query optimization. Two candidate plans can differ in the relation they produce yet be equivalent for the operator that consumes it. Sections 2–4 define the information required by a query and classify engines by what their optimizers can inspect. Sections 5–10 compare access paths, plan selection, approximation, serving and maintenance. Section 11 describes the controls available through SQL products. Sections 12–14 separate experimental evidence about execution from evidence about constructing data or generating a query. The last two sections identify testable questions and draw conclusions for engine design.

Three examples illustrate how the choice of reference changes the interpretation.

- **Join recall.** In Figure 1 the two candidate generators have identical pair recall. Their incident recalls are one third and one. Section 8 derives the inclusion probabilities for a sample of pairs and shows why expanding the number of distinct incidents by the pair sampling fraction is biased.
- **Cascade guarantees.** [Marchant et al.](https://arxiv.org/abs/2611.35595v1) test joint precision and recall for LOTUS and F1 for ScaleDoc. The same decisions can satisfy one target and violate the other. Section 8 reports the statistical procedure and gives a numerical example.
- **Workload composition.** In [SWAN-AISQL](https://arxiv.org/abs/2612.10198v2), Table 3 reports 14 queries with different request counts. Subtracting the SWAN-AISQL counts from the PLOP-DP counts gives 2,334 requests saved, with 2,033 from Query 17. Section 12 states how identical requests were replayed and what constituted a correct answer.

## Coverage

| Input                                                                | Reconciliation                                                                                                                |
| -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| December 24 article                                                  | All 46 citations, ten section identifiers, four figures and five equations retained                                           |
| [Imported bibliography](../../catalog/data/reference-inventory.json) | All 163 citations mapped through 156 distinct catalog identifiers, preserving import line numbers                             |
| [Catalog](../../catalog/data/records.json)                           | 170 records mapped to 168 bibliographic entries                                                                               |
| [People directory](../../data/people.json)                           | Author order checked for all 146 works, including MOAR and Quail                                                              |
| December 31 article                                                  | 16 sections, 25 tables and 200 references cited in the prose. Of the table rows, 133 link directly to individual discussions. |

The [JEVDB paper](https://arxiv.org/abs/2610.02046v1) introduces both JEVDB and Shelob. The two catalog records point to the same paper, discussed separately in Sections 3 and 12. The older Snowflake LLM functions address resolves to the [Cortex AI Functions reference](https://docs.snowflake.com/en/user-guide/snowflake-cortex/aisql). These two pairs account for the difference between record and reference counts.

The other 32 references comprise three classical sources from the earlier edition, four further papers on query processing and related surveys, the [MOAR article](https://www.vldb.org/pvldb/vol19/p3062-shankar.pdf), the [Quail engineering report](https://fsdatalab.github.io/blog/introducing-quail/), the published Bench-U study, seven project or repository pages and fifteen additional product sources. A citation count includes documentation and different versions of a study. It cannot be interpreted as a count of distinct systems.

## Source reconciliation and limits

- The original RankLLM identifier resolves to Spatial-RAG. The discussion and bibliography use [RankLLM, arXiv:2505.19284v1](https://arxiv.org/abs/2505.19284v1). The catalog identifier is retained as a lookup key. The [Wander Join citation](https://doi.org/10.1145/2882903.2915235) uses the original title, _Wander Join: Online Aggregation via Random Walks_.
- The [UDA-Bench preprint](https://arxiv.org/abs/2510.27119v1) reports 240 queries over five collections. The [published Bench-U study](https://www.vldb.org/pvldb/vol19/p2398-deng.pdf) reports 608 over six and has a revised byline. The [repository](https://github.com/Chandrika2527/UDA-Bench) describes the latter workload. The two versions have separate references.
- [PLOP](https://arxiv.org/abs/2604.09944v2) appears under the earlier name Horrila in the working history. The article uses the revised title. [SemPipes](https://arxiv.org/abs/2602.05134v2), [Larch](https://arxiv.org/abs/2606.07923v2), [Continuous Prompts](https://arxiv.org/abs/2512.03389v2) and SWAN-AISQL cite the second preprint versions. For arXiv entries the year denotes initial submission and the link identifies the version examined.
- The September 29 CADENZA newsletter entry includes a second publisher link that belongs to [SemBench](https://doi.org/10.14778/3811243.3811249). The [CADENZA publication](https://doi.org/10.1145/3837103) has a different identifier. The historical newsletter, catalog and contributor records were left intact. A subsequent metadata review should address these discrepancies at their sources.

The evidence notes distinguish passages inspected in papers, records or abstracts, project documentation and indexed release notes. Claims drawn from abstracts concern the proposed technique or the authors’ stated evaluation. No experiments were rerun. Counts, ratios and examples calculated for the article are distinguished from measurements reported by the authors. The 117 arXiv links identify specific versions. Undated product manuals can change after the review date.

## Verifying coverage

Run `npm run check` from the collection root. The edition tests check that each reference appears in the discussion and that links from comparison tables resolve. The [publication record](../../survey/publication.json) stores the numbered bibliography, revision date and checksums. The [survey procedure](../../docs/SURVEY.md) describes how to revise the article and reproduce the PDF.
