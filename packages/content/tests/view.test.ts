import { expect, it } from "vitest";
import {
  DRIVE,
  FORMATIONS,
  LESSONS,
  NO_OPPONENT,
  POSITIONS,
  TOPICS,
  pathToView,
  viewToPath,
  type View,
} from "../src";

const views: View[] = [
  { kind: "home" },
  ...TOPICS.map((t): View => ({ kind: "topic", id: t.id })),
  ...POSITIONS.flatMap((p): View[] => [
    { kind: "position", id: p.id },
    ...p.looks.map((l): View => ({ kind: "position", id: p.id, look: l.id })),
  ]),
  ...DRIVE.map((p): View => ({ kind: "drive", playId: p.id })),
  ...LESSONS.map((l): View => ({ kind: "lesson", id: l.id })),
  ...FORMATIONS.flatMap((f): View[] => [
    { kind: "formation", id: f.id },
    { kind: "formation", id: f.id, opponentId: NO_OPPONENT, highlight: [f.players[0].id, f.players[1].id] },
    ...f.vs.map((opponentId): View => ({ kind: "formation", id: f.id, opponentId })),
  ]),
];

it("reads back every address it builds", () => {
  for (const view of views) expect(pathToView(viewToPath(view))).toEqual(view);
  expect(new Set(views.map(viewToPath)).size).toBe(views.length);
});

it("keeps the addresses that are already published", () => {
  expect(viewToPath({ kind: "topic", id: "formations" })).toBe("formations/");
  expect(viewToPath({ kind: "formation", id: "cover-3" })).toBe("formations/cover-3/");
});

it("ignores unknown addresses and opponents", () => {
  for (const path of [
    "nothing/",
    "formations/nothing/",
    "positions/nothing/",
    "formations/toString/",
    "routes/cover-3/",
    "a/b/c/",
  ])
    expect(pathToView(path), path).toBeNull();
  expect(pathToView("formations/cover-3/?vs=nothing&show=nobody#terms")).toEqual({
    kind: "formation",
    id: "cover-3",
  });
});
