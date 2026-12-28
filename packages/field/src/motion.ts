import {
  against,
  formationById,
  type Formation,
  type Lineup,
  type Point,
  type Teams,
  type Version,
} from "@football/content";
import { PLAY_VIEW, RUN_VIEW, boldArrow } from "./scene";
import type { Box, Shape } from "./shapes";

/* Turns one version of a play into movement. Players without a path in the content get a sensible one:
   linemen block, rushers rush, defenders follow their man or drop to their zone, and on a run the free
   defenders chase the ball. These are teaching drawings, not real speeds. */

/** Yards per second. */
const RUN = 6.5,
  LINE = 5.6,
  DROP = 5;
/** Seconds the pass rush takes to arrive, and pass blockers take to set. */
const RUSH = 3.2,
  SET = 1.1;
/** Seconds after the last catch before the play stops. */
const AFTER = 0.7;
/** The deepest place in the drawing. */
const DEEPEST = 22.6;

type Mover = (time: number) => Point;

export interface Motion {
  /** Id of the offensive player who ends the play with the ball. */
  carrier?: string;
  /** The part of the field to show. */
  view: Box;
  teams: Teams;
  /** Seconds from the snap to the end. */
  duration: number;
  /** Where everyone is, in football coordinates. The key is the team (0 or 1), a colon, and the player id. */
  places: (time: number) => Record<string, Point>;
  ball: (time: number) => Point;
  /** The drawn paths. */
  arrows: Shape[];
}

/** Both teams of a play, as they line up against each other. */
export const teamsOf = (v: { offense: string; defense: string }): Teams => ({
  offense: lineup(against(formationById[v.offense], v.defense)),
  defense: lineup(against(formationById[v.defense], v.offense)),
});
/** Leaves out the text, so that a page can carry only what it draws. */
const lineup = ({ id, side, name, players, drawing, lines, zones, man, rush }: Formation): Lineup => ({
  id,
  side,
  name,
  players,
  drawing,
  lines,
  zones,
  man,
  rush,
});

const distance = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const between = (a: Point, b: Point, share: number): Point => [
  a[0] + (b[0] - a[0]) * share,
  a[1] + (b[1] - a[1]) * share,
];
const lengthOf = (points: Point[]) => points.slice(1).reduce((sum, p, i) => sum + distance(points[i], p), 0);

/** Move along the points at one speed, then stop at the end. */
function along(points: Point[], speed: number): Mover {
  return (time) => {
    let left = Math.max(0, time) * speed;
    for (let i = 1; i < points.length; i++) {
      const step = distance(points[i - 1], points[i]);
      if (left < step) return between(points[i - 1], points[i], left / step);
      left -= step;
    }
    return points[points.length - 1];
  };
}
const delayed =
  (mover: Mover, wait = 0): Mover =>
  (time) =>
    mover(time - wait);
const within = (points: Point[], seconds: number): Mover =>
  along(points, Math.max(0.01, lengthOf(points)) / seconds);

