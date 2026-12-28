import { FORMATIONS, PLAYS, formationById, hasLine } from "@football/content";
import { describe, expect, it } from "vitest";
import {
  BELT,
  MARKER_RADIUS,
  SNAP_VIEW,
  buildScene,
  pathLine,
  pathNote,
  playArrows,
  teamsOf,
  type PlayPaths,
} from "../src";

describe.each(FORMATIONS.map((f) => [f.id, f] as const))("%s", (_, f) => {
  const scene = buildScene(f, formationById[f.vs[0]]);

  it("draws both teams inside the visible field", () => {
    expect(scene.markers.filter((m) => !m.hidden)).toHaveLength(22);
    for (const { at, id } of scene.markers) {
      expect(Math.abs(at[0]), id).toBeLessThan(SNAP_VIEW.width / 2);
      expect(at[1], id).toBeGreaterThan(SNAP_VIEW.top);
      expect(at[1], id).toBeLessThan(SNAP_VIEW.top + SNAP_VIEW.height);
    }
  });

  it("draws every assignment", () => {
    const drawn = scene.under;
    expect(drawn.filter((s) => s.type === "ellipse" && s.dash)).toHaveLength(f.zones?.length ?? 0);
    const dashed = drawn.filter((s) => s.type === "line" && s.dash);
    expect(dashed).toHaveLength(Object.keys(f.man ?? {}).length);
    expect(drawn.filter((s) => s.type === "line" && s.arrow && s.stroke === "rush")).toHaveLength(
      f.rush?.length ?? 0,
    );
  });

  it.runIf(hasLine(f))("draws players across the dashed line only if they are on the line", () => {
    for (const p of f.players) {
      // A quarterback under center reaches the line too, but he is behind the center.
      if (p.role === "quarterback") continue;
      expect(p.y + MARKER_RADIUS > BELT, p.id).toBe(!!p.onLine);
    }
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

describe("path colors", () => {
  it("shows pass rushers", () => {
    const arrows = playArrows(PLAYS.pass, teamsOf(PLAYS.pass), { defense: "all" });
    expect(arrows.filter((s) => s.stroke === "rush")).toHaveLength(4);
  });

  it("draws the offense in yellow, the defense in white, and pass rushers in orange", () => {
    for (const play of Object.values(PLAYS)) {
      const teams = teamsOf(play);
      const colors = (who: PlayPaths) =>
        new Set(
          playArrows(play, teams, who).flatMap((s) => (s.type === "line" && s.arrow ? [s.stroke] : [])),
        );
      expect([...colors({ offense: "all" })], play.id).toEqual(["pick"]);
      const defense = colors({ defense: "all" });
      if (play.name !== "Pass") expect(defense.has("rush"), play.id).toBe(false);
      expect(defense.has("pick"), play.id).toBe(false);
    }
  });

  it("names only the colors that are there", () => {
    const at: [number, number][] = [
      [0, 0],
      [0, 5],
    ];
    expect(pathNote([])).toBe("");
    expect(pathNote(pathLine(at, "pick"))).toBe("Yellow is the offense.");
    expect(pathNote([...pathLine(at, "pick"), ...pathLine(at, "rush")])).toBe(
      "Yellow is the offense, and orange is a pass rusher.",
    );
  });
});
