import { ROLES, hasLine, isOffense, type Lineup, type Player, type Point } from "@football/content";
import type { Box, Color, Shape, Target } from "./shapes";

/** The part of the field around the ball, where every formation fits. */
export const SNAP_VIEW: Box = { left: -19, top: -15, width: 38, height: 24.4 };

/** Only the players around the ball, so that linemen are large enough to read on a phone. */
export const LINE_VIEW: Box = { left: -10.5, top: -5.8, width: 21, height: 13.5 };

/** SNAP_VIEW with room for a long run. */
export const RUN_VIEW: Box = { left: -19, top: -19.4, width: 38, height: 29 };

/** SNAP_VIEW with room for deep routes. */
export const PLAY_VIEW: Box = { left: -19, top: -24.4, width: 38, height: 34 };

/* The center is at the ball. Everyone else on the line has his front edge past BELT, the center's waist.
   Players off the line stay fully behind BELT. */
export const BELT = -1.75;
export const MARKER_RADIUS = 0.93;

/** Turf and lines run this far past the view box so that wide windows stay filled. */
const EDGE = 90;

export interface Marker extends Target {
  /** Stays the same across formations, so that markers can slide to their new places. */
  key: string;
  /** 0 is the offense or kicking team, and 1 is the other team. Player ids can repeat between teams. */
  team: 0 | 1;
  /** The center of the marker. Its shapes are drawn around this point. */
  at: Point;
  /** True for a team that the reader has hidden. */
  hidden: boolean;
}

export interface Scene {
  /** The area that must stay visible. */
  view: Box;
  /** Turf and yard lines. Draw them first. */
  ground: Shape[];
  /** The line at the center's waist that explains the line rules. */
  lineRule: Target | null;
  /** Zones, coverage lines, and rush arrows, under the players. */
  under: Shape[];
  markers: Marker[];
}

const across = (y: number, strokeWidth: number, opacity = 0.75): Shape => ({
  type: "line",
  points: [
    [-EDGE, -y],
    [EDGE, -y],
  ],
  stroke: "chalk",
  strokeWidth,
  opacity,
});

function yardLine(y: number, text?: string, opts: { width?: number; x?: number; below?: number } = {}) {
  const { width = 0.09, x = -18.6, below } = opts;
  const shapes: Shape[] = [across(y, width)];
  if (text)
    shapes.push({
      type: "text",
      x,
      y: below ? -y + below : -y - 0.3,
      text,
      size: 0.85,
      anchor: "start",
      fill: "chalk",
    });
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

function yardLines(f: Lineup): Shape[] {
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
      ...yardLine(12.6, "40: first 15 yards end here", { width: 0.05, below: 0.95 }),
    ];
  return [
    ...[-5, 5, 10].flatMap((y) => yardLine(y, undefined, { width: 0.05 })),
    ...yardLine(0, "Scrimmage", { width: 0.16, x: -14.3 }),
  ];
}

/** A line from one player to a point or another player. It leaves room for the markers. */
function link(from: Point, to: Point, man = false): Shape[] {
  const [dx, dy] = [to[0] - from[0], to[1] - from[1]];
  const length = Math.hypot(dx, dy);
  if (length < 1.5) return [];
  const start = 1 / length;
  const end = man ? 1 - 1 / length : 1;
  return [
    {
      type: "line",
      points: [
        [from[0] + dx * start, -(from[1] + dy * start)],
        [from[0] + dx * end, -(from[1] + dy * end)],
      ],
      stroke: "chalk",
      strokeWidth: 0.13,
      ...(man ? { dash: [0.4, 0.3] } : { arrow: true }),
    },
  ];
}

/** One color rule for every field. A ring, and not a color, marks the player to watch. */
export const PATH_COLOR = { offense: "pick", defense: "chalk", rush: "rush" } as const;
export type PathColor = (typeof PATH_COLOR)[keyof typeof PATH_COLOR];

/** On a pass, a defender who ends at the line or past it is a rusher. The others cover. */
export const isRush = (path: Point[]) => path[path.length - 1][1] < 1.5;

/** An arrow with a dark edge, so that it stays readable on players and grass. A `strong` one is thicker. */
export function pathLine(points: Point[], stroke: PathColor, strong = true): Shape[] {
  const path = points.map(([x, y]): Point => [x, -y]);
  return [
    { type: "line", points: path, stroke: "light-ink", strokeWidth: strong ? 0.44 : 0.28, opacity: 0.75 },
    { type: "line", points: path, stroke, strokeWidth: strong ? 0.22 : 0.13, arrow: true },
  ];
}

/** What the colors of these paths mean, in words. It names only the colors that are there. */
export function pathNote(shapes: Shape[], isKick = false): string {
  const has = (color: PathColor) => shapes.some((s) => s.type === "line" && s.arrow && s.stroke === color);
  const names = [
    has("pick") && `yellow is the ${isKick ? "kicking team" : "offense"}`,
    has("chalk") && `white is the ${isKick ? "other team" : "defense"}`,
    has("rush") && "orange is a pass rusher",
  ].filter((n) => n !== false);
  if (!names.length) return "";
  const last = names.pop()!;
  const list = names.length > 1 ? `${names.join(", ")}, and ${last}` : [...names, last].join(", and ");
  return `${list[0].toUpperCase()}${list.slice(1)}.`;
}

