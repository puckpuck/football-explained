import {
  BELT,
  MARKER_RADIUS,
  hasLine,
  isOffense,
  positionNote,
  type Formation,
  type Player,
} from "@football/content";
import type { Color, Point, Shape } from "./shapes";

/** The part of the field that must stay visible. */
export const VIEW_BOX = { left: -19, top: -15, width: 38, height: 24.4 };

/** Turf and lines run this far past the view box so that wide windows stay filled. */
const EDGE = 90;

export interface Marker {
  /** Stays the same across formations, so that markers can slide to their new places. */
  key: string;
  /** 0 is the offense or kicking team, and 1 is the other team. */
  team: 0 | 1;
  index: number;
  /** Position name for screen readers. */
  name: string;
  label: string;
  at: Point;
  shape: Shape;
  ink: Color;
  /** True for a team that the reader has hidden. */
  hidden: boolean;
}

export interface Scene {
  /** Turf and yard lines. Draw them first. */
  ground: Shape[];
  /** The line at the center's waist that explains the line rules. The last shape is its touch area. */
  lineRule: Shape[] | null;
  ball: Shape | null;
  /** Zones, coverage lines, and rush arrows. */
  assignments: Shape[];
  markers: Marker[];
}

const across = (y: number, strokeWidth: number, opacity = 0.75): Shape => ({
  type: "line",
  from: [-EDGE, -y],
  to: [EDGE, -y],
  stroke: "chalk",
  strokeWidth,
  opacity,
});

function yardLine(y: number, text?: string, opts: { width?: number; x?: number; below?: number } = {}) {
  const { width = 0.09, x = -18.6, below } = opts;
  const shapes = [across(y, width)];
  if (text) shapes.push({ type: "label", x, y: below ? -y + below : -y - 0.3, text });
  return shapes;
}

function turf(): Shape[] {
  return Array.from({ length: 23 }, (_, i) => ({
    type: "rect",
    x: -EDGE,
    y: -60 + i * 5,
    width: EDGE * 2,
    height: 5,
    fill: i % 2 ? "turf" : "turf-2",
  }));
}

function yardLines(f: Formation): Shape[] {
  if (f.lines === "kick")
    return [
      { type: "rect", x: -EDGE, y: -13, width: EDGE * 2, height: 6, fill: "zone" },
      { type: "rect", x: -EDGE, y: -60, width: EDGE * 2, height: 47, fill: "db", opacity: 0.55 },
      ...yardLine(-6.5, "Kicking team's 35"),
      ...yardLine(-2, "Receiving team's 40", { below: 1.85 }),
      ...yardLine(1.1, "35"),
      ...yardLine(4.3, "30"),
      ...yardLine(7, "20: landing zone starts"),
      ...yardLine(13, "Goal line"),
    ];
  if (f.lines === "onside")
    return [
      ...yardLine(-1.9, "Kicking team's 35"),
      ...yardLine(3.9, "45: ball must travel this far", { below: 0.95 }),
    ];
  return [
    ...[-5, 5, 10].flatMap((y) => yardLine(y, undefined, { width: 0.05 })),
    ...yardLine(0, "Scrimmage", { width: 0.16, x: -14.3 }),
  ];
}

/** An arrow between two football points. It leaves room for the marker it starts from. */
function arrow(from: Point, to: Point, man = false): Shape[] {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const length = Math.hypot(dx, dy);
  if (length < 1.5) return [];
  const start = 1 / length;
  const end = man ? 1 - 1 / length : 1;
  return [
    {
      type: "line",
      from: [from[0] + dx * start, -(from[1] + dy * start)],
      to: [from[0] + dx * end, -(from[1] + dy * end)],
      stroke: "chalk",
      strokeWidth: 0.13,
      ...(man ? { dash: [0.4, 0.3] } : { arrow: true }),
    },
  ];
}

function assignments(f: Formation, opponent: Formation | null): Shape[] {
  const at = (i: number): Point => [f.pos[i][1], f.pos[i][2]];
  return [
    ...(f.zones ?? []).flatMap(([i, x, y, rx, ry]): Shape[] => [
      {
        type: "ellipse",
        x,
        y: -y,
        rx,
        ry,
        fill: "zone",
        stroke: "chalk",
        strokeWidth: 0.08,
        dash: [0.5, 0.35],
      },
      ...arrow(at(i), [x, y]),
    ]),
    ...Object.entries(f.man ?? {}).flatMap(([i, label]) => {
      const target = opponent?.pos.find((p) => p[0] === label);
      return target ? arrow(at(Number(i)), [target[1], target[2]], true) : [];
    }),
    ...(f.rush ?? []).flatMap((i) => {
      const [x, y] = at(i);
      return arrow([x, y], [x * 0.72, y - 3.4]);
    }),
  ];
}

function marker(player: Player, f: Formation, team: 0 | 1, index: number, hidden: boolean): Marker {
  const [label, x, y, kind] = player;
  const offense = isOffense(kind);
  const fill = kind.toLowerCase() as Color;
  return {
    key: `${team}-${index}`,
    team,
    index,
    name: positionNote(player, f.side)[0],
    label,
    at: [x, -y],
    shape: offense
      ? {
          type: "ellipse",
          x: 0,
          y: 0,
          rx: MARKER_RADIUS,
          ry: MARKER_RADIUS,
          fill,
          stroke: "light-ink",
          strokeWidth: 0.08,
        }
      : {
          type: "rect",
          x: -0.87,
          y: -0.87,
          width: 1.74,
          height: 1.74,
          radius: 0.25,
          fill,
          stroke: "chalk",
          strokeWidth: 0.08,
        },
    ink: offense ? "light-ink" : "dark-ink",
    hidden,
  };
}

/**
 * Everything to draw for one formation.
 * `lastOpponent` is a team that was hidden. It keeps its places so that it can fade out where it stood.
 */
export function buildScene(
  formation: Formation,
  opponent: Formation | null,
  lastOpponent: Formation | null = null,
): Scene {
  const other = opponent ?? lastOpponent;
  const teams = isOffense(formation.pos[0][3]) ? [formation, other] : [other, formation];
  const withLine = [formation, opponent].some((f) => f && hasLine(f));
  const scrimmage = !formation.lines;
  return {
    ground: [...turf(), ...yardLines(formation)],
    lineRule:
      scrimmage && withLine
        ? [
            { ...across(BELT, 0.09, 0.9), stroke: "pick", dash: [0.35, 0.3] } as Shape,
            { type: "rect", x: -EDGE, y: 0.5, width: EDGE * 2, height: 2.5, fill: "transparent" },
          ]
        : null,
    ball: scrimmage
      ? {
          type: "ellipse",
          x: 0,
          y: -0.02,
          rx: 0.26,
          ry: 0.42,
          fill: "dl",
          stroke: "chalk",
          strokeWidth: 0.08,
        }
      : null,
    assignments: assignments(formation, opponent),
    markers: teams.flatMap((f, team) =>
      f ? f.pos.map((p, i) => marker(p, f, team as 0 | 1, i, f !== formation && !opponent)) : [],
    ),
  };
}
