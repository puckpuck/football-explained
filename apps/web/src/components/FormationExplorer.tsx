import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import {
  FORMATIONS,
  NO_OPPONENT,
  ROLES,
  against,
  findLesson,
  formationById,
  hasLine,
  isOffense,
  lineReport,
  pathToView,
  termMarker,
  type Formation,
  type Kind,
  type Side,
  type View,
} from "@football/content";
import { formationHref, sitePath, viewHref } from "../lib/url";
import { isPhone, swipeProps } from "../lib/gestures";
import { keepPage } from "../lib/offline";
import Cites from "./Cites";
import NextLink from "./NextLink";
import Text from "./Text";
import { rolePopup } from "./rolePopup";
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
        const n = f.players.filter((p) => p.kind === k).length;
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

/** Topics that show what happens after the snap from this formation. */
function related(f: Formation): [string, View][] {
  if (f.side === "special") return [];
  if (f.side === "offense")
    return [
      ["See routes and passing concepts", { kind: "topic", id: "routes" }],
      ["See running plays", { kind: "topic", id: "run-game" }],
    ];
  return findLesson("coverages", f.id)
    ? [[`Watch ${f.name} in motion`, { kind: "lesson", topic: "coverages", id: f.id }]]
    : [["See coverages and blitzes", { kind: "topic", id: "coverages" }]];
}

/** The same letter can mean different jobs, so spell out each one. It also works without JavaScript. */
function Letters({ formation: f }: { formation: Formation }) {
  const seen = new Map(f.players.map((p) => [p.role, p.label]));
  return (
    <details className="letters">
      <summary>What each letter means</summary>
      <dl>
        {[...seen].map(([role, label]) => (
          <div key={role}>
            <dt>
              {label}: {ROLES[role].name}
            </dt>
            <dd>{ROLES[role].job}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

function LineRules({ formation }: { formation: Formation }) {
  const r = lineReport(formation);
  return (
    <>
      <p>
        <b>On the line ({r.on.length}):</b> {r.on.join(", ")}. <b>Off the line ({r.off.length}):</b>{" "}
        {r.off.join(", ")}.
      </p>
      <p>{r.notes.join(" ")}</p>
    </>
  );
}

export default function FormationExplorer({ initialId }: { initialId: string }) {
  const [id, setId] = useState(initialId);
  const base = formationById[id];
  const [opponentId, setOpponentId] = useState(base.vs[0]);
  const [highlight, setHighlight] = useState<string[]>();
  // A defense moves to match the offense across from it, whichever of the two the reader is studying.
  const formation = against(base, opponentId);
  const opponent = opponentId === NO_OPPONENT ? null : against(formationById[opponentId], id);
  const [selection, setSelection] = useState<Selection>(null);
  const [last, setLast] = useState({ ...FIRST, [formation.side]: id });
  const list = useRef<HTMLElement>(null);
  const info = useRef<HTMLElement>(null);
  const touch = useRef(null);

  /** The path of the page on screen. */
  const shown = useRef("");
  useEffect(() => {
    shown.current = location.pathname;
  }, [id]);

  const show = useCallback((next: string, view?: View | null) => {
    const f = formationById[next];
    const extra = view?.kind === "formation" ? view : undefined;
    setId(next);
    setOpponentId(extra?.opponentId ?? f.vs[0]);
    setHighlight(extra?.highlight);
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
  /** Keep the opponent in the address, so that a reload or a shared link shows the same picture. */
  const changeOpponent = (next: string) => {
    setOpponentId(next);
    setSelection(null);
    const opponentId = next === base.vs[0] ? undefined : next;
    history.replaceState(null, "", viewHref({ kind: "formation", id, opponentId, highlight }));
  };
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
      const all = onSide(base.side);
      go(all[(all.indexOf(base) + by + all.length) % all.length].id);
    },
    [base, go],
  );

  // The page is static HTML, so an opponent or players named in the address apply after it loads.
  useEffect(() => {
    const view = pathToView(sitePath(location));
    if (view?.kind === "formation" && (view.opponentId || view.highlight)) show(view.id, view);
  }, [show]);

  useEffect(() => {
    const onPop = () => {
      // A link to a section of this page also fires this event. It must not reset the diagram.
      if (location.pathname === shown.current) return;
      shown.current = location.pathname;
      const view = pathToView(sitePath(location));
      show(view?.kind === "formation" ? view.id : initialId, view);
    };
    addEventListener("popstate", onPop);
    return () => removeEventListener("popstate", onPop);
  }, [show, initialId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelection(null);
      if (
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        (e.target as Element).closest?.("select, input, textarea, .p, .los, #pop")
      )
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
    popup = { title: "How it meets the line rules", body: <LineRules formation={lineTeam} /> };
  } else if (selection && selection !== "line") {
    const ownTeam = isOffense(formation.players[0].kind) ? 0 : 1;
    const f = selection.team === ownTeam ? formation : opponent;
    const player = f?.players.find((p) => p.id === selection.id);
    if (player) popup = rolePopup(player);
  }

  const mark = termMarker();
  return (
    <div className="screen formation">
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
          <a href={viewHref({ kind: "terms" })}>Terms</a>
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
              <div className="picks needs-js">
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
                    changeOpponent(e.target.value);
                  }}
                >
                  {formation.vs.map((v) => (
                    <option key={v} value={v}>
                      {formationById[v].name}
                    </option>
                  ))}
                  <option value={NO_OPPONENT}>Hide opponent</option>
                </select>
              </div>
              <div className="steps needs-js">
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
            highlight={highlight}
            onSelect={setSelection}
            popup={popup}
          />
          <Legend formation={formation} />
          <p id="hint">
            {[formation, opponent].some((f) => f?.zones || f?.man) &&
              "Shaded areas are zones, and dashed white lines are man coverage. White arrows lead to zones, and yellow arrows are pass rushers. "}
            {formation.drawing && `${formation.drawing} `}
            <span className="needs-js">
              Select a player to see his job
              {lineTeam ? ", or the dashed yellow line to see how the offense meets the line rules." : "."}
              <span className="phone"> Swipe left or right to change the formation.</span>
            </span>
          </p>
        </div>
        <aside id="info" aria-label="About this formation" tabIndex={0} ref={info}>
          <p id="sum">
            <Text parts={mark(formation.sum)} />
          </p>
          <div className="facts">
            {FACTS[formation.side].map(([key, heading]) => (
              <div key={key}>
                <h2>{heading}</h2>
                <p>
                  <Text parts={mark(formation[key] ?? "")} />
                </p>
              </div>
            ))}
          </div>
          {related(formation).map(([text, view]) => (
            <p key={text}>
              <a className="next" href={viewHref(view)}>
                {text}
              </a>
            </p>
          ))}
          <Letters formation={formation} />
          {hasLine(formation) && (
            <details className="letters">
              <summary>How it meets the line rules</summary>
              <LineRules formation={formation} />
            </details>
          )}
          <Cites cites={formation.cites ?? []} />
          <NextLink topic="formations" id={formation.id} />
        </aside>
      </div>
    </div>
  );
}