const placeOf = (f: Lineup, id: string): Point => {
  const p = f.players.find((o) => o.id === id)!;
  return [p.x, p.y];
};

function coverage(f: Lineup, opponent: Lineup | null): Shape[] {
  return [
    ...(f.zones ?? []).flatMap(([id, x, y, rx, ry]): Shape[] => [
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
      ...link(placeOf(f, id), [x, y]),
    ]),
    ...Object.entries(f.man ?? {}).flatMap(([id, target]) =>
      opponent?.players.some((p) => p.id === target)
        ? link(placeOf(f, id), placeOf(opponent, target), true)
        : [],
    ),
  ];
}

/** Each rusher heads for the quarterback. The players cover the middle of the arrow, so it ends in the open. */
function rush(f: Lineup): Shape[] {
  return (f.rush ?? []).flatMap((id) => {
    const [x, y] = placeOf(f, id);
    return pathLine(
      [
        [x, y],
        [x * 0.62, -4.2],
      ],
      PATH_COLOR.rush,
    );
  });
}

/** The zones of a defense on the taller field. The deep ones cover the space that deep routes reach. */
function areas(f: Lineup): Shape[] {
  return (f.zones ?? []).map(([, x, y, rx, ry]) => ({
    type: "ellipse",
    x,
    y: y > 10 ? -17.4 : -y,
    rx,
    ry: y > 10 ? 5.6 : ry + 0.6,
    fill: "zone",
    stroke: "chalk",
    strokeWidth: 0.08,
    dash: [0.5, 0.35],
  }));
}

export const BALL_SHAPE: Shape = {
  type: "ellipse",
  x: 0,
  y: 0,
  rx: 0.36,
  ry: 0.52,
  fill: "dl",
  stroke: "chalk",
  strokeWidth: 0.1,
};

function marker(player: Player, team: 0 | 1, index: number, hidden: boolean): Marker {
  const { id, label, x, y, kind, role } = player;
  const offense = isOffense(kind);
  const fill = kind.toLowerCase() as Color;
  return {
    key: `${team}-${index}`,
    team,
    id,
    spoken: ROLES[role].name,
    at: [x, -y],
    tap: { type: "ellipse", x: 0, y: 0, rx: MARKER_RADIUS, ry: MARKER_RADIUS, fill: "transparent" },
    shapes: [
      offense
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
      {
        type: "text",
        x: 0,
        y: 0.31,
        text: label,
        size: 0.82,
        anchor: "middle",
        fill: offense ? "light-ink" : "dark-ink",
      },
    ],
    hidden,
  };
}

/**
 * Everything to draw for one formation.
 * `moving` draws a play: a taller field, and no arrows, because the players move and the ball is with them.
 * `lastOpponent` is a team that was hidden. It keeps its places so that it can fade out where it stood.
 */
export function buildScene(
  formation: Lineup,
  opponent: Lineup | null,
  lastOpponent: Lineup | null = null,
  moving?: { zones: boolean },
): Scene {
  const other = opponent ?? lastOpponent;
  const teams = isOffense(formation.players[0].kind) ? [formation, other] : [other, formation];
  const withLine = [formation, opponent].some((f) => f && hasLine(f));
  const scrimmage = !formation.lines;
  const ball: Shape = {
    type: "ellipse",
    x: 0,
    y: -0.02,
    rx: 0.26,
    ry: 0.42,
    fill: "dl",
    stroke: "chalk",
    strokeWidth: 0.08,
  };
  return {
    view: moving ? PLAY_VIEW : SNAP_VIEW,
    ground: [
      ...turf(),
      ...yardLines(formation),
      ...(moving ? [15, 20].flatMap((y) => yardLine(y, undefined, { width: 0.05 })) : []),
    ],
    lineRule:
      scrimmage && withLine
        ? {
            id: "line-rule",
            spoken: "Dashed line at the center's waist: how this formation meets the line rules",
            shapes: [{ ...across(BELT, 0.09, 0.9), stroke: "pick", dash: [0.35, 0.3] } as Shape],
            tap: { type: "rect", x: -EDGE, y: 0.5, width: EDGE * 2, height: 2.5, fill: "transparent" },
          }
        : null,
    under: moving
      ? [formation, opponent].flatMap((f) => (f && moving.zones ? areas(f) : []))
      : [
          ...(scrimmage ? [ball] : []),
          ...coverage(formation, opponent),
          ...(opponent ? coverage(opponent, formation) : []),
          ...[formation, opponent].flatMap((f) => (f ? rush(f) : [])),
        ],
    markers: teams.flatMap((f, team) =>
      f ? f.players.map((p, i) => marker(p, team as 0 | 1, i, f !== formation && !opponent)) : [],
    ),
  };
}
