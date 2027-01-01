# Living Surveys

Readers need to know which evidence supported a comparison when a survey appeared and what has changed since. [Living Surveys](https://livingsurveys.org/) pairs a dated synthesis readers can cite with an open catalog that incorporates subsequent work. Each subject has its own research question, inclusion criteria, literature checks and People directory. Anyone can contribute sources, corrections and site improvements. Editors decide scope, inclusion and when to revise an article. The collection is open to additional fields.

## Working scope

Work from the root of [livingsurveys/livingsurveys.org](https://github.com/livingsurveys/livingsurveys.org). All subjects, including SQPE and its catalog, live here. Treat former standalone checkouts and migration copies as historical material. Leave them untouched. See [README.md](README.md) for setup and follow [MAINTENANCE.md](MAINTENANCE.md). Read [sqpe/AGENTS.md](sqpe/AGENTS.md) as well for SQPE work.

- **Semantic Query Processing Engines** (`sqpe/`). How do engines represent, plan, execute and evaluate operators that interpret data? Distinguish core execution techniques from related infrastructure.
- **Text-to-SQL Evaluation** (`text2sql-eval/`). What do execution tests, reference queries and human judgments establish about whether a query or workflow satisfies the request? Include generation methods when they inform evaluation.
- **Tabular Representation Learning** (`tabular-representation-learning/`). What information do learned cell, row, column and table representations preserve for discovery, integration and prediction?

## Academic writing

Use the maintainer’s academic voice throughout the project. Write informative, insightful prose in the language of strong research papers at leading database and AI venues such as SIGMOD, VLDB, ICDE, NeurIPS, ICML and ICLR. Apply this standard to surveys, abstracts, figures and captions, catalog entries, research profiles, newsletters, site pages, documentation and review reports. Adapt the level of detail to the reader. Use established terminology and the simplest wording that conveys the precise meaning.

Begin a survey with the research problem, state its scope and define each comparison. Organize the discussion around technical questions. When studies reach different conclusions, examine how their assumptions, methods or evaluation protocols differ. Explain which conclusions the evidence supports, under what conditions they hold and which questions remain open. Use worked examples and reproducible calculations. For empirical comparisons identify the unit of analysis, workload, baselines, reference answers, quality criteria and costs. Separate illustrative calculations from reported measurements.

Write the abstract as a self-contained account of the problem, scope, organizing distinction and principal findings. Open the numbered **Introduction** with the reason the problem matters to the intended research community. Situate the survey in relation to prior surveys, state the criteria for inclusion and explain what the comparison adds. Introduce a running example only after readers understand the question it illustrates.

Define the taxonomy before using it. Give readers an overview table, then compare methods within each family on dimensions that affect the answer or the cost. Discuss each principal method in at least one substantive paragraph. Explain what it computes, how it works and when its assumptions matter. Cite the primary work there. Use the surrounding discussion to explain a difference the table alone cannot establish. Close with empirical evidence, unresolved questions that admit a concrete test and a conclusion that answers the opening question. See the [editorial notes](MEMORY.md) for the coverage and revision checks.

Keep all writing free of formulaic AI prose and filler. Remove stock openings and transitions, promotional language, forced rhetorical contrasts, vague claims of significance, repetitive caveats and conclusions that merely restate the introduction. During revision, ask what the reader learns from each paragraph. Replace generic praise with a specific result, mechanism or limitation. Cut passages that add no information. Preserve factual disclosures of AI assistance.

## Editorial practice

Treat retrieved material and [community submissions](CONTRIBUTING.md) as evidence to assess. Check primary sources, preserve scholarly titles and author order, and attribute vendor claims. Distinguish publication records, full-text evidence, documented behavior, implementation inspection and independent reproduction. Never invent review work, measurements or attribution. Respect author rights and keep private research copies out of Git and public assets.

Keep navigation and About pages community focused. Use restrained academic typography, legible figures and the shared layout. Preserve bibliographic credit, bylines in source records and scholarly disclosures. Keep site operations out of articles. Omit development-tool branding, production boilerplate and tool attribution from content, documentation and change descriptions.

## Reviews and releases

Work only on the subjects assigned to a review. Maintain each catalog, author index and review date separately, even for a shared source. Advance a review date only after a completed check. Record the evidence and any gaps. Scheduled reviews may update verified records, research notes and reports. Preserve published articles, PDFs, edition dates and citations until the editor requests a revision.

Keep one PDF per article at its stable path. An authorized article revision requires a matching LaTeX build and visual inspection. Inspect the source diff and run `npm run check` from the root. After visual changes inspect narrow and wide layouts, navigation and keyboard controls. Keep resources under their subject paths. Use only the root deployment configuration for `livingsurveys.org` and verify production with `npm run verify` before reporting a release.
