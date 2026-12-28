import { describe, expect, it } from "vitest";
import { FOUL_SCENES, penaltyById, sceneTeams } from "../src";

describe("foul scenes", () => {
  it.each(FOUL_SCENES)("$foul shows a real foul by the right team", (scene) => {
    const penalty = penaltyById[scene.foul];
    expect(penalty).toBeDefined();
    // A returner's team has the ball, but the kicking team is the offense in the drawing.
    const team = penalty.example?.kickReturn ? "offense" : scene.by.team;
    expect(["either", team]).toContain(penalty.by);
    const teams = sceneTeams(scene);
    expect(teams.offense.players).toHaveLength(11);
    expect(teams.defense.players).toHaveLength(11);
    for (const side of ["offense", "defense"] as const) {
      const ids = teams[side].players.map((p) => p.id);
      expect(teams[scene.by.team].players.map((p) => p.id)).toContain(scene.by.id);
      for (const id of [...Object.keys(scene.at[side] ?? {}), ...Object.keys(scene.moves[side] ?? {})])
        expect(ids, id).toContain(id);
    }
  });

  it("puts nobody on top of another player", () => {
    for (const scene of FOUL_SCENES) {
      const { offense, defense } = sceneTeams(scene);
      const all = [...offense.players, ...defense.players];
      all.forEach((a, i) =>
        all
          .slice(i + 1)
          .forEach((b) =>
            expect(Math.hypot(a.x - b.x, a.y - b.y), `${scene.foul}: ${a.id} and ${b.id}`).toBeGreaterThan(1),
          ),
      );
    }
  });

  it("names the slot corner in the same way as the play pages", () => {
    for (const { text } of FOUL_SCENES)
      expect(text.replaceAll("slot corner (nickel back)", "")).not.toMatch(/nickel back|slot corner/);
  });
});
