import { DRIVE_STEPS, LESSONS, stepFigure, type FieldFigure } from "@football/content";
import { expect, it } from "vitest";
import { buildWholeField, type Shape } from "../src";

const figures: [string, FieldFigure][] = [
  ...DRIVE_STEPS.map((s, i): [string, FieldFigure] => [s.play.id, stepFigure(DRIVE_STEPS, i)]),
  ...LESSONS.flatMap((l) =>
    l.sections.flatMap((s): [string, FieldFigure][] =>
      s.figure ? [[`${l.id}: ${s.heading}`, s.figure]] : [],
    ),
  ),
];

const pointsOf = (s: Shape) => (s.type === "line" ? s.points : s.type === "ellipse" ? [[s.x, s.y]] : []);

it.each(figures)("%s keeps the ball in view", (_, figure) => {
  const { view, marks, ball } = buildWholeField(figure);
  const inside = ([x, y]: number[]) =>
    x >= view.left && x <= view.left + view.width && y >= view.top && y <= view.top + view.height;
  if (ball) expect(inside(ball.at)).toBe(true);
  // Lines across the field may run past a cropped view. Everything the ball does must stay inside it.
  const moves = marks.filter(
    (s) => s.type === "ellipse" || (s.type === "line" && s.points[0][0] !== s.points[1][0]),
  );
  for (const point of moves.flatMap(pointsOf)) expect(inside(point as number[]), String(point)).toBe(true);
});

it("points an arrow at the place where the ball goes", () => {
  const { marks } = buildWholeField({ alt: "", marks: [{ type: "path", from: 40, to: 60, how: "pass" }] });
  // The head is the last line, and its middle point is the tip.
  const head = marks.at(-1)!;
  expect(head.type === "line" && head.points[1][0]).toBe(60);
});
