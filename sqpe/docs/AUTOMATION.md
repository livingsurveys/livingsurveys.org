# SQPE maintenance in Living Surveys

The SQPE subject is maintained in [the collection repository](https://github.com/livingsurveys/livingsurveys.org). The root GitHub Actions workflow checks the collection. It does not schedule research or deploy pages. The [collection procedure](../../MAINTENANCE.md) describes publication and production verification.

## Subject review

1. Check the publication record, original paper or official documentation for each candidate. Record what the evidence establishes, distinguishing a new result from another version of a known work. Reconcile related announcements and retain persistent record IDs.
2. Edit [catalog records and inventory](../catalog/data/) together. For papers, verify the byline and contributor identities using [People](PEOPLE.md). Check related [newsletter items](NEWSLETTER.md). Preserve existing issue IDs and descriptions.
3. Check the [working survey](../references/README.md) for relevant changes. Editors authorize revisions of the [published survey](SURVEY.md) separately. Changes to catalog metadata or review dates leave the edition date and PDF unchanged.
4. Refresh the catalog snapshot according to the [collection procedure](../../MAINTENANCE.md). Inspect the diff and run `npm run check` from the root. A partial or blocked search does not establish that the literature is unchanged.

## Release checks

Review both the subject and collection navigation. Check [the survey](https://livingsurveys.org/sqpe/), [catalog](https://livingsurveys.org/sqpe/catalog/), [People](https://livingsurveys.org/sqpe/people/) and applicable feeds. Verify publication before recording an issue or review as deployed. A completed build alone does not establish publication.
