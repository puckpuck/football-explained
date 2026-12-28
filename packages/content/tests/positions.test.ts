import { describe, expect, it } from "vitest";
import { PLAYS, POSITIONS, ROLES, against, formationById, positionById, sourceById } from "../src";
import type { Point } from "../src";

it("has a page for all 22 players of a normal play", () => {
  const play = PLAYS.run;
  const players = [...formationById[play.offense].players, ...formationById[play.defense].players];
  expect(players).toHaveLength(22);
  for (const p of players) {
    expect(positionById[ROLES[p.role].position ?? ""], p.id).toBeDefined();
    for (const id of ["run", "pass"])
      expect({ ...PLAYS[id].moves.offense, ...PLAYS[id].moves.defense }[p.id], `${id} ${p.id}`).toBeDefined();
  }
});

it("links roles only to pages that exist, and links to every page", () => {
  const linked = new Set(Object.values(ROLES).flatMap((r) => r.position ?? []));
  expect([...linked].sort()).toEqual(POSITIONS.map((p) => p.id).sort());
});

it("never changes a published id", () => {
  expect(POSITIONS.map((p) => `${p.id}: ${p.looks.map((l) => l.id).join(" ")}`)).toMatchSnapshot();
});

describe.each(Object.values(PLAYS).map((p) => [p.id, p] as const))("play %s", (_, play) => {
  it("moves real players inside the drawing", () => {
    for (const [side, opponent] of [
      ["offense", "defense"],
      ["defense", "offense"],
    ] as const) {
      const players = against(formationById[play[side]], play[opponent]).players;
      for (const [id, points] of Object.entries(play.moves[side])) {
        expect(
          players.some((p) => p.id === id),
          id,
        ).toBe(true);
        for (const [x, y] of points) {
          expect(Math.abs(x), id).toBeLessThan(19);
          expect(y, id).toBeGreaterThan(-9.4);
          expect(y, id).toBeLessThan(15);
        }
      }
    }
  });
});

describe.each(POSITIONS.map((p) => [p.id, p] as const))("position %s", (id, p) => {
  it("answers every question in plain text", () => {
    for (const text of [p.sum, p.where, p.good, p.watch, p.works]) expect(text).toMatch(/[.?]$/);
    expect(JSON.stringify(p)).not.toContain("\u2014");
    if (p.side !== "special") expect(p.looks.map((l) => l.id)).toEqual(["run", "pass"]);
  });

  it("points out its own players and draws their paths", () => {
    for (const look of p.looks) {
      const play = PLAYS[look.play];
      const players = formationById[play[p.team]].players;
      for (const name of look.players)
        expect(ROLES[players.find((o) => o.id === name)!.role].position, name).toBe(id);
      // The holder stays where he is. Everyone else has a path.
      if (id !== "holder")
        expect(
          look.players.some((name) => play.moves[p.team][name]),
          look.id,
        ).toBe(true);
      for (const side of ["offense", "defense"] as const)
        for (const name of look.also?.[side] ?? [])
          expect(play.moves[side][name], `${look.id} ${name}`).toBeDefined();
    }
  });

  it("cites known sources for fields that exist", () => {
    expect(p.cites.length).toBeGreaterThan(0);
    for (const c of p.cites) {
      expect(sourceById[c.source], c.source).toBeDefined();
      expect(p[c.field as keyof typeof p], c.field).toBeTruthy();
    }
  });
});

/** The shortest distance from a point to a path. */
function reach(path: Point[], [px, py]: Point) {
  return Math.min(
    ...path.slice(1).map(([bx, by], i) => {
      const [ax, ay] = path[i];
      const [dx, dy] = [bx - ax, by - ay];
      const share = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
      return Math.hypot(ax + dx * share - px, ay + dy * share - py);
    }),
  );
}

describe.each(Object.values(PLAYS).map((p) => [p.id, p] as const))("play %s", (_, play) => {
  const paths = (side: "offense" | "defense") => {
    const { players } = formationById[play[side]];
    return players
      .filter((p) => play.moves[side][p.id])
      .map((p) => ({ p, path: [[p.x, p.y] as Point, ...play.moves[side][p.id]] }));
  };

  it("never sends a player through a teammate's starting spot", () => {
    for (const side of ["offense", "defense"] as const)
      for (const { p, path } of paths(side))
        for (const mate of formationById[play[side]].players)
          if (mate !== p)
            expect(reach(path, [mate.x, mate.y]), `${p.id} meets ${mate.id}`).toBeGreaterThan(0.65);
  });

  it.runIf(play.name === "Pass")("puts a blocker in the path of every rusher", () => {
    const blockers = paths("offense").filter(({ p }) => p.kind === "OL");
    for (const { p, path } of paths("defense")) {
      if (path[path.length - 1][1] > 0) continue;
      const near = Math.min(...blockers.map((b) => reach(path, b.path[b.path.length - 1])));
      expect(near, p.id).toBeLessThan(1.9);
    }
  });
});
