# Contributing to Living Surveys

Anyone can [suggest a source, report a correction or describe a website problem](https://github.com/livingsurveys/livingsurveys.org/issues/new/choose). For a research suggestion, identify the subject, link the primary source, and explain which technical question or comparison the work informs. A table number, section or implementation version can make a claim easier to verify.

## Proposing a change

- For the two new surveys, add verified sources to the relevant subject in `reviews.json` under `additions`. Follow the reference format in the corresponding article module. Provide a stable ID, exact title, complete byline in source order, year, venue, primary URL, source type, note and evidence level.
- For SQPE, use the [catalog contribution guide](sqpe/catalog/CONTRIBUTING.md). The release editor refreshes the pinned data after the catalog changes are committed.
- For a correction, distinguish an error in our account from a new version of the cited paper. State the scope of the evidence. Publication records, full-text inspection, implementation inspection and independent reproduction support different conclusions.
- For a software or layout change, describe the affected task and add a test where practical. Check both narrow screens and desktop browsers.

Run `npm run check` before proposing a release. Keep private research copies, credentials and generated site output outside Git. Survey revisions require a matching PDF and citation. The editor decides on inclusion and publication.
