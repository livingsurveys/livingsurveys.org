# Newsletter maintenance

The [newsletter](https://livingsurveys.org/sqpe/newsletter/) provides dated reports on research and product developments. Issues have stable date-based URLs. The [newsletter feed](https://livingsurveys.org/sqpe/newsletter/feed.xml) and [subject feed](https://livingsurveys.org/sqpe/feed.xml) include published issues.

## Sources and state

`data/newsletter.json` contains source-linked developments, issues and the publication policy. Each development has a stable ID for the specific event, an event date, research/product classification, direct/adjacent relevance, original summaries and catalog links. A preprint, journal publication and substantial revision can be distinct events, but mirrored announcements and repeated discovery of the same event are not.

`data/newsletter-state.json` records the last completed check, pending development IDs and the last issue verified on production. Run `npm run newsletter:status` to inspect publication readiness and pending developments. Never advance `lastDeployedIssue` merely because a build, commit or upload succeeded.

## Review and publication

Recheck pending developments against primary sources. Require at least three distinct substantive developments, including one directly relevant to semantic query processing. Research items require a catalog record and reviewed contributor coverage. Attribute product claims to their source. Distinguish the event date from the discovery date and retain older context separately.

If the threshold is met, use the publication date as the issue ID. Preserve earlier issues and avoid duplicating IDs. Otherwise retain pending developments. Preserve the survey, PDF and citation during newsletter checks.

Use the [collection release procedure](../../MAINTENANCE.md#publication). Run `npm --prefix sqpe run newsletter:verify -- YYYY-MM-DD` from the root to check the selected issue, archive, feeds and catalog data against the integrated build. Record publication only after verification. Keep pending work available for recovery if any check fails.
