import { describe, expect, it } from "vitest";
import {
  FORMATIONS,
  FORMATION_SOURCES,
  ROLES,
  TERMS,
  TOPICS,
  against,
  formationById,
  hasLine,
  lineReport,
  sourceById,
  type Player,
} from "../src";

const distance = (a: Player, b: Player) => Math.hypot(a.x - b.x, a.y - b.y);

it("has unique ids that are safe in an address", () => {
  for (const list of [FORMATIONS, TOPICS, TERMS, FORMATION_SOURCES, Object.values(ROLES)]) {
    const ids = list.map((x) => x.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/);
  }
});

it("never changes a published id", () => {
  // Links, search, and AI answers use these ids. Add new ones, but do not rename or remove any.
  expect(
    Object.fromEntries(FORMATIONS.map((f) => [f.id, f.players.map((p) => p.id).join(" ")])),
  ).toMatchSnapshot();
  expect(TERMS.map((t) => t.id)).toMatchSnapshot();
});

describe.each(FORMATIONS.map((f) => [f.id, f] as const))("%s", (_, f) => {
  it("has 11 players with unique ids and known roles", () => {
    expect(f.players).toHaveLength(11);
    expect(new Set(f.players.map((p) => p.id)).size).toBe(11);
    for (const p of f.players) expect(ROLES[p.role]?.job, p.id).toBeTruthy();
  });

  it("names real players in its coverage and rush", () => {
    const ids = f.players.map((p) => p.id);
    for (const id of [...(f.zones ?? []).map((z) => z[0]), ...Object.keys(f.man ?? {}), ...(f.rush ?? [])])
      expect(ids).toContain(id);
  });

  it("cites known sources for fields that exist", () => {
    for (const c of f.cites ?? []) {
      expect(sourceById[c.source], c.source).toBeDefined();
      expect(f[c.field as keyof typeof f], c.field).toBeTruthy();
    }
  });

  it("has every explanation and valid opponents", () => {
    for (const text of [f.sum, f.spot, f.when, f.why, f.risk]) expect(text).toBeTruthy();
    if (f.side !== "defense") expect(f.answer).toBeTruthy();
    expect(f.vs.length).toBeGreaterThan(0);
    for (const v of f.vs) expect(formationById[v], v).toBeDefined();
  });

  it("keeps markers apart", () => {
    for (const v of f.vs) {
      const own = against(f, v).players;
      own.forEach((a, i) => own.slice(i + 1).forEach((b) => expect(distance(a, b)).toBeGreaterThan(1.84)));
      for (const a of own)
        for (const b of against(formationById[v], f.id).players)
          expect(distance(a, b), `${a.id} and ${b.id} of ${v}`).toBeGreaterThan(1.89);
    }
  });

  it("uses no em dashes", () => expect(JSON.stringify(f)).not.toContain("\u2014"));

  it.runIf(hasLine(f))("follows the line of scrimmage rules", () => {
    const on = f.players.filter((p) => p.onLine).sort((a, b) => a.x - b.x);
    expect(on).toHaveLength(7);
    // Everyone between the ends is ineligible.
    expect(on.slice(1, -1).every((p) => p.kind === "OL")).toBe(true);
    // Both ends are eligible. J is the sixth lineman, who reports as eligible.
    for (const end of [on[0], on[6]]) expect(end.kind !== "OL" || end.id === "j").toBe(true);
    expect(lineReport(f).off).toHaveLength(4);
  });

  it.runIf(/\d\d personnel/.test(f.name + f.aka))("matches its personnel number", () => {
    const [, backs, ends] = `${f.name} ${f.aka}`.match(/(\d)(\d) personnel/)!;
    const count = (k: string) => f.players.filter((p) => p.kind === k).length;
    expect([count("RB"), count("TE")]).toEqual([Number(backs), Number(ends)]);
  });
});

describe("special teams alignments (2026 rules)", () => {
  it("keeps defenders outside the snapper on kicks (9-1-3)", () => {
    for (const id of ["punt-return", "punt-block", "field-goal-block"]) {
      const front = formationById[id].players.filter((p) => p.y < 1.5);
      // The snapper's marker is 0.93 wide on each side, and a defender's is 0.87.
      for (const p of front) expect(Math.abs(p.x), `${id} ${p.id}`).toBeGreaterThanOrEqual(1.8);
      const line = front.filter((p) => p.role === "kick-rusher");
      for (const side of [-1, 1]) expect(line.filter((p) => p.x * side > 0).length).toBeLessThanOrEqual(6);
    }
  });

  it("puts eight or nine of the hands team in the first 15 yards (6-1-6)", () => {
    const inside = formationById["hands-team"].players.filter((p) => p.y > 3.9 && p.y < 12.6);
    expect([8, 9]).toContain(inside.length);
  });

  it("puts nine kickoff blockers in the setup zone, with five on its front line (6-1-3)", () => {
    const players = formationById["kickoff-return"].players;
    expect(players.filter((p) => p.y < 4.3)).toHaveLength(9);
    expect(players.filter((p) => p.role === "front-line-blocker")).toHaveLength(5);
  });
});
