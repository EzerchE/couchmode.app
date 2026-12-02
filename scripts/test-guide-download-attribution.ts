import assert from "node:assert/strict";
import { trackDistributionIntent, trackEvent } from "../src/lib/analytics";
import {
  clearGuideDownloadAttribution,
  guideDownloadAttribution,
  rememberGuideDownload,
  takeGuideDownload,
} from "../src/lib/guide-download-attribution";

const storage = new Map<string, string>();
const browser = {
  location: { pathname: "/de/couchmode-herunterladen/", search: "?utm_id=seo_test" },
  sessionStorage: {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
    removeItem: (key: string) => storage.delete(key),
  },
  dataLayer: [] as Record<string, unknown>[],
  dispatchEvent: () => true,
};
const grant = `cm_consent_v1=${encodeURIComponent(JSON.stringify({ analytics: true, advertising: false }))}`;
const doc = { cookie: "" };
Object.assign(globalThis, { window: browser, document: doc });
const path = browser.location.pathname;
const guide = guideDownloadAttribution("de");

rememberGuideDownload("de", path);
assert.equal(takeGuideDownload("de", path), undefined);
assert.equal(trackEvent("guide_download_click", guide), undefined);
assert.equal(storage.size, 0);
assert.deepEqual(browser.dataLayer, []);

doc.cookie = grant;
assert.deepEqual(trackEvent("guide_download_click", guide)?.properties, { page: path, ...guide });
rememberGuideDownload("de", path);
assert.deepEqual(takeGuideDownload("de", path.slice(0, -1)), guide);
assert.equal(takeGuideDownload("de", path), undefined);

rememberGuideDownload("de", path);
assert.equal(takeGuideDownload("tr", path), undefined);
assert.equal(takeGuideDownload("de", path), undefined);
rememberGuideDownload("de", path);
assert.equal(takeGuideDownload("de", "/download/"), undefined);
rememberGuideDownload("de", path);
storage.set("cm_guide_download_v1", JSON.stringify({ locale: "de", path, at: Date.now() - 90_001 }));
assert.equal(takeGuideDownload("de", path), undefined);

rememberGuideDownload("de", path);
doc.cookie = "";
assert.equal(takeGuideDownload("de", path), undefined);
clearGuideDownloadAttribution();
doc.cookie = grant;
assert.equal(takeGuideDownload("de", path), undefined);

trackDistributionIntent("direct", "download_page", "test", "https://example.com/setup.exe", guide);
for (const row of browser.dataLayer.slice(-2)) {
  assert.equal(row.guide_id, "guide-windows-console");
  assert.equal(row.guide_locale, "de");
  assert.equal(row.guide_placement, "guide_actions");
  assert.equal(row.placement, "download_page");
  assert.equal(row.campaign_id, "seo_test");
}
trackEvent("download_page_open");
assert.equal(browser.dataLayer.at(-1)?.guide_id, null);
assert.equal(browser.dataLayer.at(-1)?.guide_locale, null);
assert.equal(browser.dataLayer.at(-1)?.guide_placement, null);

console.log("PASS: consent, one-shot localized handoff, expiry, campaign preservation, and GTM reset");
