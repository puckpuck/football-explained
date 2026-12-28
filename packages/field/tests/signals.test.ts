import { SIGNALS } from "@football/content";
import { expect, it } from "vitest";
import { POSES, SIGNAL_VIEW, drawSignal } from "../src";

it("has one drawing for each signal", () => {
  expect(Object.keys(POSES).sort()).toEqual(SIGNALS.map((s) => s.id).sort());
});

it.each(SIGNALS.map((s) => s.id))("%s stays inside its picture", (id) => {
  const { left, top, width, height } = SIGNAL_VIEW;
  for (const s of drawSignal(id)) {
    const points =
      s.type === "line"
        ? s.points
        : s.type === "ellipse"
          ? [
              [s.x - s.rx, s.y - s.ry],
              [s.x + s.rx, s.y + s.ry],
            ]
          : [];
    for (const [x, y] of points) {
      expect(x).toBeGreaterThanOrEqual(left);
      expect(x).toBeLessThanOrEqual(left + width);
      expect(y).toBeGreaterThanOrEqual(top);
      expect(y).toBeLessThanOrEqual(top + height);
    }
  }
});
