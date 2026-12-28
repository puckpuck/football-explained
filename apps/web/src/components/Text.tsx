import type { TextPart } from "@football/content";
import { termHref } from "../lib/url";

/**
 * Text with links on defined words. Without JavaScript, a link opens the Terms page. The script in
 * TermSheet.astro shows the definition in place, and reads it from the link.
 */
export default function Text({ parts }: { parts: TextPart[] }) {
  return (
    <>
      {parts.map((part, i) => {
        if (typeof part === "string") return part;
        const { id, term, meaning } = part.term;
        return (
          <a key={i} className="term" href={termHref(id)} data-term={term} data-meaning={meaning}>
            {part.text}
          </a>
        );
      })}
    </>
  );
}
