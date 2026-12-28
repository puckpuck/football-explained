import { FORMATIONS, formationById } from "@football/content";
import { describe, expect, it } from "vitest";
import { VIEW_BOX, buildScene } from "../src";

describe.each(FORMATIONS.map((f) => [f.id, f] as const))("%s", (_, f) => {
  const scene = buildScene(f, formationById[f.vs[0]]);

  it("draws both teams inside the visible field", () => {
    expect(scene.markers.filter((m) => !m.hidden)).toHaveLength(22);
    for (const { at, name } of scene.markers) {
      expect(Math.abs(at[0]), name).toBeLessThan(VIEW_BOX.width / 2);
      expect(at[1], name).toBeGreaterThan(VIEW_BOX.top);
      expect(at[1], name).toBeLessThan(VIEW_BOX.top + VIEW_BOX.height);
    }
  });

  it("draws every assignment", () => {
    const drawn = scene.assignments;
    expect(drawn.filter((s) => s.type === "ellipse")).toHaveLength(f.zones?.length ?? 0);
    const dashed = drawn.filter((s) => s.type === "line" && s.dash);
    expect(dashed).toHaveLength(Object.keys(f.man ?? {}).length);
  });
});

it("hides the opponent but keeps his place", () => {
  const f = formationById["11-personnel"];
  const opponent = formationById[f.vs[0]];
  expect(buildScene(f, null).markers).toHaveLength(11);
  const markers = buildScene(f, null, opponent).markers;
  expect(markers.filter((m) => m.hidden)).toHaveLength(11);
  expect(markers.map((m) => m.at)).toEqual(buildScene(f, opponent).markers.map((m) => m.at));
});
