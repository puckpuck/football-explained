import { FOUL_SCENES } from "@football/content";
import { describe, expect, it } from "vitest";
import { drawFoul } from "../src";

describe("drawFoul", () => {
  it.each(FOUL_SCENES)("$foul keeps the player who fouls and the ball in the picture", (scene) => {
    const { teams, view } = drawFoul(scene);
    const { x, y } = teams[scene.by.team].players.find((p) => p.id === scene.by.id)!;
    for (const [px, py] of [[x, y], scene.ball.at]) {
      expect(px).toBeGreaterThan(view.left + 0.8);
      expect(px).toBeLessThan(view.left + view.width - 0.8);
      expect(-py).toBeGreaterThan(view.top + 0.8);
      expect(-py).toBeLessThan(view.top + view.height - 0.8);
    }
  });

  it.each(FOUL_SCENES.filter((s) => s.ball.from))(
    "$foul shows that the quarterback threw the ball",
    (scene) => {
      const { offense, defense } = drawFoul(scene).teams;
      const { at, from } = scene.ball;
      const qb = offense.players.find((p) => p.id === "qb")!;
      // How far the start of the line is from a straight throw.
      const [dx, dy] = [at[0] - qb.x, at[1] - qb.y];
      const off = Math.abs(dx * (from![1] - qb.y) - dy * (from![0] - qb.x)) / Math.hypot(dx, dy);
      expect(off).toBeLessThan(0.15);
      for (const p of [...offense.players, ...defense.players])
        if (p !== qb) expect(Math.hypot(p.x - from![0], p.y - from![1]), p.id).toBeGreaterThan(1.5);
    },
  );
});
