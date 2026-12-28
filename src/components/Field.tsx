import { useLayoutEffect, useRef, type KeyboardEvent, type ReactNode } from "react";
import { BELT, MARKER_RADIUS, POSITION_NOTES } from "../data/formations";
import type { Formation, Player } from "../data/types";
import { hasLine, isOffense } from "../lib/lineRules";

/** What the reader selected: the line rules, or one player on one team. */
export type Selection = "line" | { team: 0 | 1; index: number } | null;

export const VIEW = { left: -19, top: -15, width: 38, height: 24.4 };

export const positionNote = (p: Player, f: Formation) => {
  const notes = POSITION_NOTES[f.side];
  return notes[`${p[3]}:${p[0]}`] ?? notes[p[0]] ?? [p[0], ""];
};

const onActivate = (fn: () => void) => ({
  onClick: fn,
  onKeyDown: (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fn();
    }
  },
});

function YardLine(props: { y: number; label?: string; width?: number; x?: number; below?: number }) {
  const { y, label, width = 0.09, x = -18.6, below } = props;
  return (
    <>
      <line x1={-90} x2={90} y1={-y} y2={-y} stroke="var(--chalk)" strokeWidth={width} opacity={0.75} />
      {label && (
        <text className="yard" x={x} y={below ? -y + below : -y - 0.3}>
          {label}
        </text>
      )}
    </>
  );
}

function Arrow({ from, to, man }: { from: number[]; to: number[]; man?: boolean }) {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const length = Math.hypot(dx, dy);
  if (length < 1.5) return null;
  const start = 1 / length;
  const end = man ? 1 - 1 / length : 1;
  return (
    <line
      x1={from[0] + dx * start}
      y1={-(from[1] + dy * start)}
      x2={from[0] + dx * end}
      y2={-(from[1] + dy * end)}
      stroke="var(--chalk)"
      strokeWidth={0.13}
      {...(man ? { strokeDasharray: ".4 .3" } : { markerEnd: "url(#arrow)" })}
    />
  );
}

function Assignments({ formation: f, opponent }: { formation: Formation; opponent: Formation | null }) {
  const at = (i: number) => [f.pos[i][1], f.pos[i][2]];
  return (
    <g pointerEvents="none">
      {f.zones?.map(([i, x, y, rx, ry]) => (
        <g key={i}>
          <ellipse
            cx={x}
            cy={-y}
            rx={rx}
            ry={ry}
            fill="var(--zone)"
            stroke="var(--chalk)"
            strokeWidth={0.08}
            strokeDasharray=".5 .35"
          />
          <Arrow from={at(i)} to={[x, y]} />
        </g>
      ))}
      {Object.entries(f.man ?? {}).map(([i, label]) => {
        const target = opponent?.pos.find((p) => p[0] === label);
        return target && <Arrow key={i} from={at(+i)} to={[target[1], target[2]]} man />;
      })}
      {f.rush?.map((i) => {
        const [x, y] = at(i);
        return <Arrow key={i} from={[x, y]} to={[x * 0.72, y - 3.4]} />;
      })}
    </g>
  );
}

function Marker(props: {
  player: Player;
  formation: Formation;
  hidden: boolean;
  selected: boolean;
  onSelect: () => void;
}) {
  const { player, formation, hidden, selected, onSelect } = props;
  const [label, x, y, kind] = player;
  const offense = isOffense(kind);
  const fill = `var(--${kind.toLowerCase()})`;
  return (
    <g
      className={`p${selected ? " on" : ""}${hidden ? " off" : ""}`}
      style={{ transform: `translate(${x}px, ${-y}px)` }}
      role="button"
      tabIndex={hidden ? -1 : 0}
      aria-hidden={hidden}
      aria-label={positionNote(player, formation)[0]}
      {...onActivate(onSelect)}
    >
      {offense ? (
        <circle className="mark" r={MARKER_RADIUS} fill={fill} stroke="var(--light-ink)" strokeWidth={0.08} />
      ) : (
        <rect
          className="mark"
          x={-0.87}
          y={-0.87}
          width={1.74}
          height={1.74}
          rx={0.25}
          fill={fill}
          stroke="var(--chalk)"
          strokeWidth={0.08}
        />
      )}
      <text y={0.31} fill={offense ? "var(--light-ink)" : "var(--dark-ink)"}>
        {label}
      </text>
    </g>
  );
}

interface FieldProps {
  formation: Formation;
  opponent: Formation | null;
  selection: Selection;
  onSelect: (s: Selection) => void;
  /** Popup content for the current selection. */
  popup: { title: string; body: ReactNode } | null;
}

