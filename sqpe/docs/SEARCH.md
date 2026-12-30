# Discovery and indexing

[Semantic Query Processing Engines](https://livingsurveys.org/sqpe/) is the canonical survey page. The subject’s [sitemap](https://livingsurveys.org/sqpe/sitemap.xml) is included in the [collection sitemap](https://livingsurveys.org/sitemap.xml). Each published page has one canonical URL. The article exposes its publication date, citation title, stable PDF URL and structured scholarly metadata. Research profiles describe the works they cite.

Run `npm run check` at the repository root to validate local links, fragments, canonical URLs and sitemap coverage. After deployment use `npm run verify` to compare the public pages, downloads, feeds, redirects and missing-page responses with the release.

The [subject feed](https://livingsurveys.org/sqpe/feed.xml) and [newsletter feed](https://livingsurveys.org/sqpe/newsletter/feed.xml) use permanent issue URLs. The collection publishes a [separate feed](https://livingsurveys.org/feed.xml) covering its subjects.

Use the current collection domain for indexing checks. Record submission and indexing results only after verifying them for that domain.
