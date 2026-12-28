import {
  useEffect,
  useLayoutEffect,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import { isOffense, type Lineup } from "@football/content";
import {
  BALL_SHAPE,
  buildScene,
  pickTarget,
  type Box,
  type Marker,
  type Motion,
  type Shape,
} from "@football/field";
import { isPhone, scrollStyle, swipeProps } from "../lib/gestures";
import { ArrowHeads, Shapes, color } from "./Shapes";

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

interface MarkerProps {
  marker: Marker;
  state: string;
  /** Makes the player a link. */
  link?: string;
  /** Makes the player a button. */
  onSelect?: () => void;
}

function PlayerMarker({ marker: m, state, link, onSelect }: MarkerProps) {
  const className = `p${state}${m.hidden ? " off" : ""}`;
  const style = { transform: `translate(${m.at[0]}px, ${m.at[1]}px)` };
  const drawing = <Shapes shapes={[...m.shapes, m.tap]} className="mark" />;
  if (link)
    return (
      <a href={link} className={className} style={style} aria-label={m.spoken}>
        {drawing}
      </a>
    );
  if (!onSelect)
    return (
      <g className={`${className} still`} style={style}>
        {drawing}
      </g>
    );
  return (
    <g
      className={className}
      style={style}
      role="button"
      tabIndex={m.hidden ? -1 : 0}
      aria-hidden={m.hidden}
      aria-label={m.spoken}
      {...onActivate(onSelect)}
    >
      {drawing}
    </g>
  );
}

/** The letters again, above the arrows, with an edge in the color of the marker. */
function Letters({ marker: m }: { marker: Marker }) {
  const [body, text] = m.shapes;
  if (text.type !== "text" || body.type === "text" || !body.fill) return null;
  return (
    <g
      className="p top"
      style={{ transform: `translate(${m.at[0]}px, ${m.at[1]}px)`, stroke: color(body.fill) }}
    >
      <Shapes shapes={[text]} />
    </g>
  );
}

interface FieldProps {
  formation: Lineup;
  opponent: Lineup | null;
  /** Ids of players in this formation to point out. */
  highlight?: string[];
  /** Fade the players that are not pointed out. */
  focus?: boolean;
  /** Paths of a play, drawn over the players. */
  arrows?: Shape[];
  /** Ids of players in the other formation to point out. */
  highlightOpponent?: string[];
  /** A play to draw at one moment, instead of the players in their places. */
  play?: { motion: Motion; time: number; zones: boolean };
  /** Leave out the line that explains the line rules. */
  hideLineRule?: boolean;
  /** Leave out the ball on the line, because `arrows` draws it somewhere else. */
  hideBall?: boolean;
  /** The part of the field to show, when it is not the usual one. */
  view?: Box;
  /** Turns each player into a link. Use this or `onSelect`. */
  linkFor?: (m: Marker) => string | undefined;
  selection?: Selection;
  onSelect?: (s: Selection) => void;
  /** Popup content for the current selection. */
  popup?: { title: string; body: ReactNode } | null;
}

export default function Field(props: FieldProps) {
  const { formation, opponent, highlight, focus, arrows, linkFor, selection = null, onSelect, popup } = props;
  const { highlightOpponent, play, hideLineRule, hideBall, view } = props;
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const touch = useRef(null);

  // The hidden team keeps its last places so that it fades out where it stood.
  const lastOpponent = useRef(opponent);
  if (opponent) lastOpponent.current = opponent;
  const scene = buildScene(formation, opponent, lastOpponent.current, play && { zones: play.zones });
  if (view) {
    scene.view = view;
    // The words on the field are at its left edge, which this view cuts off.
    scene.ground = scene.ground.filter((s) => s.type !== "text");
  }
  if (hideLineRule) scene.lineRule = null;
  if (hideBall) scene.under = scene.under.filter((s) => s.type !== "ellipse" || s.fill !== BALL_SHAPE.fill);
  if (play) {
    scene.view = play.motion.view;
    const places = play.motion.places(play.time);
    for (const m of scene.markers) {
      const [x, y] = places[`${m.team}:${m.id}`];
      m.at = [x, -y];
    }
  }
  const ball = play?.motion.ball(play.time);
  const ownTeam = isOffense(formation.players[0].kind) ? 0 : 1;
  const isLine = selection === "line";

  const isLit = (m: Marker) => !!(m.team === ownTeam ? highlight : highlightOpponent)?.includes(m.id);
  // Players crowd together during a play. The ball carrier is on top, then the players to watch.
  const rank = (m: Marker) => (m.team === 0 && m.id === play?.motion.carrier ? 2 : isLit(m) ? 1 : 0);
  const markers = play ? [...scene.markers].sort((a, b) => rank(a) - rank(b)) : scene.markers;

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
      const unit = Math.min(W / scene.view.width, H / scene.view.height);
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
  const touched = useRef(-Infinity);
  const onTouchSelect = (e: MouseEvent) => {
    // Some versions of Safari do not say that a click came from a finger.
    const byTouch =
      (e.nativeEvent as PointerEvent).pointerType === "touch" || e.timeStamp - touched.current < 700;
    const matrix = svg.current?.getScreenCTM();
    if (!byTouch || !matrix) return;
    const at = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    const target = pickTarget(scene, [at.x, at.y], 22 / matrix.a);
    e.stopPropagation();
    if (onSelect) onSelect(target && target !== "line" ? { team: target.team, id: target.id } : target);
    else {
      e.preventDefault();
      const link = target && target !== "line" && linkFor?.(target);
      if (link) location.assign(link);
    }
  };

  // After Enter or Space on a player, move into the popup. Close returns to the player.
  const byKeyboard = useRef(false);
  useEffect(() => {
    if (byKeyboard.current) pop.current?.querySelector("button")?.focus({ preventScroll: true });
    byKeyboard.current = false;
  }, [selection]);

  const close = () => {
    const selected = root.current?.querySelector<SVGGElement>(".on");
    onSelect?.(null);
    selected?.focus();
  };

  return (
    <div
      className={`field${play ? (scene.view.height < 30 ? " play short" : " play") : ""}${view ? " close" : ""}`}
      ref={root}
    >
      <svg
        ref={svg}
        onTouchEnd={(e) => (touched.current = e.timeStamp)}
        onClickCapture={onTouchSelect}
        onKeyDownCapture={(e) => (byKeyboard.current = e.key === "Enter" || e.key === " ")}
        viewBox={`${scene.view.left} ${scene.view.top} ${scene.view.width} ${scene.view.height}`}
        role="group"
        aria-label={`${formation.name} diagram`}
      >
        <ArrowHeads />
        <Shapes shapes={scene.ground} />
        {scene.lineRule && onSelect && (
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
        {/* In a moving play the paths go under the players, so that no line crosses a letter. */}
        {play && !!arrows?.length && (
          <g pointerEvents="none" aria-hidden="true">
            <Shapes shapes={arrows} />
          </g>
        )}
        {markers.map((m) => {
          const lit = isLit(m);
          return (
            <PlayerMarker
              key={m.key}
              marker={m}
              state={`${isSelected(m) ? " on" : ""}${lit ? " lit" : ""}${focus && !lit ? " dim" : ""}`}
              link={linkFor?.(m)}
              onSelect={onSelect && (() => onSelect({ team: m.team, id: m.id }))}
            />
          );
        })}
        {!play && !!arrows?.length && (
          <g pointerEvents="none" aria-hidden="true">
            <Shapes shapes={arrows} />
            {scene.markers.map((m) => (
              <Letters key={m.key} marker={m} />
            ))}
          </g>
        )}
        {/* The ball sits beside the player who has it, so that his letters stay readable. */}
        {ball && (
          <g
            pointerEvents="none"
            className="ball"
            transform={`translate(${ball[0] + 0.75} ${0.45 - ball[1]})`}
          >
            <Shapes shapes={[BALL_SHAPE]} />
          </g>
        )}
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
