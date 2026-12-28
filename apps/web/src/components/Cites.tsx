import { sourceById, type Citation } from "@football/content";

/** Names the sources behind a page. One source can support several claims, so each shows once. */
export default function Cites({ cites }: { cites: Citation[] }) {
  if (!cites.length)
    return <p className="note">This page is general football knowledge, not taken from a source.</p>;
  const ids = [...new Set(cites.map((c) => c.source))];
  return (
    <p className="note">
      {ids.length > 1 ? "Sources: " : "Source: "}
      {ids.map((id, i) => {
        const rules = [...new Set(cites.flatMap((c) => (c.source === id && c.rule) || []))];
        const { publisher, page, url } = sourceById[id];
        return (
          <span key={id}>
            {i > 0 && "; "}
            <a href={url}>
              {publisher}, {page}
            </a>
            {rules.length > 0 && `, rule ${rules.join(" and ")}`}
          </span>
        );
      })}
      . The rest is general football knowledge.
    </p>
  );
}
