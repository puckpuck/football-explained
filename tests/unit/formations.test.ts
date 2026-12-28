import { describe, expect, it } from "vitest";
import { BELT, FORMATIONS, MARKER_RADIUS, POSITION_NOTES, formationById } from "../../src/data/formations";
import { hasLine, lineReport, onLine } from "../../src/lib/lineRules";

const distance = (a: readonly unknown[], b: readonly unknown[]) =>
  Math.hypot((a[1] as number) - (b[1] as number), (a[2] as number) - (b[2] as number));

it("has unique ids", () => {
  expect(new Set(FORMATIONS.map((f) => f.id)).size).toBe(FORMATIONS.length);
});

describe.each(FORMATIONS.map((f) => [f.id, f] as const))("%s", (_, f) => {
  it("has 11 players, each with a position note", () => {
    expect(f.pos).toHaveLength(11);
    const notes = POSITION_NOTES[f.side];
    for (const p of f.pos) expect(notes[`${p[3]}:${p[0]}`] ?? notes[p[0]], p[0]).toBeDefined();
  });

  it("has every explanation and valid opponents", () => {
    for (const text of [f.sum, f.spot, f.when, f.why, f.risk]) expect(text).toBeTruthy();
    if (f.side !== "defense") expect(f.answer).toBeTruthy();
    expect(f.vs.length).toBeGreaterThan(0);
    for (const v of f.vs) expect(formationById[v], v).toBeDefined();
  });

  it("keeps markers apart", () => {
    f.pos.forEach((a, i) => f.pos.slice(i + 1).forEach((b) => expect(distance(a, b)).toBeGreaterThan(1.84)));
    for (const v of f.vs)
      for (const a of f.pos)
        for (const b of formationById[v].pos) expect(distance(a, b)).toBeGreaterThan(1.89);
  });

  it("uses no em dashes", () => expect(JSON.stringify(f)).not.toContain("\u2014"));

  it.runIf(hasLine(f))("follows the line of scrimmage rules", () => {
    const on = f.pos.filter(onLine).sort((a, b) => a[1] - b[1]);
    expect(on).toHaveLength(7);
    // Everyone between the ends is ineligible.
    expect(on.slice(1, -1).every((p) => p[3] === "OL")).toBe(true);
    // Both ends are eligible. J is the sixth lineman, who reports as eligible.
    for (const end of [on[0], on[6]]) expect(end[3] !== "OL" || end[0] === "J").toBe(true);
    // Everyone else is fully behind the center's waist.
    for (const p of f.pos.filter((p) => !onLine(p))) expect(p[2] + MARKER_RADIUS).toBeLessThan(BELT);
    expect(lineReport(f).off).toHaveLength(4);
  });

  it.runIf(/\d\d personnel/.test(f.name + f.aka))("matches its personnel number", () => {
    const [, backs, ends] = `${f.name} ${f.aka}`.match(/(\d)(\d) personnel/)!;
    const count = (k: string) => f.pos.filter((p) => p[3] === k).length;
    expect([count("RB"), count("TE")]).toEqual([Number(backs), Number(ends)]);
  });
});
