# Semantic Query Processing Engines

These standards supplement the [Living Surveys instructions](../AGENTS.md) for the SQPE subject. Follow [collection maintenance](../MAINTENANCE.md#semantic-query-processing). Paths below are relative to `sqpe/` unless stated otherwise. The [catalog](catalog/data/), [research notes](references/README.md), [People directory](docs/PEOPLE.md) and [newsletter](docs/NEWSLETTER.md) belong to this subject. The collection provides the shared layout and deployment.

## Editorial voice

Apply the [collection’s academic writing standard](../AGENTS.md#academic-writing) to all SQPE material, including the survey, field guide, system comparisons, catalog, newsletter and research notes. Use the precise technical language of leading database and AI papers. Treat `references/state-of-the-art.md` as a starting point for checking primary sources. Write an original synthesis. Distinguish evidence, interpretation, limitations and open questions.

Explain the database decision a technique changes. For example, when discussing a proxy filter, identify which tuples bypass the expensive predicate, which errors the proxy can introduce and how the evaluation accounts for them. Remove formulaic AI prose, unsupported praise and generic summaries. Do not invent citations, credentials, authorship claims, review work, benchmark results or guarantees.

## Project identity

Keep the project focused on its subject and contributors. Do not add assistant or development-tool branding, generated-by notices, production-process boilerplate, or tool attribution to website content, documentation, commit messages, pull requests, release notes, or assets. These standards apply to all subsequent work.

Keep scholarly citations faithful to their sources. Do not alter a paper's title to satisfy a branding preference; resolve whether to retain or exclude the citation instead.

## Evidence

Verify claims against primary sources. Separate publication-record review, full-paper review, implementation inspection, and independent reproduction. Preserve specific limitations without repeating generic disclaimers. Attribute vendor claims and distinguish them from independent evidence. Never present proposed work as completed.

## Design

Use restrained academic typography, readable spacing, clear information hierarchy, and a neutral palette. Avoid decorative gradients, fashionable accent colors, stock motifs, unnecessary animations, and marketing-style layouts. Visuals should explain the subject or help readers navigate it.

## Delivery

Run `npm run check` from the repository root. After visual changes use `npm run dev` there to inspect the integrated [SQPE pages](http://127.0.0.1:4178/sqpe/) at narrow and wide widths. The subject build is an intermediate preview. Publish and verify only through the [collection release procedure](../MAINTENANCE.md#publication).

## Survey article

An editor-approved revision updates the [survey directory](survey/) and [collection lock](../sqpe-lock.json) together. Scheduled reviews maintain the working survey and other resources separately.

Open with the research problem, its roots in database systems, the scope of the literature and the organizing argument. Introduce a running example after establishing the problem. Write an independent survey. Keep site operations and review schedules out of the article and its footnotes.

Organize the taxonomy around the choices available to a query processor. Distinguish the requested relation or estimate, the physical alternatives, the evidence used to choose a plan and the criterion used to assess its result. Compare complete engines separately from individual access paths, serving systems, benchmarks and product interfaces. Give each principal proposal a cited technical discussion. Account for related work where it explains a decision or an evaluation, including the boundaries of what the work establishes. See the [coverage procedure](docs/SURVEY.md#coverage-and-comparison).

Write the public survey for data management researchers and practitioners. Assume familiarity with relations, query plans and database systems. Use clear language, define semantic operators precisely and explain decisions with concrete data, executable reasoning and worked plans. Develop a coherent account of the field, including its relation to classical query processing, operator semantics, system families, reference architecture, access paths, optimization, execution, evaluation and open problems. Use the strongest sections, comparisons and diagrams in `references/state-of-the-art.md` as research leads. Check primary sources and synthesize the evidence in original prose.

Maintain a journal-quality LaTeX article in the typographic tradition of ACM and IEEE database publications. Include a concise abstract, numbered sections, informative figures with captions, legible tables, typeset equations where useful, and a linked bibliography. Discuss each figure in the text and explain the inference the reader should draw from it. Keep the web article and PDF consistent. Never imply publication by, endorsement by or peer review at a journal. Credit the listed editors, initially Oktie Hassanzadeh. Keep the editor list extensible and synchronize the last-updated date across the article, PDF and BibTeX.

On the PDF, place the editor credit in a small, unnumbered footnote on the first page. Keep the title area free of bylines. Omit the site address throughout the PDF, including running heads, prose, metadata and hyperlinks. Retain the stable URL and editor list in the web citation and BibTeX. Include a concise, factual AI disclosure in the first-page note and on the web article. Describe the actual contributions without product names or unverified claims of human review. Keep any scholarly conflicts of interest separate.

Keep exactly one public PDF at `survey/survey.pdf`. Replace it in place for an approved article revision and use that file’s Git history for previous versions. Never generate dated filenames, separate edition directories or an archive of duplicate PDFs. Catalog and newsletter checks preserve the survey. Follow [survey maintenance](docs/SURVEY.md) for publication. Review the argument and evidence, compile LaTeX, inspect rendered pages at reading size and check both wide and narrow web layouts. Fix poor line breaks, unreadable labels, collisions, clipped content, broken references and unbalanced pages before publication. Preserve the prior PDF if review or compilation fails. Never fall back to a generic report or text dump.
