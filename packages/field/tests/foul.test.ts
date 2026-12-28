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
});
