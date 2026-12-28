import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  FLAG_CALLS,
  chooserOf,
  downLabel,
  flagCallFigure,
  guideById,
  outcomes,
  pathToView,
  penaltyById,
  placeName,
  termMarker,
  type Answer,
  type FlagCall,
} from "@football/content";
import { sitePath, viewHref } from "../lib/url";
import Cites from "./Cites";
import NextLink from "./NextLink";
import Text from "./Text";
import WholeField from "./WholeField";

const GUIDE = guideById["accept-or-decline"];
const ANSWERS: { id: Answer; name: string }[] = [
  { id: "accept", name: "Accept" },
  { id: "decline", name: "Decline" },
];

function verdict(c: FlagCall, answer: Answer) {
  if (c.best === "close") return "A close call. Good coaches could choose either one.";
  return answer === c.best ? `Yes. Most teams ${c.best} here.` : `Most teams ${c.best} here.`;
}

/** A play with a flag on it. The reader sees both outcomes, and takes the penalty or keeps the play. */
export default function FlagExplorer({ children }: { children?: ReactNode }) {
  const [at, setAt] = useState(0);
  const [answer, setAnswer] = useState<Answer>();
  const result = useRef<HTMLHeadingElement>(null);
  const mark = termMarker();
  const call = FLAG_CALLS[at];
  const next = outcomes(call);
  const team = chooserOf(call);
  const last = at === FLAG_CALLS.length - 1;

  // The page is static HTML, so a play named in the address applies after it loads.
  useEffect(() => {
    const view = pathToView(sitePath(location));
    if (view?.kind === "flag") setAt(FLAG_CALLS.findIndex((c) => c.id === view.id));
  }, []);
  useEffect(() => {
    if (answer) result.current?.focus({ preventScroll: true });
  }, [answer]);

  const go = (to: number) => {
    setAt(to);
    setAnswer(undefined);
    history.replaceState(null, "", viewHref({ kind: "flag", id: FLAG_CALLS[to].id }));
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="screen guide drive flag">
      <div className="bar">{children}</div>
      <div className="app">
        <div className="stage">
          <div className="title">
            <div className="name">
              <h1>{GUIDE.name}</h1>
              <p className="muted">
                Made-up play {at + 1} of {FLAG_CALLS.length}
              </p>
            </div>
            <div className="ctrl">
              <div className="steps needs-js">
                <button type="button" aria-label="Previous play" disabled={!at} onClick={() => go(at - 1)}>
                  ←
                </button>
                <button type="button" aria-label="Next play" disabled={last} onClick={() => go(at + 1)}>
                  →
                </button>
              </div>
            </div>
          </div>
          <WholeField figure={flagCallFigure(call)} />
        </div>
        <aside id="info" aria-label="Your decision" tabIndex={0}>
          <div className="play">
            <h2>
              {downLabel(call.before)} at {placeName(call.before.yard)}
            </h2>
            <p>
              <Text parts={mark(call.text)} /> <b>You coach {team}. Do you take the penalty?</b>
            </p>
          </div>
          <div className="answers" role="group" aria-label={`${team}'s choice`}>
            {ANSWERS.map(({ id, name }) => (
              <button key={id} type="button" aria-pressed={answer === id} onClick={() => setAnswer(id)}>
                <span>{name}</span>
                <b>{downLabel(next[id])}</b>
                <span>at {placeName(next[id].yard)}</span>
              </button>
            ))}
          </div>
          {answer && (
            <div className="outcome">
              <h3 ref={result} tabIndex={-1}>
                {verdict(call, answer)}
              </h3>
              {ANSWERS.map(({ id, name }) => (
                <p key={id}>
                  <b>{name}:</b> <Text parts={mark(call.why[id])} />
                </p>
              ))}
              <button type="button" className="next" onClick={() => go(last ? 0 : at + 1)}>
                {last ? "Start again" : "Next play"}
              </button>
            </div>
          )}
          <div className="no-js">
            {FLAG_CALLS.map((c) => (
              <section key={c.id}>
                <h3>
                  {downLabel(c.before)}: {penaltyById[c.foul].name}
                </h3>
                <p>{c.text}</p>
                {ANSWERS.map(({ id, name }) => (
                  <p key={id}>
                    <b>
                      {name}, {downLabel(outcomes(c)[id])}:
                    </b>{" "}
                    {c.why[id]}
                  </p>
                ))}
                <p>{c.best === "close" ? "This is a close call." : `Most teams ${c.best}.`}</p>
              </section>
            ))}
          </div>
          {GUIDE.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.text.map((t) => (
                <p key={t}>
                  <Text parts={mark(t)} />
                </p>
              ))}
            </section>
          ))}
          <Cites
            cites={GUIDE.sections.flatMap((s) =>
              (s.rules ?? []).map((rule) => ({ field: "sections", source: "rulebook", rule })),
            )}
          />
          <NextLink topic="penalties" id={GUIDE.id} />
        </aside>
      </div>
    </div>
  );
}
