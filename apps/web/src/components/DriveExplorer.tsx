import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { DRIVE_STEPS, pathToView, playIndex, stepFigure } from "@football/content";
import { isPhone, swipeProps } from "../lib/gestures";
import { sitePath, viewHref } from "../lib/url";
import WholeField from "./WholeField";

const LAST = DRIVE_STEPS.length - 1;

/** One drive that the reader steps through. `children` is the row of tabs. */
export default function DriveExplorer({ children }: { children?: ReactNode }) {
  const [index, setIndex] = useState(0);
  const { play, situation, spot, score } = DRIVE_STEPS[index];
  const list = useRef<HTMLOListElement>(null);
  const info = useRef<HTMLElement>(null);
  const touch = useRef(null);

  const go = useCallback((next: number) => {
    const to = Math.max(0, Math.min(next, LAST));
    setIndex(to);
    // Fifteen steps back would trap the reader, so a step replaces the address.
    history.replaceState(null, "", viewHref({ kind: "drive", playId: DRIVE_STEPS[to].play.id }));
  }, []);

  // The page is static HTML, so a play named in the address applies after it loads.
  useEffect(() => {
    const view = pathToView(sitePath(location));
    if (view?.kind === "drive") setIndex(playIndex(view.playId));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || (e.target as Element).closest?.("nav, input, select")) return;
      if (e.key === "ArrowRight") go(index + 1);
      if (e.key === "ArrowLeft") go(index - 1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [go, index]);

  // On a computer the list scrolls by itself. Keep the current play in sight.
  useEffect(() => {
    const box = list.current;
    const item = box?.querySelector<HTMLElement>("[aria-current]");
    if (box && item && !isPhone()) box.scrollTop = item.offsetTop - box.clientHeight / 2;
  }, [index]);

  return (
    <div className="screen lesson">
      <div className="bar">{children}</div>
      <div className="app">
        <div
          className="stage"
          {...swipeProps(touch, (direction) => {
            if (isPhone() && direction !== "down") go(index + (direction === "left" ? 1 : -1));
          })}
        >
          <div className="title">
            <div className="name">
              <h1>How the game works</h1>
              <p className="muted">
                One drive, play {index + 1} of {LAST + 1}
              </p>
            </div>
            <div className="ctrl">
              <div className="steps needs-js">
                <button
                  type="button"
                  aria-label="Previous play"
                  disabled={index === 0}
                  onClick={() => go(index - 1)}
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next play"
                  disabled={index === LAST}
                  onClick={() => go(index + 1)}
                >
                  →
                </button>
              </div>
            </div>
          </div>
          <dl className="bug">
            <div className="blue">
              <dt>Blue</dt>
              <dd key={score} className={play.points ? "up" : ""}>
                {score}
              </dd>
            </div>
            <div className="gold">
              <dt>Gold</dt>
              <dd>0</dd>
            </div>
            <div>
              <dt>Down</dt>
              <dd>{situation}</dd>
            </div>
            <div>
              <dt>Ball on</dt>
              <dd>{spot}</dd>
            </div>
          </dl>
          <WholeField figure={stepFigure(DRIVE_STEPS, index)} />
        </div>
        <aside id="info" aria-label="About this play" ref={info}>
          <div className="play" aria-live="polite">
            <h2>{play.call}</h2>
            <p className="result">{play.result}</p>
            <h3>Why?</h3>
            <p>{play.why}</p>
            {play.learn && <p className="learn">{play.learn}</p>}
          </div>
          <button type="button" className="next needs-js" onClick={() => go(index === LAST ? 0 : index + 1)}>
            {index === LAST ? "Start again" : "Next play"}
          </button>
          <h2 className="list-title">The whole drive</h2>
          <ol className="plays" ref={list}>
            {DRIVE_STEPS.map((s, i) => (
              <li key={s.play.id}>
                <button type="button" aria-current={i === index ? "step" : undefined} onClick={() => go(i)}>
                  <b>{s.situation}</b> <span>{s.play.call}</span>
                </button>
                <p className="no-js">
                  {s.play.result} {s.play.why} {s.play.learn}
                </p>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </div>
  );
}