export function buildMotion(version: Version, teams: Teams): Motion {
  const { offense, defense } = teams;
  const isPass = version.type === "pass";
  const onDefense = version.focus === "defense";
  const movers: Record<string, Mover> = {};
  const drawn: { points: Point[]; bold: boolean }[] = [];
  const start = (f: Lineup, id: string): Point => {
    const p = f.players.find((o) => o.id === id)!;
    return [p.x, p.y];
  };

  for (const p of offense.players) {
    const own = version.paths.offense[p.id];
    const from: Point = [p.x, p.y];
    let mover: Mover = () => from;
    if (own) {
      mover = delayed(along([from, ...own], p.kind === "OL" ? LINE : RUN), version.wait?.[p.id]);
      const bold = !onDefense && (!version.key.offense || version.key.offense.includes(p.id));
      drawn.push({ points: [from, ...own], bold });
    } else if (isPass && p.kind === "OL") mover = within([from, [p.x * 1.3, p.y - 2.3]], SET);
    else if (isPass && p.kind === "QB") mover = within([from, [p.x, Math.min(-7, p.y - 1.8)]], SET);
    movers[`0:${p.id}`] = mover;
  }

  const ends = offense.players.map((p) => ({ p, at: movers[`0:${p.id}`](99) }));
  const passer = movers["0:qb"];

  /* The ball: from the center to the quarterback, then to each player in `ball`. */
  const center = start(offense, "c");
  const snapped = -start(offense, "qb")[1] > 4 ? 0.3 : 0.12;
  const stops: { mover: Mover; at: number }[] = [{ mover: passer, at: snapped }];
  for (const { to, at } of version.ball)
    stops.push({ mover: typeof to === "string" ? movers[`0:${to}`] : () => to, at });
  const ball: Mover = (time) => {
    if (time <= 0) return [0, 0];
    if (time < snapped) return between([0, center[1] + 0.8], passer(time), time / snapped);
    const next = stops.findIndex((s) => s.at > time);
    if (next < 0) return stops[stops.length - 1].mover(time);
    const holder = stops[next - 1].mover;
    const goal = stops[next].mover(stops[next].at);
    // The ball leaves early enough to fly about 20 yards a second.
    const flight = Math.max(0.12, distance(holder(stops[next].at), goal) / 20);
    const leaves = Math.max(stops[next].at - flight, stops[next - 1].at);
    if (time < leaves) return holder(time);
    return between(holder(leaves), goal, (time - leaves) / (stops[next].at - leaves));
  };

  // A pass ends just after the catch. A run, or a play without a throw, ends when the runner stops.
  const last = version.ball[version.ball.length - 1];
  const runner = isPass && last ? null : typeof last?.to === "string" ? last.to : "qb";
  const run = runner && version.paths.offense[runner];
  let duration = run
    ? Math.max(
        1.1, // Long enough to see a very short run stop.
        (last?.at ?? 0) + 0.5,
        (version.wait?.[runner] ?? 0) + lengthOf([start(offense, runner), ...run]) / RUN,
      ) + 0.3
    : last || version.denied
      ? (last ?? version.denied)!.at + AFTER
      : RUSH;

  for (const p of defense.players) {
    const from: Point = [p.x, p.y];
    const own = version.paths.defense?.[p.id];
    const isKey = version.key.defense?.includes(p.id);
    const zone = defense.zones?.find(([id]) => id === p.id);
    const man = defense.man?.[p.id];
    let mover: Mover;
    if (own) {
      // Blockers slow down a lineman. A blitzer from farther back runs at full speed.
      mover = delayed(
        defense.rush?.includes(p.id) && isPass && p.kind === "DL"
          ? within([from, ...own], RUSH * Math.min(1, lengthOf([from, ...own]) / 8))
          : along([from, ...own], DROP),
        version.wait?.[p.id],
      );
      if (isKey || onDefense) drawn.push({ points: [from, ...own], bold: onDefense });
    } else if (!isPass) mover = onRun(from, ends, ball, duration);
    else if (defense.rush?.includes(p.id) || (p.kind === "DL" && !zone)) {
      mover = (time) => {
        // When the quarterback runs, the rushers still aim at the place where he set up.
        const end = passer(99);
        const goal: Point = end[1] > -3 ? [start(offense, "qb")[0], -7] : end;
        const edge = Math.abs(p.x) > 4;
        // An end goes around his blocker, and a tackle is stopped in front of him.
        if (!edge && p.kind === "DL") return within([from, [p.x * 0.9, -2.2]], RUSH / 2)(time);
        const turn: Point = edge ? [Math.sign(p.x) * 7, -4.2] : [p.x * 0.8, -1.2];
        const stop: Point = [goal[0] * 0.6 + Math.sign(p.x) * (edge ? 4.2 : 1.7), goal[1] + (edge ? 0 : 2.4)];
        return within([from, turn, stop], RUSH)(time);
      };
    } else if (man) {
      const target = movers[`0:${man}`];
      const isBeaten = version.beaten?.includes(p.id);
      const side = p.x <= start(offense, man)[0] - 0.5 ? -1 : 1;
      mover = (time) => {
        const seen = target(time - (isBeaten ? 0.55 : 0.3));
        const share = Math.min(1, time / 1.6);
        // A beaten defender chases in the receiver's footsteps. Any other one stays next to him.
        const close: Point = isBeaten
          ? seen
          : [Math.max(-18, Math.min(18, seen[0] + side * 1.1)), seen[1] + 1.5];
        return between(from, close, share * share * (3 - 2 * share));
      };
    } else if (zone) {
      const goal = zoneGoal(zone, ends);
      mover = along([from, goal], DROP);
      if (onDefense) drawn.push({ points: [from, goal], bold: true });
    } else mover = () => from;
    movers[`1:${p.id}`] = mover;
  }

  // A defender breaks up the pass: the ball reaches his hand, then falls beside him.
  if (version.denied?.result === "broken up") {
    const { to, at } = version.denied;
    const target = movers[`0:${to}`](at);
    const hand = defense.players
      .map((p) => movers[`1:${p.id}`](at))
      .reduce((a, b) => (distance(b, target) < distance(a, target) ? b : a));
    const hit = between(target, hand, 0.6);
    const side = Math.sign(hand[0] - target[0]) || 1;
    stops.push({ mover: () => hit, at }, { mover: () => [hit[0] + side * 1.6, hit[1] - 1.6], at: at + 0.4 });
  }
  // Without a throw, the play ends when a rusher reaches the quarterback.
  if (isPass && !run && !last && !version.denied)
    for (let time = 1; time < RUSH; time += 0.05)
      if (defense.players.some((p) => distance(movers[`1:${p.id}`](time), passer(time)) < 1.6)) {
        duration = time + 0.3;
        break;
      }

  const shown = (f: Lineup, ids?: string[]) =>
    ids ? { ...f, players: f.players.filter((p) => ids.includes(p.id)) } : f;

  const holder = last ? last.to : "qb";
  return {
    carrier: typeof holder === "string" ? holder : undefined,
    view: isPass ? PLAY_VIEW : RUN_VIEW,
    teams: {
      offense: shown(offense, version.only?.offense),
      defense: shown(defense, version.only?.defense),
    },
    duration,
    ball,
    places: (time) => Object.fromEntries(Object.entries(movers).map(([key, move]) => [key, move(time)])),
    arrows: drawn
      .sort((a, b) => Number(a.bold) - Number(b.bold))
      .flatMap(({ points, bold }) => pathArrow(points, bold)),
  };
}

