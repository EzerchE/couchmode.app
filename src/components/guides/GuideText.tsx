import { Fragment } from "react";
import type { SurfaceId } from "@/i18n/config";
import { useLocaleContent } from "@/i18n/content";

export function GuideParagraph({ text }: { text: string }) {
  if (text.startsWith("1. ")) {
    return (
      <ol className="list-decimal space-y-3 pl-6 marker:font-semibold marker:text-primary">
        {text.split("\n").map((line) => (
          <li key={line}><GuideText text={line.replace(/^\d+\. /, "")} /></li>
        ))}
      </ol>
    );
  }
  if (text.startsWith("| ")) {
    const [headers, , ...rows] = text.split("\n").map((line) =>
      line.slice(1, -1).split("|").map((cell) => cell.trim()),
    );
    return (
      <table className="w-full table-fixed text-left text-sm leading-6 [overflow-wrap:anywhere] sm:text-base">
        <thead className="bg-white/5 text-foreground">
          <tr>{headers.map((label) => <th key={label} scope="col" className="p-3 first:w-2/5">{label}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(([name, use]) => (
            <tr key={name} className="border-b border-white/10 align-top">
              <th scope="row" className="p-3 font-medium"><GuideText text={name} /></th>
              <td className="p-3"><GuideText text={use} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  return text.startsWith("### ") ? (
    <h3 className="text-lg font-semibold text-foreground">
      <GuideText text={text.slice(4)} />
    </h3>
  ) : (
    <p><GuideText text={text} /></p>
  );
}

// Only inline links are supported here; guide layout stays in the shared renderer.
export function GuideText({ text }: { text: string }) {
  const content = useLocaleContent();
  const parts = text.split(/(\[[^\]\n]+\]\([^\s)]+\))/g);
  return parts.map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^\s)]+)\)$/);
    if (!link) return <Fragment key={index}>{part}</Fragment>;
    const [, label, target] = link;
    const href = target.startsWith("content:")
      ? content.relativeHref(target.slice(8) as SurfaceId, "", true)
      : target.startsWith("https://")
        ? target
        : undefined;
    if (!href) throw new Error(`Unresolved guide link: ${target}`);
    return (
      <a
        key={index}
        href={href}
        className="text-primary underline underline-offset-4 hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        {label}
      </a>
    );
  });
}
