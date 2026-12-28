import { expect, it } from "vitest";
import {
  DRIVE,
  GUIDES,
  FORMATIONS,
  LESSONS,
  FLAG_CALLS,
  NO_OPPONENT,
  PENALTIES,
  POSITIONS,
  SIGNALS,
  TOPICS,
  pathToView,
  viewToPath,
  type View,
} from "../src";

const views: View[] = [
  { kind: "home" },
  { kind: "learn" },
  { kind: "terms" },
  { kind: "stats" },
  ...TOPICS.map((t): View => ({ kind: "topic", id: t.id })),
  ...POSITIONS.flatMap((p): View[] => [
    { kind: "position", id: p.id },
    ...p.looks.map((l): View => ({ kind: "position", id: p.id, look: l.id })),
  ]),
  ...LESSONS.flatMap((l): View[] => [
    { kind: "lesson", topic: l.topic, id: l.id },
    ...l.versions.map((v): View => ({ kind: "lesson", topic: l.topic, id: l.id, version: v.id })),
  ]),
  ...DRIVE.map((p): View => ({ kind: "drive", playId: p.id })),
  { kind: "endgame", choices: ["middle"] },
  { kind: "endgame", choices: ["middle", "timeout", "sideline", "kick"] },
  ...PENALTIES.map((p): View => ({ kind: "penalty", id: p.id })),
  ...FLAG_CALLS.map((c): View => ({ kind: "flag", id: c.id })),
  ...SIGNALS.map((s): View => ({ kind: "signal", id: s.id })),
  ...GUIDES.map((g): View => ({ kind: "guide", id: g.id })),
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

it("opens the terms page", () => {
  expect(viewToPath({ kind: "terms" })).toBe("terms/");
  expect(pathToView("terms/")).toEqual({ kind: "terms" });
});
