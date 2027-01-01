# Survey maintenance

Keep the [working survey](../references/state-of-the-art.md) separate from the [published article](https://livingsurveys.org/sqpe/). Editors authorize an article revision separately from scheduled reviews. Update the [edition lock](../../sqpe-lock.json) with the approved publication. Follow the [collection procedure](../../MAINTENANCE.md) for releases. Commands below use the `sqpe/` working directory unless indicated otherwise.

## Public article

Write for a reader who understands relations and physical plans. Open the introduction with the research problem and its consequences for query processing. Explain what previous surveys cover, which work qualifies for inclusion and what this comparison contributes. Introduce the running example when defining the operators. Revisit it when comparing a join with a semijoin, a proxy with direct evaluation, or a set with an estimated count. Distinguish calculations on illustrative data from measurements in the literature.

Maintain the journal structure, numbered sections, equations, worked SQL and informative figures. State the inference from each figure in the text. Keep labels readable at the final column width and distinguish marks without relying on color. Preserve the editor credit. This is an independent Living Surveys publication.

Assess new evidence against the article’s scope and selection criteria. Revise comparisons when a result changes the conditions under which a technique applies, what it costs or how it can be evaluated. Keep the running example consistent across sections. Attribute empirical findings, state the evidence inspected and distinguish the article’s own examples from published results. Retain the exact titles of cited works. Update `aiDisclosure` to reflect actual AI contributions and `disclosure` for editorial interests. The PDF places the credit and AI disclosure in a small first-page footnote. Check that no site address appears in the PDF text, links or metadata. The web citation retains the stable URL.

The article source contains the title, ordered editors, abstract, keywords, sections and disclosures. Section blocks are paragraphs, subheadings, code listings, three-column tables, figures or equations. Cite papers in paragraphs or table cells with `[@catalog-id]`, for example `[@lotus]`. Numbering follows first mention. The evidence notes in `survey/sources.json` identify each cited version, its byline, source URL, catalog identifiers and supporting evidence. Pin arXiv versions. Manuals, artifacts and foundational work can have their own entries. For a new citation, check the primary source, the catalog record and the paper’s complete byline in People. Preserve existing section IDs and references during routine reviews. Changes to the editor list or title require a separate editorial revision. Each editor has `given` and `family` fields and an optional `personId` for the People link.

Every proposal includes the article and a separate `report.article` with `status` (`updated` or `unchanged`), `summary` and `sources`. For revisions, use checked primary URLs from the main source report and include the source of each new citation. Leave the source unchanged when the evidence warrants no revision. The article’s last-updated date identifies the edition. When the text and bibliography are unchanged, the page and PDF also give the date of the last revision.

## Coverage and comparison

Reconcile the published bibliography, working bibliography, catalog and foundational references by persistent identifier and version. A paper can introduce both an engine and a benchmark. Describe each contribution in context and cite the paper once in the bibliography. Preserve distinct studies of the same system. Record the mapping from each catalog ID to the discussion and the evidence inspected. Check missing bylines and ambiguous titles against primary records. A product manual supports a statement about the documented interface. An evaluation of an engine requires separate evidence.

Make the unit of comparison explicit. For a join, report whether the method recovers pairs, witnesses, qualifying left records or a statistic. For a cascade, identify the decisions delegated, the relevant reference, the distribution sampled for calibration and the work charged for it. For a cache, distinguish reuse of computation from reuse of a prior decision. Trace an example through at least two plausible plans and explain which observation would distinguish them. Use the same input, units and reference when computing a difference.

Read the abstract, introduction, overview table and conclusion together. A database researcher should be able to identify the same question in each. Verify that each table is discussed, each core method is explained and the empirical evidence supports the scope of the conclusion. Keep the review ledger and publication instructions outside the paper. The [December 31 review](../references/revision/README.md) illustrates the comparison and coverage checks for the December 2026 edition.

## Publishing one PDF

Use the [file history](https://github.com/livingsurveys/livingsurveys.org/commits/main/sqpe/survey/survey.pdf) to retrieve earlier versions. Commit exactly one PDF at `survey/survey.pdf`. Never add dates to filenames or maintain a second archive. The stable public paths are `/sqpe/survey/survey.pdf` and `/sqpe/survey/survey.bib`. The BibTeX lists the editors and records the full last-updated date.

For publication, use Node.js 22 or later and [Tectonic](https://tectonic-typesetting.github.io/book/latest/installation/index.html) on PATH. The current layout was tested with Tectonic 0.17.0. Check with `tectonic --version`. If needed, install the official prebuilt executable for the runner in a temporary directory on PATH. On Linux x86-64, the following uses the release’s published checksum and installs without administrator privileges.

```sh
texdir="$(mktemp -d)"
release="$(gh api repos/tectonic-typesetting/tectonic/releases/latest --jq .tag_name)"
asset="$(gh api "repos/tectonic-typesetting/tectonic/releases/tags/$release" --jq '.assets[].name | select(endswith("-x86_64-unknown-linux-gnu.tar.gz"))')"
gh release download "$release" --repo tectonic-typesetting/tectonic --pattern "$asset" --dir "$texdir"
digest="$(gh api "repos/tectonic-typesetting/tectonic/releases/tags/$release" --jq ".assets[] | select(.name == \"$asset\") | .digest")"
printf '%s  %s\n' "${digest#sha256:}" "$texdir/$asset" | sha256sum --check - &&
  tar -xzf "$texdir/$asset" -C "$texdir" tectonic &&
  export PATH="$texdir:$PATH"
tectonic --version
```

The first compilation needs the TeX bundle for `acmart`, TikZ, listings and tables. Keep standard network and certificate settings. With a populated cache, `SURVEY_TEX_OFFLINE=1` limits compilation to cached resources. Ordinary builds, tests and deployment use the committed PDF and require no TeX installation. If typesetting or review fails, retain the previous publication and report the failure. Never substitute a generic document.

For an editor-approved revision, edit `survey/article.json` and `survey/sources.json` and run `npm run survey:publish -- YYYY-MM-DD` using the actual date. Format the article and `survey/publication.json` with Prettier. The subject build compares the article, references, LaTeX source and PDF against the publication record. It generates the web article and BibTeX using that same record.

Review the PDF before committing. Render all pages at reading size, for example with `pdftoppm -scale-to 1450 -png survey/survey.pdf "$texdir/page"`. Inspect both columns, floats, diagram labels, captions, section breaks, mathematical symbols, links, references and the balance of the last page. Recompute worked examples. For the approved edition, update `edition` and `pdfSha256` in the root `sqpe-lock.json` and preserve the import history. Run `npm run check` from the repository root. Check the integrated page on a phone-sized viewport and a desktop, including the contents, navigation, figures, citation and file history. Confirm that editor names and dates agree in all three formats. Commit the sources, publication record, lock and single PDF together. Production verification compares the deployed bytes with the checked build.

## Working survey

Read the entire relevant section before editing. Use the document's established academic voice, scope, heading hierarchy, prose, comparison tables, inline citations, Mermaid diagrams and SQL examples. Integrate verified developments into the appropriate discussion and reference categories; do not append an unrelated news digest, replace the document wholesale, or mechanically copy catalog summaries. Update comparisons and diagrams only when the evidence changes them. Preserve existing sections and reference entries. Report a correction that requires removing historical content for separate review.

Review gaps between the survey, catalog, published newsletters and pending developments on every site run. Open primary evidence before introducing or changing factual claims. Describe evidence at the depth actually inspected. An abstract supports a publication-scope summary, not detailed claims about proofs, implementation behavior or reproduced results. Keep discovery dates separate from publication dates, and identify older omissions accurately.

For a substantive update, keep the existing `_Last updated: Month D, YYYY. See the [Changelog](#changelog)._` format and add a row to `### Timeline` within the final `## Changelog` section. Preserve all previous rows and the historical notes that follow the table. The new row records the review date, themes or sources added, and the depth of evidence checked. A no-change review leaves the document and date untouched and explains the result in `report.survey`. Do not manufacture changes to make the document appear recently reviewed.

Every proposal includes the Markdown file, even when unchanged, and `report.survey` with `status` (`updated` or `unchanged`), `summary`, and `sources` (primary URLs also present in the run's main source report). New links require checked evidence. Validation rejects missing sections or table headers, lost code/diagram fences, altered historical changelog content, missing dated update notes, date-only changes, and changed documents reported as unchanged. Structural checks cannot determine prose quality or establish factual correctness; diff and source review remain required.

The importer derives the citation inventory from the survey's `## References` section. It preserves existing citation text, record IDs and import-time line numbers; it does not renumber historical provenance when preceding prose grows. A new reference must start with a Markdown link to an exact catalog primary URL or verified alias. The importer adds a matching inventory row and provenance entry without advancing an existing record's verification date for a citation-only change. It rejects unresolved references. Add the verified catalog record or alias first; never invent a placeholder source to make validation pass.

Reconcile changes with [catalog records](../catalog/data/) and the reference inventory. Use the [snapshot procedure](../../MAINTENANCE.md#semantic-query-processing) and rerun collection checks from the root. Preserve the published files if compilation, verification or editorial review fails.
