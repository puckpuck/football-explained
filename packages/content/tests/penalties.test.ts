import { describe, expect, it } from "vitest";
import {
  FLAG_CALLS,
  GUIDES,
  PENALTIES,
  SIGNALS,
  chooserOf,
  downLabel,
  enforce,
  outcomes,
  penaltiesWithSignal,
  penaltyById,
  penaltyExample,
  searchPenalties,
  signalById,
} from "../src";

const names = (text: string) => searchPenalties(text).map((p) => p.id);
const at = (down: number, toGo: number, yard: number) => ({ down, toGo, yard });

describe("penalties", () => {
  it("have their own ids, a rule, and known signals", () => {
    const ids = [...PENALTIES.map((p) => p.id), ...GUIDES.map((g) => g.id)];
    expect(new Set(ids).size).toBe(ids.length);
    for (const p of PENALTIES) {
      expect(p.rules.length, p.id).toBeGreaterThan(0);
      for (const s of p.signals ?? []) expect(signalById[s], `${p.id}: ${s}`).toBeDefined();
      expect(JSON.stringify(p)).not.toContain("\u2014");
    }
    for (const s of SIGNALS) expect(penaltiesWithSignal(s.id).length, s.id).toBeGreaterThan(0);
  });

  it("keep published ids", () => {
    expect(PENALTIES.map((p) => p.id)).toMatchSnapshot();
    expect(SIGNALS.map((s) => s.id)).toMatchSnapshot();
  });

  it("cost what the text says", () => {
    for (const p of PENALTIES) {
      if (p.yards) expect(p.cost, p.id).toContain(String(p.yards));
      if (/and a first down$/.test(p.cost)) expect(p.autoFirst, p.id).toBe(true);
      if (/lost down/.test(p.cost)) expect(p.lossOfDown, p.id).toBe(true);
    }
  });

  it("say when a foul by the defense gives a first down", () => {
    for (const p of PENALTIES) if (p.autoFirst) expect(p.cost, p.id).toMatch(/first down/i);
  });

  it("never give a first down for the fouls that rule 14-1-2 lists", () => {
    const listed = [
      "offside",
      "encroachment",
      "neutral-zone-infraction",
      "delay-of-game",
      "too-many-players",
      "running-into-the-kicker",
      "illegal-formation-kick",
    ];
    for (const id of listed) expect(penaltyById[id].autoFirst, id).toBeUndefined();
    // Every other foul by the defense gives one.
    for (const p of PENALTIES)
      if (p.by === "defense" && !listed.includes(p.id)) expect(p.autoFirst, p.id).toBe(true);
  });
});

describe("enforce", () => {
  it("moves the ball, the down, and the distance", () => {
    expect(enforce(penaltyById["offensive-holding"], at(2, 7, 45))).toEqual(at(2, 17, 35));
    expect(enforce(penaltyById["intentional-grounding"], at(2, 7, 45))).toEqual(at(3, 17, 35));
    expect(enforce(penaltyById.offside, at(2, 7, 45))).toEqual(at(2, 2, 50));
    expect(enforce(penaltyById.offside, at(2, 5, 45))).toEqual(at(1, 10, 50));
    expect(enforce(penaltyById["defensive-holding"], at(3, 20, 45))).toEqual(at(1, 10, 50));
    expect(enforce(penaltyById["running-into-the-kicker"], at(4, 7, 45))).toEqual(at(4, 2, 50));
  });

  it("counts from the end of a run, from the throw, or from a foul on a return", () => {
    const after = (id: string) => penaltyExample(penaltyById[id])!.after;
    // 8 yards for the run and 15 for the foul (14-3-6).
    for (const id of ["face-mask", "horse-collar", "hip-drop-tackle", "unnecessary-roughness"])
      expect(after(id), id).toEqual(at(1, 10, 68));
    expect(after("illegal-forward-pass")).toEqual(at(3, 9, 43));
    expect(after("block-in-the-back")).toEqual(at(1, 10, 25));
    expect(after("clipping")).toEqual(at(1, 10, 20));
    expect(downLabel(enforce(penaltyById["face-mask"], at(1, 8, 92)))).toBe("1st & goal");
  });

  it("stops at half the distance to the goal line", () => {
    expect(enforce(penaltyById["face-mask"], at(1, 8, 92)).yard).toBe(96);
    expect(enforce(penaltyById["offensive-holding"], at(1, 10, 8)).yard).toBe(4);
  });

  it("keeps every example on the field", () => {
    for (const p of PENALTIES) {
      const example = penaltyExample(p);
      if (!example) continue;
      expect(example.after.down, p.id).toBeLessThanOrEqual(4);
      expect(example.after.yard + example.after.toGo, p.id).toBeLessThanOrEqual(100);
    }
  });
});

describe("search", () => {
  it("finds fouls by name, nickname, and signal", () => {
    expect(names("holding").slice(0, 2).sort()).toEqual(["defensive-holding", "offensive-holding"]);
    expect(names("DPI")[0]).toBe("defensive-pass-interference");
    expect(names("facemask")[0]).toBe("face-mask");
    expect(names("hands on hips").slice(0, 3)).toEqual([
      "offside",
      "encroachment",
      "neutral-zone-infraction",
    ]);
    expect(names("the referee is rolling his arms")).toContain("false-start");
    expect(names("late hit")).toContain("unnecessary-roughness");
    expect(names("12 men on the field")).toEqual(["too-many-players"]);
  });

  it("finds the fouls that fans hear on TV", () => {
    expect(names("tripping")[0]).toBe("tripping");
    expect(names("clipping")[0]).toBe("clipping");
    expect(names("blindside block")[0]).toBe("blindside-block");
    expect(names("low block")).toContain("block-below-the-waist");
    expect(names("pick play")).toContain("offensive-pass-interference");
    expect(names("personal foul")).toContain("horse-collar");
    expect(names("personal foul")).not.toContain("running-into-the-kicker");
  });

  it("gives everything for no text, and nothing for nonsense", () => {
    expect(names("")).toHaveLength(PENALTIES.length);
    expect(names("xylophone")).toEqual([]);
  });

  it("finds each foul by its own name first", () => {
    for (const p of PENALTIES) expect(names(p.name)[0], p.name).toBe(p.id);
  });
});

describe("accept or decline", () => {
  it("works out both outcomes", () => {
    const states = Object.fromEntries(FLAG_CALLS.map((c) => [c.id, outcomes(c)]));
    expect(states["free-play"]).toEqual({ accept: at(3, 3, 45), decline: at(1, 10, 52) });
    expect(states["stopped-anyway"]).toEqual({ accept: at(3, 20, 35), decline: at(4, 10, 45) });
    expect(states["big-gain"]).toEqual({ accept: at(2, 17, 35), decline: at(1, 10, 60) });
    expect(states["close-call"]).toEqual({ accept: at(3, 20, 38), decline: at(4, 3, 55) });
  });

  it("has a clear yes, a clear no, and a close call", () => {
    expect(new Set(FLAG_CALLS.map((c) => c.best))).toEqual(new Set(["accept", "decline", "close"]));
    expect(FLAG_CALLS.map(chooserOf)).toEqual(["Blue", "Gold", "Gold", "Gold"]);
  });
});