export default function Field({ formation, opponent, selection, onSelect, popup }: FieldProps) {
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const pop = useRef<HTMLDivElement>(null);

  // The hidden team keeps its last places so that it fades out where it stood.
  const lastOpponent = useRef(opponent);
  if (opponent) lastOpponent.current = opponent;
  const other = opponent ?? lastOpponent.current;
  const attacking = isOffense(formation.pos[0][3]);
  const teams = attacking ? [formation, other] : [other, formation];
  const withLine = [formation, opponent].find((f) => f && hasLine(f));
  const isLine = selection === "line";

  useLayoutEffect(() => {
    const place = () => {
      if (!selection || !pop.current || !svg.current) return;
      const player = selection === "line" ? null : teams[selection.team]?.pos[selection.index];
      const { clientWidth: W, clientHeight: H } = svg.current;
      const { offsetWidth: w, offsetHeight: h } = pop.current;
      const unit = Math.min(W / VIEW.width, H / VIEW.height);
      const x = W / 2 + (player ? player[1] : 0) * unit;
      const y = H / 2 + (2.8 - (player ? player[2] : 0)) * unit;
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

  const close = () => {
    const selected = root.current?.querySelector<SVGGElement>(".on");
    onSelect(null);
    selected?.focus();
  };

  return (
    <div className="field" ref={root}>
      <svg
        ref={svg}
        viewBox={`${VIEW.left} ${VIEW.top} ${VIEW.width} ${VIEW.height}`}
        role="group"
        aria-label={`${formation.name} diagram`}
      >
        <defs>
          <marker
            id="arrow"
            viewBox="0 0 6 6"
            refX={5}
            refY={3}
            markerWidth={4.5}
            markerHeight={4.5}
            orient="auto"
          >
            <path d="M0 0L6 3L0 6z" fill="var(--chalk)" />
          </marker>
        </defs>
        {/* Turf and lines run far past the view box so that wide windows stay filled. */}
        {Array.from({ length: 23 }, (_, i) => (
          <rect
            key={i}
            x={-90}
            y={-60 + i * 5}
            width={180}
            height={5}
            fill={i % 2 ? "var(--turf)" : "var(--turf-2)"}
          />
        ))}
        {formation.lines === "kick" && (
          <>
            <rect x={-90} y={-13} width={180} height={6} fill="var(--zone)" />
            <rect x={-90} y={-60} width={180} height={47} fill="var(--db)" opacity={0.55} />
            <YardLine y={-6.5} label="Kicking team's 35" />
            <YardLine y={-2} label="Receiving team's 40" below={1.85} />
            <YardLine y={1.1} label="35" />
            <YardLine y={4.3} label="30" />
            <YardLine y={7} label="20: landing zone starts" />
            <YardLine y={13} label="Goal line" />
          </>
        )}
        {formation.lines === "onside" && (
          <>
            <YardLine y={-1.9} label="Kicking team's 35" />
            <YardLine y={3.9} label="45: ball must travel this far" below={0.95} />
          </>
        )}
        {!formation.lines && (
          <>
            {[-5, 5, 10].map((y) => (
              <YardLine key={y} y={y} width={0.05} />
            ))}
            <YardLine y={0} label="Scrimmage" width={0.16} x={-14.3} />
            {withLine && (
              <g
                className={`los${isLine ? " on" : ""}`}
                role="button"
                tabIndex={0}
                aria-label="Dashed line at the center's waist: how this formation meets the line rules"
                {...onActivate(() => onSelect("line"))}
              >
                <line
                  x1={-90}
                  x2={90}
                  y1={-BELT}
                  y2={-BELT}
                  stroke="var(--pick)"
                  strokeWidth={0.09}
                  strokeDasharray=".35 .3"
                  opacity={0.9}
                />
                <rect x={-90} y={0.5} width={180} height={2.5} fill="transparent" />
              </g>
            )}
            <ellipse
              cy={-0.02}
              rx={0.26}
              ry={0.42}
              fill="var(--dl)"
              stroke="var(--chalk)"
              strokeWidth={0.08}
            />
          </>
        )}
        <Assignments formation={formation} opponent={opponent} />
        {/* Keys stay the same across formations so that markers slide to their new places. */}
        {teams.flatMap((f, team) =>
          f
            ? f.pos.map((player, index) => (
                <Marker
                  key={`${team}-${index}`}
                  player={player}
                  formation={f}
                  hidden={f !== formation && !opponent}
                  selected={!!selection && !isLine && selection.team === team && selection.index === index}
                  onSelect={() => onSelect({ team: team as 0 | 1, index })}
                />
              ))
            : [],
        )}
      </svg>
      {popup && (
        <div id="pop" ref={pop} className={isLine ? "wide" : ""} role="dialog" aria-labelledby="popName">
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
