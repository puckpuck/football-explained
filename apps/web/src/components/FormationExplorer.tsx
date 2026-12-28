import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import {
  FORMATIONS,
  formationById,
  hasLine,
  isOffense,
  lineReport,
  pathToView,
  positionNote,
  type Formation,
  type Kind,
  type Side,
} from "@football/content";
import { formationHref, sitePath } from "../lib/url";
import { isPhone, swipeProps } from "../lib/gestures";
import { keepPage } from "../lib/offline";
import Field, { type Selection } from "./Field";

const SIDES: Record<Side, string> = { offense: "Offense", defense: "Defense", special: "Special teams" };
const FIRST: Record<Side, string> = { offense: "11-personnel", defense: "4-3-over", special: "kickoff" };

const KINDS: Record<Kind, [one: string, many: string]> = {
  OL: ["offensive lineman", "offensive linemen"],
  QB: ["quarterback", "quarterbacks"],
  RB: ["running back", "running backs"],
  TE: ["tight end", "tight ends"],
  WR: ["wide receiver", "wide receivers"],
  DL: ["defensive lineman", "defensive linemen"],
  LB: ["linebacker", "linebackers"],
  DB: ["defensive back", "defensive backs"],
};

type Fact = "spot" | "when" | "why" | "risk" | "answer";
const FACTS: Record<Side, [Fact, string][]> = {
  offense: [
    ["spot", "How to spot it"],
    ["when", "When teams use it"],
    ["why", "Why it works"],
    ["risk", "What it gives up"],
    ["answer", "How defenses respond"],
  ],
  defense: [
    ["spot", "How to spot it"],
    ["when", "When it is used"],
    ["why", "Why it works"],
    ["risk", "Where it is weak"],
  ],
  special: [
    ["spot", "How to spot it"],
    ["when", "When teams use it"],
    ["why", "Why it works"],
    ["risk", "What can go wrong"],
    ["answer", "Key detail"],
  ],
};

const onSide = (side: Side) => FORMATIONS.filter((f) => f.side === side);
const groupsOf = (side: Side) => [...new Set(onSide(side).map((f) => f.group))];
export const pageTitle = (f: Formation) => `${f.name} explained | Football Explained`;

function Legend({ formation: f }: { formation: Formation }) {
  if (f.side === "special")
    return (
      <div className="key">
        <span>
          <i style={{ background: "var(--ol)" }} />
          circles: kicking team
        </span>
        <span>
          <i className="sq" style={{ background: "var(--db)" }} />
          squares: receiving or defending team
        </span>
      </div>
    );
  return (
    <div className="key">
      {(Object.keys(KINDS) as Kind[]).map((k) => {
        const n = f.pos.filter((p) => p[3] === k).length;
        return (
          n > 0 && (
            <span key={k}>
              <i className={isOffense(k) ? "" : "sq"} style={{ background: `var(--${k.toLowerCase()})` }} />
              {n} {KINDS[k][n > 1 ? 1 : 0]}
            </span>
          )
        );
      })}
    </div>
  );
}

