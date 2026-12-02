# Windows 11 console guide measurement

The existing download CTA, in every active locale, emits
`guide_download_click` only with analytics consent. A same-tab click can
hand off the caption-independent source to the matching localized download
page once, for up to 90 seconds. There are no new URL parameters. Subsequent
download events retain their existing meanings and campaign attribution.

## GTM / GA4 rollout

The public GTM container currently uses explicit event triggers, so updating
the website alone does not make this measurement reportable.

1. In GTM, add data layer v2 variables for `guide_id`, `guide_locale`, and
   `guide_placement`. Add a GA4 event tag and exact Custom Event trigger
   for `guide_download_click`. Use the existing GA4 stream and require
   `analytics_storage` consent. Do not mark this event as a key event.
2. Map the three parameters on the new tag and on the existing
   `download_page_open`, `download_intent`, and `direct_download_click`
   tags. Preserve their existing parameters and triggers. Unattributed
   events clear the guide fields rather than inheriting a previous click.
3. Register the three event-scoped GA4 dimensions if absent. Verify in a test
   property or with collector requests intercepted, not with synthetic
   production events. Confirm no request on consent denial, one request per
   intended event on grant, and no guide fields on a direct download visit
   unrelated to a guide.
4. Compare equal completed windows after both website and GTM publication.
   Show CTA clicks, attributed download page opens, and direct installer
   clicks separately, by source locale and placement. Do not sum
   `download_intent` with `direct_download_click` or report either as
   installations. Modified clicks can be counted without matching arrivals;
   nonconsenting users are not included.
