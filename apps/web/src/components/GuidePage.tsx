import { useState, type ReactNode } from "react";
import { GUIDES, TOPICS, guideById } from "@football/content";
import { viewHref } from "../lib/url";
import Cites from "./Cites";
import WholeField from "./WholeField";

/** A guide. A phone shows each picture with its text. A computer shows one large picture beside all the text. */
export default function GuidePage({ id, children }: { id: string; children?: ReactNode }) {
  const { name, summary, sections, topicId } = guideById[id];
  const pages = GUIDES.filter((l) => l.topicId === topicId);
  const next = pages[pages.findIndex((l) => l.id === id) + 1];
  const figures = sections.flatMap((s, i) => (s.figure ? [i] : []));
  const [shown, setShown] = useState(figures[0]);
  const cites = [
    ...sections.flatMap((s) =>
      (s.rules ?? []).map((rule) => ({ field: "sections", source: "rulebook", rule })),
    ),
    ...(guideById[id].cites ?? []),
  ];
  return (
    <div className="screen guide">
      <div className="bar">{children}</div>
      <div className={`app${figures.length ? "" : " text-only"}`}>
        <div className="stage">
          <div className="title">
            <div className="name">
              <h1>{name}</h1>
              <p className="muted">{summary}</p>
            </div>
          </div>
          {figures.length > 0 && (
            <div className="big">
              <WholeField figure={sections[shown].figure!} />
            </div>
          )}
        </div>
        <aside id="info" aria-label="Guide" tabIndex={0}>
          {sections.map((s, i) => (
            <section key={s.heading} className={i === shown && figures.length > 1 ? "shown" : ""}>
              <h2>{s.heading}</h2>
              {s.figure && (
                <div className="small">
                  <WholeField figure={s.figure} />
                </div>
              )}
              {s.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
              {s.points && (
                <ul>
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
              {s.figure && figures.length > 1 && (
                <button
                  type="button"
                  className="show needs-js"
                  aria-pressed={i === shown}
                  onClick={() => setShown(i)}
                >
                  {i === shown ? "On the field now" : "Show on the field"}
                </button>
              )}
            </section>
          ))}
          <Cites cites={cites} />
          <a
            className="onward"
            href={viewHref(next ? { kind: "guide", id: next.id } : { kind: "topic", id: topicId })}
          >
            {next ? `Next: ${next.name}` : `Back to ${TOPICS.find((t) => t.id === topicId)!.name}`}
          </a>
        </aside>
      </div>
    </div>
  );
}
