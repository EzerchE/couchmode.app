import { activeLocales, type LocaleId } from "@/i18n/config";
import { hasAnalyticsConsent } from "@/lib/consent";

export const measuredGuideId = "guide-windows-console";
const key = "cm_guide_download_v1";
const ttl = 90_000;

export type GuideDownloadAttribution = {
  guide_id: typeof measuredGuideId;
  guide_locale: LocaleId;
  guide_placement: "guide_actions";
};

export function guideDownloadAttribution(locale: LocaleId): GuideDownloadAttribution {
  return { guide_id: measuredGuideId, guide_locale: locale, guide_placement: "guide_actions" };
}

export function clearGuideDownloadAttribution() {
  try {
    window.sessionStorage.removeItem(key);
  } catch {
    // Storage can be blocked; the link and download must still work.
  }
}

export function rememberGuideDownload(locale: LocaleId, path: string) {
  if (!hasAnalyticsConsent()) return;
  try {
    window.sessionStorage.setItem(key, JSON.stringify({ locale, path, at: Date.now() }));
  } catch {
    // Click tracking does not depend on storage.
  }
}

export function takeGuideDownload(locale: LocaleId, path: string): GuideDownloadAttribution | undefined {
  if (!hasAnalyticsConsent()) return;
  try {
    const raw = window.sessionStorage.getItem(key);
    if (!raw) return;
    window.sessionStorage.removeItem(key);
    const entry = JSON.parse(raw);
    if (entry?.locale !== locale || !activeLocales.some((item) => item.id === locale)) return;
    const age = Date.now() - entry.at;
    if (typeof entry.at !== "number" || !Number.isFinite(age) || age < 0 || age >= ttl) return;
    if (typeof entry.path !== "string" || entry.path.replace(/\/$/, "") !== path.replace(/\/$/, "")) return;
    return guideDownloadAttribution(locale);
  } catch {
    return;
  }
}
