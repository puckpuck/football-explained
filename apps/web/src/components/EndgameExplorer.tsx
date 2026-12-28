import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ENDGAME_SCORE,
  ENDGAME_START,
  choicesFor,
  clockText,
  downText,
  endgameFigure,
  endgameSummary,
  kickLength,
  knownChoices,
  playEndgame,
  splitPath,
} from "@football/content";
import { sitePath, viewHref } from "../lib/url";
import WholeField from "./WholeField";

/** One good way to play it, for a reader without JavaScript. */
const EXAMPLE = playEndgame(["middle", "timeout", "sideline", "kick"]);

/** The end of a game. The reader makes each choice and sees what it does to the clock. */
export default function EndgameExplorer({ children, end }: Partial<Record<"children" | "end", ReactNode>>) {
  const [ids, setIds] = useState<string[]>([]);
  const [tries, setTries] = useState<string[]>([]);
  const steps = playEndgame(ids);
  const last = steps.at(-1);
  const state = last?.after ?? ENDGAME_START;
  const summary = state.end && endgameSummary(state);
  const heading = useRef<HTMLHeadingElement>(null);
  const chosen = useRef(false);

  const go = (next: string[]) => {
    chosen.current = true;
    setIds(next);
    const { end } = playEndgame(next).at(-1)?.after ?? ENDGAME_START;
    if (end && next.length > ids.length) {
      const { title } = endgameSummary(playEndgame(next).at(-1)!.after);
      setTries((t) => (t.includes(title) ? t : [...t, title]));
    }
    const view = next.length
      ? ({ kind: "endgame", choices: next } as const)
      : ({ kind: "topic", id: "clock" } as const);
    history.replaceState(null, "", viewHref(view));
  };

  // The page is static HTML, so choices named in the address apply after it loads.
  useEffect(() => {
    const named = knownChoices(splitPath(sitePath(location)).query.do?.split(",") ?? []);
    if (named.length) setIds(named);
  }, []);

  // The button that was pressed is gone, so move the focus to the result.
  useEffect(() => {
    if (chosen.current) heading.current?.focus({ preventScroll: true });
  }, [ids]);

  return (
    <div className="screen guide drive endgame">
      <div className="bar">{children}</div>
      <div className="app">
        <div className="stage">
          <div className="title">
            <div className="name">
              <h1>Clock and game management</h1>
              <p className="muted">You coach Blue. Down 3, 0:40 left</p>
            </div>
            <div className="ctrl">
              <div className="steps needs-js">
                <button
                  type="button"
                  aria-label="Undo the last choice"
                  disabled={!ids.length}
                  onClick={() => go(ids.slice(0, -1))}
                >
                  ←
                </button>
              </div>
            </div>
          </div>
          <dl className="bug">
            <div className="blue">
              <dt>Blue</dt>
              <dd>{ENDGAME_SCORE.blue}</dd>
            </div>
            <div className="gold">
              <dt>Gold</dt>
              <dd>{ENDGAME_SCORE.gold}</dd>
            </div>
            <div className={state.running || state.hurrying ? "running" : ""}>
              <dt>{state.running || state.hurrying ? "Running" : "Stopped"}</dt>
              <dd>{clockText(state.seconds)}</dd>
            </div>
            <div>
              <dt>Down</dt>
              <dd>{downText(state)}</dd>
            </div>
            <div>
              <dt>Timeouts</dt>
              <dd>{state.timeouts}</dd>
            </div>
          </dl>
          <WholeField figure={endgameFigure(steps)} />
        </div>
        <aside id="info" aria-label="Your choices" tabIndex={0}>
          <div className="play">
            <h2 ref={heading} tabIndex={-1}>
              {last ? last.choice.name : "What do you call?"}
            </h2>
            {last ? (
              <>
                <p className="math">{last.math}</p>
                <p>{last.text}</p>
              </>
            ) : (
              <p>
                A field goal ties the game. From here it is {100 - state.yard} + 18 = {kickLength(state)}{" "}
                yards, which is very long. Get closer before time runs out.
              </p>
            )}
          </div>
          {summary ? (
            <div className="outcome">
              <h3>{summary.title}</h3>
              {summary.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
              <button type="button" className="next" onClick={() => go([])}>
                Try another way
              </button>
            </div>
          ) : (
            <div className="choices needs-js" role="group" aria-label="Your choices">
              {choicesFor(state).map((c) => (
                <button key={c.id} type="button" onClick={() => go([...ids, c.id])}>
                  <b>{c.name}</b>
                  <span>{c.hint}</span>
                </button>
              ))}
            </div>
          )}
          {steps.length > 1 && (
            <>
              <h3>So far</h3>
              <ol className="log">
                {steps.map((s, i) => (
                  <li key={i}>
                    <b>{s.choice.name}</b> <span>{s.math}</span>
                  </li>
                ))}
              </ol>
            </>
          )}
          {tries.length > 1 && (
            <>
              <h3>Your tries</h3>
              <ul className="log">
                {tries.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </>
          )}
          <div className="no-js">
            <h3>One good way</h3>
            <ol className="log">
              {EXAMPLE.map((s) => (
                <li key={s.choice.id}>
                  <b>{s.choice.name}</b> {s.math}. {s.text}
                </li>
              ))}
            </ol>
          </div>
          <p className="note">
            This example is made up. Every pass is caught here, which never happens in a real game. The times
            are rounded: 6 seconds for a catch, and 15 to line up again. A kick is 17 or 18 yards longer than
            the distance to the goal line, and this page uses 18.
          </p>
          {end}
        </aside>
      </div>
    </div>
  );
}