export default function FormationExplorer({ initialId }: { initialId: string }) {
  const [id, setId] = useState(initialId);
  const formation = formationById[id];
  const [opponentId, setOpponentId] = useState(formation.vs[0]);
  const [selection, setSelection] = useState<Selection>(null);
  const [last, setLast] = useState({ ...FIRST, [formation.side]: id });
  const opponent = formationById[opponentId] ?? null;
  const list = useRef<HTMLElement>(null);
  const info = useRef<HTMLElement>(null);
  const touch = useRef(null);

  /** The path of the page on screen. */
  const shown = useRef("");
  useEffect(() => {
    shown.current = location.pathname;
  }, [id]);

  const show = useCallback((next: string, against?: string) => {
    const f = formationById[next];
    setId(next);
    setOpponentId(against ?? f.vs[0]);
    setSelection(null);
    setLast((l) => ({ ...l, [f.side]: next }));
    document.title = pageTitle(f);
  }, []);

  /** Each formation has its own page. Switch in place, but keep the address and the Back button correct. */
  const go = useCallback(
    (next: string) => {
      if (next !== id) {
        history.pushState(null, "", formationHref(next));
        keepPage();
      }
      show(next);
    },
    [id, show],
  );
  const link = (next: string) => ({
    href: formationHref(next),
    onClick: (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      go(next);
    },
  });
  const step = useCallback(
    (by: number) => {
      const all = onSide(formation.side);
      go(all[(all.indexOf(formation) + by + all.length) % all.length].id);
    },
    [formation, go],
  );

  // The page is static HTML, so an opponent in the address applies after it loads.
  useEffect(() => {
    const view = pathToView(sitePath(location));
    if (view?.kind === "formation" && view.opponentId) setOpponentId(view.opponentId);
  }, []);

  useEffect(() => {
    const onPop = () => {
      // A link to a section of this page also fires this event. It must not reset the diagram.
      if (location.pathname === shown.current) return;
      shown.current = location.pathname;
      const view = pathToView(sitePath(location));
      show(
        view?.kind === "formation" ? view.id : initialId,
        view?.kind === "formation" ? view.opponentId : undefined,
      );
    };
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, [show, initialId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelection(null);
      if (e.altKey || e.ctrlKey || e.metaKey || (e.target as Element).closest?.("select, input, textarea"))
        return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClick = (e: globalThis.MouseEvent) => {
      if (!(e.target as Element).closest("#pop, .p, .los")) setSelection(null);
    };
    addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [step]);

  // Keep the current item visible in the list without scrolling the page.
  useEffect(() => {
    info.current?.scrollTo(0, 0);
    const box = list.current;
    const item = box?.querySelector("[aria-current]");
    if (!box || !item) return;
    const a = item.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    if (a.top < b.top) box.scrollTop += a.top - b.top - 30;
    else if (a.bottom > b.bottom) box.scrollTop += a.bottom - b.bottom + 30;
  }, [id]);

  const lineTeam = [formation, opponent].find((f) => f && hasLine(f));
  let popup = null;
  if (selection === "line" && lineTeam) {
    const r = lineReport(lineTeam);
    popup = {
      title: "How it meets the line rules",
      body: (
        <>
          <p>
            <b>On the line ({r.on.length}):</b> {r.on.join(", ")}. <b>Off the line ({r.off.length}):</b>{" "}
            {r.off.join(", ")}.
          </p>
          <p>{r.notes.join(" ")}</p>
        </>
      ),
    };
  } else if (selection && selection !== "line") {
    const ownTeam = isOffense(formation.pos[0][3]) ? 0 : 1;
    const f = selection.team === ownTeam ? formation : opponent;
    if (f) {
      const [title, body] = positionNote(f.pos[selection.index], f.side);
      popup = { title, body };
    }
  }

  return (
    <div className="screen">
      <div className="bar">
        <nav className="tabs" aria-label="Phase of the game">
          {(Object.keys(SIDES) as Side[]).map((s) => (
            <a key={s} {...link(last[s])} aria-current={s === formation.side ? "true" : undefined}>
              {SIDES[s]}
            </a>
          ))}
        </nav>
        <div className="more">
          <a href="#stats">Stats</a>
          <a href="#terms">Terms</a>
          <a href="#sources">Sources</a>
        </div>
      </div>
      <div
        className="app"
        {...swipeProps(touch, (direction, target) => {
          if (!isPhone() || direction === "down" || target.closest("#pop, select")) return;
          step(direction === "left" ? 1 : -1);
        })}
      >
        <nav id="list" aria-label="Formations" ref={list}>
          {groupsOf(formation.side).map((g) => (
            <div key={g}>
              <h3>{g}</h3>
              {onSide(formation.side)
                .filter((f) => f.group === g)
                .map((f) => (
                  <a key={f.id} {...link(f.id)} aria-current={f.id === id ? "page" : undefined}>
                    {f.name}
                  </a>
                ))}
            </div>
          ))}
        </nav>
        <div className="stage">
          <div className="title">
            <div className="name">
              <h1>{formation.name}</h1>
              <p className="muted">{formation.aka}</p>
            </div>
            <div className="ctrl">
              <div className="picks">
                <label htmlFor="jump">Formation</label>{" "}
                <select id="jump" value={id} onChange={(e) => go(e.target.value)}>
                  {groupsOf(formation.side).map((g) => (
                    <optgroup key={g} label={g}>
                      {onSide(formation.side)
                        .filter((f) => f.group === g)
                        .map((f) => (
                          <option key={f.id} value={f.id}>
                            {f.name}
                          </option>
                        ))}
                    </optgroup>
                  ))}
                </select>
                <label htmlFor="vs">Opponent</label>
                <select
                  id="vs"
                  value={opponentId}
                  onChange={(e) => {
                    setOpponentId(e.target.value);
                    setSelection(null);
                  }}
                >
                  {formation.vs.map((v) => (
                    <option key={v} value={v}>
                      {formationById[v].name}
                    </option>
                  ))}
                  <option value="">Hide opponent</option>
                </select>
              </div>
              <div className="steps">
                {" "}
                <button type="button" aria-label="Previous formation" onClick={() => step(-1)}>
                  ←
                </button>
                <button type="button" aria-label="Next formation" onClick={() => step(1)}>
                  →
                </button>
              </div>{" "}
            </div>
          </div>
          <Field
            formation={formation}
            opponent={opponent}
            selection={selection}
            onSelect={setSelection}
            popup={popup}
          />
          <Legend formation={formation} />
          <p id="hint">
            {(formation.zones || formation.man) &&
              "Shaded areas are zones, dashed white lines are man coverage, and arrows show where defenders go. "}
            Select a player to see his job
            {lineTeam ? ", or the dashed yellow line to see how the offense meets the line rules." : "."}
            <span className="phone"> Swipe left or right to change the formation.</span>
          </p>
        </div>
        <aside id="info" aria-label="About this formation" tabIndex={0} ref={info}>
          <p id="sum">{formation.sum}</p>
          <div className="facts">
            {FACTS[formation.side].map(([key, heading]) => (
              <div key={key}>
                <h2>{heading}</h2>
                <p>{formation[key]}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
