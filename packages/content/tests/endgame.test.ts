import { describe, expect, it } from "vitest";
import {
  ENDGAME_START,
  GUIDES,
  choicesFor,
  endgameFigure,
  endgameSummary,
  kickLength,
  knownChoices,
  playEndgame,
  sourceById,
  type EndgameStep,
} from "../src";

/** Every way through the example. */
function everyPath(ids: string[] = []): string[][] {
  const state = playEndgame(ids).at(-1)?.after ?? ENDGAME_START;
  const next = choicesFor(state);
  return next.length ? next.flatMap((c) => everyPath([...ids, c.id])) : [ids];
}
const PATHS = everyPath();

const endOf = (steps: EndgameStep[]) => steps.at(-1)!.after;

describe("the end of a game", () => {
  it("matches the worked example in the research", () => {
    const steps = playEndgame(["middle", "timeout", "sideline", "kick"]);
    expect(steps.map((s) => s.after.seconds)).toEqual([34, 34, 28, 28]);
    expect(steps.map((s) => 100 - s.after.yard)).toEqual([28, 28, 22, 22]);
    expect(kickLength(endOf(steps))).toBe(40);
    expect(kickLength(ENDGAME_START)).toBe(58);
  });

  it("always ends in a kick or in lost time, and keeps the numbers legal", () => {
    expect(PATHS.length).toBeGreaterThan(10);
    for (const path of PATHS) {
      const steps = playEndgame(path);
      const name = path.join();
      expect(endOf(steps).end, name).not.toBeNull();
      for (const { before, after } of steps) {
        expect(after.seconds, name).toBeLessThanOrEqual(before.seconds);
        expect(after.seconds, name).toBeGreaterThanOrEqual(0);
        expect(after.timeouts, name).toBeGreaterThanOrEqual(0);
        expect(after.down, name).toBeLessThanOrEqual(4);
        expect(after.yard, name).toBeLessThan(100);
      }
      expect(endgameSummary(endOf(steps)).text.length).toBeGreaterThan(0);
      expect(endgameFigure(steps).ball).toBeGreaterThan(48);
    }
  });

  it("can run out of time, so that the choice matters", () => {
    expect(PATHS.some((p) => endOf(playEndgame(p)).end === "expired")).toBe(true);
  });

  it("never offers a kick while the clock runs", () => {
    for (const path of PATHS)
      for (const { before, choice } of playEndgame(path))
        if (choice.id === "kick") expect(before.running || before.hurrying, path.join()).toBe(false);
  });

  it("does the sum that it shows", () => {
    for (const path of PATHS)
      for (const { math } of playEndgame(path)) {
        const sum = /^(\d):(\d\d) − (\d+) seconds = (\d):(\d\d)$/.exec(math);
        if (!sum) continue;
        const [, m, s, less, m2, s2] = sum.map(Number);
        expect(m * 60 + s - less, math).toBe(m2 * 60 + s2);
      }
  });

  it("drops choices from an address that can't happen", () => {
    expect(knownChoices(["middle", "kick"])).toEqual(["middle"]);
    expect(knownChoices(["nothing"])).toEqual([]);
  });
});

it("cites sources that exist", () => {
  for (const g of GUIDES) for (const c of g.cites ?? []) expect(sourceById[c.source], g.id).toBeDefined();
});
