import { describe, expect, it } from "vitest";
import { FORMATIONS, against, formationById, type Formation } from "../src";

/** Every offense and defense that the site can show together, each once. */
const pairs = new Map<string, [offense: Formation, defense: Formation]>();
for (const f of FORMATIONS.filter((f) => f.side !== "special"))
  for (const v of f.vs) {
    const [o, d] = f.side === "offense" ? [f.id, v] : [v, f.id];
    pairs.set(`${o} against ${d}`, [against(formationById[o], d), against(formationById[d], o)]);
  }

describe.each([...pairs])("%s", (_, [offense, defense]) => {
  // A quarterback who lines up wide is not a real threat, so defenses can ignore him.
  const threats = offense.players.filter((p) => p.kind !== "OL" && p.kind !== "QB");

  it("has a different defender near each player who is split out", () => {
    const free = defense.players.filter((p) => p.kind !== "DL");
    for (const receiver of threats.filter((p) => Math.abs(p.x) >= 7)) {
      const near = free
        .filter((d) => Math.abs(d.x - receiver.x) <= 2.2 && d.y <= 9.6)
        .sort((a, b) => Math.abs(a.x - receiver.x) - Math.abs(b.x - receiver.x))[0];
      expect(near, `nobody covers ${receiver.id}`).toBeDefined();
      free.splice(free.indexOf(near), 1);
    }
  });

  it("has no cornerback standing alone", () => {
    for (const corner of defense.players.filter((p) => p.role === "cornerback"))
      expect(Math.min(...threats.map((p) => Math.abs(p.x - corner.x))), corner.id).toBeLessThanOrEqual(3.5);
  });
});

it("adjusts only listed opponents and real players", () => {
  for (const f of FORMATIONS)
    for (const [opponent, change] of Object.entries(f.adjust ?? {})) {
      expect(
        formationById[opponent].vs.includes(f.id) || f.vs.includes(opponent),
        `${f.id} ${opponent}`,
      ).toBe(true);
      for (const id of Object.keys(change.at))
        expect(
          f.players.some((p) => p.id === id),
          id,
        ).toBe(true);
    }
});
