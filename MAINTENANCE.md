# Maintaining the collection

## Research review

Record the last completed literature check separately from the article revision. For Text-to-SQL Evaluation and Tabular Representation Learning use the `checked` date in the subject’s own `catalog/records.json`. Each file contains the complete `records` array for that subject. Examine primary publication records, proceedings, relevant preprint revisions, official benchmark repositories and submitted corrections. Check authors and dates, resolve duplicate versions and state what the evidence supports. A failed search does not establish that a field was quiet.

Add verified sources to the applicable `records` array. Use the exact byline in publication order. The corresponding People directory and JSON index are built from these names and works. A work shared by two subjects is maintained separately in each. Names and contributions are never inferred across subjects. The catalog marks sources absent from its published article as catalog only. Keep cited IDs stable and check byline corrections against the original publication. Change `checked` only after completing the review. Include the primary sources and rationale in the commit. Changes to a survey require the publication procedure below. The subjects can have different review intervals.

The public directories at `/catalogs/` and `/people/` link to each area and show search counts separately. The old `/catalog/` route redirects to `/catalogs/`. Original machine-readable downloads under `/catalog/catalog.*` remain generated for existing clients. Edit only the subject records.

## Article revisions

1. Edit the subject module. Copy any newly discussed catalog records into its dated references, retaining the corresponding subject records and IDs. Review any differences between the article bibliography and the catalog. Cite each contribution in context with `[@key]`. Preserve published section IDs, work identifiers, disclosures and original titles. Review the technical argument and the numerical examples against primary evidence.
2. Set the actual revision date in `collection.mjs` and update the subject's review date. Update the entry in `updatesFor` in `pages.mjs` to describe the substantive change. Preserve earlier published update entries when advancing an edition. Keep AI assistance and scholarly interests separate.
3. Run `npm run typeset` with Tectonic and a populated TeX cache. The renderer uses the acmart class, listings, balance, TikZ and tabularx. To populate a new machine's cache with the official Tectonic bundle, run the same command with `SURVEY_TEX_ONLINE=1`. Check the compiled pages at reading size, including the editor footnote, examples, diagrams, tables, captions, page breaks, reference targets and final page balance. Preserve the previous edition on failure. Commit only the one stable PDF and its publication record per subject.
4. Run `npm run check`. Inspect the web views at phone and desktop widths. Confirm the PDF hashes, citation dates and hyperlinks. The article module supplies the web article, linked bibliography, PDF and BibTeX. Catalog edits never rewrite that edition.

## Semantic query processing

The [SQPE project](sqpe/) includes its catalog, research notes, profiles, people, newsletter, survey, preview build and tests. The web citation and BibTeX link to the same [published PDF](https://livingsurveys.org/sqpe/survey/survey.pdf). For an editor-approved revision, follow the [survey procedure](sqpe/docs/SURVEY.md) and update the article, sources, publication record, PDF and lock together. The release checksum in `sqpe-lock.json` protects the published edition. The source revision fields document the import. They are not build inputs.

The collection renders the published article at [the subject root](https://livingsurveys.org/sqpe/). The old web path `/sqpe/survey/` redirects there. PDF and BibTeX files keep their original paths under `/sqpe/survey/`. The field guide begins at [Overview](https://livingsurveys.org/sqpe/overview/) in the subject’s More menu. `sqpe.mjs` applies the shared page templates to the subject preview during the collection build. Check the integrated article, author permalinks, catalog search and system comparisons when changing the source markup.

Read the [SQPE editorial standards](sqpe/AGENTS.md) before editing this subject. To refresh the SQPE catalog, run `npm --prefix sqpe/catalog test`, commit the two authoritative catalog data files first on the working branch, then run `npm --prefix sqpe ci --ignore-scripts` and `npm --prefix sqpe run catalog:update`. The synchronization step reads the latest local commit for the catalog data and updates the checksums, bylines and pinned snapshot. Include both commits in the release. The collection build rejects stale snapshots.

## Publication

The repository root configuration deploys only the `living-surveys` Worker on `livingsurveys.org`. From a clean checkout, run `npm run check`, inspect the release and run `npx wrangler deploy --config wrangler.jsonc` with an authorized Cloudflare account. Then run `npm run verify` to compare the deployed pages, feeds, downloads, redirects and missing-page responses with the checked build. If DNS was just configured, `VERIFY_DNS=1.1.1.1 npm run verify` can check the published addresses while the local resolver refreshes. HTTPS verification remains enabled.

GitHub Actions checks changes. Deployment is a separate step.

Maintain semantic query processing in this repository. Use [SQPE review procedures](sqpe/docs/AUTOMATION.md) and the [newsletter policy](sqpe/docs/NEWSLETTER.md) for subject-specific work. The repository root is the only deployment target. The nested preview is an intermediate build.
