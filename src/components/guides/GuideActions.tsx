import { Download, MessageCircle } from "lucide-react";
import { useRouter } from "@tanstack/react-router";
import { REDDIT_URL, trackRedditClick } from "@/lib/community";
import type { LocaleId, SurfaceId } from "@/i18n/config";
import { trackEvent } from "@/lib/analytics";
import {
  guideDownloadAttribution,
  measuredGuideId,
  rememberGuideDownload,
} from "@/lib/guide-download-attribution";
import { useLocaleContent } from "@/i18n/content";
import { type GuideHubPayload } from "@/i18n/packets";
import { conversionCopy } from "@/i18n/conversion-copy";

// Deliberately compact and separate from the article body. Guides end on their
// own topic-specific note instead of inheriting a repeated promotional ending.
export function GuideActions({
  copy,
  locale,
  contentId,
  inline = false,
}: {
  copy: GuideHubPayload["article"]["actions"];
  locale: LocaleId;
  contentId: SurfaceId;
  inline?: boolean;
}) {
  const router = useRouter();
  const { relativeHref } = useLocaleContent();
  const downloadHref = relativeHref("download", "", true);
  if (!downloadHref) throw new Error(`Missing guide download href for ${locale}`);
  const placement = inline ? "controller_setup" : "guide_actions";
  const download = (
    <a
      href={downloadHref}
      onClick={(event) => {
        if (contentId !== measuredGuideId || event.defaultPrevented) return;
        const tracked = trackEvent("guide_download_click", {
          ...guideDownloadAttribution(locale, placement),
          placement,
          target: downloadHref,
        });
        if (
          tracked &&
          event.button === 0 &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.shiftKey &&
          !event.altKey
        ) {
          rememberGuideDownload(locale, downloadHref, placement);
          // Keep the document alive while GA4 sends its queued click.
          event.preventDefault();
          router.history.push(downloadHref);
        }
      }}
      className={
        inline
          ? "font-medium text-primary underline underline-offset-4"
          : "inline-flex items-center gap-2 rounded-full bg-aurora px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
      }
    >
      {!inline && <Download className="h-4 w-4" />}
      {copy.downloadLabel}
    </a>
  );
  if (inline)
    return (
      <p className="mt-5 leading-7">
        {conversionCopy[locale].setup} {download}
      </p>
    );
  return (
    <aside
      aria-label={copy.ariaLabel}
      className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-card/65 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
    >
      <p className="text-sm text-muted-foreground">{copy.supportingText}</p>
      <div className="flex flex-wrap gap-2">
        {download}
        <a
          href={REDDIT_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackRedditClick("guide")}
          className="inline-flex items-center gap-2 rounded-full border border-[#ff6b35]/35 bg-card px-4 py-2.5 text-sm font-medium text-foreground transition hover:-translate-y-0.5 hover:border-[#ff6b35]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6b35]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <MessageCircle className="h-4 w-4 text-[#ff6b35]" />
          {copy.redditLabel}
        </a>
      </div>
    </aside>
  );
}