type Ends = { p: Formation["players"][number]; at: Point }[];

/** A deep defender stays deeper than any receiver who runs into his area. */
function zoneGoal([, x, y, rx]: [string, number, number, number, number], ends: Ends): Point {
  if (y < 10) return [x, y];
  const threats = ends.filter(({ at }) => Math.abs(at[0] - x) <= rx && at[1] > 9).map(({ at }) => at);
  if (!threats.length) return [x, y + 1.5];
  const deepest = threats.reduce((a, b) => (b[1] > a[1] ? b : a));
  return [(x + deepest[0]) / 2, Math.min(DEEPEST - 0.6, Math.max(y, deepest[1] + 1.6))];
}

/** On a run, a blocked defender is held up at the blocker. A free one chases the ball. */
function onRun(from: Point, ends: Ends, ball: Mover, duration: number): Mover {
  const blocker = ends
    .filter(({ p }) => p.kind !== "QB" && p.id !== "rb" && distance(from, movedTo(p, ends)) < 2.6)
    .sort((a, b) => distance(from, a.at) - distance(from, b.at))[0];
  if (blocker) {
    const [bx, by] = blocker.at;
    const goal: Point = [bx + Math.sign(from[0] - bx) * 0.6, by + 1.75];
    return within([from, goal], 1.3);
  }
  const target = ball(duration);
  const gap = distance(from, target);
  const goal = between(from, target, Math.max(0, gap - 2.2) / Math.max(gap, 0.01));
  return along([from, goal], 4);
}
const movedTo = (p: Ends[number]["p"], ends: Ends) => ends.find((e) => e.p === p)!.at;

/** An arrow that starts at the edge of the marker. A bold one is yellow, and the others are white and dashed. */
export function pathArrow(points: Point[], bold: boolean): Shape[] {
  const [from, next] = points;
  const share = Math.min(0.9 / Math.max(0.01, distance(from, next)), 0.8);
  const arrow = boldArrow([between(from, next, share), ...points.slice(1)]);
  if (bold) return arrow;
  return arrow.map((s, i) =>
    s.type === "line" ? (i ? { ...s, stroke: "chalk", strokeWidth: 0.16 } : { ...s, strokeWidth: 0.32 }) : s,
  );
}
