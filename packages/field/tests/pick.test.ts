import { BELT, formationById } from "@football/content";
import { expect, it } from "vitest";
import { buildScene, pickTarget } from "../src";

const f = formationById["11-personnel"];
const scene = buildScene(f, formationById[f.vs[0]]);
const REACH = 2.1; // About 22 pixels on a phone that is 390 pixels wide.

it("picks every player when the touch is on his marker", () => {
  for (const m of scene.markers) expect(pickTarget(scene, m.at, REACH)).toBe(m);
});

it("picks the nearest player when the touch is a little off", () => {
  const x = scene.markers.find((m) => m.label === "X")!;
  expect(pickTarget(scene, [x.at[0] - 1.5, x.at[1] + 1.2], REACH)).toBe(x);
});

it("picks the dashed line between players, and nothing on open grass", () => {
  expect(pickTarget(scene, [-12.5, -BELT], REACH)).toBe("line");
  expect(pickTarget(scene, [12, 9], REACH)).toBeNull();
});
