import { sceneTeams, type FoulScene } from "@football/content";
import { playArrows } from "./play";
import { BALL_SHAPE, LINE_VIEW } from "./scene";
import type { Box, Shape } from "./shapes";

/** The players, arrows, and ball at the moment of a foul. */
export function drawFoul(scene: FoulScene) {
  const teams = sceneTeams(scene);
  const { from, at } = scene.ball;
  const [left, far] = scene.corner;
  const { scale = 1 } = scene;
  const view: Box = { left, top: -far, width: LINE_VIEW.width * scale, height: LINE_VIEW.height * scale };
  const flight: Shape[] = from
    ? [
        {
          type: "line",
          points: [
            [from[0], -from[1]],
            [at[0], -at[1]],
          ],
          stroke: "chalk",
          strokeWidth: 0.14,
          dash: [0.5, 0.35],
        },
      ]
    : [];
  const arrows: Shape[] = [
    ...playArrows({ id: scene.foul, name: "Pass", offense: "", defense: "", moves: scene.moves }, teams, {
      offense: "all",
      defense: "all",
    }),
    ...flight,
    { ...BALL_SHAPE, x: at[0], y: -at[1] } as Shape,
  ];
  return { teams, view, arrows };
}
