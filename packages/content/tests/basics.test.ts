import { describe, expect, it } from "vitest";
import { afterStep, DRIVE, DRIVE_STEPS, GUIDES, TOPICS, driveSteps, spotName, stepFigure } from "../src";

const step = (id: string) => DRIVE_STEPS.find((s) => s.play.id === id)!;

describe("the example drive", () => {
  it("starts each down where the last one ended", () => {
    DRIVE.forEach((p, i) => {
      if (p.kind === "scrimmage") expect(p.from, p.id).toBe(DRIVE[i - 1].to);
    });
  });

  it("never needs a fifth down, and ends with a touchdown", () => {
    for (const s of DRIVE_STEPS) if (s.down) expect(s.down, s.play.id).toBeLessThanOrEqual(4);
    const downs = DRIVE.filter((p) => p.kind === "scrimmage");
    expect(downs.at(-1)!.to).toBeGreaterThanOrEqual(100);
    expect(downs.at(-1)!.points).toBe(6);
  });

  it("says the gain and the first downs that the numbers show", () => {
    DRIVE_STEPS.forEach(({ play, down, lineToGain }, i) => {
      if (!down || play.points) return;
      const gain = play.to - play.from;
      if (play.how === "incomplete") expect(play.to, play.id).toBe(play.from);
      else expect(play.result, play.id).toContain(gain ? `Gain of ${gain}.` : "No gain.");
      expect(/first down/i.test(play.result), play.id).toBe(play.to >= lineToGain!);
      if (play.to >= lineToGain!) expect(DRIVE_STEPS[i + 1].down).toBe(1);
    });
  });

  it("works out the down, distance, and score", () => {
    expect(step("third-and-six").situation).toBe("3rd & 6");
    expect(step("go-for-it").situation).toBe("4th & 1");
    expect(step("first-and-goal").situation).toBe("1st & goal");
    expect(step("touchdown").score).toBe(6);
    expect(DRIVE_STEPS.at(-1)!.score).toBe(7);
  });

  it("ends each play with the numbers that the next one starts with", () => {
    expect(afterStep(DRIVE_STEPS, 1)).toEqual({ situation: "2nd & 6", spot: "Own 34", score: 0 });
    const touchdown = DRIVE.findIndex((p) => p.id === "touchdown");
    expect(afterStep(DRIVE_STEPS, touchdown)).toMatchObject({ situation: "Extra point", score: 6 });
    // The gain stops at the goal line.
    const band = stepFigure(DRIVE_STEPS, touchdown).marks.find((m) => m.type === "band");
    expect(band).toMatchObject({ to: 100, label: "+5" });
  });

  it("kicks from the legal spots", () => {
    for (const p of DRIVE) {
      // A kickoff is from the kicking team's 35 (6-1-2), and an extra point is from the 15 (11-3-2).
      if (p.kind === "kickoff") expect([35, 65], p.id).toContain(p.from);
      if (p.kind === "try") expect(p.from).toBe(p.points === 1 ? 85 : 98);
    }
  });

  it("draws a yellow line only when there is one to reach", () => {
    DRIVE_STEPS.forEach((s, i) => {
      const lines = stepFigure(DRIVE_STEPS, i).marks.filter((m) => m.type === "line" && m.as === "gain");
      expect(lines, s.play.id).toHaveLength(s.down && !s.goalToGo ? 1 : 0);
    });
  });
});

it("gives a new first down only at the line to gain", () => {
  const base = { kind: "scrimmage", call: "", how: "run", result: "", why: "" } as const;
  const steps = driveSteps([
    { ...base, id: "a", from: 25, to: 34 },
    { ...base, id: "b", from: 34, to: 35 },
    { ...base, id: "c", from: 35, to: 35 },
  ]);
  expect(steps.map((s) => s.situation)).toEqual(["1st & 10", "2nd & 1", "1st & 10"]);
});

it("names spots from each side of midfield", () => {
  expect([30, 50, 70].map(spotName)).toEqual(["own 30", "midfield", "Gold's 30"]);
});

it("gives every guide its own id, a real topic, and something to read", () => {
  expect(new Set(GUIDES.map((l) => l.id)).size).toBe(GUIDES.length);
  for (const l of GUIDES) {
    expect(
      TOPICS.some((t) => t.id === l.topicId),
      l.id,
    ).toBe(true);
    for (const s of l.sections) expect(s.text.length + (s.points?.length ?? 0), s.heading).toBeGreaterThan(0);
  }
});

it("keeps ids that links depend on", () => {
  expect(DRIVE.map((p) => p.id)).toMatchSnapshot();
  expect(GUIDES.map((l) => l.id)).toMatchSnapshot();
});
