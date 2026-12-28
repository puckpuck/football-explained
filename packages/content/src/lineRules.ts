import type { Formation, Kind, Player } from "./types";

const OFFENSE: Kind[] = ["OL", "QB", "RB", "TE", "WR"];
export const isOffense = (k: Kind) => OFFENSE.includes(k);

/** True for looks that must follow the seven-on-the-line rule. */
export const hasLine = (f: Formation) => f.side === "offense" || f.id === "punt" || f.id === "field-goal";

export interface LineReport {
  on: string[];
  off: string[];
  notes: string[];
}

/** Explain how a formation meets the line rules (2026 rulebook, 7-5-1 and 8-1-5). */
export function lineReport(f: Formation): LineReport {
  const on = f.players.filter((p) => p.onLine).sort((a, b) => a.x - b.x);
  const off = f.players.filter((p) => !p.onLine);
  const left = on[0];
  const right = on[on.length - 1];
  const wide = off.filter((p) => p.y > -4 && Math.abs(p.x) > 4);
  const names = (a: Player[]) => a.map((p) => p.label).join(" and ");
  const be = (a: Player[]) => (a.length > 1 ? "are" : "is");

  const ends =
    left.label === right.label ? "The players at each end of the line" : `${left.label} and ${right.label}`;
  const reporter = [left, right].find((p) => p.kind === "OL");
  const notes = [
    reporter
      ? `${ends} are the ends of the line, so they can be eligible. ${reporter.label} wears a lineman's number, so he must also report to the referee.`
      : `${ends} are eligible, because they are the ends and wear eligible numbers or report to the referee.`,
  ];
  for (const end of [left, right]) {
    const side = wide.filter((p) => p.x * end.x > 0);
    const width = Math.abs(end.x);
    const inside = side.filter((p) => Math.abs(p.x) < width);
    const behind = side.filter((p) => Math.abs(p.x) === width);
    const outside = side.filter((p) => Math.abs(p.x) > width);
    if (inside.length)
      notes.push(
        `${names(inside)} ${be(inside)} a step back because ${end.label} is already the end on that side. An eligible receiver can't be on the line inside him.`,
      );
    if (behind.length)
      notes.push(
        `${names(behind)} ${be(behind)} behind ${end.label}, off the line, so that ${end.label} stays the end.`,
      );
    if (outside.length)
      notes.push(
        `${names(outside)} ${be(outside)} a step back so that ${end.label} stays the end of the line. If ${outside.length > 1 ? "one of them" : outside[0].label} moved up, ${end.label} would be covered: he would no longer be the end, so he couldn't catch a pass. It would also be illegal, because both ends must be eligible: a five-yard penalty.`,
      );
  }
  return { on: on.map((p) => p.label), off: off.map((p) => p.label), notes: [...new Set(notes)] };
}
