import {
  useEffect,
  useLayoutEffect,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import { isOffense, type Formation } from "@football/content";
import { SNAP_VIEW, buildScene, pickTarget, type Marker } from "@football/field";
import { isPhone, scrollStyle, swipeProps } from "../lib/gestures";
import { ArrowHeads, Shapes } from "./Shapes";

/** What the reader selected: the line rules, or one player on one team. */
export type Selection = "line" | { team: 0 | 1; id: string } | null;

const onActivate = (fn: () => void) => ({
  onClick: fn,
  onKeyDown: (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fn();
    }
  },
});

function PlayerMarker(props: { marker: Marker; selected: boolean; lit: boolean; onSelect: () => void }) {
  const { marker: m, selected, lit, onSelect } = props;
  return (
    <g
      className={`p${selected ? " on" : ""}${lit ? " lit" : ""}${m.hidden ? " off" : ""}`}
      style={{ transform: `translate(${m.at[0]}px, ${m.at[1]}px)` }}
      role="button"
      tabIndex={m.hidden ? -1 : 0}
      aria-hidden={m.hidden}
      aria-label={m.spoken}
      {...onActivate(onSelect)}
    >
      <Shapes shapes={m.shapes} className="mark" />
      <Shapes shapes={[m.tap]} />
    </g>
  );
}

interface FieldProps {
  formation: Formation;
  opponent: Formation | null;
  selection: Selection;
  /** Ids of players in this formation to point out. */
  highlight?: string[];
  onSelect: (s: Selection) => void;
  /** Popup content for the current selection. */
  popup: { title: string; body: ReactNode } | null;
}

export default function Field({ formation, opponent, selection, highlight, onSelect, popup }: FieldProps) {
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const touch = useRef(null);

  // The hidden team keeps its last places so that it fades out where it stood.
  const lastOpponent = useRef(opponent);
  if (opponent) lastOpponent.current = opponent;
  const scene = buildScene(formation, opponent, lastOpponent.current);
  const ownTeam = isOffense(formation.players[0].kind) ? 0 : 1;
  const isLine = selection === "line";

  const isSelected = (m: Marker) =>
    !!selection && selection !== "line" && selection.team === m.team && selection.id === m.id;

  useLayoutEffect(() => {
    const place = () => {
      if (!selection || !pop.current || !svg.current) return;
      if (isPhone()) {
        // The style sheet turns the popup into a sheet at the bottom of the screen.
        pop.current.style.left = pop.current.style.top = "";
        return;
      }
      const player = isLine ? null : scene.markers.find(isSelected);
      const { clientWidth: W, clientHeight: H } = svg.current;
      const { offsetWidth: w, offsetHeight: h } = pop.current;
      const unit = Math.min(W / SNAP_VIEW.width, H / SNAP_VIEW.height);
      const x = W / 2 + (player ? player.at[0] : 0) * unit;
      const y = H / 2 + (2.8 + (player ? player.at[1] : 0)) * unit;
      const gap = (player ? 1.3 : 0.4) * unit;
      const clamp = (v: number, max: number) => Math.max(8, Math.min(v, max - 8));
      const below = player && (H - y - gap - 8 >= h || H - y > y);
      pop.current.style.left = `${clamp(x - w / 2, W - w)}px`;
      pop.current.style.top = `${clamp(below ? y + gap : y - gap - h, H - h)}px`;
    };
    place();
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  });

  // On a phone, keep the selected player in view above the sheet and below the title.
  useEffect(() => {
    const marker = root.current?.querySelector(".on .mark");
    if (!selection || !marker || !pop.current || !isPhone()) return;
    const { top, bottom } = marker.getBoundingClientRect();
    const floor = innerHeight - pop.current.offsetHeight - 16;
    const ceiling = 72;
    if (bottom > floor) scrollBy({ top: bottom - floor, behavior: scrollStyle() });
    else if (top < ceiling) scrollBy({ top: top - ceiling, behavior: scrollStyle() });
  }, [selection]);

  /** A finger is wider than a player, so a touch selects the nearest thing. */
  const onTouchSelect = (e: MouseEvent) => {
    const { pointerType } = e.nativeEvent as PointerEvent;
    const matrix = svg.current?.getScreenCTM();
    if (pointerType !== "touch" || !matrix) return;
    const at = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    const target = pickTarget(scene, [at.x, at.y], 22 / matrix.a);
    e.stopPropagation();
    onSelect(target && target !== "line" ? { team: target.team, id: target.id } : target);
  };

  // After Enter or Space on a player, move into the popup. Close returns to the player.
  const byKeyboard = useRef(false);
  useEffect(() => {
    if (byKeyboard.current) pop.current?.querySelector("button")?.focus({ preventScroll: true });
    byKeyboard.current = false;
  }, [selection]);

  const close = () => {
    const selected = root.current?.querySelector<SVGGElement>(".on");
    onSelect(null);
    selected?.focus();
  };

  return (
    <div className="field" ref={root}>
      <svg
        ref={svg}
        onClickCapture={onTouchSelect}
        onKeyDownCapture={(e) => (byKeyboard.current = e.key === "Enter" || e.key === " ")}
        viewBox={`${SNAP_VIEW.left} ${SNAP_VIEW.top} ${SNAP_VIEW.width} ${SNAP_VIEW.height}`}
        role="group"
        aria-label={`${formation.name} diagram`}
      >
        <ArrowHeads />
        <Shapes shapes={scene.ground} />
        {scene.lineRule && (
          <g
            className={`los${isLine ? " on" : ""}`}
            role="button"
            tabIndex={0}
            aria-label={scene.lineRule.spoken}
            {...onActivate(() => onSelect("line"))}
          >
            <Shapes shapes={[...scene.lineRule.shapes, scene.lineRule.tap]} />
          </g>
        )}
        <g pointerEvents="none">
          <Shapes shapes={scene.under} />
        </g>
        {scene.markers.map((m) => (
          <PlayerMarker
            key={m.key}
            marker={m}
            selected={isSelected(m)}
            lit={m.team === ownTeam && !!highlight?.includes(m.id)}
            onSelect={() => onSelect({ team: m.team, id: m.id })}
          />
        ))}
        <g pointerEvents="none">
          <Shapes shapes={scene.over} />
        </g>
      </svg>
      {popup && (
        <div
          id="pop"
          ref={pop}
          className={isLine ? "wide" : ""}
          role="dialog"
          aria-labelledby="popName"
          {...swipeProps(touch, (direction, target) => {
            const scrolled = (target.closest("#popText")?.scrollTop ?? 0) > 0;
            if (direction === "down" && !scrolled && isPhone()) close();
          })}
        >
          <h3 id="popName">{popup.title}</h3>
          <div id="popText">{popup.body}</div>
          <button id="popClose" type="button" aria-label="Close" onClick={close}>
            ×
          </button>
        </div>
      )}
    </div>
  );
}
