import { BELT, MARKER_RADIUS } from "../data/formations";
import type { Formation, Kind, Player } from "../data/types";

const OFFENSE: Kind[] = ["OL", "QB", "RB", "TE", "WR"];
export const isOffense = (k: Kind) => OFFENSE.includes(k);

/** True for looks that must follow the seven-on-the-line rule. */
export const hasLine = (f: Formation) => f.side === "offense" || f.id === "punt" || f.id === "field-goal";

/** A quarterback under center touches the belt line but is not on the line, so depth also counts. */
export const onLine = (p: Player) => isOffense(p[3]) && p[2] + MARKER_RADIUS > BELT && p[2] > -2;

export interface LineReport {
  on: string[];
  off: string[];
  notes: string[];
}

/** Explain the line rules from the coordinates, so the text always matches the drawing. */
export function lineReport(f: Formation): LineReport {
  const on = f.pos.filter(onLine).sort((a, b) => a[1] - b[1]);
  const off = f.pos.filter((p) => !onLine(p));
  const left = on[0];
  const right = on[on.length - 1];
  const wide = off.filter((p) => p[3] !== "OL" && p[2] > -4 && Math.abs(p[1]) > 4);
  const names = (a: Player[]) => a.map((p) => p[0]).join(" and ");
  const be = (a: Player[]) => (a.length > 1 ? "are" : "is");

  const notes = [
    left[0] === right[0]
      ? "The players at each end of the line are eligible."
      : `${left[0]} and ${right[0]} are the ends, so they are eligible.`,
  ];
  for (const end of [left, right]) {
    const side = wide.filter((p) => p[1] * end[1] > 0);
    const inside = side.filter((p) => Math.abs(p[1]) < Math.abs(end[1]));
    const outside = side.filter((p) => Math.abs(p[1]) > Math.abs(end[1]));
    if (inside.length)
      notes.push(
        `${names(inside)} ${be(inside)} a step back because ${end[0]} is already the end on that side. An eligible receiver can't be on the line inside him.`,
      );
    if (outside.length)
      notes.push(
        `${names(outside)} ${be(outside)} a step back so that ${end[0]} stays the end of the line. If ${outside.length > 1 ? "one of them" : outside[0][0]} moved up, ${end[0]} would be covered, which is an illegal formation.`,
      );
  }
  return { on: on.map((p) => p[0]), off: off.map((p) => p[0]), notes: [...new Set(notes)] };
}
