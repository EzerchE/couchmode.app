import { MicrosoftStoreIcon } from "@/components/MicrosoftStoreIcon";
import { useLocaleContent } from "@/i18n/content";
import { trackDistributionIntent } from "@/lib/analytics";
import { useMicrosoftStoreUrl } from "@/lib/campaign-attribution";
import { MICROSOFT_STORE_LABEL, MICROSOFT_STORE_VERSION } from "@/lib/channels";

export function MicrosoftStoreLink({
  placement,
}: {
  placement: "hero" | "final_cta" | "download_page";
}) {
  const url = useMicrosoftStoreUrl();
  const { surfaces } = useLocaleContent();
  const download = surfaces.download;
  if (download?.kind !== "download") throw new Error("Missing Store installation copy");
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackDistributionIntent("microsoft_store", placement, MICROSOFT_STORE_VERSION, url)
      }
      className="inline-flex items-center justify-center gap-3 rounded-full glass px-5 py-2 text-left text-foreground transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <MicrosoftStoreIcon className="h-5 w-5 shrink-0" />
      <span>
        <span className="block text-sm font-semibold leading-tight">{MICROSOFT_STORE_LABEL}</span>
        <span className="block text-xs text-muted-foreground">
          {download.payload.installation.storeEdition} · {MICROSOFT_STORE_VERSION}
        </span>
      </span>
    </a>
  );
}
