import { useEffect, useState, type ReactNode } from "react";
import {
  PENALTIES,
  SIGNALS_IN_USE,
  pathToView,
  penaltiesWithSignal,
  searchPenalties,
  signalById,
  type Penalty,
} from "@football/content";
import { sitePath, viewHref } from "../lib/url";
import NextLink from "./NextLink";
import SignalDrawing from "./SignalDrawing";

const GROUPS = [...new Set(PENALTIES.map((p) => p.group))];

function Row({ penalty: p }: { penalty: Penalty }) {
  return (
    <a href={viewHref({ kind: "penalty", id: p.id })}>
      <b>{p.name}</b>
      <span>{p.cost}</span>
    </a>
  );
}

/** Find a penalty by its name, or by what the referee does with his arms. `children` is the row of tabs. */
export default function PenaltyFinder({ children }: { children?: ReactNode }) {
  const [text, setText] = useState("");
  const [signalId, setSignalId] = useState<string>();
  // A phone shows one way to search at a time. A computer has room for both.
  const [mode, setMode] = useState<"name" | "signal">("name");

  useEffect(() => {
    const view = pathToView(sitePath(location));
    if (view?.kind !== "signal") return;
    setSignalId(view.id);
    setMode("signal");
  }, []);

  const pick = (id?: string) => {
    setSignalId(id);
    setText("");
    history.replaceState(
      null,
      "",
      viewHref(id ? { kind: "signal", id } : { kind: "topic", id: "penalties" }),
    );
  };
  const search = (next: string) => {
    if (signalId) pick();
    setText(next);
  };
  const choose = (next: "name" | "signal") => {
    setMode(next);
    search("");
  };

  const found = signalId ? penaltiesWithSignal(signalId) : searchPenalties(text);
  const all = !signalId && !text.trim();
  return (
    <div className={`screen guide finder by-${mode}${signalId ? " picked" : ""}`}>
      <div className="bar">{children}</div>
      <div className="app">
        <div className="stage">
          <div className="title">
            <div className="name">
              <h1>Penalties</h1>
              <p className="muted">What did the referee just call?</p>
            </div>
          </div>
          <div className="modes needs-js" role="group" aria-label="Way to search">
            <button type="button" aria-pressed={mode === "name"} onClick={() => choose("name")}>
              By name
            </button>
            <button type="button" aria-pressed={mode === "signal"} onClick={() => choose("signal")}>
              By signal
            </button>
          </div>
          <div className="signals needs-js" role="group" aria-label="What is he doing with his arms?">
            {SIGNALS_IN_USE.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={s.id === signalId}
                onClick={() => pick(s.id === signalId ? undefined : s.id)}
              >
                <SignalDrawing id={s.id} />
                <span>{s.name}</span>
              </button>
            ))}
          </div>
        </div>
        <aside id="info" aria-label="Penalties" tabIndex={0}>
          <div className="find needs-js">
            <label htmlFor="find">Name of the foul, or what you see</label>
            <input
              id="find"
              type="search"
              value={text}
              placeholder="Try: holding, or hands on hips"
              autoComplete="off"
              onChange={(e) => search(e.target.value)}
            />
          </div>
          {signalId && (
            <div className="picked-signal">
              <SignalDrawing id={signalId} />
              <div>
                <p>
                  <b>{signalById[signalId].name}</b>
                </p>
                <button type="button" onClick={() => pick()}>
                  Show all signals
                </button>
              </div>
            </div>
          )}
          <p className="count" role="status">
            {all ? "" : found.length === 1 ? "1 foul matches" : `${found.length} fouls match`}
          </p>
          <nav className="fouls" aria-label="Fouls">
            {all
              ? GROUPS.map((g) => (
                  <div key={g}>
                    <h2>{g}</h2>
                    {PENALTIES.filter((p) => p.group === g).map((p) => (
                      <Row key={p.id} penalty={p} />
                    ))}
                  </div>
                ))
              : found.map((p) => <Row key={p.id} penalty={p} />)}
          </nav>
          {!all && !found.length && (
            <p>Nothing matches “{text}”. Try one word, such as “holding”, or look for his signal.</p>
          )}
          <p className="note">This list covers the common fouls, not every foul in the rulebook.</p>
          <NextLink topic="penalties" />
        </aside>
      </div>
    </div>
  );
}
